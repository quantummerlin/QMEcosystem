(()=>{'use strict';
const $=id=>document.getElementById(id), form=$('band-form'), list=$('members'), output=$('result'), status=$('status');
const labels={shared:'Shared rhythm',complement:'Complementary approach',stretch:'Different perspective',unavailable:'Not enough information'};
function node(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function sync(){[...list.children].forEach((f,i)=>{f.querySelector('legend').textContent='Member '+(i+1);f.querySelector('.remove').disabled=list.children.length<=2});$('add').disabled=list.children.length>=6;}
function add(){
 const field=node('fieldset');field.append(node('legend'));
 const chooser=node('select');chooser.setAttribute('aria-label','Load saved profile');chooser.append(new Option('Load a saved profile (optional)',''));
 const saved=QMBirthLibrary.list();saved.forEach(({profile:p},i)=>chooser.append(new Option(QMBirthLibrary.caption(p),String(i))));
 const parts={};
 for(const [key,title,type] of [['name','Nickname or name','text'],['birthDate','Birth date','date'],['birthTime','Birth time (optional)','time'],['birthPlace','Birth city (optional)','text']]){
  const label=node('label',title),input=node('input');input.type=type;input.name=key;input.required=['name','birthDate'].includes(key);
  if(key==='name'||key==='birthPlace')input.maxLength=160;
  if(key==='birthDate'){input.min='1924-01-01';input.max=readingCivilDate();}
  if(key==='birthPlace')input.setAttribute('list','places');label.append(input);parts[key]=input;field.append(label);
 }
 let zone='';chooser.addEventListener('change',()=>{if(chooser.value==='')return;const p=saved[Number(chooser.value)].profile;for(const k of Object.keys(parts))parts[k].value=p[k]||'';zone=p.birthZone||'';});
 parts.birthPlace.addEventListener('input',()=>{zone='';});field.profile=()=>({...Object.fromEntries(Object.entries(parts).map(([k,v])=>[k,v.value.trim()])),birthZone:zone});
 field.insertBefore(chooser,field.children[1]);const remove=node('button','Remove member','remove');remove.type='button';remove.addEventListener('click',()=>{field.remove();sync()});field.append(remove);list.append(field);sync();
}
function render(data){
 output.replaceChildren();output.hidden=false;output.append(node('h2','Your group’s creative chemistry'),node('p','Every role is a symbolic invitation, not an assessment of skill or talent. A real group decides its own roles.'));
 const grid=node('div',null,'roles');for(const p of data.people){const card=node('article');card.append(node('h3',p.name),node('p',p.role[0],'role'),node('p',p.western+' · '+p.animal+' · Life Path '+p.lifePath),node('p',p.role[1]));grid.append(card)}output.append(node('h3','Suggested group name: '+data.concept[0]),node('p',data.concept[1]),grid);
 const summary=node('article');summary.append(node('h3','Group dynamics'));for(const k of Object.keys(labels))summary.append(node('p',labels[k]+': '+data.counts[k]+' symbolic comparisons'));summary.append(node('p',data.prompt));output.append(summary);
 for(const pair of data.pairs){const panel=node('details');panel.append(node('summary',pair.first+' + '+pair.second));
 for(const line of pair.patterns)panel.append(node('p',line.label+': '+line.firstValue+' / '+line.secondValue+' · '+labels[line.kind]));
 panel.append(node('h4','Natal planetary contacts'));
 if(pair.contacts===null)panel.append(node('p','Enter known birth times and recognised birth cities for both people to calculate exact-time contacts.'));
 else if(!pair.contacts.length)panel.append(node('p','No selected personal-planet aspects within 3 degrees.'));
 else for(const c of pair.contacts)panel.append(node('p',c.first+' '+c.aspect+' '+c.second+' · '+c.orb.toFixed(2)+'° orb'));
 output.append(panel)}
 output.append(node('p','Astronomical angles are calculated. The roles and chemistry labels are symbolic prompts, not evidence of real-life compatibility, future success or talent.'));
 const copy=node('button','Copy anonymous group summary');copy.type='button';copy.addEventListener('click',async()=>{const message='Our K-pop Kosmic creative group · '+data.people.length+' members\n'+data.people.map(p=>p.role[0]).join(' · ')+'\n'+location.origin+location.pathname;try{await navigator.clipboard.writeText(message);status.textContent='Anonymous summary copied.'}catch{status.textContent='Copy unavailable in this browser.'}});output.append(copy);
 const download=node('button','Download anonymous group card');download.type='button';download.addEventListener('click',async()=>{
  download.disabled=true;
  try{
   const img=new Image();img.src='../art/tea-hero.webp';await img.decode();
   const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;const c=canvas.getContext('2d');c.fillStyle='#140e21';c.fillRect(0,0,1080,1350);
   c.drawImage(img,0,0,1080,608);const gradient=c.createLinearGradient(0,460,0,608);gradient.addColorStop(0,'#140e2100');gradient.addColorStop(1,'#140e21');c.fillStyle=gradient;c.fillRect(0,460,1080,148);
   c.textAlign='center';c.fillStyle='#f6c4e9';c.font='bold 32px system-ui';c.fillText('K-POP KOSMIC',540,666);c.fillStyle='#fff4fc';c.font='bold 64px system-ui';c.fillText(data.concept[0],540,750);c.fillStyle='#65f1e4';c.font='32px system-ui';c.fillText(data.people.length+' creative roles',540,808);
   c.font='bold 38px system-ui';c.fillStyle='#fff4fc';data.people.forEach((p,i)=>c.fillText(p.role[0],540,870+i*55));c.fillStyle='#e1cbe1';c.font='25px system-ui';c.fillText('Symbolic reflection · quantummerlin.com',540,1290);
   const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('No image');const url=URL.createObjectURL(blob),a=node('a');a.href=url;a.download='kpop-kosmic-group.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);status.textContent='Anonymous group card prepared.';
  }catch{status.textContent='Could not make the image in this browser.'}finally{download.disabled=false}
 });output.append(download);output.scrollIntoView({block:'start',behavior:'auto'});
}
$('add').addEventListener('click',add);form.addEventListener('submit',e=>{e.preventDefault();status.textContent='';try{render(QMBand.analyse([...list.children].map(f=>f.profile())))}catch(e){output.hidden=true;status.textContent=e.message}});form.addEventListener('input',()=>{output.hidden=true;status.textContent='';});add();add();
try{QMEphemeris.populateBirthplaces($('places'))}catch{}
})();
