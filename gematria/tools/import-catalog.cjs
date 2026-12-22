/* Run: node gematria/tools/import-catalog.cjs CONFIG.json OUTPUT_DIRECTORY
   Accepts plain lexicon lines, CMU pronunciation data, and structured JSONL.
   The output directory must not already exist. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),readline=require('node:readline');
const E=require('../engine.js'),C=require('../catalog-core.js'),D=require('../date-core.js');
async function build(configFile,out){
 const config=JSON.parse(fs.readFileSync(configFile,'utf8'));
 if(!Array.isArray(config.sources)||!config.sources.length)throw Error('No sources configured');
 if(fs.existsSync(out))throw Error('Output directory already exists; use a fresh directory');
 const staging=out+'.tmp-'+process.pid;fs.mkdirSync(staging,{recursive:true});
 const seen=new Set(),seenLabels=new Set(),manifest={version:1,count:0,packs:[],sources:{},categories:{}},report=[];
 try{
 for(const s of config.sources){
  if(!/^[a-z0-9-]+$/.test(s.id)||Object.hasOwn(manifest.sources,s.id)||!s.name||!s.license||!s.url||!s.file)throw Error('Each source needs unique id, name, license, URL and file');
  if(!['lines','cmudict','jsonl'].includes(s.format))throw Error('Unsupported format '+s.format);
  if(!C.categories.includes(s.category))throw Error('Invalid category '+s.category);
  manifest.sources[s.id]={name:s.name,license:s.license,url:s.url,notice:s.notice||''};
  const input=path.resolve(path.dirname(configFile),s.file);
  const reader=readline.createInterface({input:fs.createReadStream(input),crlfDelay:Infinity});
  let pack=[],part=0,accepted=0,skipped=0,duplicates=0;
  function flush(){if(!pack.length)return;const file=s.id+'-'+String(++part).padStart(3,'0')+'.json';fs.writeFileSync(path.join(staging,file),JSON.stringify(pack)+'\n');manifest.packs.push({file,count:pack.length,category:s.category,source:s.id,dated:pack.some(x=>typeof x==='object'&&x.dates?.length)});pack=[];}
  for await(const line of reader){
   if(!line.trim()||line.startsWith(';;;'))continue;
   let row;
   try{row=s.format==='jsonl'?JSON.parse(line):{text:s.format==='cmudict'?line.trim().split(/\s+/)[0].replace(/\(\d+\)$/,''):line};}catch{skipped++;continue;}
   if(!row||typeof row.text!=='string'){skipped++;continue;}
   const text=C.cleanLabel(row.text),cat=C.category(row.category||s.category);
   if(!C.validLabel(text)||!Object.keys(E.systems).some(k=>E.total(text,k)>0)){skipped++;continue;}
   if(s.format==='cmudict'&&!/^[a-z]+(?:['.-][a-z]+)*$/i.test(text)){skipped++;continue;}
   const label=cat+'\0'+text.toLowerCase(),id=typeof row.entityId==='string'?row.entityId:'';const key=id?label+'\0'+id:label;
   if(seen.has(key)||!id&&seenLabels.has(label)){duplicates++;continue;}seen.add(key);seenLabels.add(label);
   const simple=s.format!=='jsonl'&&cat===s.category;
   pack.push(simple?text:{text,category:cat,reference:typeof row.reference==='string'&&/^https:\/\//.test(row.reference)?row.reference:'',description:typeof row.description==='string'?row.description.slice(0,500):'',entityId:typeof row.entityId==='string'?row.entityId.slice(0,200):'',dates:D.cleanDates(row.dates)});
   accepted++;manifest.count++;manifest.categories[cat]=(manifest.categories[cat]||0)+1;
   if(pack.length>=25000)flush();
  }
  flush();report.push({source:s.id,accepted,skipped,duplicates});
 }
 fs.writeFileSync(path.join(staging,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
 fs.renameSync(staging,out);return {manifest,report};
 }catch(e){fs.rmSync(staging,{recursive:true,force:true});throw e;}
}
if(require.main===module){if(process.argv.length!==4){console.error('Usage: node import-catalog.cjs CONFIG.json OUTPUT_DIRECTORY');process.exitCode=1;}else build(process.argv[2],process.argv[3]).then(x=>console.log(JSON.stringify(x.report,null,2))).catch(e=>{console.error(e);process.exitCode=1;});}
module.exports={build};
