const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const base=path.resolve(__dirname,'..');
const file=f=>fs.readFileSync(path.join(base,f),'utf8');
const ctx=vm.createContext({console,Date,Intl,Math});ctx.globalThis=ctx;ctx.window=ctx;
const load=f=>vm.runInContext(file(f),ctx,{filename:f});
for(const f of ['vendor/astronomy.browser.min.js','ephemeris.js','calculations.js','connections/engine.js','config.js','editions/tea-reference.js','edition.js'])load(f);
const e=ctx.WhiteLabelEdition;
const profile={name:'Avery Vale',birthDate:'2000-05-04',birthTime:'14:15',birthPlace:'Melbourne, Australia',birthZone:'Australia/Melbourne'};
const cases=[profile,{...profile,name:'Morgan',birthDate:'1990-08-02',birthTime:null,birthPlace:null,birthZone:null},{...profile,name:'Example',birthDate:'1981-05-03',birthTime:'13:30',birthPlace:'Abu Dhabi, UAE',birthZone:'Asia/Dubai'}];
for(const p of cases){
 const r=ctx.calculateAllReadings(p,{targetDate:'2026-12-19',convention:'birthday'});assert.ok(r.astrology.sunSign.name);assert.ok(r.numerology.personalDay);assert.equal(e.recommend(r).length,4);assert.ok(e.recommend(r,true).every(x=>!x.tea.caffeine));assert.equal(e.recommend(r)[3].tea.caffeine,false);
 console.log(p.name,r.astrology.sunSign.name,r.numerology.lifePath,r.numerology.personalDay,e.recommend(r).map(x=>x.tea.name).join(' / '));
}
assert.equal(e.recommend(ctx.calculateAllReadings(profile,{targetDate:'2026-12-19'}))[0].tea.name,'Melbourne Breakfast');
let checks=0;
for(const name of Object.keys(e.edition.signs))for(const n of Object.keys(e.edition.numbers)){
 const r={astrology:{sunSign:{name},moonSign:{name}},numerology:{lifePath:+n,personalDay:+n}};
 for(const family of ['any','malty','floral','spiced','fresh'])for(const caffeineFree of [false,true]){
  const matches=e.recommend(r,{family,caffeineFree});assert.equal(matches.length,4);
  assert.ok(matches.every(m=>m.tea&&m.why&&m.prompt&&m.tea.brew));
  if(family!=='any')assert.ok(matches.every(m=>m.tea.family===family));
  if(caffeineFree)assert.ok(matches.every(m=>!m.tea.caffeine));
  assert.equal(matches[3].tea.caffeine,false);checks++;
 }
}
for(let personalDay=1;personalDay<=9;personalDay++)assert.equal(e.recommendDaily({personalDay},true).tea.caffeine,false);
const first=ctx.QMConnections.describeProfile(profile);
const second=ctx.QMConnections.describeProfile(cases[1]);
assert.equal(e.recommendPair(first,second).length,2);
assert.ok(e.recommendPair(first,second,true).every(m=>!m.tea.caffeine));
assert.match(e.recommendPair({name:'A',western:'Aries or Taurus',signs:['Aries','Taurus'],lifePath:4},second)[0].why,/Sun sign is uncertain/);
for(const tea of Object.values(e.catalogue))assert.match(tea.source,/^https:\/\/www\.t2tea\.com\/products\//);
// A hypothetical partner swaps the catalogue names and branding without editing core or adapter.
const mock=structuredClone(e.edition);mock.name='Example Partner';mock.catalogueName='Example';Object.values(mock.catalogue).forEach((p,i)=>{p.name='Sample Blend '+(i+1);p.source=null;});
ctx.QM_EDITION=mock;load('edition.js');
assert.equal(ctx.WhiteLabelEdition.edition.name,'Example Partner');
assert.ok(ctx.WhiteLabelEdition.recommend(ctx.calculateAllReadings(profile,{targetDate:'2026-12-19'})).every(x=>x.tea.name.startsWith('Sample Blend')));
console.log('Passed 3 actual profiles, '+checks+' preference combinations, 9 daily cases, pair and boundary cases, catalogue/config swap.');
