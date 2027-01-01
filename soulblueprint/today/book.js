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
 for(const [label,v] of [['Birth year',n.lunar],['Day pillar',t.day]])if(v){const x=el('figure');x.append(art(I.animal(v)),el('small',label),el('figcaption',v.label));pair.append(x)}
 container.className='book';
 container.append(snap);
 if(m.sky)container.append(el('p','Sun in '+a.now[0].sign+' · '+m.sky.phase+' in '+m.sky.moonSign,'skyline'));
 container.append(heading('Your Message for Today'),p(S.frame),p(S.bridge),p(S.insight),heading('Your Numerological Journey'));
 if(S.frame!==S.journey)container.append(p(S.journey));
 const threads=el('div',null,'threads');
 for(const [label,value] of [['Year',m.yearTheme],['Month',m.monthTheme],['Day',m.dayTheme],['Shared day',m.universalTheme]]){const x=el('div');x.append(el('small',label),el('strong',value));threads.append(x)}
 container.append(threads);
 const progress=el('progress');progress.max=a.duration;progress.value=a.duration-a.left;progress.setAttribute('aria-label','Birthday year elapsed');
 const seq=el('div',null,'sequence');
 for(let i=1;i<=9;i++){const x=el('span',i);if(i===reduceToSingleDigit(c.personalYear,false))x.setAttribute('aria-current','step');seq.append(x)}
 container.append(p('Personal Year '+c.personalYear+' · '+m.yearTheme+' · '+Math.floor(progress.value*100/progress.max)+'% complete'),progress,el('small',c.cycleStart+' to '+c.cycleEnd+' · '+a.left+' days until your birthday'),seq);
 const values=[['Life Path',m.life],['Birthday',calculateBirthdayNumber(profile.birthDate)],...a.names];
 container.append(grid(values,'roots'),p(m.pattern));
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
 container.append(el('h3','Pinnacle / Challenge'),periods);
 container.append(heading('Your Astrological Landscape'));
 if(m.sky){
 const symbols='☉☽☿♀♂♃♄♅♆♇';
 const key=el('div',null,'planet-key');
 for(const [i,x] of a.now.entries()){
 const item=el('div');item.append(el('strong',symbols[i]+' '+x.body),el('small','♈♉♊♋♌♍♎♏♐♑♒♓'[Math.floor(x.longitude/30)]+' '+x.sign+' '+x.degree.toFixed(2)+'°'));key.append(item);
 }
 const phase=el('progress');phase.max=360;phase.value=a.angle;phase.setAttribute('aria-label','Lunar elongation through cycle');
 container.append(art(I.moon(a.angle),'moon'),p(m.sky.phase+' · '+(m.sky.illumination==null?'illumination unavailable':m.sky.illumination+'% illuminated at local noon')),phase,el('small',a.angle.toFixed(1)+'° from new Moon along the zodiac'));
 const close=m.aspects[0];if(close)container.append(p(close.transiting+' '+close.aspect+' natal '+close.natal+' · '+close.orb.toFixed(2)+'° orb'),p(close.reflection));
 container.append(art(I.wheel(a,m.aspects)),el('small','Tropical zodiac · Gold for today'+(a.birth.length?' · Cyan for birth · Crimson for listed aspects':'')+'. Nearby planets can overlap. Expand the tables for individual positions.'));
 container.append(key);if(a.retro.length)container.append(p('Apparent retrograde motion at noon · '+a.retro.join(', ')));
 if(m.houses.length)container.append(p(m.ascendant+' rising · '+m.houses[0].planets.join(' and ')+' in house '+m.houses[0].house+'. '+m.houses[0].reflection));
 container.append(fold('Planetary positions, contacts and houses',celestial,activation,house));
 }else container.append(p('Sky positions unavailable for this date.'));
 container.append(heading('Chinese Astrology'),pair,p(S.link));
 const table=el('table');for(const row of [['Pillar','Birth','Selected date'],...['year','month','day','hour'].map(k=>[k[0].toUpperCase()+k.slice(1),n[k]?.label||'Unavailable',k==='hour'?'Omitted':t[k]?.label||'Unavailable'])]){
 const tr=el('tr');row.forEach((v,i)=>tr.append(el(i&&table.children.length?'td':'th',v)));table.append(tr)}
 container.append(table);
 const offset=(QMCalendar.elements.indexOf(t.day.element)-QMCalendar.elements.indexOf(n.day.element)+5)%5;
 const action=['shares your element. What would benefit from a second pass?','is generated by your element. Where would sharing your work help someone else?','is controlled by your element. Which limit would make the task manageable?','traditionally controls your element. What constraint deserves a closer look?','traditionally nourishes your element. What support could you accept today?'][offset];
 container.append(p('Your Day Master is '+n.day.master+'. Today’s '+t.day.master+' '+action),art(I.elements(n.day.element)),el('small','Gold arrows generate · Cyan arrows control · ✦ Day Master'));
 if(t.term)container.append(p('Solar term · '+t.term+(t.lunar?' · Lunar year of the '+t.lunar.animal:'')+(t.lunar?.month?' · Month '+t.lunar.month+', day '+t.lunar.day:'')));
 if(n.term)integrity.append(p('Birth solar term · '+n.term+'. Civil birth zone · '+profile.birthZone+'.'));
 container.append(heading('Career, Purpose and Abundance'),p(m.domains.work),p(m.domains.decisions),p(m.domains.creativity),heading('Relationships and Emotional Wellbeing'),p(m.domains.relationships),heading('Physical Wellbeing and Personal Balance'),p(m.domains.wellbeing),heading('Today’s Symbolic Archetypes'),art(I.seal(c.personalDay,S.card),'moon'),el('h3',m.archetype+' · '+S.card),p('Personal Day '+c.personalDay+' corresponds to '+S.card+' in the Rider–Waite–Smith sequence. This is a numerical correspondence.'),p(S.lesson===S.quote?m.intro:S.lesson),fold('A strength and its shadow',shadow),heading('Practical Guidance for Today'),missions,fold('Before making a decision',practice,ritual),life,heading('Question for Reflection'),p(S.question));
 life.open=false;
 const exportBtn=el('button','Export saved journal','deep-action');exportBtn.type='button';
 exportBtn.onclick=()=>{const blob=new Blob([JSON.stringify(store.state.days,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=el('a');link.href=url;link.download='soul-journal-'+m.date+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),30000)};
 journal.append(exportBtn);journal.prepend(p('For storage after this session, enable remembering in Your private life profile above. Export includes all saved dates for this profile.'));
 const meta={title:S.title,question:S.question,cycles:a.nums,themes:[m.yearTheme,m.monthTheme,m.dayTheme,m.universalTheme,t.day.label]};
 journal.querySelector('button').addEventListener('click',()=>{day.reading=meta},{capture:true});
 const note=fold('Calculation transparency',p('Personal Years start on your birthday. A 29 February birthday uses 28 February in ordinary years. The calendar-year alternative in the shared engine is unused here. Personal Years retain 11, 22 and 33. Universal Years show master values beside their reduced roots. Months and days use roots. Name values count A to Z only.'),p('The shared Lunar New Year table takes priority over device calendars. Lunar month and day appear when the device calendar agrees with the calculated new Moon day in China. BaZi uses apparent solar longitude, changing years at 315° and months every 30° thereafter. The 24 terms span 15° each. Days change at civil midnight. Hours use the recorded local clock, without a solar time correction. Uncertain pillars are omitted.'),p('Sky reference · '+m.zone+' at noon. The four principal phases use a 1° window and intervening phases follow elongation. Retrograde motion compares longitudes 30 minutes either side of noon.'),personal,why,integrity);
 container.append(fold('Soul Journal',journal),note,heading('Today’s Intention'),p(S.intention),el('blockquote',S.closing));
};
