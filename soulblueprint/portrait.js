// The full reading uses the same calculated placements and birthday cycles as its chapters.
// Never use a chart to infer an event, a diagnosis or a private circumstance.
window.QMPortrait=(()=>{
const bodies='Sun Moon Mercury Venus Mars Jupiter Saturn Uranus Neptune Pluto'.split(' ');
const signs='Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces'.split(' ');
const elements=['Fire','Earth','Air','Water'];
const periods=['first','second','third','fourth'];
const themes=['','starting something','working together','sharing ideas','making a plan','trying another way','caring for others','looking more closely','setting limits','finishing something useful'];
Object.assign(themes,{11:'putting a hunch into words',22:'building something others can use',33:'teaching with patience'});
const acts=['','make a first attempt before asking for advice','ask the other person what would help','show someone a rough draft','write down the steps so someone else can follow them','try a second approach before you settle on one','offer help and agree on where it ends','check one assumption against an example','decide how much time you can give','pass on something you have learned'];
Object.assign(acts,{11:'write down a hunch and check it against what you know',22:'turn a good idea into a small working example',33:'let someone practise while you stay nearby'});
const practices=['Choose the skill that would help most this week. A zero leaves that choice open.','Make one choice without waiting for a vote.','Say what you prefer before you agree.','Put an awkward thought into one clear sentence.','Give a recurring task a regular place in your week.','Try one change you can undo.','Ask before you take over.','Check a fact before drawing a conclusion.','Set a limit before committing your time.'];
const style=[
 ['taking the first step','Try the smallest part you can start alone.'],
 ['staying with something until it works','Look for a step you keep repeating. Is it still improving the result?'],
 ['seeing another side','Explain the same idea two ways and see which one lands.'],
 ['making things feel familiar','Ask what would make a change feel easier at home.'],
 ['letting your work be seen','Show someone a part of the work you enjoyed making.'],
 ['spotting small details','Pick the one correction that would help the next person most.'],
 ['finding a fair arrangement','Say what you need before looking for a compromise.'],
 ['getting to the heart of a question','Ask the question you keep talking around.'],
 ['exploring a bigger idea','Find a place to test what you have been learning.'],
 ['working towards a longer goal','Choose a point where you will stop and review the plan.'],
 ['questioning an old rule','Ask who the rule helps and when it gets in the way.'],
 ['imagining how something might feel','Describe the feeling you want someone to leave with.']
];
const areas=['','how you introduce yourself','what your time is worth','everyday conversations','home and family','play and creativity','daily routines','close partnerships','shared commitments','learning and teaching','the work people know you for','groups and friends','time alone'];
const topics=['what matters to you','what helps you feel settled','how you explain ideas','what you enjoy','where you put your effort','what you want to learn','what you have agreed to do','what you would change','what you imagine','what you are ready to leave behind'];
const esc=x=>String(x).replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const para=x=>'<p>'+esc(x)+'</p>';
const sentence=x=>x.charAt(0).toUpperCase()+x.slice(1)+'.';
function model(r){
 const a=r.astrology,n=r.numerology,t=r.temporal;
 const exact=!!a.natalTiming?.exact;
 const all=bodies.map(body=>{
  const key=body.toLowerCase(),p=a[key+'Sign'],i=signs.indexOf(p?.name);
  if(i<0||!Number.isFinite(p.longitude))return null;
  return {body,sign:p.name,degree:p.longitude%30,element:elements[i%4],house:exact?a.planetHouses?.[key]:null};
 }).filter(Boolean);
 const group=k=>[...new Set(all.map(x=>x[k]).filter(Boolean))].map(v=>({v,items:all.filter(x=>x[k]===v)})).sort((x,y)=>y.items.length-x.items.length);
 const cluster=group('sign')[0],house=group('house')[0];
 const closest=exact?[...(a.aspects||[])].filter(x=>Number.isFinite(x.orb)&&Number.isFinite(x.angle)).sort((x,y)=>x.orb-y.orb)[0]:null;
 const sun=style[signs.indexOf(a.sunSign?.name)],moon=style[signs.indexOf(a.moonSign?.name)];
 const list=items=>new Intl.ListFormat('en-AU').format(items.map(x=>x.body));
 const opening=cluster?.items.length>=3?
 cluster.items.length+' of the '+all.length+' positions '+(exact?'in your birth chart':'estimated for your birth date')+' fall in '+cluster.v+'. These are '+list(cluster.items)+'. In astrology, this sign is associated with '+style[signs.indexOf(cluster.v)][0]+'.':
 'Your Sun sign, '+a.sunSign.name+', is often linked with '+sun[0]+'. '+(exact?'Your Moon in '+a.moonSign.name+' adds a question about '+moon[0]+'.':'The Moon sign is an estimate.');
 const decision=house?.items.length>=3&&areas[house.v]?'House '+house.v+' contains '+list(house.items)+'. This part of the chart represents '+areas[house.v]+'. Think of a recent choice about '+areas[house.v]+'.':'Think of a recent decision you are still weighing up.';
 const action=(cluster?.items.length>=3?style[signs.indexOf(cluster.v)]:sun)[1];
 const path='Life Path '+n.lifePath+' comes from your birth date. Its theme is '+themes[n.lifePath]+'.';
 const vowels=(r.input.name||'').toUpperCase().replace(/[^AEIOU]/g,'');
 const name=vowels&&themes[n.soulUrge]?'The vowels in the name you entered give a Soul Urge of '+n.soulUrge+'. '+(n.lifePath===n.soulUrge?'That repeats the theme of '+themes[n.lifePath]+'.':'This adds a second theme, '+themes[n.soulUrge]+'.'):'';
 const next='One way to explore this is to '+acts[n.lifePath]+'.';
 const stage='At age '+t.age+', the suggested theme is '+themes[t.activePinnacle]+'. '+practices[t.activeChallenge];
 const year='Your Personal Year '+t.personalYear+' runs from '+t.cycleStart+' through '+t.cycleEnd+'. Its theme is '+themes[t.personalYear]+'. '+sentence(acts[t.personalYear]);
 return {all,exact,cluster,house,closest,opening,decision,action,path,name,next,stage,year,vowels};
}
function angle(x){
 if(!x)return '';
 const meaning=x.planet1==='Mercury'&&x.planet2==='Venus'&&x.aspect==='Conjunction'?
 'Mercury represents words and Venus represents taste. Think of something you often explain. Could a sketch or a well chosen example make it easier for someone to understand?':
 'Imagine a choice involving '+topics[bodies.indexOf(x.planet1)]+' and '+topics[bodies.indexOf(x.planet2)]+'. '+(x.nature==='challenging'?'Where might those needs compete? Which one needs attention first?':'When has one made the other easier?');
 return '<h3>'+esc(x.planet1+' and '+x.planet2)+'</h3>'+para(meaning)+'<details><summary>Why these two?</summary>'+para('Of the major angles found from the Sun through Saturn, this pair is closest to an exact match. Their separation is '+x.angle.toFixed(2)+'°. That is '+x.orb.toFixed(2)+'° from an exact '+x.aspect.toLowerCase()+'. A closer angle does not measure how strongly you feel something.')+'</details>';
}
function bars(m,mode='element'){
 const labels=mode==='element'?elements:['Cardinal','Fixed','Mutable'];
 const groups=labels.map((label,i)=>m.all.filter(p=>mode==='element'?p.element===label:signs.indexOf(p.sign)%3===i));
 return groups.map((g,i)=>'<div class="qm-count"><span>'+labels[i]+'</span><span class="qm-track" aria-hidden="true"><i style="width:'+100*g.length/m.all.length+'%"></i></span><b>'+g.length+'</b></div>'+(g.length?'<small>'+g.map(p=>p.body).join(' · ')+'</small>':'')).join('');
}
function graph(m){
 if(m.all.length!==10)return para('A complete set of sky positions is unavailable for this reading.');
 return '<div class="qm-map"><h3>Where your ten positions fall</h3>'+para((m.exact?'At birth':'Estimated from your birth date')+' · Each bar counts the Sun, Moon and planets in signs of that element. These are counts, not personality scores.')+bars(m)+'<details><summary>See all ten positions</summary>'+m.all.map(p=>'<div class="qm-position"><b>'+p.body+'</b><span>'+p.sign+' '+p.degree.toFixed(2)+'°</span></div>').join('')+'</details></div>';
}
function timeline(r,m){
 const n=r.numerology,t=r.temporal;
 return '<div class="qm-map"><h3>Your four life stages</h3>'+para('In numerology, a Pinnacle gives each stage a theme. A Challenge suggests a skill to practise.')+'<ol class="qm-stages">'+periods.map(k=>'<li '+(k===t.activePeriod?'aria-current="step"':'')+'><strong>'+(k===t.activePeriod?'Now · ':'')+esc(n.pinnacles.ages[k])+'</strong><span>'+esc(themes[n.pinnacles[k]])+'</span><small>Pinnacle '+n.pinnacles[k]+' · Challenge '+n.challenges[k]+'</small></li>').join('')+'</ol>'+para(m.stage)+'<details><summary>My birthday cycle</summary>'+para(m.year)+para(t.calculation.formula)+'</details></div>';
}
function integration(r){
 const m=model(r),n=r.numerology;
 return '<div class="qm-map">'+para(m.path)+para(m.name)+para(m.next)+(m.vowels?'<details><summary>How the name changes this reading</summary>'+para('The vowels we counted are '+m.vowels.split('').join(' · ')+'. A, E, I, O and U count here. Y counts as a consonant. The name as entered gives Expression '+n.expression+' from all the letters and Personality '+n.personality+' from the consonants. Changing the spelling can change these numbers.')+'</details>':'')+'</div>';
}
function signature(r){
 const m=model(r);
 return m.all.length!==10?para('A complete chart is unavailable.'):'<div class="qm-map">'+para('The same ten positions can be grouped by how each sign traditionally approaches change. Cardinal means starting, fixed means staying with it and mutable means adapting.')+bars(m,'modality')+para('Think of a plan you changed recently. Was it harder to get started, keep going or try another way?')+'</div>';
}
function choices(r){
 const m=model(r),n=r.numerology,a=r.astrology;
 const sign=body=>style[signs.indexOf(a[body+'Sign']?.name)];
 const at=(body,label)=>label+' in '+a[body+'Sign'].name;
 return [
 ['Your birthday cycle','Personal Year '+n.personalYear,m.year],
 ['Work and purpose','Life Path '+n.lifePath,m.path+' Before changing roles, '+acts[n.lifePath]+'. What part of that experience would you want in a new role?'],
 ['Close relationships',at('venus','Venus'),'Venus represents affection. '+sign('venus')[1]+' Think about the last time someone made you feel appreciated. What did they actually do?'],
 ['An idea worth testing',at('mars','Mars'),'Mars represents how you get moving. '+sign('mars')[1]+' What could you try with the time and materials you already have?'],
 ['Where you feel at home',at('moon',m.exact?'Moon':'Estimated Moon'),'The Moon is a symbol of comfort. Think about '+sign('moon')[0]+'. If you were choosing a home, what would make that easier on an ordinary Tuesday?'],
 ['A change of direction','Pinnacle '+r.temporal.activePinnacle,m.stage+' Think of the last change you chose for yourself. Which part would you do differently now?'],
 ['Time and resources',at('saturn','Saturn'),'Saturn represents commitments. '+sign('saturn')[1]+' Before you agree to a new expense, what other use for that money would you give up?'],
 ['Knowing when to pause','Personal Year '+n.personalYear,'When you focus on '+themes[n.personalYear]+', what tends to take longer than you expected? Pick a stopping point before you start.']
 ];
}
function lines(scope){
 const split=/(?<=[.!?])\s+(?=[A-Z“‘])/g;
 for(const p of scope.querySelectorAll('p')){
  if(p.closest('svg,button,pre,code,.calc-note'))continue;
  const walker=document.createTreeWalker(p,4),nodes=[];
  while(walker.nextNode())nodes.push(walker.currentNode);
  for(const node of nodes){
   const parts=node.data.split(split);
   if(parts.length<2)continue;
   const frag=document.createDocumentFragment();
   parts.forEach((part,i)=>{
    if(i)frag.append(/(?:\b(?:Mr|Ms|Mrs|Dr|St|Prof)|\b[A-Z])\.$/.test(parts[i-1])?' ':document.createElement('br'));
    frag.append(part);
   });
   node.replaceWith(frag);
  }
 }
}
function render(r){
 const m=model(r),a=r.astrology;
 document.getElementById('qm-portrait').innerHTML=para(m.opening)+para(m.decision)+para(m.action)+graph(m)+angle(m.closest)+integration(r)+timeline(r,m);
 const letter=document.querySelector('#openingLetterBody p');
 if(letter)letter.textContent='As you read, look for a time when '+themes[r.numerology.lifePath]+' helped you. Can you remember a time when a different approach worked better?';
 for(const key of ['sun','moon','rising','life-path']){
  const card=document.querySelector('#readingsContainer [data-highlight="'+key+'"] .reading-content');
  if(!card)continue;
  const p=document.createElement('p'),z=a[key+'Sign'];
  if(key==='life-path')p.textContent='Your Life Path points to '+themes[r.numerology.lifePath]+'. Your current Pinnacle points to '+themes[r.temporal.activePinnacle]+'. '+(r.numerology.lifePath===r.temporal.activePinnacle?'Where has this theme come up more than once?':'Where could you make room for both this week?');
  else {
   const entry=style[signs.indexOf(z?.name)];
   if(!entry)continue;
   const subject={sun:'what matters to you',moon:'what helps you feel settled',rising:'how you approach something new'}[key];
   const question={sun:'When has that helped you make a difficult choice?',moon:'When you have had a hard day, does that help or would you prefer a break from it?',rising:'Ask a friend whether they noticed this when you first met.'};
   p.textContent='Think about '+subject+'. '+z.name+' brings up the idea of '+entry[0]+'. '+question[key];
  }
  p.className='qm-application';
  card.prepend(p);
 }
 // Tie the long-form house and life-stage chapters to the same inputs as the overview.
 for(const card of document.querySelectorAll('#readingsContainer .reading-card')){
  const value=card.querySelector('.result-value')?.textContent.trim()||'';
  const title=card.querySelector('.reading-card-info h3')?.textContent.trim()||'';
  const content=card.querySelector('.reading-content');
  if(!content)continue;
  const planet=value.match(/^(Sun|Moon|Mercury|Venus|Mars|Jupiter|Saturn) in House (\d+)$/i);
  const period=title.match(/^(First|Second|Third|Fourth) Pinnacle/i);
  let idea='';
  if(planet&&m.exact){
   const item=m.all.find(p=>p.body.toLowerCase()===planet[1].toLowerCase());
   if(item&&item.house===Number(planet[2]))idea=item.body+' in '+item.sign+' links '+topics[bodies.indexOf(item.body)]+' with '+areas[item.house]+'. '+style[signs.indexOf(item.sign)][1];
  }else if(period){
   const k=period[1].toLowerCase();
   const where=periods.indexOf(k)-periods.indexOf(r.temporal.activePeriod);
   idea=(where<0?'Looking back, when did you have a chance to ':where>0?'Looking ahead, when might you want to ':'Where could you ')+acts[r.numerology.pinnacles[k]]+'? '+practices[r.numerology.challenges[k]];
  }
  if(idea){const p=document.createElement('p');p.className='qm-application';p.textContent=idea;content.prepend(p)}
 }
 for(const id of ['readingHighlights','openingLetterBody','readingsContainer','readingClosing']){
  const root=document.getElementById(id);if(root)lines(root);
 }
}
return {model,render,graph,signature,choices,integration,timeline,angle};
})();
