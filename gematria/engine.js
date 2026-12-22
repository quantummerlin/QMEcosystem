/* Quantum Merlin — deterministic gematria, no network or external dependency. */
(function(root){
'use strict';
const chaldean=[1,2,3,4,5,8,3,5,1,1,2,3,4,5,7,8,1,2,3,4,6,6,6,5,1,7];
const hebrew=[1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100,200,300,400];
const systems={
 ordinal:{name:'English ordinal',note:'A=1, B=2 … Z=26; individual digits add their face value, as in Reality Codes.',value:i=>i+1},
 reverse:{name:'Reverse ordinal',note:'Z=1, Y=2 … A=26.',value:i=>26-i},
 reduced:{name:'Full reduction / Pythagorean',note:'A=1 … I=9; repeating 1–9.',value:i=>i%9+1},
 reverseReduced:{name:'Reverse reduction',note:'Reverse ordinal values reduced to 1–9.',value:i=>(25-i)%9+1},
 chaldean:{name:'Chaldean',note:'Traditional English-language 1–8 mapping.',value:i=>chaldean[i]},
 six:{name:'English ×6',note:'English ordinal letter values multiplied by six.',value:i=>(i+1)*6},
 hebrew:{name:'Hebrew standard',note:'Actual Hebrew letters, Aleph=1 to Tav=400; final letters share their normal values.',value:i=>hebrew[i]}
};
function breakdown(text,key){
 const sys=systems[key]; if(!sys) throw new Error('Unknown cipher');
 return Array.from(String(text).toUpperCase()).flatMap(c=>{
  if(key==='hebrew'){const idx='אבגדהוזחטיכלמנסעפצקרשת'.indexOf(({ך:'כ',ם:'מ',ן:'נ',ף:'פ',ץ:'צ'})[c]||c);return idx>=0?[{c,v:sys.value(idx)}]:[];}
  const n=c.charCodeAt(0)-65;
  if(n>=0&&n<26&&c.length===1)return [{c,v:sys.value(n)}];
  if(key==='ordinal'&&/^[0-9]$/.test(c))return [{c,v:Number(c)}];
  return [];
 });
}
const total=(text,key)=>breakdown(text,key).reduce((a,b)=>a+b.v,0);
const words='acceptance achievement action adventure affection alignment balance beauty beginning belief blessing bloom breath brilliance calm care celebration change charity clarity compassion confidence connection courage creation creativity curiosity dawn delight direction discovery dream earth ease empathy encouragement energy equality faith family focus forgiveness freedom friendship generosity gentleness grace gratitude growth harmony healing heart hope imagination insight integrity intention joy justice kindness knowledge laughter learning liberty light love loyalty memory mercy mindfulness moon morning nature nurture optimism patience peace perspective possibility presence purpose quiet reflection renewal resilience respect rest rhythm simplicity sincerity sleep smile serenity strength success sunlight support tenderness thankfulness time transformation trust truth unity understanding universe values vitality warmth water wisdom wonder abundance awareness autumn awakening balance belonging birth bliss brave bridge candle clarity cloud compassion cosmos craft curiosity dance day dedication devotion dignity discipline dream dusk education effort embrace endurance evening exploration expression fairness flower forest future galaxy garden gathering giving gold goodness grace grounding guidance honesty honour inspiration journey kindness lake language life listening meaning melody morning mountain movement music night ocean openness opportunity origin partnership patience pearl persistence poetry promise prosperity protection radiance reason recognition reconnect reflection release renewal respect river roots sacred sanctuary season seed service silence sky solace soul spring stars stillness story summer sunrise sunset tenderness thought togetherness tomorrow tradition tranquillity tree triumph vision voice winter work world worthy yes youth zen quantum merlin number pattern mathematics geometry intention reality code consciousness discovery'.split(' ');
const themes='calm courage clarity connection creativity freedom gratitude harmony hope joy kindness love patience peace purpose renewal resilience strength trust wisdom wonder balance'.split(' ');
const adjectives='gentle quiet lasting daily deep honest steady inner true shared mindful simple joyful warm open thoughtful graceful peaceful bright radiant fresh hopeful patient kind generous creative grounded'.split(' ');
const actions='choose welcome practise cultivate discover embrace notice appreciate nurture seek create share honour protect restore explore remember find celebrate carry invite'.split(' ');
const starters=['a moment of','a little more','the beauty of','the gift of','the power of','the art of','the path to','a journey toward','a sense of','a space for','a time for','room for','an invitation to','a reminder of'];
const curated=['I choose calm','Quantum Merlin','Quantum Reality Codes','A Moment in Time','A Moment Today','Ancient wisdom','Advanced consciousness','The power of eight','Seed of life','Flower of life','Sacred geometry','As above so below','Know thyself','Be here now','One day at a time','Let there be light','Peace of mind','A new beginning','Life is beautiful','Love and light','Mind body and spirit','Make time for joy','Every moment matters','This too shall pass','It is well','Hope and healing','Rest and renewal','A quiet mind','Be kind to yourself','Make space for wonder','Choose what matters','Trust the process','Live with intention','Small steps forward','Progress not perfection','You are enough','Take a deep breath','Find your own way','Today is a new day','Act with compassion','Choose kindness','Be the change','שלום','אהבה','אמת','אור','חיים','בראשית'];
const corpus=new Map();
function add(s,kind){const k=s.toUpperCase();if(!corpus.has(k))corpus.set(k,{text:s,kind});}
words.forEach(w=>add(w,'Word'));curated.forEach(w=>add(w,'Curated phrase'));
for(const t of themes){for(const a of adjectives)add(a+' '+t,'Phrase pattern');for(const a of actions){add('I '+a+' '+t,'Phrase pattern');add(a+' '+t,'Phrase pattern');}for(const a of starters)add(a+' '+t,'Phrase pattern');}
for(const a of themes)for(const b of themes)if(a!==b)add(a+' and '+b,'Phrase pattern');
const entries=Array.from(corpus.values());
const cache=new Map();
function index(key){if(!cache.has(key)){const map=new Map();for(const e of entries){const v=total(e.text,key);if(!v)continue;if(!map.has(v))map.set(v,[]);map.get(v).push(e);}cache.set(key,map);}return cache.get(key);}
function matches(value,key,exclude=''){const x=String(exclude).trim().toUpperCase();return (index(key).get(value)||[]).filter(e=>e.text.toUpperCase()!==x).map(e=>({...e,value}));}
const api={systems,breakdown,total,matches,corpusSize:entries.length};if(typeof module==='object'&&module.exports)module.exports=api;else root.QMGematria=api;
})(typeof globalThis!=='undefined'?globalThis:this);
