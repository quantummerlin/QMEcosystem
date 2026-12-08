/* Deterministic shared reading model; no network or AI. */
(function(root){
const themes=['','Begin deliberately','Make room for connection','Express what matters','Build a sustainable rhythm','Explore a new approach','Care with boundaries','Make space for reflection','Use resources wisely','Complete and release'];
const actions=['','Choose one small first step','Ask someone what they need','Express one idea in your own words','Finish one practical task','Try one unfamiliar approach','Offer help within your limits','Spend five minutes in quiet reflection','Review one resource or commitment','Complete or release one unfinished task'];
const planetThemes={Sun:'identity and direction',Moon:'emotional needs',Mercury:'communication and learning',Venus:'values and connection',Mars:'motivation and action',Jupiter:'growth and perspective',Saturn:'structure and responsibility',Uranus:'change and independence',Neptune:'imagination and discernment',Pluto:'change and agency'};
function make(profile,date,zone,convention){
 const t=root.calculateTemporalCycles(profile.birthDate,date,{timeZone:zone,convention});
 let sky=null,warning='';try{sky=root.QMEphemeris.sky(profile,date,zone)}catch(e){warning=e.message}
 const natal=sky?.natal||[], personal=natal.filter(p=>['Sun','Moon','Mercury','Venus','Mars'].includes(p.body)), counts={};
 personal.forEach(p=>counts[p.sign]=(counts[p.sign]||0)+1);
 const dominant=Object.entries(counts).sort((a,b)=>b[1]-a[1])[0], sign=dominant?.[1]>=3?dominant[0]:null;
 const element=sign?(['Taurus','Virgo','Capricorn'].includes(sign)?'grounded persistence':['Aries','Leo','Sagittarius'].includes(sign)?'initiative':['Gemini','Libra','Aquarius'].includes(sign)?'curiosity and exchange':'emotional awareness'):null;
 const y=root.reduceToSingleDigit(t.personalYear,false),m=t.personalMonth,d=t.personalDay;
 const top=sky?.transits.slice(0,3)||[], focus=top[0];
 const title=themes[d], pattern=m===d?'Month and Day repeat '+d+'. Consider the shared theme of '+themes[d].toLowerCase()+'.':'Month '+m+' and Day '+d+' offer complementary reflection themes.';
 const sections=[
 ['Daily theme',title+'. Your annual cycle invites you to '+themes[y].toLowerCase()+'. Today, '+themes[d].toLowerCase()+'. '+pattern],
 ['Natal integration',sign?dominant[1]+' personal planets in '+sign+' suggest exploring '+element+'. Treat this as a symbolic lens, not a fixed trait.':'Explore how your Life Path '+root.calculateLifePath(profile.birthDate)+' symbolism relates to today’s choices.'],
 ['Cosmic influences',sky?sky.phase+' at '+sky.timestamp+'. '+(top.length?top.map(x=>x.transiting+' '+x.aspect+' natal '+x.natal+' (orb '+x.orb.toFixed(2)+'°)').join('; ')+'. Reflect on '+planetThemes[focus.natal]+'.':'No selected major natal transit within the 2° orb, or natal data unavailable.'):'Astronomical data unavailable: '+warning],
 ['Career and purpose',actions[d]+'. Consider whether this serves your longer-term direction.'],
 ['Abundance and resources','Review one use of time, money or energy through the lens of '+themes[y].toLowerCase()+'. Choose a sustainable limit.'],
 ['Relationships','Make space for '+themes[m].toLowerCase()+'. Ask rather than assume what another person needs.'],
 ['Wellbeing','Choose a manageable moment of rest or movement. Your needs and abilities matter more than any symbolic cycle.'],
 ['Shadow reflection',element?'When might '+element+' become an obstacle? What alternative response could you try?':'When does your preferred way of responding stop helping you?'],
 ['Daily affirmation','I can '+themes[d].toLowerCase()+' while respecting my needs and the needs of others.'],
 ['Evening reflection','Where did I '+themes[d].toLowerCase()+' today, and what would I change tomorrow?']
 ];
 return {version:1,date,zone,convention,title,cycles:t,sky,sections,actions:[actions[d],actions[m]===actions[d]?'Write down one idea worth revisiting':actions[m],'Pause and check whether your next choice reflects your values'],affirmation:sections[8][1],evening:sections[9][1],limitations:[...t.limitations.filter(x=>!x.includes('Astronomical transits')),...(sky?.limitations||[]),...(warning?[warning]:[]),'Astronomy sampled at local noon; major transit orbs limited to 2°. Interpretations are symbolic, not predictions.']};
}
root.QMToday={make};
})(globalThis);
