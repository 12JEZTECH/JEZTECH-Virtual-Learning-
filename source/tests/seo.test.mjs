import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
fs.mkdirSync('.sites-runtime',{recursive:true});
fs.writeFileSync('.sites-runtime/seo-test.mjs',ts.transpileModule(fs.readFileSync('app/seo.ts','utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.ESNext}}).outputText);
const {PUBLIC_PAGES,SITE_ORIGIN,JOIN_URL,publicMetadata,sitemapXml,ROBOTS_TEXT,ADVERT_TEXT,BACKLINK_HTML}=await import('../.sites-runtime/seo-test.mjs');
test('sitemap lists unique public canonical URLs and never exposes account, payment or classroom URLs',()=>{
 const urls=[...sitemapXml().matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
 assert.equal(new Set(urls).size,urls.length);assert.equal(urls.length,2);
 for(const page of PUBLIC_PAGES){const url=SITE_ORIGIN+page.path;assert.ok(urls.includes(url));const meta=publicMetadata(page.path,page.title,page.description);assert.equal(meta.alternates.canonical,url);assert.equal(meta.openGraph.url,url);assert.equal(meta.robots.index,true);assert.equal(meta.twitter.card,'summary_large_image');}
 for(const url of urls){const parsed=new URL(url);assert.equal(parsed.origin,SITE_ORIGIN);assert.equal(parsed.search,'');assert.doesNotMatch(parsed.pathname,/api|admin|student|teacher|classroom|payment|receipt|activate/);}
 assert.match(ROBOTS_TEXT,new RegExp('Sitemap: '+SITE_ORIGIN+'/sitemap.xml'));assert.match(ROBOTS_TEXT,/Disallow: \/api\//);
});
test('advertising links point only to public entry, with no identity or access token',()=>{
 assert.equal(JOIN_URL,SITE_ORIGIN+'/join');assert.ok(ADVERT_TEXT.endsWith(JOIN_URL));assert.equal(BACKLINK_HTML,'<a href="'+JOIN_URL+'">JEZTECH Learning — online classes and revision in Kenya</a>');assert.doesNotMatch(ADVERT_TEXT,/approved by KICD|free access|guaranteed|token=/i);
 const image=fs.readFileSync('public/share/jeztech-learning.png');assert.equal(image.readUInt32BE(16),1200);assert.equal(image.readUInt32BE(20),630);
});
