const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const script=fs.readFileSync(path.join(root,'demo.js'),'utf8');
function mockElement(){return {children:[],attrs:{},handlers:{},dataset:{},append(...v){this.children.push(...v)},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this.handlers[k]=f},pause(){},play(){return Promise.resolve()}}}
function run(){
 const els=new Map(),scenes=['cabin','ambient','motion'].map(x=>Object.assign(mockElement(),{dataset:{scene:x}}));
 const doc={getElementById(id){if(!els.has(id))els.set(id,mockElement());return els.get(id)},createElement:mockElement,querySelectorAll(s){return s==='[data-scene]'?scenes:[]}};
 const context=vm.createContext({document:doc});vm.runInContext(script,context);return {els,scenes,context};
}
test('case study has linked chapters and visual comparison',()=>{
 for(const id of ['overview','experience','timeline','gallery','engineering','verification','role'])assert.ok(html.includes('id="'+id+'"'));
 assert.match(html,/media\/before.webp/);assert.match(html,/media\/after.webp/);
});
test('interactive chapters and recordings render',()=>{
 const {els,scenes,context}=run();
 assert.equal(els.get('timeline-buttons').children.length,6);
 assert.equal(els.get('architecture').children.length,6);
 assert.equal(els.get('films').children.length,3);
 assert.equal(els.get('findings').children.length,7);
 assert.equal(els.get('stack').children.length,9);
 els.get('timeline-buttons').children[2].handlers.click();
 assert.equal(els.get('timeline-buttons').children[2].attrs['aria-pressed'],'true');
 scenes[1].handlers.click();assert.equal(els.get('scene-image').src,'media/ambient.webp');
 assert.equal(vm.runInContext('transcripts.gallery.length',context),8);
});
test('packaged presentation media exists',()=>{
 for(const name of ['cabin.webp','ambient.webp','motion.webp','before.webp','after.webp','gallery.webp','quote.webp','guide.webp','gallery.mp4','quote.mp4','guide.mp4','gallery.vtt','quote.vtt','guide.vtt'])assert.ok(fs.statSync(path.join(root,'media',name)).size>0,name);
});
