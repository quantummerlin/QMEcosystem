'use strict';
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=path.resolve(__dirname,'..');
let ctx,requests=[],messages=[];
ctx=vm.createContext({console,fetch:async url=>{requests.push(url);const file=path.resolve(dir,url);return {ok:fs.existsSync(file),json:async()=>JSON.parse(fs.readFileSync(file,'utf8'))};},self:{postMessage:x=>messages.push(x)}});
ctx.importScripts=(...files)=>{for(const f of files)vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx,{filename:f});};
vm.runInContext(fs.readFileSync(path.join(dir,'catalog-worker.js'),'utf8'),ctx,{filename:'catalog-worker.js'});
(async()=>{
 await ctx.self.onmessage({data:{id:1,key:'ordinal',value:119,options:{category:'Film & television',exclude:'Nikola Tesla'}}});
 assert.equal(messages[0].count,127202);assert.ok(messages[0].items.some(x=>x.text==='Star Wars'));
 assert.ok(requests.every(x=>/^data\/catalog\/[a-z0-9-]+\.json$/.test(x)));
 const count=requests.length;await ctx.self.onmessage({data:{id:2,key:'hebrew',value:376,options:{category:'Sacred texts'}}});
 assert.ok(messages[1].items.some(x=>x.text==='שלום'));assert.equal(requests.length,count);
 requests.length=0;
 await ctx.self.onmessage({data:{id:3,mode:'date',date:'1969-07-20',dateMode:'exact',options:{kind:'Event date'}}});
 assert.ok(messages[2].items.some(x=>x.text==='Apollo Moon Landing'));assert.equal(requests.length,0);
 console.log('PASS: worker loads actual packs, returns correct filtered results, reuses local data, and sends no search terms to fetch.');
})().catch(e=>{console.error(e);process.exitCode=1;});
