/* Atmospheric effects are decorative, local and optional. */
(()=>{
 'use strict';
 const script=document.currentScript;
 const base=new URL(script.src,location.href).pathname.split('/').slice(0,-1).join('/');
 const key=base+':festive-effects';
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 let choice=null;
 try{choice=localStorage.getItem(key+':v2')}catch{}
 const enabled=()=>choice===null?!preference.matches:choice==='on';
 const controls=[];
 const root=document.documentElement;
 const effective=enabled;
 function sync(){
  root.classList.toggle('festive-effects-on',effective());
  root.classList.toggle('festive-page-hidden',document.hidden);
  for(const button of controls){
   button.setAttribute('aria-pressed',String(effective()));
   button.textContent=effective()?'❄ Turn Christmas animations off':'❄ Turn Christmas animations on';
  }
 }
 // Use a single preference across welcome, reading, daily and connections.
 for(const copy of document.querySelectorAll('.qm-art-hero .qm-art-copy, .qm-reading-intro')){
  const b=document.createElement('button');b.type='button';b.className='festive-effects-toggle';
  b.setAttribute('aria-label','Christmas animations');
  b.addEventListener('click',()=>{choice=effective()?'off':'on';try{localStorage.setItem(key+':v2',choice)}catch{}sync()});
  const heading=copy.querySelector('h1,h2');
  if(heading)heading.insertAdjacentElement('afterend',b);else copy.append(b);controls.push(b);
 }
 const selector='[data-festive-effects]';
 const observed=new WeakSet();
 const visibility='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.classList.toggle('festive-in-view',entry.isIntersecting);
 },{threshold:0.01}):null;
 function watch(el){
  if(observed.has(el))return;
  observed.add(el);
  if(visibility)visibility.observe(el);else el.classList.add('festive-in-view');
 }
 function scan(node){
  if(node.nodeType!==1)return;
  if(node.matches(selector))watch(node);
  node.querySelectorAll(selector).forEach(watch);
 }
 document.querySelectorAll(selector).forEach(watch);
 // Closing reading artwork is generated later; observe only new element nodes.
 if('MutationObserver' in window)new MutationObserver(changes=>{
  for(const change of changes)for(const node of change.addedNodes)scan(node);
 }).observe(document.body,{childList:true,subtree:true});
 if(preference.addEventListener)preference.addEventListener('change',sync);
 else if(preference.addListener)preference.addListener(sync);
 document.addEventListener('visibilitychange',sync);
 sync();
})();

