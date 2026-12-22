(()=>{'use strict';
const $=id=>document.getElementById(id),form=$('hero-form'),list=$('members'),output=$('result'),status=$('status'),date=$('mission-date');
const labels={shared:'Shared rhythm',complement:'Complementary approach',stretch:'Different perspective',unavailable:'Not enough information'};
function node(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function invalidate(){output.hidden=true;status.textContent=''}
function sync(){[...list.children].forEach((f,i)=>{f.querySelector('legend').textContent='Hero '+(i+1);f.querySelector('.remove').disabled=list.children.length<=1});$('add').disabled=list.children.length>=6;form.querySelector('[type=submit]').textContent=list.children.length===1?'Reveal hero identity':'Reveal hero alliance';}
function add(){
 const field=node('fieldset');field.append(node('legend'));const chooser=node('select');chooser.setAttribute('aria-label','Load saved profile');chooser.append(new Option('Load a saved profile (optional)',''));
 const saved=QMBirthLibrary.list();saved.forEach(({profile:p},i)=>chooser.append(new Option(QMBirthLibrary.caption(p),String(i))));
 field.append(chooser);const parts={};
 for(const [key,title,type] of [['name','Nickname or name','text'],['birthDate','Birth date','date'],['birthTime','Birth time (optional)','time'],['birthPlace','Birth city (optional)','text']]){
  const label=node('label',title),input=node('input');input.type=type;input.name=key;input.required=['name','birthDate'].includes(key);
  if(key==='name'||key==='birthPlace')input.maxLength=160;
  if(key==='birthDate'){input.min='1924-01-01';input.max=readingCivilDate();}
  if(key==='birthPlace')input.setAttribute('list','places');label.append(input);parts[key]=input;field.append(label);
 }
 let zone='';chooser.addEventListener('change',()=>{if(chooser.value==='')return;const p=saved[Number(chooser.value)].profile;for(const k of Object.keys(parts))parts[k].value=p[k]||'';zone=p.birthZone||'';invalidate()});
 parts.birthPlace.addEventListener('input',()=>{zone='';});field.profile=()=>({...Object.fromEntries(Object.entries(parts).map(([k,v])=>[k,v.value.trim()])),birthZone:zone});
 const remove=node('button','Remove hero','remove');remove.type='button';remove.addEventListener('click',()=>{field.remove();sync();invalidate()});field.append(remove);list.append(field);sync();invalidate();
}
function render(data){
 output.replaceChildren();output.hidden=false;output.append(node('h2',data.team?data.team[0]:'Your hero origin'),node('p',data.team?data.team[1]:'A fictional identity inspired by your Life Path. Choose what resonates.'));
 const grid=node('div',null,'roles');for(const p of data.people){const card=node('article',null,'reveal');card.append(node('p',p.name),node('h3',p.role[0],'role'),node('p','Fictional power · '+p.role[1],'power'),node('p',p.western+' · '+p.animal+' · Life Path '+p.lifePath),node('h4','Strength to practise · '+p.role[2]),node('p',p.role[4]),node('h4','Watch for'),node('p',p.role[3]));const mission=node('div',null,'mission');mission.append(node('h4','Mission: '+p.mission[0]),node('p',data.date+' · Personal Day '+p.cycles.personalDay),node('p',p.mission[1]),node('p','Debrief: '+p.mission[2]));const done=node('label');const check=node('input');check.type='checkbox';check.style.width='auto';check.style.minHeight='20px';done.style.display='flex';done.style.alignItems='center';done.append(check,node('span','Mission complete (this session)'));mission.append(done);card.append(mission);grid.append(card)}output.append(grid);
 if(data.group){const summary=node('article');summary.append(node('h3','Alliance dynamics'));for(const k of Object.keys(labels)){let n=data.group.counts[k];summary.append(node('p',labels[k]+': '+n+' symbolic comparison'+(n===1?'':'s')))}summary.append(node('p','Agree on one shared goal and make room for everyone’s ideas.'));output.append(summary);
  for(const pair of data.group.pairs){const panel=node('details');panel.append(node('summary',pair.first+' + '+pair.second));for(const line of pair.patterns)panel.append(node('p',line.label+': '+line.firstValue+' / '+line.secondValue+' · '+labels[line.kind]));panel.append(node('h4','Natal planetary contacts'));
   if(pair.contacts===null)panel.append(node('p','Known birth times and recognised birth cities are needed for both people.'));else if(!pair.contacts.length)panel.append(node('p','No selected personal-planet aspects within 3 degrees.'));else for(const c of pair.contacts)panel.append(node('p',c.first+' '+c.aspect+' '+c.second+' · '+c.orb.toFixed(2)+'° orb'));output.append(panel)}
 }
 output.append(node('p','The fictional power is a metaphor, not a real ability. Numerical cycles and astronomical angles are calculated; interpretations are symbolic, not a measure of talent or compatibility.','note'));
 const download=node('button','Download anonymous hero poster');download.type='button';download.addEventListener('click',async()=>{download.disabled=true;try{
  const img=new Image();img.src='../art/tea-hero.webp';await img.decode();const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;const c=canvas.getContext('2d');c.fillStyle='#151318';c.fillRect(0,0,1080,1350);c.drawImage(img,0,0,1080,608);
  const g=c.createLinearGradient(0,475,0,608);g.addColorStop(0,'#15131800');g.addColorStop(1,'#151318');c.fillStyle=g;c.fillRect(0,475,1080,133);c.textAlign='center';c.fillStyle='#f2d291';c.font='bold 32px system-ui';c.fillText('THE HERO WITHIN',540,665);c.fillStyle='#fff8ed';c.font='bold 55px system-ui';c.fillText(data.team?data.team[0]:data.people[0].role[0],540,750,980);
  c.fillStyle='#9fe1d6';c.font='34px system-ui';c.fillText(data.team?data.people.length+' heroes':data.people[0].role[1],540,815,980);c.font='bold 38px system-ui';c.fillStyle='#fff8ed';if(data.team)data.people.forEach((p,i)=>c.fillText(p.role[0],540,885+i*55,980));else{c.fillText('Strength to practise',540,910);c.fillText(data.people[0].role[2],540,970,980);c.fillText('Today’s mission: '+data.people[0].mission[0],540,1070,980);}
  c.fillStyle='#c9c1b5';c.font='25px system-ui';c.fillText('Fictional archetype · quantummerlin.com',540,1290);const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('No image');const url=URL.createObjectURL(blob),a=node('a');a.href=url;a.download='hero-within-poster.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);status.textContent='Anonymous hero poster prepared.';
 }catch{status.textContent='Could not make the poster in this browser.'}finally{download.disabled=false}});output.append(download);output.scrollIntoView({block:'start',behavior:'auto'});
}
date.value=readingCivilDate();$('today').addEventListener('click',()=>{date.value=readingCivilDate();invalidate()});$('add').addEventListener('click',add);form.addEventListener('input',invalidate);form.addEventListener('submit',e=>{e.preventDefault();status.textContent='';try{render(QMHero.analyse([...list.children].map(f=>f.profile()),date.value))}catch(e){output.hidden=true;status.textContent=e.message}});add();try{QMEphemeris.populateBirthplaces($('places'))}catch{}
})();
