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
return {build,mount};
})();
