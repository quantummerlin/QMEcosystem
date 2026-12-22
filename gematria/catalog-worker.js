'use strict';
importScripts('engine.js','catalog-core.js');
let libraryPromise;
async function loadLibrary(){
 const response=await fetch('data/catalog/manifest.json');
 if(!response.ok)throw Error('Catalog manifest unavailable');
 const manifest=await response.json();
 if(manifest.version!==1||!Array.isArray(manifest.packs))throw Error('Unsupported catalog version');
 const groups=await Promise.all(manifest.packs.map(async p=>{
  if(!/^[a-z0-9-]+\.json$/.test(p.file)||!Object.hasOwn(manifest.sources,p.source))throw Error('Invalid pack descriptor');
  const r=await fetch('data/catalog/'+p.file);if(!r.ok)throw Error('Catalog pack unavailable');
  const rows=QMCatalog.entries(await r.json(),p);if(rows.length!==p.count)throw Error('Catalog count mismatch');return rows;
 }));
 const entries=groups.flat();if(entries.length!==manifest.count)throw Error('Catalog total mismatch');
 return {manifest,entries};
}
let latest=0;
self.onmessage=async({data})=>{
 const {id,key,value,options}=data;latest=id;
 try{
  libraryPromise ||= loadLibrary().catch(e=>{libraryPromise=null;throw e;});
  const {manifest,entries}=await libraryPromise;
  if(id!==latest)return;
  const result=QMCatalog.query(entries,QMGematria,key,value,options);
  self.postMessage({id,...result,count:manifest.count,sources:manifest.sources});
 }catch(e){if(id===latest)self.postMessage({id,error:'The additional catalog could not load. The built-in calculator still works.'});}
};
