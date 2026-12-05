const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
 const worker=(await import(pathToFileURL(__dirname+'/../worker.mjs'))).default;
 const get=path=>worker.fetch(new Request('https://siteknight.tools'+path),{});
 for(const path of ['/','/?scanner','/website-checker']){
  const r=await get(path);assert.equal(r.status,200);
  const html=await r.text();assert.match(html,/id="scan-form"/);assert.match(html,/Find what’s wrong/);assert.doesNotMatch(html,/ALL TOOLS|MARKETING TOOLKIT/);
 }
 const map=await (await get('/sitemap.xml')).text();assert.match(map,/<loc>https:\/\/siteknight.tools\/<\/loc>/);assert.doesNotMatch(map,/\/tools\//);
 for(const path of ['/tools','/tools/qr-code-generator','/tools/digital-business-card','/tools/utm-builder','/tools/file-converter','/tools/image-compressor','/tools/barcode-generator','/tools/background-remover']){
  const r=await get(path);assert.equal(r.status,410,path);assert.match(await r.text(),/Open website checker/);
 }
 const js=await (await get('/app.js?v=scanner-20261205a')).text();
 assert.match(js,/Scan history and monitoring/);
 assert.match(js,/Shared page review/);
 console.log('PASS scanner-only routes, retired tools, canonical sitemap, preserved review links and scan history.');
})().catch(error=>{console.error(error);process.exitCode=1});
