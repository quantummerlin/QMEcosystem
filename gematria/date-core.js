/* Gregorian civil-date arithmetic; no local timezone or astrology assumptions. */
(function(root){
'use strict';
function parse(s){
 if(typeof s!=='string'||!/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(s))return null;
 const [y,m,d]=s.split('-').map(Number);if(y<1||y>9999||m!==undefined&&(m<1||m>12))return null;
 if(d!==undefined){const leap=y%4===0&&(y%100!==0||y%400===0);const days=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31];if(d<1||d>days[m-1])return null;}
 return {year:y,month:m,day:d,precision:d!==undefined?'day':m!==undefined?'month':'year',iso:s};
}
function cleanDates(value){if(!Array.isArray(value))return [];const seen=new Set();return value.flatMap(x=>{if(!x||typeof x.kind!=='string'||!parse(x.date))return [];const kind=x.kind.trim().slice(0,80),key=kind+'|'+x.date;if(!kind||seen.has(key))return [];seen.add(key);return [{kind,date:x.date}];});}
function timestamp(p){if(!p||p.precision!=='day')throw Error('An exact date is required');const d=new Date(0);d.setUTCFullYear(p.year,p.month-1,p.day);d.setUTCHours(0,0,0,0);return d.getTime();}
const digitSum=s=>Array.from(s.replace(/\D/g,'')).reduce((a,b)=>a+Number(b),0);
function reduction(n){while(n>9)n=digitSum(String(n));return n;}
function dateInfo(s){const p=parse(s);if(!p||p.precision!=='day')return null;const first=s.slice(0,4)+'-01-01';return {date:s,digitSum:digitSum(s),root:reduction(digitSum(s)),dayOfYear:Math.round((timestamp(p)-timestamp(parse(first)))/86400000)+1};}
function compare(a,b){const x=parse(a),y=parse(b);if(!x||!y||x.precision!=='day'||y.precision!=='day')return null;const days=Math.round((timestamp(y)-timestamp(x))/86400000);return {days,absoluteDays:Math.abs(days),weeks:Math.floor(Math.abs(days)/7),remainingDays:Math.abs(days)%7};}
function match(a,b,mode){const x=parse(a),y=parse(b);if(!x||!y)return false;if(mode==='year')return x.year===y.year;if(x.precision!=='day'||y.precision!=='day')return false;if(mode==='anniversary')return x.month===y.month&&x.day===y.day;if(mode==='digitSum')return digitSum(a)===digitSum(b);return mode==='exact'&&a===b;}
function query(records,date,mode,options={}){
 const offset=Math.max(0,Math.floor(Number(options.offset)||0)),limit=Math.min(100,Math.max(1,Math.floor(Number(options.limit)||40))),category=options.category||'',kind=options.kind||'';
 const hits=[],seen=new Set();let total=0;
 for(const r of records){if(category&&r.category!==category)continue;for(const dt of r.dates||[]){if(kind&&!(kind==='Prize year'?dt.kind.startsWith(kind):dt.kind===kind)||!match(dt.date,date,mode))continue;
 const identity=(r.entityId||r.text)+'|'+dt.kind+'|'+dt.date;if(seen.has(identity))continue;seen.add(identity);
 if(total>=offset&&hits.length<limit)hits.push({...r,matchedDate:dt});total++;
 }}
 return {total,items:hits};
}
const api={parse,cleanDates,dateInfo,compare,match,query};if(typeof module==='object'&&module.exports)module.exports=api;else root.QMDate=api;
})(typeof globalThis==='undefined'?this:globalThis);
