const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const env={Intl,console,Date};env.window=env;vm.createContext(env)
for(const file of ['calculations','vendor/astronomy.browser.min','ephemeris','portrait'])vm.runInContext(fs.readFileSync(__dirname+'/'+file+'.js','utf8'),env)
const input={name:'Alex Brown',birthDate:'1981-05-03',birthTime:'13:30',birthZone:'Asia/Dubai',birthPlace:'Abu Dhabi, UAE'}
const calc=(patch={},targetDate='2027-01-01')=>env.calculateAllReadings({...input,...patch},{targetDate,timeZone:'Australia/Melbourne'})
const r=calc()
const P=env.QMPortrait,m=P.model(r)
assert.equal(m.cluster.v,'Taurus');assert.equal(m.cluster.items.length,5);assert.equal(m.house.v,9)
assert.equal(m.closest.planet1,'Mercury');assert.equal(m.closest.planet2,'Venus');assert.ok(Math.abs(m.closest.angle-.03744)<.0001)
assert.equal(r.numerology.soulUrge,3)
const noTime=P.model(calc({birthTime:''}))
assert.ok(!noTime.house&&!noTime.closest&&!noTime.exact)
const other=calc({name:'Alex Lee'})
assert.notEqual(P.integration(r),P.integration(other));assert.equal(P.graph(m),P.graph(P.model(other)))
assert.notEqual(P.model(calc({birthTime:'03:30'})).house?.v,m.house.v)
assert.equal(calc({},'2027-05-02').temporal.activePeriod,'third')
assert.equal(calc({},'2027-05-03').temporal.activePeriod,'fourth')
const counts=new Set()
for(let i=0;i<45;i++){
 const birthDate=new Date(Date.UTC(1970+i,i%12,i%28+1)).toISOString().slice(0,10)
 const a=calc({birthDate}),b=P.model(a)
 assert.equal(b.all.length,10);assert.equal(P.choices(a).length,8)
 const html=P.graph(b)+P.signature(a)+P.integration(a)+P.angle(b.closest)+P.timeline(a,b)+JSON.stringify(P.choices(a))
 assert.doesNotMatch(html,/NaN|undefined|Very High/)
 assert.equal((P.timeline(a,b).match(/aria-current/g)||[]).length,1)
 counts.add(b.opening+b.decision)
}
console.log(counts.size,'distinct opening combinations over 45 dates')
const moved=P.model(calc({birthPlace:'Melbourne, Australia',birthZone:'Australia/Melbourne'}))
assert.notDeepEqual(moved.all.map(p=>p.house),m.all.map(p=>p.house))
assert.equal(P.graph(m),P.graph(P.model(calc())))
assert.equal(P.model(calc({birthTime:'',birthPlace:'',birthZone:''})).exact,false)
console.log('Time, place, name, birthday transitions and missing time passed')
const pairs=new Set(),identity=P.identity(r);
assert.match(identity.html,/Sun and Moon share Taurus/);
assert.match(identity.html,/Rising · Virgo/);
assert.match(identity.notes.sun,/House 9/);
assert.notEqual(identity.notes.moon,identity.notes.sun);
assert.notEqual(identity.html,P.identity(other).html);
assert.equal(P.identity(calc()).html,identity.html);
assert.equal(P.identity(calc({birthTime:'',birthPlace:'',birthZone:''})).notes.rising,undefined);
assert.doesNotMatch(P.identity(calc({birthTime:''})).html,/Rising ·|House [0-9]|Sun and Moon share/);
assert.doesNotMatch(P.identity(calc({name:'李明'})).html,/Soul Urge|undefined/);
for(let i=0;i<144;i++){
 const d=new Date(Date.UTC(1984,0,1+i*13)).toISOString().slice(0,10);
 const result=calc({birthDate:d,name:i%2?'Aly Brown':'<script>Ann'});
 const x=P.identity(result);
 assert.equal((x.html.match(/<details/g)||[]).length,4);
 assert.doesNotMatch(JSON.stringify(x),/NaN|undefined|<script>|\[object/);
 assert.match(x.html,/Life Path /);
 assert.ok(Object.values(x.notes).every(v=>!x.html.includes(v)));
 pairs.add(x.html.split('</h3>')[0]);
}
console.log('144 identity checks passed across',pairs.size,'Sun and Moon combinations')
const tallies=new Set()
for(let i=0;i<144;i++){
 const d=new Date(Date.UTC(1970,0,1+i*71)).toISOString().slice(0,10)
 const profile=calc({birthDate:d,birthTime:i%3?'13:30':'',name:i%4?'Alex Brown':'李明'})
 const result=P.patterns(profile)
 assert.equal((result.match(/class="filled"/g)||[]).length,5)
 const counts=Array.from(result.matchAll(/(\d) of 5/g),x=>+x[1])
 assert.equal(counts.reduce((x,y)=>x+y),5)
 assert.equal(result.includes('equal space'),counts.filter(x=>x===2).length===2)
 tallies.add(counts.join())
 assert.doesNotMatch(result,/undefined|NaN|\u2014/)
 if(!profile.input.birthTime){assert.match(result,/Estimated/);assert.doesNotMatch(result,/House \d/)}
 assert.equal(result,P.patterns(profile))
}
assert.match(P.patterns(r),/House 9/)
assert.match(P.patterns(r),/5 of 5/)
assert.equal(P.patterns(r,{all:[]}), '')
assert.deepEqual(Array.from(P.proseParts('Dr. A. Brown measured 0.04°. What changed? 3 things.')),['Dr. A. Brown measured 0.04°.','What changed?','3 things.'])
assert.equal(P.proseParts('One \u2014 two')[0],'One · two')
console.log('144 pattern checks passed',tallies.size,'distributions and typography passed')
assert.equal(P.proseParts('The vowels we counted are A · E. A, E, I, O and U count here.').length,2)
assert.equal(P.proseParts('The vowels we counted are I. A new line.').length,2)
assert.equal(P.proseParts('Convention: Birthday to birthday. Target date: 2027-01-01. Time zone: Australia/Melbourne.').length,3)
