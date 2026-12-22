'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const E=require('../engine.js'),C=require('../catalog-core.js'),{build}=require('./import-catalog.cjs');
const directory=path.resolve(__dirname,'../data/catalog');
const manifest=JSON.parse(fs.readFileSync(path.join(directory,'manifest.json')));
const records=manifest.packs.flatMap(p=>{const rows=C.entries(JSON.parse(fs.readFileSync(path.join(directory,p.file))),p);assert.equal(rows.length,p.count);return rows;});
assert.equal(records.length,manifest.count);assert.ok(records.length>125000);
assert.equal(E.total('I choose calm','ordinal'),103);assert.equal(E.total('שלום','hebrew'),376);
for(const [value,key,expected] of [[119,'ordinal',['Nikola Tesla','Star Wars']],[176,'ordinal',['The Wizard of Oz','Back to the Future']],[191,'ordinal',['Summer Solstice','Winter Solstice']],[140,'ordinal',['Christmas Day',"New Year's Day"]],[376,'hebrew',['שלום']]]){
 const matches=C.query(records,E,key,value,{limit:200,category:key==='hebrew'?'Sacred texts':'',term:''});
 for(const word of expected){const found=C.query(records,E,key,value,{term:word,limit:40});assert.ok(found.items.some(r=>r.text===word),word);}
 for(const r of matches.items)assert.equal(E.total(r.text,key),value);
}
for(const key of Object.keys(E.systems)){for(const value of [1,37,73,119,178,376,600]){
 const r=C.query(records,E,key,value,{limit:40});for(const item of r.items)assert.equal(E.total(item.text,key),value);
 assert.equal(Object.values(r.categories).reduce((a,b)=>a+b,0),r.total);
}}
const a=C.query(records,E,'ordinal',119,{limit:40}),b=C.query(records,E,'ordinal',119,{limit:40,offset:40});
assert.ok(a.total>40);assert.ok(!b.items.some(x=>a.items.some(y=>x.text===y.text&&x.category===y.category)));
assert.equal(C.query(records,E,'ordinal',0).total,0);
assert.equal(C.query(records,E,'constructor',119).total,0);
(async()=>{const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'qm-catalog-'));try{
 fs.writeFileSync(path.join(tmp,'sample.dict'),'hello HH AH0 L OW1\nhello(2) HH EH0 L OW1\nworld W ER1 L D\n!!! test\n');
 fs.writeFileSync(path.join(tmp,'config.json'),JSON.stringify({sources:[{id:'test',name:'Test',license:'Test',url:'https://example.com',category:'Lexicon',format:'cmudict',file:'sample.dict'}]}));
 const result=await build(path.join(tmp,'config.json'),path.join(tmp,'out'));assert.equal(result.manifest.count,2);assert.equal(result.report[0].duplicates,1);assert.equal(result.report[0].skipped,1);
 await assert.rejects(build(path.join(tmp,'config.json'),path.join(tmp,'out')));
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}console.log('PASS: '+records.length.toLocaleString()+' records, exact matches, category counts, pagination, importer deduplication and invalid inputs.');})().catch(e=>{console.error(e);process.exitCode=1});
