/* Original line drawings. Geometry only, with accessible labels supplied by the view. */
window.QMIllustrations=(()=>{
 const paths=[
 'M16 63 Q7 78 22 83 T42 75 M19 66 Q16 44 37 40 Q34 18 52 24 Q65 28 60 42 L84 59 Q49 79 19 66 M65 49h1 M72 59l16 6 M74 56l15 -3',
 'M32 36 Q9 36 12 14 Q22 29 41 27 H59 Q78 29 88 14 Q91 36 68 36 L63 71 Q50 90 37 71 L32 36 M37 62 Q50 54 63 62 M40 45h2 M58 45h2 M44 69h1 M55 69h1',
 'M24 37 Q8 12 33 22 L40 28 H60 L67 22 Q92 12 76 37 Q87 65 50 81 Q13 65 24 37 M50 30V47 M37 29L42 39 M63 29L58 39 M29 46L42 51 M71 46L58 51 M25 57L36 60 M75 57L64 60 M44 60H56L50 65Z M50 65V71',
 'M39 45 Q13 -3 34 10 Q47 19 49 40 Q56 6 69 10 Q82 13 60 45 Q79 62 60 77 Q50 85 40 77 Q21 62 39 45 M40 58h1 M59 58h1 M46 67L50 70L54 67',
 'M18 76 Q72 92 72 65 C72 44 19 71 27 47 Q30 37 52 33 L39 17 L60 26 L71 15 L69 30 L87 41 L69 46 L52 40 Q29 48 57 50 Q99 52 79 76 Q58 94 18 76 M66 34h1 M77 45Q89 58 93 42 M27 43L16 37L22 53',
 'M15 71 Q15 58 56 60 Q74 60 60 46 Q34 23 59 18 Q83 14 78 31 L57 30 Q72 43 73 51 Q81 74 31 71 Q69 84 83 65 Q87 83 48 83 Q15 83 15 71 M69 23h1 M78 31l10 4 5 -3 M88 35l4 5',
 'M22 82 Q59 64 44 46 L28 62 L15 55 L39 25 L37 11 L50 22 L63 12 L59 25 Q86 34 81 79 Q66 56 55 55 M39 35h2 M55 29 Q74 41 73 57 M25 51l7 7',
 'M34 37 Q5 29 26 12 Q18 33 45 29 M66 37 Q95 29 74 12 Q82 33 55 29 M32 37 Q9 33 14 43 L32 48 L39 68 L50 84 L61 68 L68 48 L86 43 Q91 33 68 37 Q50 22 32 37 M39 47h3 M58 47h3 M45 62l5 4 5 -4',
 'M28 40 C0 23 7 67 28 59 Q50 95 72 59 C93 67 100 23 72 40 Q50 2 28 40 M50 44 C22 18 27 74 50 71 C73 74 78 18 50 44 M40 49h1 M60 49h1 M42 60Q50 67 58 60',
 'M34 74 Q23 69 32 48 Q5 30 12 70 Q-1 30 24 30 Q35 30 44 47 Q54 44 55 29 Q43 7 60 17 Q65 3 70 20 Q86 13 77 30 L88 37 L75 41 Q80 59 66 68 L54 74 Z M69 30h1 M43 74L38 84H46 M57 74L59 84H67 M38 56Q53 47 61 56Q52 72 38 56',
 'M33 28 Q11 18 13 65 Q20 75 32 46 L36 66 Q50 88 64 66 L68 46 Q80 75 87 65 Q89 18 67 28 Q50 20 33 28 M40 45h1 M60 45h1 M44 56H56L50 62Z M50 62V69',
 'M26 38 L19 18 L42 28 Q50 25 58 28 L81 18 L74 38 Q92 78 50 79 Q8 78 26 38 M36 45h1 M64 45h1 M35 62a15 10 0 1 0 30 0a15 10 0 1 0 -30 0 M44 61v3 M56 61v3'];
 const wrap=(body,label,size=100)=>'<svg role="img" aria-label="'+label+'" viewBox="0 0 '+size+' '+size+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
 const animal=p=>wrap('<circle cx="50" cy="50" r="48" opacity=".35"/><path d="'+paths[p.b]+'"/>',p.animal);
 const point=(a,r)=>[150+r*Math.cos(a*Math.PI/180),150+r*Math.sin(a*Math.PI/180)];
 const label=(a,r,t,color='currentColor')=>{const [x,y]=point(a,r);return '<text x="'+x+'" y="'+(y+4)+'" font-size="12" fill="'+color+'" text-anchor="middle" stroke="none">'+t+'</text>'};
 function elements(master){
  let s='';
  for(let i=0;i<5;i++)for(let step of [1,2]){
   const a=point(i*72-90,93),b=point((i+step)*72-90,93);
   const x=a[0]*.32+b[0]*.68,y=a[1]*.32+b[1]*.68;
   s+='<g stroke="'+(step===1?'#e6bf80':'#88b7bf')+'"><path opacity=".65" d="M'+a+' L'+b+'"/><path transform="translate('+x+' '+y+') rotate('+Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI+')" d="M-6 -3L0 0L-6 3"/></g>';
  }
  QMCalendar.elements.forEach((e,i)=>{s+=label(i*72-90,124,e+(master===e?' ✦':''))});
  return wrap(s,'Gold generates in the order Wood, Fire, Earth, Metal, Water. Cyan controls in the order Wood, Earth, Water, Fire, Metal. Day Master element '+master,300);
 }
 function wheel(data,aspects){
  const angle=p=>180-p.longitude;
  let s=[61,97,119,146].map(r=>'<circle cx="150" cy="150" r="'+r+'" opacity=".32"/>').join('');
  for(let i=0;i<12;i++){s+='<path d="M'+point(180-30*i,61)+' L'+point(180-30*i,146)+'" opacity=".18"/>'+label(165-30*i,131,'♈♉♊♋♌♍♎♏♐♑♒♓'[i])}
  for(const a of aspects){
   const x=data.now.find(p=>p.body===a.transiting),y=data.birth.find(p=>p.body===a.natal);
   if(x&&y)s+='<path stroke="#cf6976" stroke-width="1.2" d="M'+point(angle(x),108)+' L'+point(angle(y),79)+'"/>';
  }
  for(const [arr,r,c] of [[data.now,108,'#f4ce88'],[data.birth,79,'#95ced5']])for(const p of arr){
   const [x,y]=point(angle(p),r);s+='<circle cx="'+x+'" cy="'+y+'" r="3.2" stroke="#141619" fill="'+c+'"><title>'+p.body+' '+p.sign+' '+p.degree.toFixed(2)+'°</title></circle>';
  }
  return wrap(s,'Tropical positions. Gold for current planets, cyan for natal planets. Lines join the listed aspects. Degrees listed in calculations.',300);
 }
 function moon(angle){
  const k=Math.cos(angle*Math.PI/180),side=angle<180?1:0;
  return wrap('<circle cx="50" cy="50" r="46" fill="#15191c"/><path fill="#f5deac" stroke="none" d="M50 4 A46 46 0 0 '+side+' 50 96 A'+Math.abs(k*46)+' 46 0 0 '+(k>0?1-side:side)+' 50 4Z"/>','Lunar phase, schematic orientation');
 }
 const seals=[
 'M27 50C27 25 73 75 73 50S27 75 27 50 M50 25V75',
 'M62 25A27 27 0 1 0 73 67A29 29 0 0 1 62 25 M22 23V77 M78 23V77',
 'M50 79V36 M50 55Q18 51 25 32Q44 32 50 55 M50 68Q82 66 77 46Q56 44 50 68 M50 42Q32 29 50 17Q68 29 50 42',
 'M23 29L39 45L50 20L61 45L77 29L70 64H30Z M30 72H70 M37 54H63',
 'M50 18V80 M27 34H73 M33 46H67 M40 59H60 M25 77Q50 61 75 77',
 'M50 74C-12 40 33 12 50 40C67 12 112 40 50 74 M50 16V26 M32 16L37 23 M68 16L63 23',
 'M50 21L73 67L50 56L27 67Z M50 21V56 M19 77H81 M20 30L30 47 M80 30L70 47',
 'M50 49C9 8 9 93 50 49S91 90 50 49 M50 17L55 26L50 34L45 26Z M50 66V81',
 'M35 36L50 20L65 36V69L50 79L35 69Z M29 36H71 M29 69H71 M50 43L56 54L50 62L44 54Z',
 'M50 21A29 29 0 1 0 50 79A29 29 0 1 0 50 21M50 21V79M21 50H79M30 30L70 70M70 30L30 70',
 'M50 20V79M21 35H79M29 35L17 59H41L29 35M71 35L59 59H83L71 35M35 79H65',
 'M20 22H80M50 22V54L34 38H50M33 54H67M50 55V67M50 67a8 8 0 1 0 .1 0',
 'M22 75Q42 35 77 22Q75 55 22 75M22 75L60 53M41 68Q66 85 79 64',
 'M23 24H51Q51 53 23 42ZM49 58H77Q77 86 49 76ZM38 44Q41 55 62 58',
 'M50 78L22 32L77 32ZM20 63L50 18L80 63Z',
 'M31 79L37 37H63L69 79ZM58 15L40 44H55L44 64L71 30H54Z',
 'M50 14L56 43L82 50L56 57L50 86L44 57L18 50L44 43ZM24 24L34 34M76 24L66 34M24 76L34 66M76 76L66 66',
 'M60 18A26 26 0 1 0 72 59A28 28 0 0 1 60 18M20 74Q35 65 50 74T80 74M27 82H73',
 'M50 31A19 19 0 1 0 50 69A19 19 0 1 0 50 31M50 14V24M50 76V86M14 50H24M76 50H86M24 24L31 31M76 76L69 69M24 76L31 69M76 24L69 31',
 'M20 34H43L70 20V62L43 48H20ZM38 48V70H30V48M78 25L85 19M78 41H88M78 56L85 63',
 'M50 18A26 32 0 1 0 50 82A26 32 0 1 0 50 18M50 18Q24 50 50 82Q76 50 50 18M24 50H76M29 34H71M29 66H71',
 'M20 70H45V55H60M45 70L70 82M32 51L47 36L65 42M47 36L55 56L70 60M47 21a6 6 0 1 0 .1 0M77 17V33M69 25H85'
 ];
 const seal=(number,title)=>wrap('<rect x="8" y="5" width="84" height="90" rx="17" opacity=".5"/><circle cx="50" cy="50" r="39" opacity=".25"/><path d="'+seals[(number+21)%22]+'"/>',title);
 return {animal,wheel,elements,moon,seal};
})();
