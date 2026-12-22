const assert=require('node:assert/strict'), fs=require('fs'), vm=require('vm'), path=require('path');
const dir=process.argv[2]||(fs.existsSync(path.join(__dirname,'../today/deep-model.js'))?path.resolve(__dirname,'..'):path.join(__dirname,'template'));const ctx=vm.createContext({console,Date,Intl,Math});ctx.window=ctx;
for(const f of ['vendor/astronomy.browser.min.js','calculations.js','ephemeris.js'])vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx);
vm.runInContext(fs.readFileSync(fs.existsSync(path.join(dir,'today/deep-model.js'))?path.join(dir,'today/deep-model.js'):path.join(__dirname,'deep-daily/deep-model.js'),'utf8'),ctx);
const profile={birthDate:'1990-07-20',birthTime:'14:15',birthZone:'Australia/Melbourne',birthPlace:'Melbourne, Australia'}, zone='Australia/Melbourne';
function generate(profile,date){const cycles=ctx.calculateTemporalCycles(profile.birthDate,date,{timeZone:zone,convention:'birthday'});const observations={sky:ctx.QMEphemeris.sky({},date,zone),natal:profile.birthTime?ctx.QMEphemeris.natal(profile).current:null};return ctx.QMDeepDaily.build({cycles,profile,observations});}
const m=generate(profile,'2026-12-21');
assert.deepEqual(Array.from(m.numbers.slice(0,6),x=>x.value),[1,4,7,1,4,7]);
assert.equal(m.ascendant,'Sagittarius');assert.equal(m.sky.moonSign,'Taurus');assert.ok(m.sky.illumination>80&&m.sky.illumination<100);
assert.equal(m.positions.length,10);assert.equal(m.houses.reduce((n,x)=>n+x.planets.length,0),10);
assert.equal(m.sky.eveningIllumination,90);
assert.ok(m.events.some(x=>x.label==='December solstice'));assert.ok(m.events.some(x=>x.label==='Moon enters Gemini'));
const at=ctx.QMEphemeris.instant('2026-12-21','10:00',zone),start=ctx.QMEphemeris.instant('2026-12-21','00:00',zone),end=ctx.QMEphemeris.instant('2026-12-22','00:00',zone);
const moon=ctx.QMEphemeris.chart(at).find(x=>x.body==='Moon'), testContacts=ctx.QMDeepDaily.approximateContacts([{...moon,body:'Sun'}],start,end,ctx.Astronomy);
assert.equal(testContacts.length,1);assert.ok(Math.abs(Date.parse(testContacts[0].timestamp)-at.getTime())<1000);
assert.notEqual(generate(profile,'2026-12-22').archetype,m.archetype);
const noTime=generate({birthDate:'2000-01-01'},'2026-12-21');assert.equal(noTime.houses.length,0);assert.equal(noTime.contacts.length,0);assert.equal(noTime.aspects.length,0);assert.ok(noTime.limits.length>0);
const missingLocation=generate({...profile,birthPlace:'unknown'},'2026-12-21');assert.equal(missingLocation.houses.length,0);assert.equal(missingLocation.contacts.length,m.contacts.length);
const day=generate(profile,'2027-07-20');assert.equal(day.numbers[0].value,11);
console.log('Verified fictional sample cycles, solved lunar crossing within one second, Sagittarius rising, houses, missing time/location, birthday rollover, daily change and upcoming events; local noon illumination '+m.sky.illumination+'%.');

