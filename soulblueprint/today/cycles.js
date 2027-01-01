/* Local civil dates, tropical solar longitude and the sexagenary cycle. */
window.QMCalendar=(()=>{
 const mod=(n,m)=>(n%m+m)%m;
 const animals='Rat Ox Tiger Rabbit Dragon Snake Horse Goat Monkey Rooster Dog Pig'.split(' ');
 const elements='Wood Fire Earth Metal Water'.split(' ');
 const terms='Beginning of Spring|Rain Water|Awakening of Insects|Spring Equinox|Clear and Bright|Grain Rain|Beginning of Summer|Grain Full|Grain in Ear|Summer Solstice|Minor Heat|Major Heat|Beginning of Autumn|End of Heat|White Dew|Autumn Equinox|Cold Dew|Frost Descent|Beginning of Winter|Minor Snow|Major Snow|Winter Solstice|Minor Cold|Major Cold'.split('|');
 function pillar(s,b=s){
  s=mod(s,10);b=mod(b,12);
  const element=elements[s>>1],master=(s%2?'Yin ':'Yang ')+element;
  return {s,b,element,master,animal:animals[b],label:master+' '+animals[b]};
 }
 function lunar(date){
  const [y,m,d]=date.split('-').map(Number);
  const start=CHINESE_NEW_YEAR_DATES[y];
  const year=start?y-Number(m*100+d<start[0]*100+start[1]):null;
  const fallback=year?pillar(year-4):null;
  try{
   const f=new Intl.DateTimeFormat('en-US-u-ca-chinese',{timeZone:'Asia/Shanghai',year:'numeric',month:'numeric',day:'numeric'});
   if(f.resolvedOptions().calendar!=='chinese')return fallback;
   const parts=Object.fromEntries(f.formatToParts(new Date(date+'T04:00Z')).map(x=>[x.type,x.value]));
   if(!parts.relatedYear||year&&year!==+parts.relatedYear)return fallback;
   const midnight=Date.parse(date+'T16:00Z');
   const previous=Astronomy.SearchMoonPhase(0,new Date(midnight),-32).date;
   const day=Math.ceil((midnight-previous.getTime())/86400000);
   if(day!==+parts.day)return fallback;
   return {...pillar(+parts.relatedYear-4),month:parts.month,day:parts.day};
  }catch{return fallback}
 }
 function solar(at){
  const longitude=Astronomy.SunPosition(at).elon;
  const index=Math.floor(mod(longitude-315,360)/15),month=index>>1;
  const year=at.getUTCFullYear()-(at.getUTCMonth()<2&&index>=21?1:0);
  const y=pillar(year-4);
  return {year:y,month:pillar(2*y.s+2+month,month+2),term:terms[index]};
 }
 function pillars(date,time,zone){
  const j=Math.floor(Date.parse(date+'T00:00Z')/86400000)+2440588;
  const day=pillar(j+49),out={day,lunar:lunar(date)};
  if(!zone)return out;
  try{
   if(time){
    const at=QMEphemeris.instant(date,time,zone),h=Math.floor((+time.slice(0,2)+1)/2)%12;
    Object.assign(out,solar(at));out.hour=pillar(2*day.s+h,h);
   }else{
    const a=solar(QMEphemeris.instant(date,'00:00',zone)),b=solar(QMEphemeris.instant(date,'23:59',zone));
    for(const k of ['year','month','term'])if(JSON.stringify(a[k])===JSON.stringify(b[k]))out[k]=a[k];
   }
  }catch{}
  return out;
 }
 function relation(a,b){
  if(!a)return 'unknown';
  const d=mod(a.b-b.b,12);
  return !d?'mirror':d===6?'clash':mod(a.b+b.b,12)===1?'pair':d%4===0?'trio':'distinct';
 }
 function phase(angle){
  const q=Math.round(angle/90);
  return Math.abs(q*90-angle)<=1?['New Moon','First Quarter','Full Moon','Last Quarter'][q%4]:['Waxing Crescent','Waxing Gibbous','Waning Gibbous','Waning Crescent'][Math.floor(angle/90)];
 }
 function build(c,p,o){
  const natal=pillars(p.birthDate,p.birthTime,p.birthZone),current=pillars(c.targetDate,'12:00',c.timeZone);
  delete current.hour;
  const diff=(a,b)=>(Date.parse(a)-Date.parse(b))/86400000;
  const left=diff(c.nextCycleStart,c.targetDate),duration=diff(c.nextCycleStart,c.cycleStart);
  const year=reduceToSingleDigit(+c.targetDate.slice(0,4),true);
  const nums=[c.personalYear,c.personalMonth,c.personalDay,year>9?year+'/'+c.universalYear:c.universalYear,c.universalMonth,c.universalDay];
  const names=p.name&&/[a-z]/i.test(p.name)?[['Expression',calculateExpressionNumber(p.name)],['Soul Urge',calculateSoulUrge(p.name)],['Personality',calculatePersonality(p.name)]]:[];
  const sky=o.sky,now=sky?.current||[],birth=o.natal||[];
  let retro=[];
  if(sky)try{
   const t=Date.parse(sky.timestamp),before=QMEphemeris.chart(new Date(t-1800000)),after=QMEphemeris.chart(new Date(t+1800000));
   retro=before.filter((x,i)=>mod(after[i].longitude-x.longitude+180,360)<180).map(x=>x.body);
  }catch{}
  return {natal,current,relation:relation(natal.lunar,current.day),left,duration,nums,names,now,birth,retro,angle:sky?.phaseAngle,cycles:c};
 }
 return {build,phase,pillars,solar,relation,elements};
})();
