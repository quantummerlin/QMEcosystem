// Run with Node 20+ from a checkout. Anonymous calendar fixtures only.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const env={console,Intl,Date};env.window=env;
vm.createContext(env);
for(const file of ['../calculations','../vendor/astronomy.browser.min','../ephemeris','deep-model','companion','cycles','story','illustrations','book','deep-view'])vm.runInContext(fs.readFileSync(__dirname+'/'+file+'.js','utf8'),env,{filename:file});
const {QMCalendar:C,QMEphemeris:E,calculateTemporalCycles:cycles}=env;
const zone='Australia/Melbourne',date='2027-01-01',birthDate='1981-05-03';
const profile={birthDate,birthTime:'13:30',birthPlace:'Abu Dhabi, UAE',birthZone:'Asia/Dubai'};
const calc=d=>cycles(birthDate,d,{timeZone:zone});
for(const [d,y] of Object.entries({'2025-05-03':8,'2026-05-02':8,'2026-05-03':9,'2026-12-31':9,'2027-01-01':9,'2027-05-02':9,'2027-05-03':1,'2028-05-02':1}))assert.equal(calc(d).personalYear,y);
assert.equal(cycles('2000-02-29','2027-02-28').cycleStart,'2027-02-28');
assert.equal(cycles('2000-02-29','2028-02-28').cycleStart,'2027-02-28');
assert.throws(()=>calc('2027-02-29'));
assert.throws(()=>E.instant('2026-10-04','02:30',zone));
assert.throws(()=>E.instant('2026-04-05','02:30',zone));
assert.equal(C.pillars('2027-02-05','12:00',zone).lunar.animal,'Horse');
assert.equal(C.pillars('2027-02-06','12:00',zone).lunar.animal,'Goat');
assert.equal(C.pillars('2027-02-03','12:00',zone).year.animal,'Horse');
assert.equal(C.pillars('2027-02-05','12:00',zone).year.animal,'Goat');
const expected=[280+19/60,204+37/60,279+54/60,233+29/60,159+52/60,146+27/60,8+20/60,62+18/60,1+43/60,304+21/60];
E.chart(new Date(date+'T00:00Z')).forEach((p,i)=>assert.ok(Math.abs(p.longitude-expected[i])<.025,p.body));
const sky=E.sky({},date,zone),natal=E.natal(profile).current,observations={sky,natal};
sky.phase=C.phase(sky.phaseAngle);
assert.equal(sky.phase,'Waning Crescent');
const c=calc(date),a=C.build(c,profile,observations),model=env.QMDeepDaily.build({cycles:c,profile,observations});
assert.equal(model.life,9);assert.deepEqual([...a.nums],[9,1,2,'11/2',3,4]);
assert.equal(a.left,122);
assert.deepEqual(['year','month','day','hour'].map(k=>a.natal[k].label),['Yin Metal Rooster','Yang Water Dragon','Yin Metal Snake','Yin Wood Goat']);
assert.deepEqual(['year','month','day'].map(k=>a.current[k].label),['Yang Fire Horse','Yang Metal Rat','Yang Metal Dragon']);
assert.equal(a.relation,'pair');assert.equal(env.QMStory(a,model,{}).title,'Between Two Chapters');
assert.deepEqual([...a.retro],['Jupiter','Uranus']);
assert.equal(model.ascendant,'Virgo');
for(const x of model.aspects){const delta=Math.abs(natal.find(p=>p.body===x.natal).longitude-sky.current.find(p=>p.body===x.transiting).longitude);const orb=Math.min(...[0,60,90,120,180].map(n=>Math.abs(n-Math.min(delta,360-delta))));assert.ok(Math.abs(x.orb-orb)<.01)}
console.log('Passed',a.nums,model.ascendant,model.aspects.length,'aspects',sky.phase,a.retro);
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.classList={toggle(){}};this.dataset={};this.style={};this.events={};this.textContent=''}
 prepend(...items){this.children.unshift(...items)}
 append(...items){this.children.push(...items)}
 replaceChildren(...items){this.children=items}
 setAttribute(k,v){this[k]=v}
 addEventListener(k,f,opt){(this.events[k]??=[])[opt?.capture?'unshift':'push'](f)}
 get all(){return [this,...this.children.flatMap(x=>x.all||[])]}
 querySelector(tag){return this.all.find(x=>x.tag===tag)}
}
const ids={};env.document={createElement:t=>new Element(t),getElementById:id=>ids[id]??=new Element('div')};
env.location={pathname:'/soulblueprint/today/'};
const page=new Element('div');
model.book=a;
env.QMDeepDailyView.render(page,model,profile);
assert.equal(ids.theme.textContent,'Between Two Chapters');
const order=page.children.map(x=>x.textContent); assert.ok(order.indexOf('Your Numerological Journey') < order.indexOf('Your Astrological Landscape') && order.indexOf('Your Astrological Landscape') < order.indexOf('Chinese Astrology'));assert.equal(page.children[order.indexOf('Chinese Astrology')+1].className,'animals');
assert.ok(!page.all.some(x=>/undefined|NaN/.test(x.textContent)));
const find=t=>page.all.find(x=>x.textContent===t);
const field=page.all.find(x=>x.id==='deep-journal-reflection');field.value='A saved note';
find('Save reflection').events.click.forEach(f=>f());
const journal=env.QMCompanion.createStore(null,'soulblueprint',profile).state.days[date];
assert.equal(journal.reflection,field.value);assert.equal(journal.reading.title,ids.theme.textContent);
const titles=new Set();
for(let i=0;i<12;i++){
 const d=env.shiftCivilDate(date,i),cc=calc(d),other={birthDate},obs={};
 const model=env.QMDeepDaily.build({cycles:cc,profile:other,observations:obs});
 model.book=C.build(cc,other,obs);
 env.QMDeepDailyView.render(page,model,other);titles.add(ids.theme.textContent);
 const story=env.QMStory(model.book,model,{});assert.ok(!story.insight.includes(story.question));assert.notEqual(story.lesson,story.quote);assert.ok(page.children.findIndex(x=>x.textContent==="Your Message for Today") < page.children.findIndex(x=>x.className==="six"));
 assert.ok(!page.all.some(x=>/undefined|NaN/.test(x.textContent)));
}
assert.ok(titles.size>=9);
console.log('Rendered with and without sky, journal saved, unique titles over 12 days:',titles.size);
const saved=new Map();
const device={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)};
const local=env.QMCompanion.createStore(device,'test',profile);
assert.equal(saved.size,0);
local.remember();local.setDay(date,{...journal,completed:['done']});
assert.equal(JSON.parse(saved.get(local.key)).days[date].reading.title,'Between Two Chapters');
assert.equal(JSON.parse(saved.get(local.key)).days[date].completed[0],'done');
local.forget();assert.equal(saved.size,0);
for(const [angle,label] of [[0,'New Moon'],[90,'First Quarter'],[180,'Full Moon'],[270,'Last Quarter'],[359.9,'New Moon']])assert.equal(C.phase(angle),label);
assert.equal(E.instant(date,'12:00',zone).toISOString(),'2027-01-01T01:00:00.000Z');
assert.equal(E.instant('2027-07-01','12:00',zone).toISOString(),'2027-07-01T02:00:00.000Z');
assert.equal(calc('2027-02-01').personalMonth,2);
assert.equal(calc('2027-02-01').personalDay,3);
assert.equal(C.pillars('2027-02-04','','Asia/Shanghai').month,undefined);
const spring=env.Astronomy.SearchSunLongitude(315,new Date('2027-02-01'),6).date;
assert.equal(C.solar(new Date(+spring-60000)).year.animal,'Horse');
assert.equal(C.solar(new Date(+spring+60000)).year.animal,'Goat');
const named={name:'Alex',birthDate:'2000-02-29'},cc=cycles(named.birthDate,date);
assert.equal(C.build(cc,named,{}).names.length,3);
const namedModel=env.QMDeepDaily.build({cycles:cc,profile:named,observations:{}});
namedModel.book=C.build(cc,named,{});
env.QMDeepDailyView.render(page,namedModel,named);
assert.equal(ids.reader.textContent,'Alex');
assert.equal(C.build(cc,named,{}).natal.hour,undefined);
console.log('Passed calendar boundaries, storage adapter and second profile');
