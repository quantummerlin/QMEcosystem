const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
class El{
 constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.events={};this.dataset={};this.classList={toggle:(name,state)=>this.open=state}}
 append(...items){this.children.push(...items)}
 setAttribute(k,v){this.attrs[k]=String(v)}
 getAttribute(k){return this.attrs[k]}
 addEventListener(k,fn){this.events[k]=fn}
 contains(x){return this===x||this.children.some(n=>n.contains?.(x))}
 focus(){document.activeElement=this}
 closest(s){return ['a','button','input','select','textarea','label'].includes(this.tag)?this:null}
}
const document={createElement:tag=>new El(tag),activeElement:null};let selected='';
const ctx=vm.createContext({document,getSelection:()=>({toString:()=>selected})});
vm.runInContext(fs.readFileSync(path.join(process.argv[2]||(fs.existsSync(path.join(__dirname,'flip-card.js'))?__dirname:path.join(__dirname,'..')),'flip-card.js'),'utf8'),ctx);
for(const mode of ['festive','world','system']){
 const content=new El('article'),link=new El('a');content.append(link);
 const card=ctx.QMFlipCard.wrap(content,{role:'Reflection',slug:'example',mode,gift:mode==='festive'});
 const [control,inner]=card.children,[front,back]=inner.children;
 const tap=(target=front)=>card.events.click({target});
 assert.equal(control.getAttribute('aria-expanded'),'false');assert.equal(back.inert,true);
 tap();assert.equal(card.open,true);assert.equal(back.inert,false);assert.equal(front.inert,true);
 tap(link);assert.equal(card.open,true,'product link must not flip');
 selected='selected text';tap(content);assert.equal(card.open,true,'selecting text must not flip');selected='';
 tap(content);assert.equal(card.open,false);assert.equal(back.inert,true);assert.equal(front.inert,false);
 for(let i=0;i<10;i++){control.events.click({stopPropagation(){}});assert.equal(card.open,i%2===0)}
 tap();document.activeElement=link;tap(content);assert.equal(document.activeElement,control,'restore focus when closing focused back');
}
console.log('Reversible surface taps, keyboard activation, product links, text selection and focus restoration pass in all three motion modes.');
