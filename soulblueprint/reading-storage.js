(() => {
    const fallback = new Map();
    const storage = {
        isPersistent(key) { return !fallback.has(key); },
        getItem(key) {
            if (fallback.has(key)) return fallback.get(key);
            try { return localStorage.getItem(key); } catch { return null; }
        },
        setItem(key, value) {
            try {
                localStorage.setItem(key, value);
                fallback.delete(key);
                return true;
            } catch {
                fallback.set(key, value);
                return false;
            }
        },
        removeItem(key) {
            try {
                localStorage.removeItem(key);
                fallback.delete(key);
            } catch {
                fallback.set(key, null);
            }
        }
    };

    function readJSON(key, source = storage) {
        try { return JSON.parse(source.getItem(key)); } catch { return null; }
    }

    const world = rootPath();
    function rootPath(){return typeof location==='undefined'?'soulblueprint':location.pathname.split('/')[1]}
    const handoffKey = (world==='soulblueprint'?'':(world==='tea'?'steeped':world)+'-')+'sb-today-profile';
    function passToToday(userData, readingId) {
        try {
            sessionStorage.setItem(handoffKey, JSON.stringify({ userData, readingId }));
            return true;
        } catch {
            return false;
        }
    }

    function todayHandoff() {
        try { return readJSON(handoffKey, sessionStorage); } catch { return null; }
    }

    window.QMReadingStorage = { storage, readJSON, passToToday, todayHandoff };
})();


/* Same-origin birth library. Reads existing saved profiles without migrating/deleting readings. */
(function(root){
'use strict';
if(root.QMBirthLibrary)return;
const labels={soulblueprint:'Soul Blueprint',tea:'Steeped in Time',christmas:'A Christmas in Time',halloween:'Midnight Mysteries',football:'Matchday Within',cinnamon:'Swirls of Time'};
const prefixes={'':'soulblueprint',steeped:'tea',christmas:'christmas',halloween:'halloween',football:'football',cinnamon:'cinnamon'};
const transferKey='qm-birth-library-handoff-v1';
function safeStore(name){try{return root[name]}catch{return null}}
function read(storage,key){try{return JSON.parse(storage?.getItem(key)||'null')}catch{return null}}
const trim=(v,max=160)=>typeof v==='string'?v.trim().slice(0,max):'';
function normalise(v){
 if(!v||typeof v!=='object')return null;
 const birthDate=trim(v.birthDate||v.dob,10),name=trim(v.name||v.fullBirthName||v.displayName,160);
 if(!name||!/^\d{4}-\d{2}-\d{2}$/.test(birthDate))return null;
 const d=new Date(birthDate+'T12:00:00Z');
 if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==birthDate||birthDate>new Date().toISOString().slice(0,10))return null;
 const time=trim(v.birthTime||v.tob,5);
 return {name,birthDate,birthTime:/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)?time:'',birthPlace:trim(v.birthPlace||v.pob),birthZone:trim(v.birthZone||v.timezone,100)};
}
function identity(p){return JSON.stringify([p.name.toLocaleLowerCase(),p.birthDate,p.birthTime,p.birthPlace.toLocaleLowerCase()])}
function list(storage=safeStore('localStorage')){
 const people=new Map(),keys=new Map(Object.entries(prefixes));
 // Adult white-label builds use the same namespaced saved-reading format.
 try{for(let i=0;i<storage.length;i++){const key=storage.key(i)||'',m=key.match(/^([a-z0-9][a-z0-9-]{0,60})-sb-saved-readings$/);if(m&&!m[1].includes('squish')&&!keys.has(m[1]))keys.set(m[1],m[1]);}}catch{}
 function add(raw,source,updated){const p=normalise(raw);if(!p)return;const id=identity(p);let row=people.get(id);if(!row){row={profile:p,sources:[],updated:0};people.set(id,row)}if(!row.sources.includes(source))row.sources.push(source);if(!row.profile.birthZone&&p.birthZone)row.profile.birthZone=p.birthZone;row.updated=Math.max(row.updated,Number(updated)||0);}
 for(const [prefix,slug] of keys){const start=prefix?prefix+'-':'',source=labels[slug]||slug.replace(/-/g,' '),records=read(storage,start+'sb-saved-readings');if(records&&typeof records==='object')for(const r of Object.values(records))add(r?.userData,source,r?.updatedAt);add(read(storage,start+'lastReading'),source,0);}
 const old=read(storage,'qm_profiles_v1');if(Array.isArray(old))for(const p of old)add(p,'Quantum Merlin profile',p.updatedAt);
 return [...people.values()].sort((a,b)=>b.updated-a.updated||a.profile.name.localeCompare(b.profile.name));
}
function stage(target,profile,storage=safeStore('sessionStorage')){
 const p=normalise(profile);
 if(!p||!/^\/[a-z0-9-]+\/$/.test(target)||target.includes('squish'))return false;
 try{storage.setItem(transferKey,JSON.stringify({target,profile:p,at:Date.now()}));return true}catch{return false}
}
function take(target,storage=safeStore('sessionStorage')){
 const data=read(storage,transferKey);
 if(!data||data.target!==target)return null;
 try{storage.removeItem(transferKey)}catch{}
 return Date.now()-Number(data.at)<=5*60*1000&&Date.now()>=Number(data.at)?normalise(data.profile):null;
}
function node(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function caption(p){return p.name+' · '+p.birthDate+(p.birthTime?' · '+p.birthTime:'')}
function link(){const a=node('a','All reading worlds','qm-library-home');a.href='/';return a}
function style(){if(document.getElementById('qm-library-style'))return;const s=node('style');s.id='qm-library-style';s.textContent='.qm-library-picker{margin:1rem 0;padding:1rem;border:1px solid currentColor;border-radius:12px;text-align:left}.qm-library-picker summary{cursor:pointer;font-weight:700}.qm-library-options{display:grid;gap:.45rem;margin:.7rem 0}.qm-library-options button{font:inherit;color:inherit;background:transparent;border:1px solid currentColor;border-radius:8px;padding:.65rem .8rem;cursor:pointer;text-align:left;overflow-wrap:anywhere;min-height:44px}.qm-library-options button:hover,.qm-library-options button:focus-visible{outline:2px solid currentColor;outline-offset:2px}.qm-library-picker p{font-size:.83rem;margin:.45rem 0}.qm-library-home{display:inline-block;font-size:.9rem;color:inherit;text-decoration:underline;text-underline-offset:4px;margin:.4rem 0}.qm-library-picker a{color:inherit}.qm-library-picker [role=status]{font-weight:600}.qm-library-world-link{display:block;text-align:center;padding:.3rem;margin:0 auto;max-width:100%}';document.head.append(s)}
function picker(form,title,apply){
 const panel=node('details',null,'qm-library-picker'),summary=node('summary',title),options=node('div',null,'qm-library-options'),status=node('p');status.setAttribute('role','status');
 function refresh(){options.replaceChildren();const all=list();summary.textContent=title+' ('+all.length+')';if(!all.length)options.append(node('p','Generate and save a Blueprint in any adult theme to make it available here.'));for(const {profile:p,sources} of all){const button=node('button',caption(p));button.type='button';button.title=sources.join(', ');button.addEventListener('click',()=>{apply(p);status.textContent='Birth details loaded for '+p.name+'.';});options.append(button)}}
 panel.append(summary,node('p','Choose a saved profile from this browser. Your original readings stay in their own worlds.'),options,status,link());panel.addEventListener('toggle',()=>{if(panel.open)refresh()});refresh();form.prepend(panel);return panel;
}
function input(field,value){if(!field)return;field.value=value||'';field.setCustomValidity?.('');field.dispatchEvent(new Event('input',{bubbles:true}));}
function install(){
 if(!root.document||!root.location)return;
 const path=location.pathname,slug=path.split('/').filter(Boolean)[0];
 if(!slug||slug.includes('squish'))return;
 const form=document.getElementById('readingForm'),daily=document.getElementById('daily-form'),connections=document.getElementById('connections-form');
 if(!form&&!daily&&!connections)return;
 style();
 for(const header of document.querySelectorAll('.qm-art-copy')){const a=link();a.classList.add('qm-library-world-link');header.append(a)}
 if(form){
  const apply=p=>{
   // The Blueprint script owns an edit-in-place draft. A picked profile starts a new reading,
   // never edits the previously selected person's saved record.
   if(typeof editingReadingId!=='undefined')editingReadingId=null;
   if(typeof editingProfile!=='undefined')editingProfile=p;
   for(const [k,id] of Object.entries({name:'nameInput',birthDate:'birthDateInput',birthTime:'birthTimeInput',birthPlace:'birthPlaceInput'}))input(document.getElementById(id),p[k]);
   if(typeof saveDraft==='function')saveDraft();
  };
  picker(form,'Use saved birth details',apply);
  const pending=take('/'+slug+'/');if(location.hash==='#shared-profile'){if(pending){apply(pending);const status=document.getElementById('draftStatus');if(status)status.textContent='Birth details loaded from the shared library. Review, then generate your reading.';}history.replaceState(history.state,'',location.pathname+location.search+'#readingForm');form.scrollIntoView({block:'start',behavior:'instant'});form.focus({preventScroll:true});}
 }
 if(daily){picker(daily,'Use saved birth details',p=>{input(daily.elements.readerName,p.name);for(const k of ['birthDate','birthTime','birthPlace'])input(daily.elements[k],p[k]);const details=document.getElementById('settings');if(details&&(p.birthTime||p.birthPlace))details.open=true;});}
 if(connections){for(const [prefix,title] of [['b','Load second person'],['a','Load first person']])picker(connections,title,p=>{for(const [key,suffix] of Object.entries({name:'Name',birthDate:'Date',birthTime:'Time',birthPlace:'Place'}))input(connections.elements[prefix+suffix],p[key]);});}
}
root.QMBirthLibrary={normalise,list,stage,take,identity,caption};
if(typeof module!=='undefined')module.exports=root.QMBirthLibrary;
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>setTimeout(install,0),{once:true});
})(globalThis);
