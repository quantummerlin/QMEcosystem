// Shared adult chapters. Keep the existing section IDs and conditional card slots
// so a saved reading still points at the same chapter after this upgrade.
window.QMChapters=(()=>{
const prompts=[
 ['starting','What could you start in ten minutes?','make a rough first version'],
 ['cooperation','Whose answer could change your mind?','ask one person to check the plan'],
 ['expression','How would you explain this to a friend?','say the idea out loud'],
 ['structure','What needs to happen first?','write the steps in order'],
 ['experimenting','Which part could you try a different way?','test a small change'],
 ['care','What help would actually be welcome?','ask before offering help'],
 ['understanding','What are you taking for granted?','check the fact you are least sure of'],
 ['boundaries','How much time can you spare?','agree on a stopping point'],
 ['completion','What is ready to leave your hands?','finish one useful part and share it']
];
function theme(k){
 return ({11:['intuition','What made you pause?','check your first impression against the facts'],22:['building','Who will use what you make?','let someone try a working version'],33:['teaching','Where did the other person get stuck?','demonstrate one step and let them try']})[k]||prompts[k-1];
}
const signs='Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces'.split(' ');
const experiments=[
 'try the first step on your own','keep one familiar routine in place','ask for another way to explain it','start somewhere you already feel at ease',
 'show someone a piece you are proud of','check a small detail that could save time later','give both people the same chance to speak','ask the question you have been putting off',
 'try a lesson from a different field','work backwards from the date you want to finish','question a rule everyone takes for granted','picture how the choice might feel a week later'
];
const words=s=>experiments[signs.indexOf(s)]||'give yourself time to decide';
const cap=s=>s[0].toUpperCase()+s.slice(1);
const p=s=>'<p>'+s+'</p>';
// Different questions for doing, thinking and setting limits, even for a stellium.
const trials=[
 ['Try the first exercise before you watch the whole lesson.','Start fresh for ten minutes. Compare the result with your earlier attempt.','Who could give you permission to try a simpler rule for a day?'],
 ['Set aside the time the course would take for one week. Does it fit around the things you want to keep?','Save the part that already works. Change one detail and compare the results side by side.','What would become harder if the routine disappeared tomorrow?'],
 ['Ask two past students what they actually do with what they learned.','Describe the problem to someone in a single sentence. Where do they ask for more detail?','Can everyone who uses the rule explain it the same way?'],
 ['Try one lesson at home during a normal week. Who else would the schedule affect?','Who relies on the way things work now? Ask what they would miss.','Who quietly picks up the extra work this rule creates?'],
 ['Make a small sample you could show a friend. Would you enjoy making another?','Show someone the original and the revision without saying which is which. What do they notice?','Who deserves credit for making this routine work?'],
 ['Look at an actual assignment. Which part would you need help with?','Walk through the task slowly. Mark the first step where something goes wrong.','Which step catches a real mistake and which one just repeats a check?'],
 ['Ask a friend to try a sample lesson with you. Compare what each of you took away.','Ask the person who uses the result what they most want you to keep.','Does the rule ask the same effort of everyone?'],
 ['Find out what previous students found hardest. Try a small piece of that work.','Think back to the first time the problem appeared. What changed just before it?','What problem was this rule originally meant to prevent?'],
 ['Use a free lesson to answer a question you already care about.','Borrow a solution from a different kind of work. Which part could fit here?','How would another team or household handle the same problem?'],
 ['Look at the final project and work back to the hours you would need each week.','Set a time limit for repairs. At what point would starting again save time?','Who can change the rule and when is it due for a review?'],
 ['Find another way to learn the same skill. Which option gives you more time to practise?','Sketch a version without the usual steps. Which ones would you put back?','What would you suggest if you were writing the rule today?'],
 ['Imagine an ordinary day after the course. Try the activity you hope to spend more time doing.','Picture the experience of someone using this for the first time. Where might they feel lost?','How does it feel to be new and have to learn this rule?']
];
function decisions(r,legacy){
 const a=r.astrology,t=r.temporal,n=r.numerology;
 const merc=a.mercurySign.name,mars=a.marsSign.name,sat=a.saturnSign.name;
 const close=a.natalTiming?.exact&&a.aspects.find(x=>x.planet1==='Mercury'&&x.planet2==='Mars');
 const tags=(b,s)=>b+' in '+s+(a.natalTiming?.exact?'':' (estimated)');
 const path=theme(n.lifePath),now=theme(t.activePinnacle);
 const rows=[
 ['Trying something new',tags('Mars',mars),'Mars is linked with taking action. A small trial can tell you more than another week of wondering.'+'\n\n'+'Imagine you are interested in a course. '+trials[signs.indexOf(mars)][0]],
 ['When a rule gets in the way',tags('Saturn',sat),'Saturn represents limits and commitments. Think of a rule you follow at work or at home. Who does it help?'+'\n\n'+trials[signs.indexOf(sat)][2]+' Decide which part of the rule still earns its place.'],
 ['Fix it or start again?',tags('Mercury',merc),'Mercury represents how you sort through ideas. Think of something you have already tried to improve twice.'+'\n\n'+trials[signs.indexOf(merc)][1]],
 ['Talking a choice through','Life Path '+n.lifePath,'Life Path '+n.lifePath+' has a theme of '+path[0]+'. Imagine someone gives you advice before you have finished explaining the problem.'+'\n\n'+'Ask them to listen while you answer this question. '+path[1] + ' What did you notice as you spoke?'],
 ['A skill for this stage','Pinnacle '+t.activePinnacle+' · Age '+t.age,'Your current Pinnacle is a theme for this part of life. Here it is '+now[0]+'.'+'\n\n'+'Pick a project you care about. As a small exercise in '+now[0]+', '+now[2]+'. Try it twice. What felt easier the second time?'],
 ['From an idea to a decision',close?'Mercury and Mars · '+close.aspect:merc+' Mercury · '+mars+' Mars',
 (merc===mars?'Mercury and Mars both fall in '+merc+'. You can use the same idea for thinking and doing. '+cap(words(merc))+'.':'For the thinking part, '+words(merc)+'. When you are ready to act, '+words(mars)+'.')+'\n\n'+
 (close?'The two sit '+close.angle.toFixed(2)+'° apart in your birth chart. '+(close.nature==='challenging'?'If you feel pushed to answer, what would you like to check first?':'What is the smallest action that would tell you whether the idea works?'):'Write down what you expect to happen. Compare it with what actually happened before you take the next step.')]
 ];
 return rows.filter((_,i)=>legacy[['riskTolerance','authorityResponse','innovationBias','socialOrientation','peakDecade','synthesis'][i]]);
}
function nameRows(r,legacy){
 const name=r.input.name.trim(),first=name.split(/\s+/)[0].toUpperCase().replace(/[^A-Z]/g,''),all=name.replace(/[^a-zA-Z]/g,'').toUpperCase();
 const vowels=getVowels(name),consonants=getConsonants(name),n=r.numerology;
 const letter=(s,role)=>s?role+' · '+s+' = '+letterToNumber(s):role+' · No matching letter';
 const prompt=(s,otherwise)=>s?theme(letterToNumber(s))[1]:otherwise;
 const start=first[0],end=first.slice(-1),v=getVowels(first)[0];
 const rows=[
 ['How you begin',letter(start,'First letter'),'In name numerology the first letter is called the Cornerstone. Use it to look at the way you begin a task. '+prompt(start,'What helps you get started?')+'\n\nThink of the last project you began. What did you actually do in the first five minutes?'],
 ['How you finish',letter(end,'Last letter of the first name'),'The last letter of your first name is called the Capstone. Think about a job you were happy to hand over. '+(end?'The theme for this letter is '+theme(letterToNumber(end))[0]+'. ':'')+'What told you it was ready?']
 ];
 if(legacy.firstVowel.letter)rows.push(['A clue to what you enjoy',letter(v,'First vowel of the first name'),(v?'The first vowel gives you a question to try. '+prompt(v):'This spelling has no A, E, I, O or U in the first name. The calculation counts Y as a consonant.')+'\n\nThink of something you would still enjoy if nobody saw the result. What keeps you coming back?']);
 const line=(label,s,num)=>'<div style="margin:1rem auto;text-align:center;overflow-wrap:anywhere"><strong>'+label+'</strong>'+(!s?p('No matching letters'):p(s.split('').join(' · '))+'<meter aria-label="'+label+' count" min="0" max="'+Math.max(1,all.length)+'" value="'+s.length+'" style="width:85%;height:1rem"></meter>'+p(s.length+' of '+all.length+' letters · Sum '+nameToNumber(s)+' → '+num))+'</div>';
 const graphic='<div class="qm-map">'+p('The bars count the letters in the full name you entered. A to I count from 1 to 9. J starts again at 1. We count Y as a consonant.')+line('Vowels · Soul Urge',vowels,n.soulUrge)+line('Consonants · Personality',consonants,n.personality)+line('All letters · Expression',all,n.expression)+p('Add the digits of each sum until one digit remains. Keep 11, 22 and 33 when they appear.')+'</div>';
 rows.push(['Your name in numbers',all.length+' letters counted',all?graphic:'This method uses letters A to Z. There are none to count in this spelling.']);
 if(legacy.synthesis){
 const inner=theme(n.soulUrge),outer=theme(n.expression);
 rows.push(['What you enjoy and what you do',inner&&outer?'Soul Urge '+n.soulUrge+' · Expression '+n.expression:'A personal question',
 inner&&outer?(n.soulUrge===n.expression?'Both numbers bring up '+inner[0]+'. When did something you enjoyed also turn out to be useful to someone else?':'The vowel theme is '+inner[0]+'. The whole name brings up '+outer[0]+'. Imagine you had a free afternoon. Could you '+outer[2]+' while making room for '+inner[0]+'?'):'If you had an afternoon to yourself, how would you spend it?']);
 }
 return rows;
}
function stages(r,legacy){
 const a=r.astrology,t=r.temporal,n=r.numerology,rows=[];
 if(legacy.saturnReturn.reading)rows.push(['A promise worth keeping','Saturn in '+a.saturnSign.name+(a.natalTiming?.exact?'':' (estimated)'),'A Saturn return means Saturn comes back to its position at your birth. This chapter uses the birth sign only. It does not calculate a return date.\n\nThink of a promise you made several years ago. If you were making it again, what would you agree to now? '+['Choose one thing you can do yourself.','Decide how often you can realistically keep showing up.','Put the new agreement in your own words.','Consider how much time you want to protect at home.','Name a contribution you want others to recognise.','Agree on what counts as finished.','Check that both of you get a say.','Be honest about a cost you used to keep quiet.','Keep some room for plans to change.','Set a date to check whether it still works.','Consider a different way to keep the spirit of the agreement.','Describe the help you can offer without guessing what someone else needs.'][signs.indexOf(a.saturnSign.name)]]);
 if(legacy.currentPhase){
 const current=theme(t.activePinnacle),year=theme(t.personalYear);
 const start=Date.parse(t.cycleStart),finish=Date.parse(t.nextCycleStart),days=(finish-start)/86400000,elapsed=(Date.parse(t.targetDate)-start)/86400000;
 const date=s=>new Intl.DateTimeFormat('en-AU',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(s));
 rows.push(['Your year within a longer chapter','Age '+t.age+' · Personal Year '+t.personalYear,
 '<div class="qm-map">'+p('Your current life stage ('+n.pinnacles.ages[t.activePeriod]+') brings up '+current[0]+'. '+(t.activePinnacle===t.personalYear?'Your birthday cycle repeats this theme.':'Your birthday cycle adds '+year[0]+'.'))+p(date(t.cycleStart)+' to '+date(t.cycleEnd))+'<progress style="width:90%" aria-label="Days since your last birthday" max="'+days+'" value="'+elapsed+'"></progress>'+p(elapsed+(elapsed===1?' day':' days')+' passed · '+(days-elapsed)+(days-elapsed===1?' day':' days')+' until your birthday')+p('Think of one thing you would like to remember about this year. Before your next birthday, '+year[2]+'. '+current[1])+'</div>']);
 }
 return rows;
}
const placeIdeas=[
 'room to get started without waiting for permission','a routine you can count on','easy conversations with people nearby','a comfortable place to come back to',
 'a chance to show your work','tools and supplies within reach','a shared space that feels fair','a quiet spot for private conversations',
 'a chance to learn somewhere new','a place where you can work without interruptions','freedom to try an unusual approach','a little space to daydream'
];
const comparisons={
 career:['Where you work','Midheaven','Compare the trip door to door at the time you would actually travel. What would you do with the time you save?'],
 identity:['Arriving somewhere new','Rising sign','Go alone once if it feels safe. How easy is it to find your way around or ask for help?'],
 homeBase:['Home on an ordinary day','IC, the point opposite your Midheaven','Picture carrying groceries inside on a wet evening. What would make that easier?'],
 partnership:['Where you can talk','Descendant','Try a conversation there. Can both people hear each other without raising their voices?'],
 lifestyle:['A place you enjoy','Venus','Try spending half an hour there without buying anything. Would you still want to go back?'],
 growth:['Somewhere to learn','Jupiter','Look for a library, class or club you could get to regularly. Does its timetable work for you?'],
 competition:['Room to move','Mars','Walk the route to a place you like being active. What might stop you on a busy day?'],
 authority:['The commitments a place brings','Saturn','Include the cost of travel and upkeep when you compare two places. What have you left out?'],
 communication:['Meeting people','Mercury','Find out how someone new hears about local events. Is there a place you could join in?'],
 emotionalHome:['A place to rest','Moon','Listen for noise at the time you usually wind down. What can you hear with the windows open?']
};
function places(r,legacy){
 const rows=[];
 for(const [key,z] of Object.entries(legacy.zones)){
  if(!z.data)continue;
  const [title,body,trial]=comparisons[key],idea=placeIdeas[signs.indexOf(z.sign)];
  rows.push([title,body+' · '+z.sign,(idea?'For '+z.sign+', consider how much you value '+idea+'. ':'')+trial]);
 }
 if(legacy.powerAlignment)rows.push(['Work and first impressions',r.astrology.risingSign.name+' rising · '+r.astrology.midheaven.name+' Midheaven','Your rising sign and career point share an element. Compare a place where you feel comfortable meeting people with one where you do your best work. What feature do they share?']);
 if(legacy.driveAlignment)rows.push(['Getting started at work','Mars in '+r.astrology.marsSign.name+' · Midheaven in '+r.astrology.midheaven.name,'These signs share an element. Try the same short task in two places. Where was it easier to begin and what helped?']);
 if(legacy.rootAlignment)rows.push(['Coming home','Moon in '+r.astrology.moonSign.name+' · Home point in '+legacy.zones.homeBase.sign,'Your Moon and home point share an element. Think of a room where you could relax straight away. What could you borrow from it without moving house?']);
 return rows;
}
function build(r,lib){
 const sections=[];
 function add(id,title,intro,data,method){if(data)sections.push({id,title,intro,rows:method(r,data)})}
 add('cognitive-tendencies','How you make decisions','Try these questions on a real choice. A birth chart cannot measure your thinking skills.',lib.calculateCognitiveTendencies(r),decisions);
 add('name-analysis','The letters in your name','See how spelling changes the numbers. The meanings are traditional prompts for reflection.',lib.calculateNameAnalysis(r.input.name),nameRows);
 add('biological-timing','Your changing priorities','Compare a longer life stage with the year that began on your birthday.',lib.calculateBiologicalTiming(r),stages);
 const loc=lib.calculateLocationStrategy(r);
 if(loc?.hasMC&&r.astrology.natalTiming?.exact)add('location-strategy','Where you feel at home','Your birth time and place set the chart angles. Use them to frame questions about places you can visit. No city is ranked.',loc,places);
 return sections;
}
function mount(section,container,makeSection,makeCard){
 if(!section)return;
 const wrapper=document.createElement('div');
 wrapper.className='reading-section';
 const block=makeSection(section.id,'',section.title,section.intro);
 for(const [title,caption,content] of section.rows)block.appendChild(makeCard(title,caption,[],content,[],[]));
 wrapper.appendChild(block);
 container.appendChild(wrapper);
}
// Columns are gestures of affection, ways to handle friction, comfort and a conversation starter.
const connection=[
 ['suggest a plan and offer to organise it','say what happened before explaining why it bothered you','a little freedom to act','Would you like me to take the first step?'],
 ['set aside an unhurried hour together','agree on a time to come back to the conversation','something familiar you can count on','What could we make a regular part of our week?'],
 ['send a story that reminded you of them','ask what they meant by the words you heard','a chance to talk things through','Which part did I misunderstand?'],
 ['remember a detail they mentioned last week','describe what you need to feel comfortable talking','a familiar place to land','Would company help or would you like a quiet evening?'],
 ['name something they did that you admired','acknowledge their effort before asking for a change','knowing your effort was seen','What did you wish I had noticed?'],
 ['take care of a small job they dislike, with their permission','name one specific change you would appreciate','a practical detail being taken care of','Would a hand with that make the day easier?'],
 ['offer two ways to spend time together','give each person an uninterrupted turn','a fair share of the choice','Does this plan suit both of us?'],
 ['give them your full attention in private','ask about the worry underneath the disagreement','the freedom to speak in confidence','Is there something we have been avoiding?'],
 ['invite them to explore somewhere new','check whether you are trying to solve the same problem','a little room to move','What would we both like to try?'],
 ['follow through on a small promise','decide who will do what and when','a clear plan for what happens next','Which commitment should we keep this week?'],
 ['make room for an interest you do not share','question a rule you both took for granted','space to do things your own way','Is there another way we could do this?'],
 ['share a song or a memory that matters to you','check your impression before assuming how they feel','a quiet moment without having to explain','Would you like me to listen or help find an answer?']
];
function relationships(r){
 const a=r.astrology,n=r.numerology;
 const venus=a.venusSign.name,mars=a.marsSign.name,moon=a.moonSign.name;
 const at=s=>connection[signs.indexOf(s)],v=at(venus),m=at(mars),l=at(moon);
 const desc=a.natalTiming?.exact?a.descendant?.name:null;
 const question=at(desc)?.[3]||l[3];
 const number=theme(n.soulUrge)?n.soulUrge:n.lifePath;
 const label=theme(n.soulUrge)?'Soul Urge ':'Life Path ';
 const tone=theme(number);
 const pair=a.natalTiming?.exact&&a.aspects.find(x=>x.planet1==='Venus'&&x.planet2==='Mars');
 const aspect=pair?'Venus and Mars are '+pair.angle.toFixed(2)+'° apart in this chart ('+pair.aspect.toLowerCase()+'). ':'';
 const direct=venus===mars?'Venus and Mars share a sign. Try the same care you bring to a good day when a plan falls through.':'Venus and Mars fall in different signs. A gesture that says “I care” may be different from what helps you settle a disagreement.';
 const focus=['','making the first invitation','sharing a decision','saying something kind aloud','keeping a small promise','trying a new routine together','asking what help would feel welcome','leaving room for a thoughtful answer','agreeing on a boundary','letting an old disagreement end'];
 Object.assign(focus,{11:'checking whether a hunch was right',22:'making a plan together',33:'sharing a skill patiently'});
 const love=['Showing care when plans change','Venus in '+venus+' · Mars in '+mars,
 p(aspect+direct)+p('Imagine you arranged an evening together and one of you has to cancel. Venus is the symbol for affection. One way to show it is to '+v[0]+'.')+p('Mars represents action. If you feel let down, '+m[1]+'. What would help you reconnect without pretending the change was easy?')];
 const comfort=['What helps after a difficult day','Moon in '+moon+' · '+label+number,
 p('The Moon in '+moon+' brings up '+l[2]+'. The theme of '+label+number+' is '+tone[0]+'. In a close relationship that might mean '+focus[number]+'.')+p('Think back to the last time someone tried to cheer you up. What helped? What would you have asked for if it had felt easy to say?')];
 const conversation=['A question for the two of you',at(desc)?'Descendant in '+desc:'Moon in '+moon,
 p(at(desc)?'The Descendant is the point opposite your rising sign. In astrology it is a way to explore partnership.':'The Moon offers a prompt about comfort.')+p('Try asking, “'+question+'”')+p('Answer it yourself too. Where your answers differ, agree on one small thing to try next time.')];
 const estimate=a.natalTiming?.exact?'':'These signs are estimates for your birth date. ';
 const partner=['What care looks like in practice','Venus in '+venus+' · Moon in '+moon,
 p(estimate+(venus===moon?'Venus and the Moon share a sign here. Even when giving and receiving care seem similar, two people can experience the same gesture differently.':'Giving care and receiving it can feel quite different. Venus offers an idea for what you might give. The Moon offers a clue to what you might welcome.'))+
 p('You could '+v[0]+'. Would that also give you '+l[2]+'?')+
 p('Ask someone close to you to finish this sentence. “I feel cared for when you…”')+
 p('Compare their answer with yours. Choose something each of you would genuinely enjoy doing. A sign cannot tell you who is right for you.')];
 return {love,comfort,conversation,partner};
}
const roles={
 architect:['The Architect','turning an idea into something people can use','A group keeps asking the same question. Make a one-page guide and see if someone can follow it without you.','Are you still improving the guide after it already works?','let someone else change the plan'],
 strategist:['The Strategist','seeing what a choice might cost later','Two good ideas compete for the same afternoon. Write down what each would make possible tomorrow.','How long have you spent comparing options you could test in ten minutes?','set a time to stop comparing and choose'],
 catalyst:['The Catalyst','getting a stalled idea moving','A conversation keeps ending with “one day”. Offer a time for a short first attempt.','Has everyone had a chance to say whether they want to come along?','ask who wants to take the next step'],
 rebuilder:['The Rebuilder','finding what is worth keeping after a change','A routine stops working. Keep the one part that still helps and try a different way to do the rest.','What are you trying to repair out of habit?','leave one outdated step behind'],
 translator:['The Translator','making a difficult idea easier to grasp','Two people use the same word differently. Ask each for an example and put the difference into everyday language.','Are you speaking for someone who would rather speak for themselves?','ask the other person to explain it back in their own words'],
 amplifier:['The Signal Amplifier','helping a useful idea reach someone who needs it','A quiet suggestion gets passed over. Give the person credit and ask if they want a chance to show how it works.','Have you checked whether the person actually wants more attention?','share the credit and make room for a reply']
};
function archetypes(r,lib){
 // The legacy role rules call northNode "northNodeSign". Adapt the input without mutating the saved chart.
 const a={...r.astrology,northNodeSign:r.astrology.northNode||r.astrology.northNodeSign},n=r.numerology;
 const score=(astrology,numerology)=>lib.calculateArchetypalRole({...r,astrology,numerology});
 // The old Destiny fallback treats zero letters as 9. Use the minimum
 // across valid spellings to remove that contribution for an unscorable name.
 const baseline=(chart,key)=>{const variants=[1,2,3,4,5,6,7,8,9].map(k=>score(chart,{...n,[key]:k}).scores);return Object.fromEntries(Object.keys(roles).map(role=>[role,Math.min(...variants.map(v=>v[role]))]))};
 const raw=score(a,n);
 const scores=n.destiny?raw.scores:baseline(a,'destiny');
 const [primary,secondary]=Object.keys(scores).sort((l,r)=>scores[r]-scores[l]);
 const result={primary,secondary,scores};
 const inputs=[];
 for(const key of Object.keys(a)){
  if(!key.endsWith('Sign')||!signs.includes(a[key]?.name))continue;
  const title=key.replace(/Sign$/,'').replace('northNode','North Node');
  inputs.push([cap(title)+' in '+a[key].name,n.destiny?score({...a,[key]:null},n).scores:baseline({...a,[key]:null},'destiny')]);
 }
 // A missing numeric input must bypass the original engine's fallback to 9.
 for(const [key,label] of [['lifePath','Life Path'],['destiny','Expression']]){
  if(n[key]){
   const base=baseline(a,key);
   if(!n.destiny)for(const k in base)base[k]-=raw.scores[k]-scores[k];
   inputs.push([label+' '+n[key],base]);
  }
 }
 const tied=result.scores[result.primary]===result.scores[result.secondary];
 const row=(key,i)=>{
  const [title,gift,scene,question,tryIt]=roles[key];
  const matches=inputs.filter(([,without])=>result.scores[key]>without[key]).map(([name])=>name);
  const explain='<details><summary>What points to this role?</summary>'+p('These are the parts of your reading that added to this role in the Quantum Merlin rules. Each item is one clue. The clues can carry different weights.')+'<ul style="padding:0;list-style:none;display:flex;justify-content:center;flex-wrap:wrap;gap:.5rem">'+matches.map(x=>'<li style="padding:.35rem .55rem;border-bottom:2px solid '+(/^(Life Path|Expression)/.test(x)?'#D4A65B':'#4C7F8E')+'">'+x+'</li>').join('')+'</ul>'+p((a.natalTiming?.exact?'':'Birth signs are estimated without an exact time. ')+(tied?'The leading roles tied. Their display order has no special meaning.':'The two roles are prompts to compare with your own experience.'))+'</details>';
  return [title,tied?'One of two equally weighted roles':i?'Another way to approach a problem':'A role to explore',p('This role is about '+gift+'.')+p(scene)+p(question)+(i?p('Think of a time when '+roles[result.primary][0]+' would have taken the lead. What changes if you '+tryIt+' instead?'):p('Next time, '+tryIt+'.'))+'\n\n<div class="qm-map">'+explain+'</div>'];
 };
 return {id:'archetypal-role',title:'Two roles you can try',intro:'You might recognise one at work and another at home. See which one fits a recent experience.',rows:[row(result.primary,0),row(result.secondary,1)]};
}
// Six applications. The two inputs determine the example and the question independently.
function synthesis(r){
 const a=r.astrology,n=r.numerology,t=r.temporal;
 const lp=theme(n.lifePath),stage=theme(t.activePinnacle),yr=theme(t.personalYear),voice=theme(n.expression)||theme(n.birthday),day=theme(n.birthday);
 const focus=[
 ['a quick start','rushing the first decision','trying it once'],
 ['a dependable routine','staying with a method after it stops helping','a familiar example'],
 ['a chance to compare ideas','adding more options when you already have enough','a short conversation'],
 ['a sense of belonging','taking responsibility for everyone’s comfort','a story about someone familiar'],
 ['the chance to share your work','waiting for praise before you trust your effort','a live demonstration'],
 ['a careful eye for detail','polishing a part that already works','a worked example with clear steps'],
 ['a fair exchange','agreeing to keep the peace','two examples side by side'],
 ['a chance to look more deeply','trying to settle every doubt before you move','a question about why something works'],
 ['a wider view','planning the next adventure before finishing this one','a connection to a bigger idea'],
 ['a clear goal','measuring a good day only by what got finished','a clear goal and a deadline'],
 ['freedom to experiment','changing a useful rule just because it is old','an unusual comparison'],
 ['time to imagine','assuming someone else sees what you picture','a sketch or a story']
 ];
 const entry=body=>focus[signs.indexOf(a[body+'Sign'].name)];
 const tag=(body,label)=>cap(body)+' in '+a[body+'Sign'].name+' · '+label+(a.natalTiming?.exact?'':' · Estimated sign');
 const career=a.natalTiming?.exact&&a.midheaven?.name&&signs.includes(a.midheaven.name)?a.midheaven:null;
 const workIndex=signs.indexOf(career?career.name:a.sunSign.name);
 const work=focus[workIndex];
 const project=['Start a small job you have been waiting for someone else to begin.','Choose a task you can repeat at the same time for a few days.','Put two ways of doing the same job side by side.','Pick a task that makes someone new feel welcome.','Show a colleague a piece of work you are proud of.','Find one detail that often trips people up.','Look at how a shared task gets divided.','Find out why the same problem keeps coming back.','Try a method you learned outside your usual field.','Set a clear finish line for a task that keeps growing.','Try a different tool on a familiar job.','Sketch what you would like the result to look like.'][workIndex];
 const buying={1:'What could I start with what I have?',2:'Who else would use this?',3:'Would this help me share something I have made?',4:'Where would it fit in my routine?',5:'Could I borrow one first?',6:'Whose need would this meet?',7:'What do I still need to check?',8:'What limit did I agree to before I started looking?',9:'Which unfinished job would this help me complete?',11:'What do I know beyond my first impression?',22:'What could I make with this?',33:'Could someone show me how to use it first?'};
 const mercury=entry('mercury'),moon=entry('moon');
 const link=a.natalTiming?.exact&&a.aspects.find(x=>x.planet1==='Mercury'&&x.planet2==='Venus'&&x.aspect==='Conjunction');
 const meaning=link?'Mercury and Venus are '+link.angle.toFixed(2)+'° apart. Mercury represents words and Venus represents what draws your attention. Try pairing a clear explanation with something worth looking at.':'In this tradition Mercury represents communication. Try teaching a small skill using '+mercury[2]+'.';
 const money=['the chance to begin straight away','something you can use for years','having several options','a more welcoming home','something you can share proudly','a small improvement in a daily task','something you and a friend can enjoy together','privacy','a chance to explore','a long-term goal','a clever solution','an experience you can lose yourself in'][signs.indexOf(a.venusSign.name)];
 const pause=['a change of pace','sitting in a familiar spot','a short chat','a few moments at home','playing a favourite song','clearing one small surface','a walk with someone you enjoy','a few minutes in private','a different route home','a clear end to the working day','time away from other people’s plans','a moment to daydream'][signs.indexOf(a.moonSign.name)];
 return {id:'synthesis',title:'Life Blueprints',intro:'Try one idea against a real experience. Your chart and numbers offer different ways to look at it.',rows:[
 ['Work you would choose again',career?'Midheaven in '+career.name+' · Life Path '+n.lifePath:tag('sun','Life Path '+n.lifePath),
 p('Think of a task you would happily do again. Was it the result you enjoyed or the way you got there?')+p((career?'The Midheaven is a point astrologers use to explore work.':'The Sun is a symbol for what matters to you.')+' This reading pairs '+work[0]+' with the Life Path theme of '+lp[0]+'.')+p(project+' '+cap(lp[2])+'. Which part would you like to do more often?')],
 ['What feels meaningful',tag('moon','Pinnacle '+t.activePinnacle),
 p('Think of a quiet moment that stayed with you. Was there room for '+moon[0]+'? The Moon offers that question about comfort.')+p('Your current Pinnacle introduces '+stage[0]+'. A useful practice could be as simple as taking a few minutes to '+stage[2]+'.')+p('Try it once without keeping score. Did it feel meaningful to you or simply like another task?')],
 ['When a strength gets in the way',tag('sun','Birthday '+n.birthday),
 p('Think of a time you put a lot of effort into something and still felt stuck. Think about the value of '+entry('sun')[0]+'.')+p('One way that could go too far is '+entry('sun')[1]+'. Does that fit what happened?')+p('Your birthday number offers a question. '+day[1]+' If the pattern feels familiar, what would you do a little differently next time?')],
 ['What is worth the cost?',tag('venus','Personal Year '+n.personalYear),
 p('Picture something you have been thinking of buying. Venus is a symbol for what appeals to you. Part of the appeal might be '+money+'.')+p('The theme of your birthday year is '+yr[0]+'. Ask yourself, “'+buying[t.personalYear]+'”')+p('Compare the purchase with something you already own. What would change on an ordinary day? Check the actual cost and how often you would use it before deciding.')],
 ['Making room for rest',tag('moon','Life Path '+n.lifePath),
 p('The Moon offers a small experiment in comfort. Try '+pause+' after a demanding task.')+p('Your Life Path brings up '+lp[0]+'. If you get caught up in that, what is the first sign that you could use a break?')+p('Notice what helps you feel ready to return. You can keep that small pause even on a busy day.')],
 ['Making an idea easier to share',tag('mercury',theme(n.expression)?'Expression '+n.expression:'Birthday '+n.birthday),
 p(meaning)+p('Your number adds the theme of '+voice[0]+'. Pick something you know well and '+voice[2]+'.')+p('Give someone a chance to try it without your help. Where did they hesitate? Change just that part of the explanation.')]
 ]};
}
// Planet chapters use the same aspect rules as the natal calculator.
// Keep the outer planets connected to a personal placement.
const lenses={
 Sun:'what you want to stand for',Moon:'what helps you feel safe',
 Mercury:'how you explain an idea',Venus:'what feels worth choosing',Mars:'how you take action',
 Jupiter:'where you want to grow',Saturn:'what you can sustain',Uranus:'what you want to change',
 Neptune:'what you imagine',Pluto:'what you find hard to release'
};
const planetStories={
 Mercury:['How you make an idea clear','Think of the last time someone looked puzzled halfway through your explanation.','explain a difficult idea','What did the other person understand well enough to explain back to you?'],
 Venus:['The gestures that matter','Remember a small kindness that stayed with you long after the day was over.','show someone they matter','Which part of that gesture would you love to receive again?'],
 Mars:['The moment you act','Bring to mind a task you kept putting off until something finally got you moving.','get a stalled project moving','What was the smallest action that changed the rest of the day?'],
 Jupiter:['How you find room to grow','Think of a chance you almost turned down because you had never done anything like it.','learn something unfamiliar','What would you try for a week before signing up for a year?'],
 Saturn:['The promises you can keep','Picture a busy week when even a small promise was hard to keep.','keep a commitment','What is the smallest version of that promise you could keep even then?'],
 Uranus:['The rule you would change','Think of a familiar task that still takes twice as long as it needs to.','change an old routine','Which part could you change for one day without disrupting anyone else?'],
 Neptune:['When a hope becomes a plan','Picture something you would love to make real.','give a dream a shape','Which detail could you check with someone who has already tried it?'],
 Pluto:['What you are ready to hand over','Think of something you still look after because you have always done it.','share responsibility','What would you happily let someone else do their own way?']
};
const styles=[
 ['taking the lead','trying your first idea before asking for help','Who might need a little longer to catch up?'],
 ['going at a steady pace','building on something familiar','Is familiarity helping you or keeping you stuck?'],
 ['curiosity','talking through more than one possibility','Which idea deserves a second look before you move on?'],
 ['a sense of belonging','starting with someone you trust','Have you left room for your own needs too?'],
 ['creative confidence','putting a little of your own style into it','Would you still choose this if nobody saw the result?'],
 ['careful attention','fixing the smallest snag first','How will you know when it works well enough?'],
 ['fairness','finding out what each person would prefer','Have you said what you would prefer?'],
 ['looking beneath the surface','naming the part you usually keep to yourself','What could you ask directly instead of guessing?'],
 ['exploration','borrowing an idea from outside your usual world','Which detail might change when you try it here?'],
 ['planning ahead','choosing a finish line and working backwards','Is the original deadline still useful?'],
 ['independent thinking','questioning the usual way of doing things','What is worth keeping from the old way?'],
 ['imagination','picturing the experience from someone else’s side','How could you check whether your picture fits their experience?']
];
const bridges={
 Conjunction:'can be easy to treat as one thing. What changes if you consider them separately?',
 Sextile:'may help each other with a little practice. Where could you deliberately bring them together?',
 Square:'may pull you in different directions. Which needs attention first?',
 Trine:'may come together so easily that you overlook the effort involved. When did the two last work well together?',
 Opposition:'can feel like competing needs. What would give each a turn?'
};
function natalLink(a,body){
 if(!a.natalTiming?.exact||typeof calculateAspect!=='function')return null;
 const place=b=>a[b.toLowerCase()+'Sign'];
 const valid=s=>signs.includes(s?.name)&&Number.isFinite(s.longitude)&&s.longitude>=0&&s.longitude<360;
 const here=place(body);
 if(!valid(here))return null;
 const others=Object.keys(lenses).slice(0,5);
 return others.filter(b=>b!==body&&valid(place(b))).map(b=>calculateAspect(here,place(b),body,b))
 .filter(Boolean).sort((x,y)=>x.orb-y.orb)[0]||null;
}
function dial(a,x){
 const first=x.planet1,second=x.planet2;
 const pos=b=>a[b.toLowerCase()+'Sign'];
 const turn=b=>'rotate('+pos(b).longitude+' 120 120)';
 const label=b=>b+' in '+pos(b).name;
 const desc=label(first)+' and '+label(second)+' · '+x.aspect+' · '+x.angle.toFixed(2)+'° apart';
 const ticks=Array.from({length:12},(_,i)=>'<path transform="rotate('+i*30+' 120 120)" d="M120 14v24"/>').join('');
 return '<figure style="margin:1.25em auto;max-width:26em"><svg role="img" aria-label="'+desc+'" viewBox="0 0 240 240" style="display:block;width:100%;max-width:15rem;margin:auto">'+
 '<circle cx="120" cy="120" r="117" fill="#0B0B0E"/><g stroke="#59656a" fill="none"><circle cx="120" cy="120" r="101"/><circle cx="120" cy="120" r="86"/>'+ticks+'</g>'+
 '<g transform="'+turn(first)+'"><path d="M120 19V50" stroke="#D4A65B"/><circle cx="120" cy="19" r="6" fill="#D4A65B"/></g>'+
 '<g transform="'+turn(second)+'"><path d="M120 34V50" stroke="#a3d1da"/><path d="M120 26l7 8-7 8-7-8Z" fill="#a3d1da"/></g>'+
 '<g text-anchor="middle" fill="#f1dfbd" style="font-family:Georgia,serif"><text x="120" y="118" font-size="26">'+x.angle.toFixed(2)+'°</text><text x="120" y="143" font-size="16">'+x.aspect+'</text></g></svg>'+
 '<figcaption>● '+label(first)+' · outer ring<br>◆ '+label(second)+' · inner ring</figcaption></figure>'+
 '<details><summary>How to read the rings</summary>'+p('Each mark is 30° from the next.<br>Both rings start at Aries at the top and run clockwise.<br>The number in the middle is the shorter angle between the two positions.')+
 p('This '+x.aspect.toLowerCase()+' is '+x.orb.toFixed(2)+'° from the exact angle.<br>We compare the Sun, Moon, Mercury, Venus and Mars, skipping the planet itself.<br>We show the closest match to a major angle within 8°.')+'</details>';
}
function planet(r,body){
 const a=r.astrology,s=a[body.toLowerCase()+'Sign']?.name,i=signs.indexOf(s);
 if(i<0||!Object.prototype.hasOwnProperty.call(planetStories,body))return null;
 const [title,scene,action,ask]=planetStories[body], [quality,method,check]=styles[i];
 const link=natalLink(a,body),far=['Uranus','Neptune','Pluto'].includes(body);
 const lead=far?'Many people born around the same time share this sign.<br>':'';
 let html=p(scene)+p(lead+'In astrology, '+body+' represents '+lenses[body]+' and '+s+' suggests '+quality+'.<br>When you want to '+action+', does '+method+' help?');
 if(link){
  const b=link.planet2;
  const thought=body==='Mercury'&&b==='Venus'&&link.aspect==='Conjunction'?
   'A beautifully worded explanation can feel clear even when a step is missing.<br>Try sketching the idea, then ask someone to use the sketch without your help.<br>Where do they pause?':
   cap(lenses[body])+' and '+lenses[b]+' '+bridges[link.aspect].replace('. ','.<br>');
  html+=dial(a,link)+p(thought);
 }
 const practice={
 Mercury:['Show the first step live.','Use an object the other person already knows.','Ask for their version in one sentence.','Start with a story about a time you felt the same way.'],
 Venus:['Invite someone to try something new with you.','Notice a small job you could take off their hands.','Tell them exactly what you appreciated.','Ask whether they want company or some time alone.'],
 Mars:['Give the first attempt five minutes.','Put the tools out before you stop for the night.','Tell someone what you plan to start with.','Begin somewhere you can make mistakes in private.'],
 Jupiter:['Try one session as a beginner.','Borrow the equipment before buying it.','Talk to somebody who stopped halfway through.','Notice which part you keep imagining afterwards.'],
 Saturn:['Protect a short stretch of time for it.','Choose a routine you can manage on a tiring day.','Agree on what counts as enough.','Leave room for a difficult day.'],
 Uranus:['Run one quick trial.','Compare the time each method takes.','Ask who still needs the old step.','Find out who might miss the familiar way.'],
 Neptune:['Make a rough first version.','List the materials you already have.','Describe the idea to someone who will ask hard questions.','Write down the feeling you hope the experience will create.'],
 Pluto:['Offer someone the lead on a small task.','Agree on one result and leave the method open.','Ask which decisions they would like to own.','Notice what you miss when you step back.']
 };
 html+=p(practice[body][i%4]+'<br><strong>'+ask+'</strong>'+(body==='Mercury'?'<br>'+check:''));
 return [title,body+' in '+s+(a.natalTiming?.exact?'':' · Estimated sign'),[],'<div class="qm-planet" style="text-align:center">'+html+'</div>',[],[]];
}
return {build,mount,relationships,archetypes,synthesis,planet};
})();
