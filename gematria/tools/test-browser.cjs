'use strict';
const {chromium}=require('playwright'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://localhost');let file=path.join(root,decodeURIComponent(u.pathname));if(file.endsWith('/'))file+='index.html';if(fs.existsSync(file)&&fs.statSync(file).isFile()){res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.json')?'application/json':file.endsWith('.html')?'text/html':'text/plain');fs.createReadStream(file).pipe(res);}else{res.writeHead(404);res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
 try{for(const viewport of [{width:390,height:844},{width:1280,height:900}]){
  const page=await browser.newPage({viewport});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/gematria/');
  await page.locator('#phrase').fill('Nikola Tesla');await page.locator('#form button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#catalogStatus').textContent.includes('127,202'));
  assert.equal(await page.locator('#value').textContent(),'119');
  await page.locator('#catalogCategory').selectOption('Film & television');
  await page.waitForFunction(()=>document.querySelector('#catalogResults').textContent.includes('Star Wars'));
  await page.locator('#catalogResults button').filter({hasText:'Star Wars'}).click();
  assert.equal(await page.locator('#phrase').inputValue(),'Star Wars');
  await page.waitForFunction(()=>document.querySelector('#catalogStatus').textContent.includes('127,202'));
  await page.locator('#phrase').fill('שלום');await page.locator('#form button[type=submit]').click();
  assert.equal(await page.locator('#value').textContent(),'376');
  await page.waitForFunction(()=>document.querySelector('#catalogStatus').textContent.includes('127,202'));
  await page.locator('#clear').click();assert.ok(await page.locator('#catalog').isHidden());
  await page.locator('#phrase').fill('!!!');await page.locator('#form button[type=submit]').click();assert.ok(await page.locator('#result').isHidden());
  await page.locator('#dateA').fill('1969-07-20');await page.locator('#dateB').fill('1969-07-21');await page.locator('#dateMode').selectOption('exact');await page.locator('#dateForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#dateResults').textContent.includes('Apollo Moon Landing'));
  assert.ok((await page.locator('#dateMetrics').textContent()).includes('1 days apart'));
  assert.deepEqual(errors,[]);
  console.log('PASS: browser '+viewport.width+'px, catalog load, category filter, clickable results, Hebrew, clear, invalid input');
  await page.close();
 }}finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
