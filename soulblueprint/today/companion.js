/* Offline synthesis, private profile and dated journal. No network or inferred personal facts. */
(function(root){
'use strict';
const areas={work:'Work and purpose',decisions:'Decisions and resources',relationships:'Relationships and connection',creativity:'Creativity and learning',wellbeing:'Wellbeing'};
const constraints={none:'No particular constraint',time:'Limited time',energy:'Limited energy',uncertainty:'Unclear information',support:'Need support'};
const need={none:'Keep the next step small enough to review.',time:'Choose a clear stopping point and leave room for interruptions.',energy:'Scale the task to your actual capacity; rest is a valid choice.',uncertainty:'Write down what you know, what you need to verify and what would change your choice.',support:'Ask for one specific kind of help and allow the other person to respond freely.'};
const lens=['','Try a reversible beginning','Listen before choosing','Explain it in your own words','Make the next step dependable','Compare a safe alternative','Care without taking everything on','Check the evidence first','Count the real cost','Define a fair ending'];
const dayTitles=[
 [],
 ['Start with something real','Make the first step small','Choose before the day fills up','Begin without needing certainty'],
 ['Make space for both voices','Listen without losing yourself','Choose a fair way forward','Invite a second perspective'],
 ['Give an idea a useful shape','Make the complicated thing clear','Create something worth sharing','Find words that fit'],
 ['Build a reliable foundation','Make tomorrow a little easier','Keep the useful routine','Turn the plan into a next step'],
 ['Explore without losing your footing','Try a different approach','Change one thing at a time','Give curiosity a direction'],
 ['Choose what deserves your energy','Care without carrying everything','Protect what matters','Make generosity sustainable'],
 ['Separate insight from assumption','Give yourself room to think','Look for what is actually true','Learn before adding more'],
 ['Make your effort count','Decide what your time is worth','Choose responsibility with boundaries','Put your resources to work'],
 ['Finish without chasing perfection','Keep the lesson, release the burden','Make room for your next chapter','Let enough be enough']
];
const dayOpen=[
 [],
 ['A useful beginning is often smaller than the plan surrounding it.','You do not have to solve an entire problem before testing its first step.','Leave room in the day for something you have chosen yourself.','A first attempt can give you information that planning alone cannot.'],
 ['A thoughtful decision makes room for the people affected by it, including you.','Listening does not require surrendering your own preference.','A small clarification can prevent a much larger misunderstanding.','Consider whether you need agreement or simply a clearer conversation.'],
 ['An idea becomes more useful when it can be expressed clearly and applied.','A rough version can reveal what a polished idea might conceal.','Beauty and clarity can support each other when they serve a real purpose.','Saying what you actually mean may matter more than finding impressive words.'],
 ['One dependable detail can make several future decisions easier.','The most valuable improvement may be the thing you can repeat without extra effort.','Structure can create freedom when it supports rather than controls your choices.','Give a useful task a clear beginning, ending and place in your day.'],
 ['Curiosity works best when the experiment has a question and a stopping point.','You can investigate a promising idea without committing your entire afternoon.','Not every part of a familiar routine needs to change at once.','Test what might work before deciding the old approach is wrong.'],
 ['Not everything you are capable of carrying needs to become your responsibility.','Care is easier to sustain when it fits the time and energy you actually have.','A small gesture can mean more than taking over another person’s entire problem.','Consider what truly deserves your attention rather than what demands it most loudly.'],
 ['Understanding something deeply is different from collecting more information about it.','A pause can help you distinguish an observation from the story you have attached to it.','Curiosity becomes useful when a question leads to a decision.','You can hold a possibility open without treating it as a fact.'],
 ['A commitment has a cost beyond the time printed on the calendar.','Responsibility works best when you also have the resources and authority to act.','The loudest demand is not always the one that deserves your effort.','Consider how to make the resources you already have more useful.'],
 ['An ending can honour the work that went into something without requiring endless improvement.','Finishing fairly is different from abandoning a responsibility.','A useful lesson can travel forward even when its original project does not.','Make room for the next chapter by deciding what is complete enough for now.']
];
const pairSpecial={'6/7':'Care and discernment make a useful pair: ask whether an obligation reflects your values or merely has the loudest voice. Offer help deliberately, then protect room to think.','7/8':'Careful investigation meets practical responsibility. Decide what evidence is necessary, what is merely interesting and when you will review the decision.','9/1':'Completion and initiative sit side by side. Give the old task a fair ending before asking the new one for your attention.','3/4':'Expression and structure complement each other: give one creative idea a simple format someone else can actually use.','5/6':'Experimentation and care can coexist: test a change without ignoring the commitments that still matter.','1/2':'Initiative need not mean acting alone. Make a clear proposal and invite a response before committing.','4/5':'Reliability and discovery need not compete. Preserve one dependable part of a routine while testing a single variation.','8/9':'Resourcefulness and completion ask a common question: would you choose this commitment again at its present cost?'};
const areaNouns={work:'the practical outcome',decisions:'the evidence and trade-offs',relationships:'the other person’s perspective and your own',creativity:'a small useful experiment',wellbeing:'what feels manageable right now'};
const areaHouse={work:[10,6,2,9],decisions:[2,8,6,10],relationships:[7,4,11,3],creativity:[5,3,9,11],wellbeing:[6,12,1,4]};
const bodyArea={Sun:'decisions',Moon:'wellbeing',Mercury:'creativity',Venus:'relationships',Mars:'work',Jupiter:'creativity',Saturn:'work',Uranus:'decisions',Neptune:'decisions',Pluto:'decisions'};
const clean=(x,max=160)=>typeof x==='string'?x.trim().slice(0,max):'';
const defaults=()=>({focus:'work',goal:'',responsibility:'',interest:'',constraint:'none'});
function normaliseProfile(v){v=v&&typeof v==='object'?v:{};return {focus:Object.hasOwn(areas,v.focus)?v.focus:'work',goal:clean(v.goal),responsibility:clean(v.responsibility),interest:clean(v.interest),constraint:Object.hasOwn(constraints,v.constraint)?v.constraint:'none'};}
const validDate=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x+'T12:00:00Z'))&&new Date(x+'T12:00:00Z').toISOString().slice(0,10)===x;
function shift(date,n){const t=new Date(date+'T12:00:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)}
function normaliseDay(v){v=v&&typeof v==='object'?v:{};return {reading:v.reading&&typeof v.reading.title==='string'?{title:clean(v.reading.title,180),question:clean(v.reading.question,400),cycles:Array.isArray(v.reading.cycles)?v.reading.cycles.slice(0,6):[],themes:Array.isArray(v.reading.themes)?v.reading.themes.slice(0,5):[]}:undefined,completed:Array.isArray(v.completed)?[...new Set(v.completed.filter(x=>typeof x==='string'&&x.length<=220))]:[],reflection:clean(v.reflection,1200),tomorrow:clean(v.tomorrow,360)};}
function normalise(v){v=v&&typeof v==='object'?v:{};const days={};for(const key of Object.keys(v.days||{}).filter(validDate).sort())days[key]=normaliseDay(v.days[key]);return {version:1,profile:normaliseProfile(v.profile),days};}
const memory=new Map();
function storageKey(edition,birth){return 'qm-companion-v1:'+encodeURIComponent(String(edition))+':'+encodeURIComponent([birth.birthDate,birth.birthTime||'',birth.birthPlace||'',birth.birthZone||''].join('|'))}
function createStore(storage,edition,birth){
 const key=storageKey(edition,birth);let remembered=false,loaded=memory.get(key);
 if(!loaded){let raw=null;try{raw=storage?.getItem(key);if(raw){loaded=normalise(JSON.parse(raw));remembered=true}}catch{}if(!loaded)loaded=normalise(null);memory.set(key,loaded);}
 else {try{remembered=!!storage?.getItem(key)}catch{}}
 let state=loaded;
 function commit(){state=normalise(state);memory.set(key,state);if(!remembered)return true;try{if(!storage)throw Error();storage.setItem(key,JSON.stringify(state));return true}catch{return false}}
 return {get state(){return state},get remembered(){return remembered},get key(){return key},setProfile(v){state.profile=normaliseProfile(v);return commit()},setDay(date,v){if(!validDate(date))return false;state.days[date]=normaliseDay(v);return commit()},remember(){remembered=true;if(commit())return true;remembered=false;return false},forget(){try{if(storage)storage.removeItem(key);remembered=false;return true}catch{return false}},clear(){if(!this.forget())return false;state=normalise(null);memory.set(key,state);return true}};
}
function synthesise(model,raw,days={}){
 const context=normaliseProfile(raw),d=model.numbers[2].value,u=model.numbers[5].value,year=model.yearTheme.toLowerCase(),month=model.monthTheme.toLowerCase();
 const index=Math.floor(Date.parse(model.date+'T12:00:00Z')/86400000);const variant=((Math.floor(index/9)+u+model.life)%4+4)%4, title=dayTitles[d][variant];
 const paragraphs=[dayOpen[d][variant],pairSpecial[d+'/'+u]||(d===u?'Your Personal and Universal Day carry the same symbolic theme. Rather than doing more of everything, choose one situation in which you can practise it deliberately.':'Your Personal Day emphasises '+model.dayTheme.toLowerCase()+', while the Universal Day invites '+model.universalTheme.toLowerCase()+'. '+lens[d]+', then '+lens[u].toLowerCase()+'.'), 'The wider birthday cycle is a symbolic year of '+year+' and month of '+month+'. Use those longer themes as a lens for choosing what is worth continuing, not as a timetable for events.'];
 const evidence=['Personal Day '+d+' · '+model.dayTheme,'Universal Day '+u+' · '+model.universalTheme,'Personal Year '+model.numbers[0].value+' · '+model.yearTheme,'Personal Month '+model.numbers[1].value+' · '+model.monthTheme];
 const contacts=[...model.contacts].sort((a,b)=>(bodyArea[b.body]===context.focus)-(bodyArea[a.body]===context.focus));
 const contact=contacts[0];const aspects=[...model.aspects].sort((a,b)=>((bodyArea[b.natal]===context.focus?0.65:0)-b.orb)-((bodyArea[a.natal]===context.focus?0.65:0)-a.orb));
 const aspect=aspects[0],house=areaHouse[context.focus].map(h=>model.houses.find(x=>x.house===h)).find(Boolean);
 if(contact){paragraphs.push('The Moon crosses your natal '+new Intl.ListFormat('en-AU').format(model.contacts.map(c=>c.body))+' on this local date. As a symbolic lens, '+contact.meaning+' is worth relating to '+areaNouns[context.focus]+'. '+model.domains[context.focus]);evidence.push('Calculated lunar conjunction · natal '+contact.body);}
 if(aspect){paragraphs.push((contact?'A second lens is ':'A useful additional lens is ')+aspect.transiting+' '+aspect.aspect+' natal '+aspect.natal+' ('+aspect.orb.toFixed(2)+'° at local noon). '+aspect.reflection+' Apply the question to a real choice rather than expecting an event.');evidence.push(aspect.transiting+' '+aspect.aspect+' natal '+aspect.natal);}
 if(house){paragraphs.push('In the Whole Sign chart, '+new Intl.ListFormat('en-AU').format(house.planets)+(house.planets.length===1?' occupies':' occupy')+' House '+house.house+' ('+house.title.toLowerCase()+') at noon. '+house.reflection);evidence.push('House '+house.house+' · '+house.title);}
 if(!contact&&!aspect&&!house)paragraphs.push('You can use the numerical and practical reflection independently of a timed natal chart. No missing chart details have been assumed.');
 const specific=context.goal?'For your chosen priority, “'+context.goal+'”, '+model.domains[context.focus].charAt(0).toLowerCase()+model.domains[context.focus].slice(1):model.domains[context.focus];
 if(context.responsibility)paragraphs.push('You named “'+context.responsibility+'” as a current responsibility. Consider what requires your own attention, what could be shared and what is reasonable to leave for another day.');
 if(context.interest)paragraphs.push('You also chose “'+context.interest+'” as an interest. If you have spare capacity, give it a small, enjoyable interval rather than another obligation.');
 const previous=normaliseDay(days[shift(model.date,-1)]);
 const compare=previous.tomorrow?'Yesterday you wanted to remember: “'+previous.tomorrow+'”. Is that still useful today?':previous.reflection?'Your previous reflection: “'+previous.reflection+'”. What would you keep or reconsider today?':'No reflection saved for yesterday. Start with what is actually happening today.';
 const missions=[{id:'priority:'+context.focus+':'+d+':'+context.goal,text:specific},{id:'connection:'+d,text:model.domains.relationships},{id:'discern:'+u+':'+context.constraint,text:context.constraint==='none'?model.check:need[context.constraint]}];
 // A relationship priority already uses the connection action. Offer a different domain in that case.
 if(context.focus==='relationships')missions[1]={id:'wellbeing:'+d,text:model.domains.wellbeing};
 return {title,paragraphs,evidence,context,compass:{priority:specific,watch:model.shadow,check:model.check,limit:need[context.constraint]},missions,compare,ritual:'Give '+(context.interest?'your chosen interest':'a familiar relaxing activity')+' a little undivided attention. Notice one thing you want to retain and one you can leave for another day.',evening:model.evening};
}
const api={areas,constraints,defaults,normalise,normaliseDay,normaliseProfile,storageKey,createStore,synthesise,shift};root.QMCompanion=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
