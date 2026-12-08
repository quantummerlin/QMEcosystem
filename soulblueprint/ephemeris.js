/* Shared geocentric tropical ephemeris. Astronomy Engine v2.1.19 required. */
(function(root){
'use strict';
const bodies=['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
const signs=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
function instant(date,time,zone){
 const desired=date+'T'+time+':00'; const naive=Date.parse(desired+'Z');
 if(!Number.isFinite(naive))throw Error('Invalid civil date or time');
 const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
 const label=t=>{const p=Object.fromEntries(fmt.formatToParts(new Date(t)).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute+':'+p.second};
 const offsets=new Set();for(const delta of [-172800000,-86400000,0,86400000,172800000]){const t=naive+delta;offsets.add(Date.parse(label(t)+'Z')-t)}
 const matches=[...offsets].map(o=>naive-o).filter(t=>label(t)===desired);
 if(matches.length!==1)throw Error('Local time is ambiguous or nonexistent in this timezone. Choose a different time.');
 return new Date(matches[0]);
}
function chart(date){
 const A=root.Astronomy;if(!A)throw Error('Local ephemeris unavailable');
 return bodies.map(body=>{const longitude=((A.Ecliptic(A.GeoVector(body,date,true)).elon%360)+360)%360;return {body,longitude,sign:signs[Math.floor(longitude/30)],degree:longitude%30}});
}
function transits(natal,current){
 const aspects=[['conjunction',0],['sextile',60],['square',90],['trine',120],['opposition',180]];
 return current.flatMap(t=>natal.flatMap(n=>{const distance=Math.abs(((t.longitude-n.longitude+540)%360)-180);return aspects.flatMap(([aspect,angle])=>{const orb=Math.abs(distance-angle);return orb<=2?[{transiting:t.body,natal:n.body,aspect,orb}]:[]})})).sort((a,b)=>a.orb-b.orb);
}
function sky(profile,date,zone){
 const at=instant(date,'12:00',zone),current=chart(at);
 const phase=root.Astronomy.MoonPhase(at),names=['New Moon','Waxing Crescent','First Quarter','Waxing Gibbous','Full Moon','Waning Gibbous','Last Quarter','Waning Crescent'];
 const natal=profile.birthTime&&profile.birthZone?chart(instant(profile.birthDate,profile.birthTime,profile.birthZone)):null;
 return {timestamp:at.toISOString(),current,natal,phase: names[Math.round(phase/45)%8],phaseAngle:phase,transits:natal?transits(natal,current):[],limitations:natal?[]:['Natal transits omitted: birth time and birth timezone required.']};
}
root.QMEphemeris={instant,chart,transits,sky};
})(globalThis);
