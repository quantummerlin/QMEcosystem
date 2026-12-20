const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {calculateTemporalCycles}=require('../calculations.js');
const context={window:{},Intl,Date};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../today/synthesis.js'),'utf8'),context);
const guide=context.window.QMDailySynthesis;
const unique=new Set();let previous;
for(let i=0;i<366;i++){
 const date=new Date(Date.UTC(2026,0,1+i)).toISOString().slice(0,10);
 const cycles=calculateTemporalCycles('1981-05-03',date,{convention:'birthday',timeZone:'Australia/Melbourne'});
 const input={cycles,lifePath:9,animal:'Rooster',natal:[{body:'Sun',sign:'Taurus'},{body:'Moon',sign:'Taurus'}],aspects:[],story:{title:'Example',scene:'Example scene'}};
 const result=guide.synthesise(input);
 assert.equal(result.title,guide.dailyGuide(cycles).title);assert(result.watch&&result.decision&&result.evening&&result.affirmation);
 assert.notEqual(result.title,previous);previous=result.title;unique.add(result.title);assert.equal(JSON.stringify(result),JSON.stringify(guide.synthesise(input)));
}
assert.equal(unique.size,36);console.log('366 days: all 36 guide titles, no adjacent duplicates, deterministic, complete.');
