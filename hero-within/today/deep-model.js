/* Shared in-depth daily model. Uses existing arithmetic and Astronomy Engine; no network, AI or forecasts. */
(function(root){
'use strict';
const labels=['','Initiative','Connection','Expression','Structure','Discovery','Care','Discernment','Responsibility','Completion'];
const archetypes=['','The Thoughtful Pioneer','The Patient Listener','The Creative Communicator','The Steady Builder','The Curious Explorer','The Guardian of What Matters','The Quiet Investigator','The Wise Steward','The Thoughtful Finisher'];
const dayIntent=['','Choose a small reversible beginning.','Give someone a chance to share their perspective.','Turn one idea into a clear expression.','Make one practical detail more dependable.','Try one low-risk variation on a familiar approach.','Offer care that fits your real capacity.','Distinguish what you know from what you assume.','Review the real cost and benefit of a commitment.','Finish or set aside something that has served its purpose.'];
const universalCheck=['','What could I begin without waiting for permission?','Whose perspective have I not heard?','Can I make the idea easier to understand?','What practical detail is missing?','What alternative could I test safely?','Does my choice respect both my needs and someone else’s?','What evidence might change my mind?','What time and resources will this really take?','What would a fair conclusion look like?'];
const shadows=['','Rushing into action before understanding the problem.','Agreeing so quickly that your own preference disappears.','Talking about an idea instead of doing something with it.','Confusing a stable routine with one that cannot be changed.','Treating novelty as progress before testing its value.','Confusing generosity with an obligation to carry everything.','Using further research to postpone a decision you can already make.','Measuring your worth by output or responsibility.','Letting past effort prevent a fair ending.'];
const domainActions={
 work:['Spend ten minutes on a task that has no clear starting point.','Check what a shared task actually requires.','Explain a complicated idea in five simple sentences.','Write the next three steps of one task so you can return to it.','Compare one new method with your usual approach.','Identify which tasks need your attention and which could be shared.','Identify one unanswered question before doing more research.','Choose one task according to impact rather than urgency alone.','Define a useful finish for one project.'],
 relationships:['Make a small invitation without expecting a particular answer.','Ask a question and listen without preparing a reply.','Tell someone exactly what you appreciate.','Clarify one promise before it becomes an assumption.','Try a different way to spend a short time together.','Offer one manageable gesture of care and leave space for their choice.','Pause before replying to a non-urgent difficult message.','Discuss a boundary using a specific example rather than a judgement.','Clarify or release an expectation without ignoring genuine concerns.'],
 wellbeing:['Choose one manageable activity that suits your current energy.','Ask for help with something you do not have to manage alone.','Make room for a simple activity you enjoy.','Put a realistic break on your schedule.','Change one ordinary routine in a comfortable, safe way.','Give yourself the same reasonable consideration you offer others.','Take a short quiet pause and notice what you need.','Check what is draining your time before accepting another task.','Set aside an unnecessary demand and choose a manageable next step.'],
 decisions:['Identify the smallest reversible step.','Ask one person affected by the decision what matters to them.','Write the issue in a single clear sentence.','Check the practical requirements, including time and effort.','Compare one familiar option with an alternative.','List what is yours to do, what can wait and what can be shared.','Write confirmed facts separately from assumptions.','Compare cost, benefit and opportunity cost before committing.','Identify what is worth retaining and what can be completed fairly.'],
 creativity:['Make a rough first version without polishing it.','Invite one constructive perspective.','Find a way to make a useful idea beautiful or memorable.','Prepare the materials and finish one clear step.','Experiment with a different form, tool or viewpoint.','Make something small for someone if it feels enjoyable.','Review your unfinished ideas and choose one to revisit.','Select one worthwhile project instead of starting several.','Finish, archive or set aside a project deliberately.']
};
const houses=['','Identity and approach','Resources and values','Communication and learning','Home and family','Play and creativity','Daily routines','Relationships','Shared resources and trust','Knowledge and perspective','Public work and direction','Community and friendships','Rest and private reflection'];
const houseActions=['','Notice how you want to show up before accepting someone else’s agenda.','Check what is genuinely worth your time or resources.','Ask one useful question or clarify a message.','Make one manageable gesture that supports your home life.','Save some space for making or playing without needing a result.','Simplify one routine that creates unnecessary effort.','Ask rather than assume what another person wants.','Clarify responsibilities and respect boundaries.','Turn one piece of information into something you can use.','Choose one contribution you want to make rather than chasing recognition.','Connect with someone around a shared interest.','Leave quiet space to process what has happened.'];
const meanings={Sun:'identity and direction',Moon:'feelings and comfort',Mercury:'communication and learning',Venus:'appreciation and values',Mars:'initiative and effort',Jupiter:'growth and perspective',Saturn:'structure and commitments',Uranus:'change and independence',Neptune:'imagination and discernment',Pluto:'patterns and change'};
const aspectAdvice={conjunction:'Notice where these two themes meet in an actual situation.',opposition:'Consider both priorities without forcing an either-or choice.',square:'Name the trade-off and choose one manageable step.',trine:'Notice what already works and use it deliberately.',sextile:'Test a small useful opportunity without assuming the outcome.'};
const normal=x=>((x%360)+360)%360;
const signed=x=>normal(x+180)-180;
const round=(n,d=2)=>Number(n.toFixed(d));
function angular(longitude){const total=Math.round(normal(longitude)*60)%21600;const degree=Math.floor(total/60)%30, minute=total%60;return degree+'°'+String(minute).padStart(2,'0')+'′';}
function approximateContacts(natal,start,end,A){
 const longitude=t=>normal(A.Ecliptic(A.GeoVector('Moon',new Date(t),true)).elon);
 const contacts=[];let t=start.getTime(), prev=longitude(t), unwrapped=prev;
 while(t<end.getTime()){
  const next=Math.min(t+3600000,end.getTime()), value=longitude(next), delta=signed(value-prev);
  if(delta>0){
   const hi=unwrapped+delta;
   for(const planet of natal){
    const target=planet.longitude+360*Math.ceil((unwrapped-planet.longitude)/360);
    if(target<unwrapped||target>hi)continue;
    let low=t,high=next;
    for(let i=0;i<16;i++){const mid=(low+high)/2;const angle=unwrapped+signed(longitude(mid)-prev);if(angle<target)low=mid;else high=mid;}
    const at=new Date((low+high)/2);
    if(at>=end)continue;
    if(!contacts.some(x=>x.body===planet.body&&Math.abs(Date.parse(x.timestamp)-at.getTime())<120000))contacts.push({body:planet.body,sign:planet.sign,degree:planet.degree,timestamp:at.toISOString(),meaning:meanings[planet.body]});
   }
  }
  unwrapped+=delta;prev=value;t=next;
 }
 return contacts.sort((a,b)=>a.timestamp.localeCompare(b.timestamp));
}
function build({cycles,profile,observations}, api=root){
 const {personalYear:y,personalMonth:m,personalDay:d,universalDay:u,targetDate:date,timeZone:zone}=cycles, n=api.reduceToSingleDigit(y,false), life=api.calculateLifePath(profile.birthDate);
 const dayIndex=Math.floor(Date.parse(date+'T00:00:00Z')/86400000), variant=((Math.floor(dayIndex/9)%3)+3)%3;
 const sky=observations?.sky, natal=observations?.natal, result={date,zone,life,natalAvailable:!!natal?.length,events:[],archetype:archetypes[d],intro:dayIntent[d],yearTheme:labels[n],monthTheme:labels[m],dayTheme:labels[d],universalTheme:labels[u],check:universalCheck[u],shadow:shadows[d],domains:Object.fromEntries(Object.entries(domainActions).map(([k,v])=>[k,v[d-1]])),missions:[],numbers:[],positions:[],contacts:[],aspects:[],houses:[],limits:[],sky:null};
 const add=(cycle,calculation,value)=>result.numbers.push({cycle,calculation,value});
 add('Personal Year',cycles.calculation.formula,y);add('Personal Month',cycles.calculation.monthFormula,m);add('Personal Day',cycles.calculation.dayFormula,d);
 add('Universal Year',date.slice(0,4)+' → '+cycles.universalYear,cycles.universalYear);add('Universal Month',cycles.universalYear+' + '+Number(date.slice(5,7))+' → '+cycles.universalMonth,cycles.universalMonth);add('Universal Day',cycles.universalMonth+' + '+Number(date.slice(8))+' → '+u,u);
 add('Life Path','Birth-date numerology',life);
 result.daysToNextYear=Math.round((Date.parse(cycles.nextCycleStart+'T00:00:00Z')-Date.parse(date+'T00:00:00Z'))/86400000);
 const patterns=[api.reduceToSingleDigit(life,false),n,m,d,u];const repeated=[...new Set(patterns)].filter(x=>patterns.filter(y=>y===x).length>=2);
 result.pattern=repeated.length?(repeated.length===1?'Number '+repeated[0]+' appears':'Numbers '+new Intl.ListFormat('en-AU').format(repeated.map(String))+' appear')+' more than once across your birth and daily cycles. Use the recurring themes as questions, not predictions.':'The selected birth and timing numbers are distinct. Look for a useful balance rather than forcing a pattern.';
 if(patterns.includes(3)&&patterns.includes(6)&&patterns.includes(9))result.pattern+=' The numbers 3, 6 and 9 are present across these cycles: a symbolic invitation to link expression, care and completion.';
 if(sky){
  const at=new Date(sky.timestamp), moon=sky.current.find(x=>x.body==='Moon');result.sky={timestamp:sky.timestamp,phase:sky.phase,moonSign:moon?.sign,illumination:null};
  try{const f=api.Astronomy.Illumination('Moon',at).phase_fraction;if(Number.isFinite(f)&&f>=0&&f<=1)result.sky.illumination=Math.round(f*100)}catch{}
  result.positions=sky.current.map(p=>({body:p.body,sign:p.sign,degree:angular(p.longitude)}));
  try {
   const evening=api.QMEphemeris.instant(date,'23:00',zone), f=api.Astronomy.Illumination('Moon',evening).phase_fraction;
   if(Number.isFinite(f)&&f>=0&&f<=1)result.sky.eveningIllumination=Math.round(f*100);
  }catch{}
  try {
   const start=api.QMEphemeris.instant(date,'00:00',zone),end=api.QMEphemeris.instant(api.shiftCivilDate(date,7),'00:00',zone);
   const seasons={mar_equinox:'March equinox',jun_solstice:'June solstice',sep_equinox:'September equinox',dec_solstice:'December solstice'};
   for(const year of new Set([start.getUTCFullYear(),end.getUTCFullYear()]))for(const [name,label] of Object.entries(seasons)){
    const t=api.Astronomy.Seasons(year)[name].date;if(t>=start&&t<end)result.events.push({label,timestamp:t.toISOString()});
   }
   const signs=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
   const next=api.QMEphemeris.instant(api.shiftCivilDate(date,2),'00:00',zone);
   for(const e of approximateContacts(signs.map((sign,i)=>({body:sign,sign,longitude:i*30})),start,next,api.Astronomy))result.events.push({label:'Moon enters '+e.sign,timestamp:e.timestamp});
   result.events.sort((a,b)=>a.timestamp.localeCompare(b.timestamp));
  }catch{result.limits.push('Upcoming celestial event calculation unavailable for this date.');}

  if(natal?.length){
   result.aspects=api.QMEphemeris.transits(natal,sky.current).slice(0,8).map(a=>({...a,orb:round(a.orb),reflection:'Symbolic focus: '+meanings[a.transiting]+'; your natal emphasis: '+meanings[a.natal]+'. '+aspectAdvice[a.aspect]}));
   try{const start=api.QMEphemeris.instant(date,'00:00',zone),end=api.QMEphemeris.instant(api.shiftCivilDate(date,1),'00:00',zone);result.contacts=approximateContacts(natal,start,end,api.Astronomy).map(p=>({...p,degree:angular(natal.find(n=>n.body===p.body).longitude)}))}catch{result.limits.push('Lunar contact times unavailable for this local date.');}
   try{const location=api.QMEphemeris.birthLocation(profile.birthPlace), birth=api.QMEphemeris.natal(profile);if(!location||!birth?.exact)throw Error('Missing coordinates');
    const angles=api.QMEphemeris.chartAngles(new Date(birth.timestamp),location,natal.find(p=>p.body==='Sun').longitude,natal.find(p=>p.body==='Moon').longitude);
    if(!Number.isFinite(angles.ascendant))throw Error('No ascendant');
    const signIndex=Math.floor(normal(angles.ascendant)/30);
    result.ascendant=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'][signIndex];
    const grouped={};for(const p of sky.current){const h=(Math.floor(normal(p.longitude)/30)-signIndex+12)%12+1;(grouped[h]??=[]).push(p.body);}
    result.houses=Object.entries(grouped).map(([h,planets])=>({house:Number(h),title:houses[h],planets,reflection:houseActions[h]}));
   }catch{result.limits.push('Whole Sign houses omitted: a resolved birthplace and valid birth time are required.');}
  }else result.limits.push('Natal transits, personal lunar contacts and houses require birth time and a recognised birth time zone; houses also require birthplace coordinates.');
 }else result.limits.push('Sky calculations unavailable. Numerology and practical reflection remain available.');
 // Shift the mission order on successive cycles; the content follows daily and universal numbers.
 const first=['work','creativity','decisions'][variant];result.missions=[result.domains[first],domainActions.relationships[d-1],domainActions.wellbeing[u-1]];
 result.evening=d===u?'Where did '+labels[d].toLowerCase()+' help you make a more thoughtful choice?':'Where did '+labels[d].toLowerCase()+' and '+labels[u].toLowerCase()+' help you make a more thoughtful choice?';
 return result;
}
const api={build,approximateContacts,angular,domainActions,labels};root.QMDeepDaily=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
