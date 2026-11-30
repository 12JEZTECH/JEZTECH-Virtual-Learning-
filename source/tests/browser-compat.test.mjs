import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const script=readFileSync('public/browser-compat.js','utf8');
test('older browsers get a secure RFC 4122 UUID and abort timeout fallback',()=>{
 let randomCalls=0,timeout;
 const context={crypto:{getRandomValues(bytes){randomCalls++;bytes.fill(255);return bytes}},Uint8Array,AbortController,AbortSignal:class {},setTimeout(fn,ms){timeout={fn,ms}}};
 runInNewContext(script,context);
 assert.equal(context.crypto.randomUUID(),'ffffffff-ffff-4fff-bfff-ffffffffffff');assert.equal(randomCalls,1);
 const signal=context.AbortSignal.timeout(15000);assert.equal(signal.aborted,false);assert.equal(timeout.ms,15000);timeout.fn();assert.equal(signal.aborted,true);
});
test('bootstrap preserves native implementations and never invents insecure UUIDs',()=>{
 const native=()=> 'native',context={crypto:{randomUUID:native},AbortSignal:{timeout:native}};
 runInNewContext(script,context);assert.equal(context.crypto.randomUUID,native);assert.equal(context.AbortSignal.timeout,native);
 const withoutRandom={crypto:{}};runInNewContext(script,withoutRandom);assert.equal(withoutRandom.crypto.randomUUID,undefined);
 runInNewContext(script,{});
});
