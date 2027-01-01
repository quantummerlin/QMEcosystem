window.QMBook=({container,model:m,profile,context,store,day,synthesis,life,missions,personal,celestial,activation,house,practice,shadow,ritual,journal,integrity,why})=>{
 const a=m.book,c=a.cycles,n=a.natal,t=a.current,I=QMIllustrations,S=QMStory(a,m,context);
 const el=(tag,text,cls)=>{const x=document.createElement(tag);if(text!=null)x.textContent=text;if(cls)x.className=cls;return x};
 const p=s=>el('p',s),heading=s=>el('h2',s);
 function art(svg,cls='figure'){const x=el('div',null,cls);x.innerHTML=svg;return x}
 function fold(title,...items){const x=el('details');x.append(el('summary',title),...items);return x}
 function grid(entries,cls){const x=el('div',null,cls);for(const [k,v] of entries){const y=el('div');y.append(el('small',k),el('strong',v));x.append(y)}return x}
 const by=id=>document.getElementById(id);
 by('theme').textContent=S.title;
 by('reader').textContent=profile.name||'';
 by('opening').textContent='“'+S.quote+'”';
 const snap=grid(['Personal Year','Personal Month','Personal Day','Universal Year','Universal Month','Universal Day'].map((x,i)=>[x,a.nums[i]]),'six');
 const pair=el('div',null,'animals');
 for(const [label,v] of [['Birth year',n.lunar],['Selected day',t.day]])if(v){const x=el('figure');x.append(art(I.animal(v)),el('small',label),el('figcaption',v.label));pair.append(x)}
 container.className='book';
 container.append(heading('Your Message for Today'),p(S.frame),p(S.bridge),p(S.insight),
 heading('Your Numerological Journey'),
 p('Your Personal Year starts on your birthday. Universal numbers use the calendar, so everyone shares them on this date. Use these themes to think through a choice. They cannot tell you what will happen.'),p(S.journey),snap);
 if(String(a.nums[3]).includes('/'))container.append(p('Why two numbers? In '+a.nums[3]+', the first is a special number in numerology. Adding its digits gives the second number, which we use for the month.'));
 const threads=el('div',null,'threads');
 for(const [label,value] of [['Year',m.yearTheme],['Month',m.monthTheme],['Day',m.dayTheme],['Universal day',m.universalTheme]]){const x=el('div');x.append(el('small',label),el('strong',value));threads.append(x)}
 container.append(threads);
 const progress=el('progress');progress.max=a.duration;progress.value=a.duration-a.left;progress.setAttribute('aria-label','Birthday year elapsed');
 const seq=el('div',null,'sequence');
 for(let i=1;i<=9;i++){const x=el('span',i);if(i===reduceToSingleDigit(c.personalYear,false))x.setAttribute('aria-current','step');seq.append(x)}
 container.append(p('Personal Year '+c.personalYear+' · '+m.yearTheme+' · '+Math.floor(progress.value*100/progress.max)+'% complete'),progress,el('small',c.cycleStart+' to '+c.cycleEnd+' · '+a.left+' days until your birthday'),seq);
 const values=[['Life Path',m.life],['Birthday',calculateBirthdayNumber(profile.birthDate)],...a.names];
 const roots=fold('Your birth numbers and life stages',p('Life Path uses your full birth date. Birthday uses just the day of the month.'),grid(values,'roots'),p(m.pattern));
 const debt=calculateKarmicDebt(profile.birthDate,profile.name||'');
 if(debt.hasDebt)integrity.append(p('Traditional karmic numbers in the birthday or name reduction chains · '+debt.numbers.join(', ')+'. These are symbolic associations and carry no judgement.'));
 if(m.ascendant&&a.birth.length){
 const signs='Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces'.split(' ');
 integrity.append(el('h3','Natal Whole Sign houses'));
 for(const x of a.birth)integrity.append(p(x.body+' · '+x.sign+' '+x.degree.toFixed(2)+'° · House '+((signs.indexOf(x.sign)-signs.indexOf(m.ascendant)+12)%12+1)));
 }
 const pin=calculatePinnacles(profile.birthDate),ch=calculateChallenges(profile.birthDate),end=36-reduceToSingleDigit(m.life,false);
 const spans=['0–'+end,(end+1)+'–'+(end+9),(end+10)+'–'+(end+18),(end+19)+'+'];
 const periods=grid(['first','second','third','fourth'].map((k,i)=>['Age '+spans[i],pin[k]+' / '+ch[k]]),'periods');
 periods.children[['first','second','third','fourth'].indexOf(c.activePeriod)].setAttribute('aria-current','step');
 roots.append(el('h3','Pinnacle / Challenge'),p('Read each pair from left to right. The first number represents a theme to explore at that age. The second suggests a skill to practise.'),periods);container.append(roots);
 container.append(heading('Your Astrological Landscape'));
 if(m.sky){
 container.append(p(S.skyIdea),p('Sun in '+a.now[0].sign+' · Moon in '+m.sky.moonSign));
 const symbols='☉☽☿♀♂♃♄♅♆♇';
 const key=el('div',null,'planet-key');
 for(const [i,x] of a.now.entries()){
 const item=el('div');item.append(el('strong',symbols[i]+' '+x.body),el('small','♈♉♊♋♌♍♎♏♐♑♒♓'[Math.floor(x.longitude/30)]+' '+x.sign+' '+x.degree.toFixed(2)+'°'));key.append(item);
 }
 const phase=el('progress');phase.max=360;phase.value=a.angle;phase.setAttribute('aria-label','Lunar elongation through cycle');
 let comparison;
 try{comparison=window.QMEphemeris.resonance(profile,m.date,m.zone)}catch{}
 if(comparison?.birth){
 const {birth:b,current:q,match,days,returnAt,gap}=comparison;
 container.append(heading('Your Lunar Resonance'));
 const moons=el('div',null,'animals');
 for(const [label,x] of [['At birth',b],['Local noon',q]]){
  const figure=el('figure');
  const theta=Math.acos(Math.max(-1,Math.min(1,1-x.lit/50)))*180/Math.PI;
  figure.append(el('strong',label),art(I.moon(x.phaseAngle<180?theta:360-theta),'moon'),el('figcaption',x.phase),el('small',x.lit.toFixed(2)+'% lit'));
  moons.append(figure);
 }
 container.append(moons,phase,el('small','The bar follows the selected day’s lunar cycle.'));
 const balsamic=x=>x.phase==='Waning Crescent'&&x.phaseAngle>=315;
 if(balsamic(b))container.append(p('You were born in the last eighth of the lunar cycle.'),p('In astrology this is called the Balsamic Moon.'));
 const same=match==='same';
 container.append(p(same?'The two Moons share a broad phase.':match==='opposite'?'These phases sit on opposite sides of the lunar cycle.':'These two phases mark different parts of the lunar cycle.'),
 p('At noon the two phase angles are '+gap.toFixed(2)+'° apart.'));
 if(returnAt){
  const clock=new Intl.DateTimeFormat('en-AU',{timeZone:m.zone,day:'numeric',month:'long',year:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date(Math.round(Date.parse(returnAt)/60000)*60000));
  container.append(el('h3',days===0?'Phase return on this date':'Phase return in '+days+(days===1?' day':' days')),p(clock+' · '+m.zone));
 }
 const dayActions=['','start one small piece','ask someone what would be helpful','explain one idea in your own words','write a short list of steps','try a different approach','offer one specific kindness','check the detail you are least sure of','choose a limit on your time','finish one loose end'];
 const waning=q.phaseAngle>180;
 const repeat=reduceToSingleDigit(m.life,false)===reduceToSingleDigit(c.personalYear,false);
 const d=dayActions[c.personalDay];
 const invitation=match==='opposite'?'What would happen if you tried the opposite of your usual first move?':
 same&&waning&&c.personalYear===9?'What have you learnt enough about to share with someone else?':
 same&&waning?'Which unfinished task could you leave a little lighter than you found it?':
 same?'Which familiar way of starting would help you today?':
 waning?'What could you simplify before you take on anything else?':'What is worth giving a little more time to grow?';
 container.append(p('Life Path '+m.life+' · Personal Year '+c.personalYear+' · Personal Month '+c.personalMonth+' · Personal Day '+c.personalDay),
 p(repeat?'Your Life Path and year share a root number, bringing the theme of '+m.yearTheme.toLowerCase()+' into focus.':'Your year suggests '+m.yearTheme.toLowerCase()+' while your month suggests '+m.monthTheme.toLowerCase()+'.'),
 p(invitation));
 if(d)container.append(p('For Personal Day '+c.personalDay+', try to '+d+'.'));
 const more=fold('How the Moons compare',p('At birth · '+b.phaseAngle.toFixed(2)+'° · '+b.zone),p('At noon · '+q.phaseAngle.toFixed(2)+'° · '+m.zone),
 p('A phase return is the moment the angle from Sun to Moon repeats.'),p('The search starts with the selected local date and includes morning returns.'),p('The countdown counts calendar days.'),p('The drawings show the lit fraction in a fixed orientation.'),p('The reflection is symbolic.'));
 if(days===0)more.append(p('The return falls on this date even if it occurs before noon.'));
 if(balsamic(b))more.append(p('Balsamic here means a waning crescent in the final 45° before a new Moon.'));
 if(c.personalYear===9&&c.personalMonth===1)container.append(p('As one chapter closes, Personal Month 1 offers a small beginning.'),p('What could someone else start with the help of what you have already finished?'));
 container.append(more);
 const apogee=window.QMEphemeris.lunarPoints(new Date(b.timestamp)).meanApogee;
 const contacts=window.QMEphemeris.transits([{body:'Mean Black Moon Lilith',longitude:apogee}],a.now);
 if(contacts.length){
  const contact=contacts[0];
  container.append(fold('A connection with natal Lilith',p(contact.transiting+' · '+contact.aspect+' · '+contact.orb.toFixed(2)+'° from exact'),
   p('This is the closest major angle within 2° of your natal Mean Black Moon Lilith at local noon.'),
   p('As a reflection on independence, where would you like to say what you want more clearly?')));
 }
 }else{
 container.append(art(I.moon(a.angle),'moon'),p(m.sky.phase+' · '+(m.sky.illumination==null?'illumination unavailable':m.sky.illumination+'% illuminated at local noon')),phase,el('small','The bar tracks the cycle from one new moon to the next.'),p('A birth time and time zone are needed to compare lunar phases.'));
 }
 const close=m.aspects[0];
 const themes={Sun:'what you want',Moon:'what helps you feel at home',Mercury:'how you explain things',Venus:'what you value',Mars:'where you put your effort',Jupiter:'what you want to learn',Saturn:'what you have promised',Uranus:'what you want to change',Neptune:'what you imagine',Pluto:'what you are ready to leave behind'};
 if(close){
 const first=themes[close.transiting],second=themes[close.natal];
 const contrast=['square','opposition'].includes(close.aspect);
 if(first&&second)container.append(p('The closest angle we found links today’s '+close.transiting+' with the position of '+close.natal+' when you were born. '+(first===second?'Think about '+first+'. Has that changed over the past year?':contrast?'If '+first+' and '+second+' pull you in different directions, what could wait?':'How could '+first+' support '+second+'?')));
 }
 const chart=fold('Explore your sky chart and planets',art(I.wheel(a,m.aspects)),p('Gold shows the sky today.'+(a.birth.length?' Cyan shows the sky at birth. Crimson lines mark angles between the two charts.':'')+' Use the list when symbols overlap.'),key,el('small',a.angle.toFixed(1)+'° from new Moon along the zodiac'));
 if(close)chart.append(p(close.transiting+' '+close.aspect+' natal '+close.natal+' · '+close.orb.toFixed(2)+'° orb. The orb tells you how far the angle is from exact.'));
 if(a.retro.length)chart.append(p('These planets appear to move backwards when seen from Earth. '+a.retro.join(', ')+'.'));
 if(m.houses.length)chart.append(p(m.ascendant+' rising · '+m.houses[0].planets.join(' and ')+' in house '+m.houses[0].house+'. '+m.houses[0].reflection));
 chart.append(celestial,activation,house);container.append(chart);
 }else container.append(p('Sky positions unavailable for this date.'));
 container.append(heading('Chinese Astrology'),pair,p(n.lunar?'The first animal comes from your birth year in the Chinese lunar calendar. The second belongs to the day you chose.':'This animal belongs to the day you chose.'),p(S.link));
 const table=el('table');for(const row of [['Pillar','Birth','Selected date'],...['year','month','day','hour'].map(k=>[k[0].toUpperCase()+k.slice(1),n[k]?.label||'Unavailable',k==='hour'?'Omitted':t[k]?.label||'Unavailable'])]){
 const tr=el('tr');row.forEach((v,i)=>tr.append(el(i&&table.children.length?'td':'th',v)));table.append(tr)}
 const pillars=fold('Your Four Pillars and Five Elements',p('Each pillar pairs an element with an animal. This chart uses the Sun to mark years and months, so the year can differ from the lunar calendar above. Missing birth details can leave some entries blank.'),table);
 const offset=(QMCalendar.elements.indexOf(t.day.element)-QMCalendar.elements.indexOf(n.day.element)+5)%5;
 const action=['shares your element. What would you like to check again?','is generated by your element. Where would sharing your work help someone else?','is controlled by your element. Which limit would make the task manageable?','traditionally controls your element. Which rule makes your task harder?','traditionally nourishes your element. What support could you accept today?'][offset];
 pillars.append(p('Your Day Master combines the element of the day you were born with Yin or Yang. Yours is '+n.day.master+'. Today’s '+t.day.master+' '+action),art(I.elements(n.day.element)),el('small','Gold arrows generate · Cyan arrows control · ✦ Day Master'));
 container.append(pillars);if(t.term)pillars.append(p('Solar term · '+t.term+(t.lunar?' · Lunar year of the '+t.lunar.animal:'')+(t.lunar?.month?' · Month '+t.lunar.month+', day '+t.lunar.day:'')));
 if(n.term)integrity.append(p('Birth solar term · '+n.term+'. Civil birth zone · '+profile.birthZone+'.'));
 // Keep the examples separate from the actions people can tick off.
 const examples=[null,
 ['A blank page is easier to face once it has a heading. Give your first draft a working title.','Someone may be waiting for an invitation. Suggest a time for a walk or a chat.','Choose a starting point small enough for a busy day, like a stretch while the kettle boils.'],
 ['If a job keeps coming back for changes, ask what a finished version needs to include.','A short reply can mean many things. A gentle “Have I caught you at a busy time?” leaves room for an honest answer.','If you usually work through lunch, see if someone can cover for you while you take a break.'],
 ['If a plan feels vague, show someone an example of the result you have in mind.','Instead of a quick thank you, name the moment that made your day easier.','Put on a song you love and move in whatever way feels comfortable.'],
 ['When a task keeps getting interrupted, leave yourself a note about where to pick it up.','If “later” means different things to you, agree on a time to talk.','Give yourself a few minutes between finishing work and starting the next job at home.'],
 ['Try a different order for two routine tasks. Which order feels easier?','If you always catch up by text, try a voice message.','Take a different route on a familiar walk if it feels safe. Notice one thing you usually miss.'],
 ['Before taking on another job, check whether someone has already offered to do it.','Try asking, “Would you like me to stay while you do it?”','Leave one part of your evening free from doing things for other people.'],
 ['If a decision depends on a number someone quoted, check where it came from.','Let a pause sit for a moment. A friend may still be finding the words.','Try eating the first few bites of a meal without a screen. Notice the taste.'],
 ['Include the time it takes to prepare and clean up when you decide if a job will fit.','You can offer part of what someone asks for. “I have ten minutes now” gives them a clear choice.','If your calendar is full, choose something that can move before you try to squeeze more in.'],
 ['A short handover can close a job. Tell the next person what is done and where to find it.','If an old plan no longer works, let the other person know so they can plan too.','Give the day a clear ending. Put your work out of sight when you finish.']
 ][c.personalDay];
 container.append(heading('Career, Purpose and Abundance'),p(examples[0]),heading('Relationships and Emotional Wellbeing'),p(examples[1]),heading('Physical Wellbeing and Personal Balance'),p(examples[2]),heading('Today’s Symbolic Archetypes'),art(I.seal(c.personalDay,S.card),'moon'),el('h3',m.archetype+' · '+S.card),p(S.lesson),p('This card has the same number as your Personal Day, '+c.personalDay+', in the Rider–Waite–Smith tarot deck. We match it by number each day.'),fold('A strength and its shadow',shadow),heading('Practical Guidance for Today'),missions,fold('Before making a decision',practice,ritual),life,heading('Question for Reflection'),p(S.question));
 life.open=false;
 const exportBtn=el('button','Export saved journal','deep-action');exportBtn.type='button';
 exportBtn.onclick=()=>{const blob=new Blob([JSON.stringify(store.state.days,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=el('a');link.href=url;link.download='soul-journal-'+m.date+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),30000)};
 journal.append(exportBtn);journal.prepend(p('For storage after this session, enable remembering in Your private life profile above. Export includes all saved dates for this profile.'));
 const meta={title:S.title,question:S.question,cycles:a.nums,themes:[m.yearTheme,m.monthTheme,m.dayTheme,m.universalTheme,t.day.label]};
 journal.querySelector('button').addEventListener('click',()=>{day.reading=meta},{capture:true});
 const note=fold('Calculation transparency',p('Personal Years start on your birthday. A 29 February birthday uses 28 February in ordinary years. The calendar-year alternative in the shared engine is unused here. Personal Years retain 11, 22 and 33. Universal Years show master values beside their reduced roots. Months and days use roots. Name values count A to Z only.'),p('The shared Lunar New Year table takes priority over device calendars. Lunar month and day appear when the device calendar agrees with the calculated new Moon day in China. BaZi uses apparent solar longitude, changing years at 315° and months every 30° thereafter. The 24 terms span 15° each. Days change at civil midnight. Hours use the recorded local clock, without a solar time correction. Uncertain pillars are omitted.'),p('Sky reference · '+m.zone+' at noon. The four principal phases use a 1° window and intervening phases follow elongation. Retrograde motion compares longitudes 30 minutes either side of noon.'),personal,why,integrity);
 container.append(fold('Soul Journal',journal),note,heading('Today’s Intention'),p(S.intention),el('blockquote',S.closing));
};

