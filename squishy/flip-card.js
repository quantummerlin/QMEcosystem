// Shared reversible card surface. All themes use the same accessible interaction.
(()=>{'use strict';
 const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node};
 function wrap(content,{role,slug,mode='system',gift=false}){
  const wrapper=el('article','','qm-flip-card'), inner=el('div','','qm-flip-inner'),front=el('div','','qm-flip-front'),back=el('div','','qm-flip-back');
  wrapper.dataset.motion=mode;
  let art;
  if(gift){art=el('span','','festive-gift');art.setAttribute('aria-hidden','true');art.append(el('i'),el('b'),el('em'))}
  else{art=el('img','','qm-flip-art');art.src='/'+slug+'/icon-180.png?v=4';art.alt='';art.width=112;art.height=112;art.draggable=false}
  const hint=(text)=>{const n=el('p','','qm-flip-hint');const icon=el('span','↻','qm-flip-arrow');icon.setAttribute('aria-hidden','true');n.append(icon,el('span',text));return n};
  front.append(art,el('h3',role,'qm-flip-role'),hint('Tap to flip'));
  content.append(hint('Tap to flip back')); back.append(content);
  const control=el('button','Flip card','qm-flip-control');control.type='button';control.setAttribute('aria-expanded','false');control.setAttribute('aria-label','Show reflection: '+role);
  back.inert=true;back.setAttribute('aria-hidden','true');inner.append(front,back);wrapper.append(control,inner);
  let open=false;
  function flip(){
   const wasOpen=open;open=!open;
   // If a focused link is about to be hidden, move focus to the keyboard control.
   if(wasOpen&&back.contains(document.activeElement))control.focus({preventScroll:true});
   wrapper.classList.toggle('is-open',open);
   control.setAttribute('aria-expanded',String(open));control.setAttribute('aria-label',(open?'Flip back: ':'Show reflection: ')+role);
   front.inert=open;front.setAttribute('aria-hidden',String(open));back.inert=!open;back.setAttribute('aria-hidden',String(!open));
  }
  control.addEventListener('click',event=>{event.stopPropagation();flip()});
  wrapper.addEventListener('click',event=>{
   if(event.defaultPrevented||event.target.closest?.('a,button,input,select,textarea,label,[contenteditable]'))return;
   if(globalThis.getSelection?.()?.toString())return;
   flip();
  });
  return wrapper;
 }
 globalThis.QMFlipCard={wrap};
})();
