'use strict';
importScripts('engine.js','catalog-core.js','date-core.js');
let manifestPromise;const packs=new Map();
async function manifest(){
 manifestPromise ||= fetch('data/catalog/manifest.json').then(async r=>{if(!r.ok)throw Error('Manifest unavailable');const m=await r.json();if(m.version!==1||!Array.isArray(m.packs))throw Error('Unsupported catalog');return m;}).catch(e=>{manifestPromise=null;throw e;});
 return manifestPromise;
}
async function loadLibrary(datedOnly){
 const m=await manifest(),selected=m.packs.filter(p=>!datedOnly||p.dated);
 const groups=await Promise.all(selected.map(p=>{
  if(!/^[a-z0-9-]+\.json$/.test(p.file)||!Object.hasOwn(m.sources,p.source))throw Error('Invalid pack');
  if(!packs.has(p.file))packs.set(p.file,fetch('data/catalog/'+p.file).then(async r=>{if(!r.ok)throw Error('Pack unavailable');const rows=QMCatalog.entries(await r.json(),p);if(rows.length!==p.count)throw Error('Pack count mismatch');return rows;}).catch(e=>{packs.delete(p.file);throw e;}));
  return packs.get(p.file);
 }));
 const entries=groups.flat();if(!datedOnly&&entries.length!==m.count)throw Error('Catalog total mismatch');
 return {manifest:m,entries};
}
let latest=0;
self.onmessage=async({data})=>{
 const {id,key,value,options,mode,date,dateMode}=data;latest=id;const dated=mode==='date';
 try{
  const {manifest,entries}=await loadLibrary(dated);if(id!==latest)return;
  const result=dated?QMDate.query(entries,date,dateMode,options):QMCatalog.query(entries,QMGematria,key,value,options);
  self.postMessage({id,...result,count:dated?entries.length:manifest.count,sources:manifest.sources});
 }catch(e){if(id===latest)self.postMessage({id,error:'The additional catalog could not load. The built-in calculator still works.'});}
};
