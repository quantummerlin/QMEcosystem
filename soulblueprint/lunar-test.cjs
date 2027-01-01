// Run with Node from the Soul Blueprint directory. No network access needed.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const env={console,Intl,Date};env.window=env;vm.createContext(env);
for(const file of ['calculations','vendor/astronomy.browser.min','ephemeris','today/cycles'])vm.runInContext(fs.readFileSync(__dirname+'/'+file+'.js','utf8'),env,{filename:file});
const A=env.Astronomy,E=env.QMEphemeris,zone='Australia/Melbourne';
const p={name:'Alex Brown',birthDate:'1981-05-03',birthTime:'13:30',birthZone:'Asia/Dubai',birthPlace:'Abu Dhabi, UAE'};
const delta=(a,b)=>Math.abs((a-b+540)%360-180);
const x=E.resonance(p,'2027-01-02',zone);
assert.equal(x.birth.phase,'Waning Crescent');assert.equal(x.match,'same');
assert.equal(x.birth.lit.toFixed(2),'1.15');assert.equal(x.current.lit.toFixed(2),'28.07');
assert.equal(x.days,5);assert.ok(Math.abs(Date.parse(x.returnAt)-Date.parse('2027-01-06T19:24Z'))<60000);
assert.equal(E.resonance(p,'2027-01-07',zone).days,0);
assert.equal(E.resonance(p,'2027-01-06','UTC').days,0);
assert.ok(E.resonance(p,'2027-01-08',zone).days>25);
assert.equal(E.resonance({...p,birthTime:''},'2027-01-02',zone).birth,undefined);
for(let a=0;a<=360;a+=0.5)assert.equal(E.phaseName(a),env.QMCalendar.phase(a));
const read=patch=>env.calculateAllReadings({...p,...patch},{targetDate:'2027-01-02',timeZone:zone}).astrology;
const chart=read({});
assert.equal(chart.moonPhase.name,x.birth.phase);assert.equal(chart.lilithMethods.length,3);
assert.equal(chart.lilith.name,'Scorpio');assert.equal(read({birthTime:''}).lilith,null);
assert.equal(chart.lilithMethods[0].house,3);
assert.ok(chart.lilithMethods[0].links.some(a=>a.body==='Sun'&&a.name==='opposition'));
console.log(chart.lilithMethods.map(m=>[m.label,m.longitude,m.links]));
// NASA phase table and Espenak 2027 GMT almanac (rounded minutes and km).
assert.ok(Math.abs(+A.SearchMoonPhase(0,new Date(x.birth.timestamp),4).date-Date.parse('1981-05-04T04:19Z'))<90000);
let e=A.SearchLunarApsis(new Date('2027-01-01T00:00Z'));
assert.ok(Math.abs(+e.time.date-Date.parse('2027-01-07T08:10Z'))<180000);
assert.ok(Math.abs(e.dist_km-406610)<30);
let max=0,wrap=false,previous=null;
for(let i=0;i<252;i++){
 const at=e.time.date,moon=A.Ecliptic(A.GeoMoon(e.time)).elon,rows=E.blackMoon(at,[],null);
 assert.equal(rows.length,3);
 assert.ok(rows.every(q=>q.longitude>=0&&q.longitude<360&&q.house===null));
 const offset=delta(moon,rows[1].longitude+(e.kind===0?180:0));
 max=Math.max(offset,max);
 if(e.kind===1){
   assert.ok(delta(rows[2].longitude,moon)<0.02);
   assert.ok(delta(rows[0].longitude,moon)<6);
   if(previous!==null&&Math.abs(rows[2].longitude-previous)>300)wrap=true;
   previous=rows[2].longitude;
 }
 e=A.NextLunarApsis(e);
}
console.log('252 apsides, maximum alignment error',max,'wrap',wrap);
assert.ok(max<0.1&&wrap);
let opposite=false;
for(let i=0;i<40;i++){
 const date=new Date(Date.UTC(2027,2,15+i)).toISOString().slice(0,10),y=E.resonance(p,date,zone);
 if(y.match==='opposite')opposite=true;
 assert.ok(y.days>=0&&y.days<=30);
 assert.ok(delta(A.MoonPhase(new Date(y.returnAt)),y.birth.phaseAngle)<0.001);
}
assert.ok(opposite);
