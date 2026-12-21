(function(root){
'use strict';
const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text!=null)node.textContent=String(text);if(cls)node.className=cls;return node};
const append=(parent,...nodes)=>{parent.append(...nodes);return parent};
const p=t=>el('p',t,'deep-prose');
const mkSection=(heading,sub)=>{const s=el('section',null,'qm-ornate-panel deep-section');s.append(el('h2',heading));if(sub)s.append(p(sub));return s};
const list=(rows)=>{const l=el('div',null,'deep-rows');for(const row of rows)l.append(append(el('div',null,'deep-row'),el('strong',row[0]),el('span',row[1])));return l};
const title=(s,t)=>s.append(el('h3',t));
const prettyTime=(iso,zone)=>new Intl.DateTimeFormat('en-AU',{timeZone:zone,hour:'numeric',minute:'2-digit',timeZoneName:'short'}).format(new Date(iso));
const missionState=new Map();
const contexts=new Map();
function render(container,model,profile){
 const key=[profile.birthDate,profile.birthTime,profile.birthPlace].join('|'), missionKey=key+'|'+model.date;
 const context=contexts.get(key)||{focus:'work',goal:''};contexts.set(key,context);
 container.replaceChildren();
 const overview=mkSection('Your archetype for the day');
 overview.append(el('h3',model.archetype),p(model.intro),p('Your Personal Day brings '+model.dayTheme.toLowerCase()+' into the foreground, within a month of '+model.monthTheme.toLowerCase()+' and a year of '+model.yearTheme.toLowerCase()+'. '+(model.dayTheme===model.universalTheme?'The Universal Day reinforces the same symbolic theme.':'The Universal Day adds '+model.universalTheme.toLowerCase()+' as a second symbolic lens.')),p('Ask yourself: '+model.check));
 if(model.contacts.length){const contacts=model.contacts.map(c=>c.body);overview.append(p('During this local day, the Moon crosses your natal '+new Intl.ListFormat('en-AU').format(contacts)+'. Use '+new Intl.ListFormat('en-AU').format([...new Set(model.contacts.map(c=>c.meaning))])+' as additional lenses for your choices.'));}
 else if(model.aspects.length){const a=model.aspects[0];overview.append(p('Your closest sampled natal aspect is '+a.transiting+' '+a.aspect+' natal '+a.natal+'. '+a.reflection));}
 const cycles=el('div',null,'deep-metrics');for(const [label,n,theme] of [['Personal Year',model.numbers[0].value,model.yearTheme],['Personal Month',model.numbers[1].value,model.monthTheme],['Personal Day',model.numbers[2].value,model.dayTheme],['Universal Day',model.numbers[5].value,model.universalTheme]])cycles.append(append(el('div',null,'deep-metric'),el('strong',n),el('span',label),el('small',theme)));overview.append(cycles);
 const personal=mkSection('Your numerical blueprint','Birthday-to-birthday numerology. These are symbolic interpretations of calculated numbers.');
 personal.append(list(model.numbers.map(n=>[n.cycle+' · '+n.value,n.calculation])),p(model.pattern),p(model.daysToNextYear+' days until your next Personal Year begins.'));
 const celestial=mkSection('Your celestial landscape');
 if(model.sky){celestial.append(p(model.sky.phase+' Moon in '+model.sky.moonSign+(model.sky.illumination!==null?' · '+model.sky.illumination+'% illuminated':'')+'. Positions sampled at '+prettyTime(model.sky.timestamp,model.zone)+'.'),
 list(model.positions.map(x=>[x.body,x.sign+' '+x.degree])));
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
 if(model.houses.length){house.append(p('Tropical zodiac · Whole Sign houses · '+model.ascendant+' rising. Planet positions at local noon.'));for(const a of model.houses){const row=el('article',null,'deep-activation');row.append(el('strong','House '+a.house+' · '+a.title),el('small',a.planets.join(', ')),p(a.reflection));house.append(row);}}
 else house.append(p('Add a recognised birthplace and valid birth time to calculate your houses. No house placements have been assumed.'));
 const practice=mkSection('Work, relationships and everyday decisions','Choose what is useful for your real circumstances. The prompts are suggestions, not predictions.');
 const labels={work:'Work and purpose',decisions:'Decisions and resources',relationships:'Relationships and connection',creativity:'Creativity and learning',wellbeing:'Wellbeing'};
 for(const [k,label] of Object.entries(labels)){title(practice,label);practice.append(p(model.domains[k]));}
 const priority=el('div',null,'deep-priority'), select=el('select'), input=el('input'), note=el('p',null,'deep-prose');
 select.id='deep-context-focus';input.id='deep-context-goal';input.type='text';input.maxLength=140;input.placeholder='e.g. finish a project or prepare for a holiday';input.value=context.goal;
 for(const [k,label] of Object.entries(labels)){const opt=el('option',label);opt.value=k;select.append(opt)}select.value=context.focus;
 const label1=el('label','Choose an area for a practical priority');label1.htmlFor=select.id;const label2=el('label','Your real situation (optional)');label2.htmlFor=input.id;
 function update(){context.focus=select.value;context.goal=input.value;note.textContent=(context.goal.trim()?'Your priority: '+context.goal.trim()+'. ':'')+model.domains[context.focus]+' '+model.check;}
 select.addEventListener('change',update);input.addEventListener('input',update);update();priority.append(label1,select,label2,input,note,el('small','Kept only while this page is open. Your text is not sent anywhere.'));practice.append(priority);
 const shadow=mkSection('A strength and its shadow');shadow.append(p('Your invitation: '+model.intro),p('Watch for: '+model.shadow),p(model.check));
 const missions=mkSection('Three small missions','Choose the ones that suit your day. No streaks, scores or pressure.');
 const checks=missionState.get(missionKey)||[false,false,false];missionState.set(missionKey,checks);const count=el('p',null,'deep-count');count.setAttribute('aria-live','polite');
 function tally(){count.textContent=checks.filter(Boolean).length+' of 3 completed'}
 missions.append(count);model.missions.forEach((m,i)=>{const row=el('label',null,'deep-mission'), box=el('input');box.type='checkbox';box.checked=checks[i];box.addEventListener('change',()=>{checks[i]=box.checked;tally()});row.append(box,el('span',m));missions.append(row);});tally();
 const ritual=mkSection('A moment for yourself');ritual.append(p('Set aside a few quiet minutes with a drink or a familiar relaxing activity. Think about one thing that deserves more attention and one thing that can wait.'),el('h3','Evening reflection'),p(model.evening));
 const integrity=el('details',null,'qm-ornate-panel deep-section');integrity.append(el('summary','Calculation integrity'),p('Numerology: shared birthday-cycle calculator. Astronomy: local Astronomy Engine geocentric tropical positions, sampled at local noon. Lunar illumination is calculated from the astronomical phase fraction; lunar contacts use an hourly interval and numerical refinement. Natal chart and Whole Sign houses require valid local birth details and recognised city coordinates. Major aspects use the existing 2° orb. No external ephemeris cross-check is claimed for an individual reading.'),p('Astronomical positions and angular relationships are calculations. Astrology and numerology are symbolic traditions, not scientifically established predictions.'));
 model.limits.forEach(t=>integrity.append(p(t)));
 container.append(overview,personal,celestial,activation,house,practice,shadow,missions,ritual,integrity);
}
root.QMDeepDailyView={render};
})(globalThis);
