/* Shared catalog validation and exact-match queries. */
(function(root){
'use strict';
const categories=['Lexicon','People','Organisations','Historical events','Places','Film & television','Music','Books','Science','Astronomy','Sacred texts','Phrases','Mathematics','Other'];
function cleanLabel(s){return String(s??'').trim().replace(/\s+/gu,' ');}
function validLabel(s){return typeof s==='string' && s.length>0 && s.length<=500 && !/[\x00-\x1f\x7f]/u.test(s);}
function category(s){return categories.includes(s)?s:'Other';}
function entries(pack,descriptor){
 if(!Array.isArray(pack))throw Error('Invalid catalog pack');
 return pack.map(x=>typeof x==='string'?{text:x,category:descriptor.category,source:descriptor.source}:{text:x.text,category:category(x.category||descriptor.category),source:descriptor.source,reference:x.reference||'',description:x.description||'',entityId:x.entityId||'',dates:Array.isArray(x.dates)?x.dates:[]}).filter(x=>validLabel(x.text));
}
function query(records,E,key,value,opts={}){
 if(!Object.hasOwn(E.systems,key)||!Number.isSafeInteger(value)||value<1) return {total:0,filtered:0,items:[],categories:{}};
 const term=cleanLabel(opts.term).toLowerCase(),exclude=cleanLabel(opts.exclude).toLowerCase(),cat=opts.category||'';
 const offset=Math.max(0,Math.floor(Number(opts.offset)||0)),limit=Math.min(200,Math.max(1,Math.floor(Number(opts.limit)||40)));
 const counts={};let total=0,filtered=0;const items=[];
 for(const r of records){
  if(r.text.toLowerCase()===exclude||E.total(r.text,key)!==value)continue;
  total++;counts[r.category]=(counts[r.category]||0)+1;
  if(cat&&cat!==r.category||term&&!r.text.toLowerCase().includes(term))continue;
  if(filtered>=offset&&items.length<limit)items.push(r);
  filtered++;
 }
 return {total,filtered,items,categories:counts};
}
const api={categories,cleanLabel,validLabel,category,entries,query};
if(typeof module==='object'&&module.exports)module.exports=api;else root.QMCatalog=api;
})(typeof globalThis==='undefined'?this:globalThis);
