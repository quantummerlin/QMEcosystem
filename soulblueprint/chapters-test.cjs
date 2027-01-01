const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const env={Intl,console,Date};env.window=env;vm.createContext(env);
for(const file of ['calculations','vendor/astronomy.browser.min','ephemeris','life-pattern-readings','advanced-readings','chapters'])vm.runInContext(fs.readFileSync(__dirname+'/'+file+'.js','utf8'),env,{filename:file});
const lib=env.LIFE_PATTERN_SYSTEMS;
function check(name, birthDate, time='13:30',targetDate='2027-01-01'){
 const r=env.calculateAllReadings({name,birthDate,birthTime:time,birthPlace:time?'Abu Dhabi, UAE':'',birthZone:time?'Asia/Dubai':''},{targetDate,timeZone:'Australia/Melbourne'});
 const sections=env.QMChapters.build(r,lib);
 const loc=lib.calculateLocationStrategy(r),oldName=lib.calculateNameAnalysis(name),bio=lib.calculateBiologicalTiming(r),cog=lib.calculateCognitiveTendencies(r);
 const expected=[5+Number(!!cog.synthesis),oldName?3+Number(!!oldName.firstVowel.letter)+Number(!!oldName.synthesis):0,Number(!!bio.currentPhase)+Number(!!bio.saturnReturn.reading),loc.hasMC?Object.values(loc.zones).filter(z=>z.data).length+[loc.driveAlignment,loc.rootAlignment,loc.powerAlignment].filter(Boolean).length:0].filter(Boolean);
 assert.deepEqual(Array.from(sections,s=>s.rows.length),expected);
 const sentences=sections[0].rows.flatMap(row=>row[2].split(/(?<=[.!?])\s+/)).filter(line=>line.length>25);
 assert.equal(new Set(sentences).size,sentences.length);
 const text=JSON.stringify(sections);
 assert.doesNotMatch(text,/NaN|undefined|\/100|Peak Performance|<script|Very Strong|\[object Object\]/);
 assert.equal(text,JSON.stringify(env.QMChapters.build(r,lib)));
 if(!time)assert.ok(!sections.some(s=>s.id==='location-strategy'));
 return sections;
}
for(let i=0;i<45;i++)check(['Alex Brown','Yvonne Lee','Rhys','A','Li Wei','<script>','李明','Ana María'][i%8],new Date(Date.UTC(1970+i,i%12,i%28+1)).toISOString().slice(0,10),i%2?'':'13:30');
const a=check('Alex Brown','1981-05-03'),b=check('Jamie Lee','1981-05-03');
assert.notDeepEqual(a[1],b[1]);assert.deepEqual(a[0],b[0]);assert.deepEqual(a[3],b[3]);
assert.match(JSON.stringify(check('Alex Brown','1981-05-03','13:30','2027-05-03')),/0 days passed · 366 days/);
assert.match(JSON.stringify(check('Alex Brown','2000-02-29','13:30','2027-02-28')),/0 days passed · 366 days/);
console.log('Chapters passed',a.map(x=>x.rows.length));
const y=check('Rhys','1994-11-09');
assert.match(JSON.stringify(y[1]),/counts Y as a consonant/);
assert.doesNotMatch(JSON.stringify(y[1]),/First vowel of the first name · Y/);
assert.equal((a[1].rows.find(row=>row[0]==='Your name in numbers')[2].match(/<meter /g)||[]).length,3);
assert.notDeepEqual(a[0],check('Alex Brown','1994-11-09')[0]);
assert.match(JSON.stringify(check('Alex Brown','1981-05-03','13:30','2027-05-02')),/1 day until/);
const api=env.QMChapters,seen=new Set();
let ties=0;
for(let i=0;i<90;i++){
 const birthDate=new Date(Date.UTC(1940+i%65,i%12,(i*11)%28+1)).toISOString().slice(0,10);
 const full=i%3!==0;
 const input={name:['Alex Brown','Sam Carter','Rhys','李明','Al Lee'][i%5],birthDate,birthTime:full?'13:30':'',birthPlace:full?'Abu Dhabi, UAE':'',birthZone:full?'Asia/Dubai':''};
 const r=env.calculateAllReadings(input,{targetDate:'2027-01-01',timeZone:'Australia/Melbourne'});
 const a=r.astrology,original=JSON.stringify(r);
 const links=api.synthesis(r),roles=api.archetypes(r,lib),rel=api.relationships(r);
 assert.equal(links.rows.length,6);
 assert.equal(roles.rows.length,2);
 const text=JSON.stringify([links,roles,rel]);
 assert.doesNotMatch(text,/undefined|NaN|\[object Object\]|soulmate|% compatible|who you attract/i);
 assert.equal(original,JSON.stringify(r));
 assert.equal(text,JSON.stringify([api.synthesis(r),api.archetypes(r,lib),api.relationships(r)]));
 assert.match(rel.love[1],new RegExp(a.venusSign.name+' · Mars in '+a.marsSign.name));
 assert.ok(env.analyzeIdealPartner(r)?.sections.length);
 if(a.loveBlueprint)assert.equal(env.analyzeRelationshipStyle(r).sections.length,2);
 if(!full){assert.doesNotMatch(text,/Midheaven|Descendant in|Rising in|° apart/);assert.match(rel.partner[2],/estimates/)}
 if(r.numerology.destiny){
  const score=lib.calculateArchetypalRole({...r,astrology:{...a,northNodeSign:a.northNode}});
  assert.equal(roles.rows[0][0],score.reading.title);
  assert.equal(roles.rows[1][0],score.secondaryReading.title);
  if(score.scores[score.primary]===score.scores[score.secondary]){ties++;assert.match(roles.rows[0][2],/tied/)}
 }
 for(const row of roles.rows){seen.add(row[0]);assert.match(row[2],/<li[ >]/)}
}
assert.equal(seen.size,6);assert.ok(ties>0);
console.log('90 synthesis profiles, six roles, ties:',ties);
const profile={name:'Alex Brown',birthDate:'1981-05-03',birthTime:'13:30',birthPlace:'Abu Dhabi, UAE',birthZone:'Asia/Dubai'};
const getReading=patch=>env.calculateAllReadings({...profile,...patch},{targetDate:'2027-01-01',timeZone:'Australia/Melbourne'});
const benchmark=getReading({}),renamed=getReading({name:'Sam Carter'});
assert.match(api.synthesis(benchmark).rows[5][2],/0\.04° apart/);
assert.match(api.synthesis(benchmark).rows[0][1],/Gemini.*Life Path 9/);
assert.notDeepEqual(api.synthesis(benchmark).rows[5],api.synthesis(renamed).rows[5]);
assert.deepEqual(api.synthesis(benchmark).rows[0],api.synthesis(renamed).rows[0]);
assert.notDeepEqual(api.relationships(benchmark).love,api.relationships({...benchmark,astrology:{...benchmark.astrology,marsSign:{name:'Virgo'}}}).love);
assert.notDeepEqual(api.relationships(benchmark).partner,api.relationships({...benchmark,astrology:{...benchmark.astrology,venusSign:{name:'Cancer'}}}).partner);
console.log('Isolated name, Venus, Mars and birth-chart benchmark passed');
const bodies=['Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
const angles=new Set();
for(let i=0;i<48;i++){
 const result=getReading({birthDate:new Date(Date.UTC(1960+i,i%12,1+i%27)).toISOString().slice(0,10),birthTime:i%3?'13:30':''});
 for(const body of bodies){
  const card=api.planet(result,body),html=card[3];
  assert.deepEqual(card,api.planet(result,body));
  assert.doesNotMatch(html,/NaN|undefined|\[object/);
  if(!result.astrology.natalTiming?.exact){assert.doesNotMatch(html,/svg|°/);assert.match(card[1],/Estimated/)}
  else{
   const lon=b=>result.astrology[b.toLowerCase()+'Sign'].longitude;
   const distances=['Sun','Moon','Mercury','Venus','Mars'].filter(b=>b!==body).map(b=>{
    const delta=Math.abs(lon(b)-lon(body)),angle=Math.min(delta,360-delta);
    return {b,angle,orb:Math.min(...[0,60,90,120,180].map(v=>Math.abs(v-angle)))}
   }).sort((l,r)=>l.orb-r.orb);
   const best=distances[0];
   if(best.orb>8)assert.doesNotMatch(html,/svg/);
   else{
    assert.ok(html.includes(best.angle.toFixed(2)+'° apart'));
    assert.ok(html.includes('rotate('+lon(best.b)+' 120 120)'));
    angles.add(html.match(/· (\w+) · [\d.]+° apart/)[1]);
   }
  }
 }
}
assert.equal(angles.size,5);
assert.match(api.planet(benchmark,'Mercury')[3],/0\.04° apart/);
assert.equal(new Set(bodies.map(b=>api.planet(benchmark,b)[3].split('<strong>')[1].split('</strong>')[0])).size,8);
console.log('384 planet cards, five aspect types, unknown times and benchmark passed');
