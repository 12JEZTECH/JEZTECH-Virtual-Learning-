import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
fs.mkdirSync('.sites-runtime',{recursive:true});
fs.writeFileSync('.sites-runtime/network-test.mjs',ts.transpileModule(fs.readFileSync('app/network/request.ts','utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText);
const {requestJson}=await import('../.sites-runtime/network-test.mjs');
test('JSON requests return data and surface server validation errors',async()=>{
 assert.deepEqual(await requestJson('/api/test',{}, {fetcher:async()=>Response.json({ok:true})}),{ok:true});
 await assert.rejects(requestJson('/api/test',{}, {fetcher:async()=>Response.json({error:'Choose a class'},{status:400})}),/Choose a class/);
});
test('expired sessions, HTML pages and malformed JSON have useful errors',async()=>{
 for(const [response,message] of [[new Response('',{status:401}),/session has ended/],[new Response('<html>'),/unexpected page/],[new Response('{',{headers:{'content-type':'application/json'}}),/could not be read/]])await assert.rejects(requestJson('/api/test',{}, {fetcher:async()=>response}),message);
});
test('timeout bounds slow headers, aborts the request and does not replay writes',async()=>{
 let count=0,signal;
 await assert.rejects(requestJson('/api/test',{method:'POST'},{timeoutMs:10,fetcher:async(_,init)=>{count++;signal=init.signal;return new Promise(()=>{})}}),/may already have been saved/);
 assert.equal(count,1);assert.equal(signal.aborted,true);
});
test('timeout also bounds a stalled JSON response body',async()=>{
 const response=new Response(new ReadableStream({start(c){c.enqueue(new TextEncoder().encode('{'))}}),{headers:{'content-type':'application/json'}});
 await assert.rejects(requestJson('/api/test',{}, {timeoutMs:10,fetcher:async()=>response}),/Loading took too long/);
});
