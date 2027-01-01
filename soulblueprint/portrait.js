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
// Use only the five personal placements. A tie remains a tie.
const modes=[
 ['Starting','Cardinal','You might be the person who turns a conversation into a first attempt.','When someone mentions a problem, how often do you volunteer before you know what they need?','Ask what has already been tried before offering to take the lead.'],
 ['Staying','Fixed','Remember something you kept working on after the excitement wore off. How much of its value came from showing up again?','When does one more improvement become a way of putting off the moment someone else sees it?','Give someone a working version and watch where they need help.'],
 ['Adapting','Mutable','Recall a plan that fell apart. What did you find a way to save?','When you make a plan work for everyone else, which part of your original idea tends to disappear?','Name one thing you want to keep before agreeing to a change.']
];
const pathFocus={
 1:[0,'choose the direction yourself'],2:[2,'make room for a second voice'],3:[0,'give an idea a voice'],
 4:[1,'build a dependable routine'],5:[2,'try a different route'],6:[1,'care for someone consistently'],
 7:[1,'stay with a difficult question'],8:[0,'decide where your time goes'],9:[2,'let go of work that is ready to share'],
 11:[0,'put a first impression into words'],22:[1,'build something others can rely on'],33:[2,'adapt a lesson to the learner']
};
function patterns(r,m=model(r)){
 const personal=bodies.slice(0,5).map(b=>m.all.find(x=>x.body===b));
 const n=r.numerology,focus=pathFocus[n.lifePath];
 if(personal.some(x=>!x)||!focus)return '';
 const groups=modes.map((_,i)=>personal.filter(x=>signs.indexOf(x.sign)%3===i));
 const max=Math.max(...groups.map(g=>g.length));
 const leaders=[0,1,2].filter(i=>groups[i].length===max);
 const i=leaders[0],tie=leaders.length>1,other=leaders[1];
 const action=['begin','keep going','change course'];
 const places=personal.map(x=>x.house);
 const shared=m.exact&&places.find(h=>areas[h]&&places.filter(v=>v===h).length>=3);
 const setting=shared?'Think about '+areas[shared]+' (House '+shared+').':'Think of a project you cared about enough to finish.';
 const title=tie?['','When to begin and when to keep going','When to change the plan'][other]:
 ['The first step and the next one','Knowing when it is ready','What to keep when plans change'][i];
 const story=tie?'Your chart gives equal space to two themes. Think of a time you had to decide whether to '+action[i]+' or '+action[other]+'. What helped you choose?':modes[i][2];
 const symbol='Life Path '+n.lifePath+' invites you to '+focus[1]+'. ';
 const bridge=tie?(leaders.includes(focus[0])?'Would that favour one of those two choices?':'What happens if you give yourself a third option?'):
 focus[0]===i?['What happens after you have made the first move?','How do you recognise the point where persistence has done its job?','Which parts of the plan can change without losing the reason you started?'][i]:
 [['','Starting can be exciting. Which small promise will still make sense on a busy day?','What if the best first move is to leave the decision open?'],
 ['How much time does an old commitment leave for a new choice?','','What would count as finished if someone needed it tomorrow?'],
 ['While you weigh the options, who ends up choosing the direction?','Which small routine would give you more freedom to improvise?','']][i][focus[0]];
 const blind=tie?'It can be easy to switch between two familiar responses. When would it help to '+action[[0,1,2].find(v=>!leaders.includes(v))]+' instead?':modes[i][3];
 const trial=tie?modes[[0,1,2].find(v=>!leaders.includes(v))][4]:modes[i][4];
 const guide=themes[n.expression]?'Expression '+n.expression+' suggests '+themes[n.expression]+'. '+sentence(acts[n.expression]):sentence(acts[n.lifePath]);
 const chart=groups.map((g,j)=>'<div><strong>'+modes[j][0]+'</strong><span aria-hidden="true">'+[0,1,2,3,4].map(v=>'<i'+(v<g.length?' class="filled"':'')+'></i>').join('')+'</span><small>'+g.length+' of 5</small></div>').join('');
 const why=groups.map((g,j)=>g.length?para(modes[j][1]+' signs suggest '+modes[j][0].toLowerCase()+'. '+new Intl.ListFormat('en-AU').format(g.map(x=>x.body+' in '+x.sign))+'.'):'').join('');
 return '<h3>Your Hidden Patterns</h3><h4>'+title+'</h4>'+para(setting+' '+story)+
 '<figure><div class="qm-modes">'+chart+'</div><figcaption>'+(m.exact?'Birth chart':'Estimated from your birth date')+' · Each filled dot counts one placement.</figcaption></figure>'+
 para(symbol+bridge)+'<h4>A possible blind spot</h4>'+para(blind)+'<h4>Try it once</h4>'+para(trial+' '+guide)+
 '<details><summary>What shaped this pattern?</summary>'+para('Astrology groups signs by how they approach change. The dots count the Sun, Moon, Mercury, Venus and Mars. They do not measure your personality.')+why+para('Life Path comes from your birth date.'+(themes[n.expression]?' Expression uses the letters of the name you entered.':'')+' The connections are symbolic. Keep what fits your experience.')+'</details>';
}
function proseParts(value){
 const clean=value.replace(/[ \t]*\u2014[ \t]*/g,' · ');
 const parts=clean.split(/(?<=[.!?])\s+(?=[A-Z0-9“‘"'])/g);
 const result=[];
 for(const part of parts){
  if(result.length&&!/(?:· |are )[AEIOU]\.$/.test(result[result.length-1])&&/(?:\b(?:Mr|Ms|Mrs|Dr|St|Prof)|\b[A-Z])\.$/.test(result[result.length-1]))result[result.length-1]+=' '+part;
  else result.push(part);
 }
 return result;
}
function lines(scope){
 const walk=document.createTreeWalker(scope,4),nodes=[];
 while(walk.nextNode()){
  const node=walk.currentNode,el=node.parentElement;
  if(!node.data.trim()||el.closest('svg,button,pre,code,script,style,input,textarea,[contenteditable],#openingName'))continue;
  if(/[.!?]\s|\u2014/.test(node.data))nodes.push(node);
 }
 for(const node of nodes){
  const prose=node.parentElement.closest('p,li,dd,blockquote,figcaption,.reading-content,.section-description');
  const parts=prose?proseParts(node.data):[node.data.replace(/[ \t]*\u2014[ \t]*/g,' · ')];
  if(parts.length===1){if(parts[0]!==node.data)node.data=parts[0];continue}
  const frag=document.createDocumentFragment();
  parts.forEach((part,i)=>{if(i)frag.append(document.createElement('br'));frag.append(part)});
  node.replaceWith(frag);
 }
}
// Sign-specific prompts for three different situations, in zodiac order.
const identityTraits=[
 ['Initiative','choosing your own starting point','a short burst of movement','suggesting a first move'],
 ['Steadiness','building something that lasts','a familiar rhythm you can count on','taking time to get your bearings'],
 ['Curiosity','finding a fresh way to explain things','talking it through with someone','asking a question that gets people talking'],
 ['Belonging','making a place feel like home','time with someone you trust','making sure nobody feels left out'],
 ['Expression','putting your own stamp on a project','hearing what someone genuinely enjoyed','sharing something you are excited about'],
 ['Usefulness','making a tricky task easier','putting one small thing in order','noticing a practical detail others missed'],
 ['Fairness','finding a solution both people can live with','a calm conversation without interruptions','making space for a second opinion'],
 ['Depth','understanding what lies behind a choice','privacy before you talk about a feeling','listening for what has yet to be said'],
 ['Discovery','exploring a question beyond your usual world','a change of scene','bringing a bigger possibility into the conversation'],
 ['Direction','turning a distant goal into something reachable','a clear plan for what comes next','clarifying what everyone is working towards'],
 ['Independence','trying an idea that challenges a familiar rule','space to think in your own way','asking why the group does things this way'],
 ['Imagination','giving an idea a form others can feel','quiet time with music or a story','picking up on the mood in the room']
];
// Sun element by Moon element. A concrete situation for each pairing.
const pairings=[
 ['A new challenge might lift your spirits as well as spark your interest. How do you tell excitement from a promise you want to keep?',
 'You might love a bold start and still want a predictable evening. Which routine would make a new adventure easier?',
 'A quick yes can come before you have talked the idea through. Who could help you hear your own doubts?',
 'You might want to go first and still need reassurance. What would you like someone to say before you begin?'],
 ['You may want a reliable result but feel better once something is in motion. What could you try without changing the whole plan?',
 'A familiar way of doing things can feel comforting long after it stops being useful. If you were starting again, which part would you keep?',
 'A plan may look solid on paper and still leave you wanting a conversation. Whose question could change one detail?',
 'A practical solution can leave a feeling untouched. When did you last want someone to listen before offering a fix?'],
 ['Talking through every option might leave you restless. Which one could you try before the next conversation?',
 'You can enjoy exploring possibilities and still crave a firm arrangement. What needs to be settled by tonight?',
 'Another perspective can bring relief or simply add another choice. What would count as enough information?',
 'An explanation may make sense before it feels right. What do you notice when you give yourself a quiet evening to decide?'],
 ['You might care deeply about how someone feels and still want to act quickly. What could you ask before jumping in?',
 'A small reliable gesture can say something that is hard to put into words. Which one would you welcome on a difficult day?',
 'You might sense a change in the room and want to talk about it straight away. How could you check your impression gently?',
 'When someone shares a worry, their mood can linger. What helps you tell their feelings apart from your own?']
];
function identity(r){
 const a=r.astrology,n=r.numerology,timed=!!a.natalTiming?.exact;
 const index=k=>signs.indexOf(a[k+'Sign']?.name);
 const s=index('sun'),m=index('moon'),u=timed?index('rising'):-1;
 if(s<0||m<0)return {html:'',notes:{}};
 const sun=identityTraits[s],moon=identityTraits[m],rise=identityTraits[u];
 const label=(name,i)=>name+' in '+signs[i]+(timed?'':' (estimated)');
 const house=k=>timed&&areas[a.planetHouses?.[k]];
 const question=(k,otherwise)=>house(k)?'Think about '+house(k)+' (House '+a.planetHouses[k]+').':otherwise;
 const path=themes[n.lifePath],urge=themes[n.soulUrge],outer=themes[n.personality];
 const notes={
 sun:question('sun','Think of a decision you made without asking for advice.')+' If '+sun[1]+' mattered most, which option would you choose?'+(path?' Life Path '+n.lifePath+' adds the theme of '+path+'. Would that change your choice?':''),
 moon:(house('moon')?'After a demanding day, what helps you unwind when it comes to '+house('moon')+' (House '+a.planetHouses.moon+')?':'Think back to the end of a difficult day.')+' Would '+moon[2]+' help you feel more settled?'+(urge?' Your Soul Urge '+n.soulUrge+' brings up '+urge+'. Is that something you want in the moment or only once you have had time to rest?':''),
 'life-path':path?'Think of a time when '+path+' felt worthwhile. Did it give you a chance to '+acts[n.lifePath]+'?'+(themes[r.temporal.activePinnacle]?' Your current Pinnacle '+r.temporal.activePinnacle+' highlights '+themes[r.temporal.activePinnacle]+'. '+(n.lifePath===r.temporal.activePinnacle?'Where does that familiar theme deserve a fresh approach?':'How would you make room for both this week?'):''):''
 };
 if(rise) notes.rising='Imagine joining a group for the first time. Would you start by '+rise[3]+'?'+(outer?' In name numerology, Personality '+n.personality+' points to '+outer+'.':'')+' Ask someone what they noticed first and what took longer to discover.';
 const brief={
 sun:'Think of two things you could do with a free afternoon. Which would give you more of a chance to focus on '+sun[1]+'?',
 moon:'Imagine that afternoon follows a hard week. Would you still choose the same thing or make room for '+moon[2]+'?'+(urge?' Your Soul Urge '+n.soulUrge+' uses the vowels in the name you entered. Would '+urge+' feel restful or like another job?':''),
 rising:rise?'You arrive somewhere new. If you begin by '+rise[3]+', would anyone guess that you might also appreciate '+moon[2]+'?':'',
 'life-path':'Your birth date gives Life Path '+n.lifePath+'. Its theme is '+path+'. Where have you chosen that even when nobody asked you to?'
 };
 const glyphs=[
 '<circle cx="24" cy="24" r="8"/><path d="M24 7v5m0 24v5M7 24h5m24 0h5M12 12l4 4m16 16 4 4M12 36l4-4m16-16 4-4"/>',
 '<path d="M29 10a15 15 0 1 0 9 22A16 16 0 0 1 29 10Z"/><path d="M34 14v8m-4-4h8"/>',
 '<path d="M7 28h34M14 28a10 10 0 0 1 20 0M24 7v6m-14 1 4 4m24-4-4 4M14 34h20M20 39h8"/>',
 '<path d="M24 6l13 18-13 18-13-18Z M24 15l6 9-6 9-6-9Z"/>'
 ];
 const entries=[['sun',label('Sun',s),'What matters to you'],['moon',label('Moon',m),'What helps you settle'],['rising',rise?'Rising · '+signs[u]:'','How you meet people'],['life-path',path?'Life Path '+n.lifePath:'','What you keep returning to']];
 const rows=entries.map(([key,name,hint],i)=>!name?'':'<details style="margin:0;border:0;padding:0"><summary style="padding:.65rem 0;line-height:1.4"><svg aria-hidden="true" viewBox="0 0 48 48" width="44" height="44" style="display:block;margin:0 auto .35rem" fill="none" stroke="#D4A65B" stroke-width="1.8" stroke-linecap="round"><circle cx="24" cy="24" r="23" fill="#0B0B0E" stroke="#4C7F8E"/>'+glyphs[i]+'</svg>'+esc(name)+'<small style="display:block;font-weight:400">'+hint+'</small></summary>'+para(brief[key])+'</details>').filter(Boolean);
 const join='<div aria-hidden="true" style="margin:auto;width:1px;height:1.1rem;background:#D4A65B"></div>';
 const shared=s===m?'Your Sun and Moon share '+signs[s]+'.':elements[s%4]===elements[m%4]?'Your Sun and Moon both fall in '+elements[s%4]+' signs.':'Your Sun brings '+elements[s%4]+' and your Moon brings '+elements[m%4]+'.';
 const overview=timed?shared+' '+pairings[s%4][m%4]:'The Sun and Moon are estimated from your birth date. A birth time and place help confirm the Moon and Rising sign.';
 const link=rise?'If your first instinct is to '+['take the lead','pause and look around','ask a question','welcome someone','share your enthusiasm','notice what needs doing','invite another view','listen closely','suggest a new direction','clarify the goal','challenge an old rule','read the room'][u]+', how could you use that to help with '+(path||sun[1])+'?':'';
 return {html:'<section class="qm-identity" aria-label="Your personality at a glance"><h3>'+esc(s===m?sun[0]+' in two parts of your life':sun[0]+' and '+moon[0].toLowerCase())+'</h3>'+para(overview)+para('Open a symbol to explore a question from your reading.')+rows.join(join)+(link?para(link):'')+'</section>',notes};
}
function render(r){
 const m=model(r),a=r.astrology;
 const portrait=identity(r);
 const chapter=document.getElementById('qm-hidden-patterns');
 if(chapter){chapter.innerHTML=patterns(r,m);chapter.hidden=!chapter.innerHTML;}
 document.getElementById('qm-portrait').innerHTML=portrait.html+para(m.opening)+para(m.decision)+para(m.action)+graph(m)+angle(m.closest)+integration(r)+timeline(r,m);
 const letter=document.querySelector('#openingLetterBody p');
 if(letter)letter.textContent='As you read, look for a time when '+themes[r.numerology.lifePath]+' helped you. Can you remember a time when a different approach worked better?';
 for(const key of ['sun','moon','rising','life-path']){
  const card=document.querySelector('#readingsContainer [data-highlight="'+key+'"] .reading-content');
  if(!card)continue;
  if(!portrait.notes[key])continue;
  const p=document.createElement('p');
  p.textContent=portrait.notes[key];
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
 for(const id of ['qm-hidden-patterns','readingHighlights','openingLetterBody','readingsContainer','readingClosing']){
  const root=document.getElementById(id);if(root)lines(root);
 }
}
return {patterns,proseParts,identity,model,render,graph,signature,choices,integration,timeline,angle};
})();
