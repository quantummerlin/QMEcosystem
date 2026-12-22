const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.argv[2]||path.join(__dirname,'..');
const source=fs.readFileSync(path.join(root,'today/today.js'),'utf8');
const focus=source.slice(source.indexOf('    const focusPrompts ='),source.indexOf('    function writeOutlook'));
const outlook=source.slice(source.indexOf('    function writeOutlook'),source.indexOf('    function shiftDate'));
class El{constructor(tag){this.tag=tag;this.children=[];this.value='';this.hidden=false;}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}addEventListener(name,fn){this[name]=fn}}
const el={ 'daily-focus':new El('select'),'focus-prompt':new El('p'),'week-ahead':new El('ul')};
const context=vm.createContext({Intl,Date,byId:id=>el[id],document:{createElement:t=>new El(t)},window:{QMReadingStorage:{storage:{getItem:()=>null,setItem(){}}}},set:(id,v)=>{el[id].textContent=v},calculateTemporalCycles:(b,d)=>({personalDay:(Number(d.slice(-2))-1)%9+1}),dayFocus:['start','listen','express','organise','explore','care','reflect','review','finish']});
vm.runInContext(focus+outlook+ '\n globalThis.test={focusPrompts,updateFocus,writeOutlook,setDay:n=>{focusDay=n}};',context);
const test=context.test;
assert.equal(Object.keys(test.focusPrompts).length,7);
assert.equal(new Set(Object.values(test.focusPrompts).flat()).size,63);
for(const [key,list] of Object.entries(test.focusPrompts)){assert.equal(list.length,9);el['daily-focus'].value=key;for(let i=1;i<=9;i++){test.setDay(i);test.updateFocus();assert.ok(el['focus-prompt'].textContent.includes(list[i-1]));assert.equal(el['focus-prompt'].hidden,false)}}
el['daily-focus'].value='';test.updateFocus();assert.equal(el['focus-prompt'].hidden,true);
test.writeOutlook('2000-01-01','2026-12-27','Australia/Melbourne');const list=el['week-ahead'].children;assert.equal(list.length,7);assert.equal(list[0].children[0].children[0].dateTime,'2026-12-28');assert.equal(list[6].children[0].children[0].dateTime,'2027-01-03');assert.equal(list[0].children[1].className,'week-guidance');assert.ok(list.every(x=>x.children.length===2));
for(const page of ['index.html','today/index.html','connections/index.html']){const html=fs.readFileSync(path.join(root,page),'utf8'),nav=html.match(/<div class="qm-tab-bar">([\s\S]*?)<\/div>/)[1];assert.deepEqual([...nav.matchAll(/<span>([^<]+)<\/span><\/a>/g)].map(x=>x[1]),['Today','Blueprint','My Readings','Connections']);}
console.log('All 63 focus prompts, date switching, month/year rollover, seven two-line rows and navigation order passed.');
