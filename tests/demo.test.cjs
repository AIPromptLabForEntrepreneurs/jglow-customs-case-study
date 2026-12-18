const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
test('local resources and accessible landmarks',()=>{
 const h=fs.readFileSync(path.join(root,'index.html'),'utf8');
 assert.match(h,/<html lang="en">/);assert.match(h,/<main /);assert.match(h,/aria-live="polite"/);
 for(const file of ['style.css','demo.js','RIGHTS.md'])assert.ok(fs.existsSync(path.join(root,file)));
});
test('every stage is selectable and only one is active',()=>{
 const make=()=>({attrs:{},handlers:{},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,v){this.handlers[k]=v},textContent:''});
 const buttons=Array.from({length:4},make),title=make(),copy=make();
 const document={querySelectorAll:()=>buttons,querySelector:s=>s==='#step-title'?title:copy};
 vm.runInNewContext(fs.readFileSync(path.join(root,'demo.js'),'utf8'),{document});
 buttons.forEach((b,i)=>{b.handlers.click();assert.equal(b.attrs['aria-pressed'],'true');assert.equal(buttons.filter(x=>x.attrs['aria-pressed']==='true').length,1);assert.ok(title.textContent);assert.ok(copy.textContent.length>10)});
});
