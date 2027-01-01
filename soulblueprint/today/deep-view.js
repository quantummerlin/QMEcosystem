(function(root){
'use strict';
const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text!=null)node.textContent=String(text);if(cls)node.className=cls;return node};
const append=(parent,...nodes)=>{parent.append(...nodes);return parent};
const p=t=>el('p',t,'deep-prose');
const mkSection=(heading,sub)=>{const s=el('section',null,'qm-ornate-panel deep-section');s.append(el('h2',heading));if(sub)s.append(p(sub));return s};
const list=(rows)=>{const l=el('div',null,'deep-rows');for(const row of rows)l.append(append(el('div',null,'deep-row'),el('strong',row[0]),el('span',row[1])));return l};
const title=(s,t)=>s.append(el('h3',t));
const prettyTime=(iso,zone)=>new Intl.DateTimeFormat('en-AU',{timeZone:zone,hour:'numeric',minute:'2-digit',timeZoneName:'short'}).format(new Date(iso));
const houseNames=['Identity','Resources','Communication','Home','Creativity','Routines','Relationships','Trust','Knowledge','Direction','Community','Rest'];
const safeStorage=()=>{try{return root.localStorage}catch{return null}};
const getEdition=()=>location.pathname.split('/').filter(Boolean)[0]||'soulblueprint';
function render(container,model,profile){
 const edition=getEdition(),store=QMCompanion.createStore(safeStorage(),edition,profile), context=store.state.profile, synthesis=QMCompanion.synthesise(model,context,store.state.days);
 let day=QMCompanion.normaliseDay(store.state.days[model.date]);
 container.replaceChildren();
 const overview=mkSection('Your integrated daily reading');
 overview.append(el('h3',synthesis.title,'deep-headline'),p(model.archetype));
 for(const paragraph of synthesis.paragraphs)overview.append(p(paragraph));
 const why=el('details',null,'deep-evidence');why.append(el('summary','What shaped this reading?'),list(synthesis.evidence.map(x=>['Calculated input',x])));overview.append(why);
 const cycles=el('div',null,'deep-metrics');for(const [label,n,theme] of [['Personal Year',model.numbers[0].value,model.yearTheme],['Personal Month',model.numbers[1].value,model.monthTheme],['Personal Day',model.numbers[2].value,model.dayTheme],['Universal Day',model.numbers[5].value,model.universalTheme]])cycles.append(append(el('div',null,'deep-metric'),el('strong',n),el('span',label),el('small',theme)));overview.append(cycles);
 const personal=mkSection('Your numerical blueprint','Birthday-to-birthday numerology. These are symbolic interpretations of calculated numbers.');
 personal.append(list(model.numbers.map(n=>[n.cycle+' · '+n.value,n.calculation])),p(model.pattern),p(model.daysToNextYear+' days until your next Personal Year begins.'));
 const celestial=mkSection('Your celestial landscape');
 if(model.sky){celestial.append(p(model.sky.phase+' Moon in '+model.sky.moonSign+(model.sky.illumination!==null?' · '+model.sky.illumination+'% illuminated':'')+'. Positions sampled at '+prettyTime(model.sky.timestamp,model.zone)+'.'),
 list(model.positions.map(x=>[x.body,x.sign+' '+x.degree])));
 if(model.sky.illumination!==null){const lit=el('div',null,'deep-lunar-meter'),bar=el('div',null,'deep-lunar-track'),fill=el('div',null,'deep-lunar-fill');fill.style.width=model.sky.illumination+'%';bar.append(fill);bar.setAttribute('role','meter');bar.setAttribute('aria-label','Calculated illuminated lunar fraction at noon');bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.setAttribute('aria-valuenow',String(model.sky.illumination));lit.append(el('strong',model.sky.illumination+'% lunar illumination at noon'),bar);celestial.append(lit);}
 if(model.sky.eveningIllumination!==undefined)celestial.append(p('At 11 pm local time, the calculated lunar illumination is '+model.sky.eveningIllumination+'%. This is not a visibility or weather forecast.'));
 if(model.events.length){title(celestial,'Celestial events today and ahead');celestial.append(list(model.events.map(x=>[x.label,new Intl.DateTimeFormat('en-AU',{timeZone:model.zone,weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit',timeZoneName:'short'}).format(new Date(x.timestamp))])));}
 }
 else celestial.append(p('Sky data unavailable for this date.'));
 const activation=mkSection('Personal planetary activations');
 if(model.contacts.length){title(activation,'Moon crossing your natal placements');activation.append(p('Estimated local times of exact geocentric longitude conjunctions during this civil day. Not times of predicted events.'),list(model.contacts.map(x=>[prettyTime(x.timestamp,model.zone)+' · natal '+x.body,x.sign+' '+x.degree+' · '+x.meaning])));}
 else activation.append(p(!model.natalAvailable?'Add valid birth time and time zone details to calculate personal lunar contacts.':model.limits.some(x=>x.includes('Lunar contact times unavailable'))?'Lunar contact times could not be calculated for this local date.':'No exact natal lunar conjunctions were found during this local day.'));
 if(model.aspects.length){title(activation,'Closest planet-to-planet aspects at local noon');for(const a of model.aspects){const block=el('article',null,'deep-activation');block.append(el('strong',a.transiting+' '+a.aspect+' natal '+a.natal),el('small',a.orb.toFixed(2)+'° orb'),p(a.reflection));activation.append(block);}}
 else activation.append(p(model.natalAvailable?'No displayed major natal aspects within 2° at local noon.':'Natal aspects unavailable without valid birth details.'));
 const house=mkSection('Your personal house activations');
 if(model.houses.length){house.append(p('Tropical zodiac · Whole Sign houses · '+model.ascendant+' rising. Planet positions at local noon.'));const map=el('div',null,'deep-house-grid'),detail=el('p',null,'deep-house-detail');map.setAttribute('role','group');map.setAttribute('aria-label','Explore the twelve Whole Sign houses');detail.setAttribute('aria-live','polite');
 const buttons=[];function show(h){for(const b of buttons)b.setAttribute('aria-pressed',String(Number(b.dataset.house)===h));const item=model.houses.find(x=>x.house===h);detail.textContent='House '+h+' · '+houseNames[h-1]+': '+(item?item.planets.join(', ')+'. '+item.reflection:'No displayed planet occupies this house at local noon.');}
 for(let h=1;h<=12;h++){const b=el('button',null,'deep-house-cell');b.type='button';b.dataset.house=h;const found=model.houses.find(x=>x.house===h);b.classList.toggle('is-active-house',!!found);b.append(el('strong',h),el('span',houseNames[h-1]),el('small',found?found.planets.length+' '+(found.planets.length===1?'planet':'planets'):'0 planets'));b.addEventListener('click',()=>show(h));buttons.push(b);map.append(b);}house.append(map,detail);show(model.houses[0].house);
 for(const a of model.houses){const row=el('article',null,'deep-activation');row.append(el('strong','House '+a.house+' · '+a.title),el('small',a.planets.join(', ')),p(a.reflection));house.append(row);}}
 else house.append(p('Add a recognised birthplace and valid birth time to calculate your houses. No house placements have been assumed.'));
 const practice=mkSection('Your decision compass','Use these questions alongside evidence and your circumstances, not as predictions.');
 const compass=synthesis.compass;
 for(const [heading,body] of [['What to watch for',compass.watch],...(context.constraint==='none'?[['A practical boundary',compass.limit]]:[['Before deciding',compass.check]])]){title(practice,heading);practice.append(p(body));}
 const life=el('details',null,'qm-ornate-panel deep-section');life.id='deep-life-profile';life.open=!context.goal;life.append(el('summary','Your private life profile'),p('Optional. Choose what you want the reading to consider. The app only uses details you enter here.'));
 const editor=el('div',null,'deep-profile-fields');
 function selectField(id,label,options,value){const l=el('label',label);l.htmlFor=id;const select=el('select');select.id=id;for(const [k,t] of Object.entries(options)){const opt=el('option',t);opt.value=k;select.append(opt)}select.value=value;editor.append(l,select);return select}
 function inputField(id,label,placeholder,value){const l=el('label',label);l.htmlFor=id;const input=el('input');input.type='text';input.id=id;input.maxLength=160;input.placeholder=placeholder;input.value=value;editor.append(l,input);return input}
 const focus=selectField('deep-context-focus','Area of interest',QMCompanion.areas,context.focus);
 const goal=inputField('deep-context-goal','Current priority or project','e.g. prepare for a holiday',context.goal);
 const responsibility=inputField('deep-responsibility','A responsibility you want to account for','e.g. work or caring for family',context.responsibility);
 const interest=inputField('deep-interest','An interest or activity you enjoy','e.g. painting or reading',context.interest);
 const constraint=selectField('deep-context-constraint','What would make the day more manageable?',QMCompanion.constraints,context.constraint);
 const status=el('p',null,'deep-local-status');status.setAttribute('role','status');
 const rememberLabel=el('label',null,'deep-mission'),remember=el('input');remember.type='checkbox';remember.checked=store.remembered;rememberLabel.append(remember,el('span','Remember my profile, missions and journal on this device'));
 remember.addEventListener('change',()=>{const ok=remember.checked?store.remember():store.forget();if(!ok){remember.checked=store.remembered;status.textContent='The browser could not change the storage setting.'}else status.textContent=store.remembered?'Remembering locally.':'Device copy removed. Current page session remains available.'});
 const apply=el('button','Apply my profile','deep-action');apply.type='button';apply.addEventListener('click',()=>{const ok=store.setProfile({focus:focus.value,goal:goal.value,responsibility:responsibility.value,interest:interest.value,constraint:constraint.value});render(container,model,profile);container.querySelector('#deep-life-profile').open=true;const message=container.querySelector('.deep-local-status');if(message)message.textContent=ok?'Profile applied.':'Profile applied for this session; device storage could not be updated.';});
 const clear=el('button','Clear profile and journal','deep-clear');clear.type='button';clear.addEventListener('click',()=>{if(!root.confirm('Clear the private profile, mission progress and journal for these birth details in this edition? This does not remove your Soul Blueprint readings.'))return;if(store.clear())render(container,model,profile);else status.textContent='The saved information could not be removed.'});
 life.append(editor,rememberLabel,apply,clear,status,el('small','Saved only in this browser when remembering is enabled. No account, AI service or sharing. Clearing browser data removes it. Profiles are separated by edition and birth details.'));
 const areas=mkSection('Areas of life');for(const [k,label] of Object.entries(QMCompanion.areas)){title(areas,label);areas.append(p(model.domains[k]));}
 const shadow=mkSection('A strength and its shadow');shadow.append(p('Your invitation: '+model.intro),p('Watch for: '+model.shadow),p(model.check));
 const missions=mkSection('Three things to try','Pick just one if that’s enough today.');
 const count=el('p',null,'deep-count');count.setAttribute('aria-live','polite');
 const missionStatus=el('p',null,'deep-local-status');missionStatus.setAttribute('role','status');
 function tally(){count.textContent=synthesis.missions.filter(m=>day.completed.includes(m.id)).length+' of '+synthesis.missions.length+' completed'}
 function saveDay(){const ok=store.setDay(model.date,day);missionStatus.textContent=ok?(store.remembered?'Progress saved on this device.':'Progress kept for this page session.'):'Progress kept for this session; browser storage was unavailable.';tally();return ok}
 missions.append(count);synthesis.missions.forEach(m=>{const row=el('label',null,'deep-mission'),box=el('input');box.type='checkbox';box.checked=day.completed.includes(m.id);box.addEventListener('change',()=>{day.completed=box.checked?[...day.completed,m.id]:day.completed.filter(x=>x!==m.id);saveDay()});row.append(box,el('span',m.text));missions.append(row);});tally();missions.append(missionStatus);
 const rituals={tea:'Make a cup of tea you enjoy. Notice the aroma and warmth before returning to your next task.',christmas:'Take a quiet moment with festive lights or a favourite seasonal memory.',halloween:'Find a comfortable quiet spot. Let your imagination wander without needing to solve anything.',football:'Take a brief pause before your next activity. Notice what your body actually needs.',cinnamon:'Enjoy a familiar comforting scent or a warm drink, if you like.'};
 const ritual=mkSection('A moment for yourself');ritual.append(p(rituals[edition]||'Take a few quiet minutes with a drink or a familiar relaxing activity.'),p(context.interest?synthesis.ritual:'What would you like to remember about today?'));
 const journal=mkSection('Your daily journal');journal.append(p(synthesis.compare),el('h3','Evening reflection'),p(synthesis.evening));
 function journalField(id,label,value,max,placeholder){const l=el('label',label);l.htmlFor=id;const field=el('textarea');field.id=id;field.value=value;field.maxLength=max;field.rows=4;field.placeholder=placeholder;journal.append(l,field);return field}
 const reflection=journalField('deep-journal-reflection','What did you notice today?',day.reflection,1200,'Your own words, if you want to write.');
 const tomorrow=journalField('deep-journal-tomorrow','What would you like to remember tomorrow?',day.tomorrow,360,'One thought or practical next step.');
 const journalStatus=el('p',null,'deep-local-status');journalStatus.setAttribute('role','status');const save=el('button','Save reflection','deep-action');save.type='button';save.addEventListener('click',()=>{day.reflection=reflection.value;day.tomorrow=tomorrow.value;const ok=store.setDay(model.date,day);journalStatus.textContent=ok?(store.remembered?'Reflection saved on this device.':'Reflection kept for this page session. Enable remembering to keep it after closing.'):'Reflection kept for this session; browser storage was unavailable.'});journal.append(save,journalStatus,el('small','Save your reflection before changing the date.'));
 const past=Object.entries(store.state.days).filter(([date,v])=>date<model.date&&(v.reflection||v.tomorrow)).sort((a,b)=>b[0].localeCompare(a[0]));
 if(past.length){const history=el('details',null,'deep-evidence');history.append(el('summary','Earlier reflections ('+past.length+')'));for(const [date,v] of past){const row=el('article',null,'deep-activation');row.append(el('strong',date));if(v.reflection)row.append(p(v.reflection));if(v.tomorrow)row.append(p('For tomorrow: '+v.tomorrow));history.append(row)}journal.append(history);}
 const integrity=el('details',null,'qm-ornate-panel deep-section');integrity.append(el('summary','Calculation integrity'),p('Numerology: shared birthday-cycle calculator. Astronomy: local Astronomy Engine geocentric tropical positions, sampled at local noon. Lunar illumination is calculated from the astronomical phase fraction; lunar contacts use an hourly interval and numerical refinement. Natal chart and Whole Sign houses require valid local birth details and recognised city coordinates. Major aspects use the existing 2° orb. No external ephemeris cross-check is claimed for an individual reading.'),p('Astronomical positions and angular relationships are calculations. Astrology and numerology are symbolic traditions, not scientifically established predictions.'));
 model.limits.forEach(t=>integrity.append(p(t)));
 if(model.book&&root.QMBook)return root.QMBook({container,model,profile,context,store,day,synthesis,life,missions,personal,celestial,activation,house,practice,shadow,ritual,journal,integrity,why});
 container.append(overview,practice,life,missions,personal,celestial,activation,house,areas,shadow,ritual,journal,integrity);
}
root.QMDeepDailyView={render};
})(globalThis);
