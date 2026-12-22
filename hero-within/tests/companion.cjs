const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),vm=require('vm');
const dir=fs.existsSync(path.join(__dirname,'../today/companion.js'))?path.resolve(__dirname,'..'):path.join(__dirname,'template');
const source=fs.readFileSync(fs.existsSync(path.join(dir,'today/companion.js'))?path.join(dir,'today/companion.js'):path.join(__dirname,'deep-daily/companion.js'),'utf8');
const load=()=>{const ctx=vm.createContext({console,Date,Intl,Math});ctx.window=ctx;for(const f of ['vendor/astronomy.browser.min.js','calculations.js','ephemeris.js'])vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx);vm.runInContext(fs.readFileSync(fs.existsSync(path.join(dir,'today/deep-model.js'))?path.join(dir,'today/deep-model.js'):path.join(__dirname,'deep-daily/deep-model.js'),'utf8'),ctx);vm.runInContext(source,ctx);return ctx};
const ctx=load(),c=ctx.QMCompanion,birth={birthDate:'1990-07-20',birthTime:'14:15',birthZone:'Australia/Melbourne',birthPlace:'Melbourne, Australia'};
const data=new Map(),storage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
let store=c.createStore(storage,'test',birth);
const goal={focus:'creativity',goal:'Make a paper model',interest:'Drawing',responsibility:'School event',constraint:'time'};
assert.equal(store.remembered,false);store.setProfile(goal);store.setDay('2026-12-21',{completed:['x','x'],reflection:'A note',tomorrow:'Try again'});assert.equal(data.size,0);
assert.equal(store.state.days['2026-12-21'].completed.length,1);assert.equal(store.setDay('2026-02-30',{}),false);
assert.equal(store.remember(),true);assert.equal(data.size,1);
const fresh=load().QMCompanion;
let persisted=fresh.createStore(storage,'test',birth);assert.equal(persisted.state.profile.goal,goal.goal);assert.equal(persisted.state.days['2026-12-21'].reflection,'A note');
assert.equal(fresh.createStore(storage,'another',birth).state.profile.goal,'');assert.equal(fresh.createStore(storage,'test',{...birth,birthDate:'1991-07-20'}).state.profile.goal,'');
assert.equal(persisted.forget(),true);assert.equal(data.size,0);assert.equal(persisted.state.profile.goal,goal.goal);assert.equal(persisted.clear(),true);assert.equal(persisted.state.profile.goal,'');assert.equal(Object.keys(persisted.state.days).length,0);
assert.equal(c.createStore({getItem(){throw Error()},setItem(){throw Error()}},'fail',birth).remember(),false);
function generate(profile,date){const cycles=ctx.calculateTemporalCycles(profile.birthDate,date,{timeZone:'Australia/Melbourne',convention:'birthday'});return ctx.QMDeepDaily.build({cycles,profile,observations:{sky:ctx.QMEphemeris.sky({},date,'Australia/Melbourne'),natal:profile.birthTime?ctx.QMEphemeris.natal(profile).current:null}});}
const m=generate(birth,'2026-12-21'),p=c.synthesise(m,goal,{'2026-12-20':{tomorrow:'Try again'}});assert.ok(p.compass.priority.includes(goal.goal));assert.ok(p.compare.includes('Try again'));assert.equal(new Set(p.missions.map(x=>x.id)).size,3);assert.ok(p.evidence.some(x=>x.includes('House')));assert.notEqual(c.synthesise(generate(birth,'2026-12-22'),goal).title,p.title);
const missing=c.synthesise(generate({birthDate:'2000-01-01'},'2026-12-21'),{});assert.ok(missing.paragraphs.some(x=>x.includes('No missing chart details')));assert.equal(missing.evidence.length,4);
for(let d=1;d<=9;d++)for(let u=1;u<=9;u++){const x={...m,numbers:m.numbers.map((v,i)=>i===2?{...v,value:d}:i===5?{...v,value:u}:v)};const s=c.synthesise(x,goal);assert.ok(s.title&&s.paragraphs.every(x=>!x.includes('undefined')));}
assert.equal(c.shift('2027-01-01',-1),'2026-12-31');console.log('Companion synthesis: 81 pairings, actual astronomical model, changing date, missing details, opt-in device storage, isolated editions and date-scoped journal verified.');
