import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

class MockClassList { values=new Set(); add(n){this.values.add(n);} remove(n){this.values.delete(n);} toggle(n,f){const on=f===undefined?!this.values.has(n):f;if(on)this.add(n);else this.remove(n);return on;} contains(n){return this.values.has(n);} }
class MockElement {
  constructor(id=''){this.id=id;this.dataset={};this.classList=new MockClassList();this.listeners=new Map();this.style={};this.value='';this.textContent='';this.disabled=false;this.hidden=false;this.open=false;this.attrs={};this.children=[];this.isConnected=true;}
  addEventListener(n,cb){this.listeners.set(n,[...(this.listeners.get(n)||[]),cb]);}
  fire(n,detail={}){for(const cb of this.listeners.get(n)||[])cb({type:n,target:this,currentTarget:this,preventDefault(){},...detail});}
  setAttribute(n,v){this.attrs[n]=String(v);} removeAttribute(n){delete this.attrs[n];} getAttribute(n){return this.attrs[n]??null;}
  getBoundingClientRect(){return {width:900,height:540,left:0,top:0,right:900,bottom:540};}
  getContext(){return this.context;} showModal(){this.open=true;} close(){this.open=false;this.fire('close');} focus(){} click(){this.fire('click');}
  hasPointerCapture(){return false;} setPointerCapture(){} releasePointerCapture(){} replaceChildren(...xs){this.children=[...xs];} append(...xs){this.children.push(...xs);} appendChild(x){this.children.push(x);return x;}
}
function harness(options={}){
  const html=fs.readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
  const code=html.match(/<script>\s*([\s\S]*?)\s*<\/script>/)?.[1]; assert(code);
  const ids=[...html.matchAll(/\bid="([A-Za-z][A-Za-z0-9-]*)"/g)].map(m=>m[1]);
  const elements=Object.fromEntries(ids.map(id=>[id,new MockElement(id)]));
  elements.knownLength.value='100'; elements.calibrationUnit.value='mm';
  const ctx=new Proxy({measureText:v=>({width:String(v).length*7})},{get:(t,k)=>t[k]??(()=>{})}); elements.measurementCanvas.context=ctx; if(elements.exportPreviewCanvas) elements.exportPreviewCanvas.context=ctx;
  const nav=['imagePage','measurementPage','resultsPage','savePage'].map(id=>{const e=new MockElement(`tab:${id}`);e.dataset.mobilePageTarget=id;return e;});
  const pages=['imagePage','calibrationPage','measurementPage','resultsPage','savePage'].map(id=>elements[id]);
  const selectors=['distance','polyline','angle','circle','area','count'].map(type=>{const e=new MockElement(`select:${type}`);e.dataset.measureSelect=type;return e;});
  const allElements=[...Object.values(elements),...nav,...selectors];
  const document={documentElement:{lang:'ja'},body:{classList:new MockClassList()},title:'',activeElement:elements.languageButton,head:{append(){}},
    addEventListener(){},createElement(){return new MockElement();},
    querySelector(s){return s.startsWith('#')?elements[s.slice(1)]||null:null;},
    querySelectorAll(s){if(s==='[data-mobile-page-target]')return nav;if(s==='.im-mobile-page')return pages;if(s==='[data-measure-select]')return selectors;if(['[data-i18n]','[data-i18n-title]','[data-i18n-aria-label]'].includes(s))return [];return [];}
  };
  const store=new Map(); const window={devicePixelRatio:1,addEventListener(){},setTimeout(){return 1;}}; let dimensions={width:1400,height:800};
  const context={document,window,navigator:{language:'ja-JP'},crypto:globalThis.crypto,localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},HTMLElement:MockElement,HTMLInputElement:MockElement,HTMLTextAreaElement:MockElement,HTMLSelectElement:MockElement,ResizeObserver:class{observe(){}},createImageBitmap:options.createImageBitmap|| (async()=>({...dimensions,close(){}})),requestAnimationFrame:cb=>cb(),clearTimeout(){},URL,Blob,TextDecoder,TextEncoder,DecompressionStream,Response,Uint8Array,Map,Set,Image:class{},console,Math,Intl,Date,Number,Object,JSON,String,Error,RangeError};
  vm.runInNewContext(code,context,{timeout:15000});
  const clickImage=(x,y,pointerId=1)=>{const scale=872/1400,offX=14,offY=(540-800*scale)/2,clientX=x*scale+offX,clientY=y*scale+offY;const base={clientX,clientY,pointerId,button:0,pointerType:'mouse'};elements.measurementCanvas.fire('pointerdown',base);elements.measurementCanvas.fire('pointerup',base);};
  return {elements,selectors,nav,document,clickImage,context};
}
const tick=()=>new Promise(r=>setImmediate(r));

test('v0.8 happy path creates all six measurement types and recalculates after calibration',async()=>{
  const {elements:e,selectors,document,clickImage}=harness();
  e.imageFile.fire('change',{target:{files:[{name:'sample.png',size:1000,type:'image/png'}],value:''}}); await tick(); await tick();
  for(const [id,value] of Object.entries({calAX:100,calAY:600,calBX:1100,calBY:600,knownLength:100}))e[id].value=String(value);
  e.applyCalibration.click(); assert.match(e.scaleDisplay.textContent,/0\.1 mm/);
  const select=type=>selectors.find(x=>x.dataset.measureSelect===type).click();
  select('distance'); clickImage(200,300); clickImage(626,300); assert.equal(e.draftValue.textContent,'42.6 mm'); e.finishMeasurement.click();
  select('polyline'); clickImage(100,100); clickImage(400,100); clickImage(400,500); assert.equal(e.draftValue.textContent,'70 mm'); e.finishMeasurement.click();
  select('angle'); clickImage(100,100); clickImage(100,300); clickImage(300,300); assert.equal(e.draftValue.textContent,'90 °'); e.finishMeasurement.click();
  select('circle'); clickImage(100,600); clickImage(300,600); assert.equal(e.draftValue.textContent,'20 mm'); e.finishMeasurement.click();
  select('area'); clickImage(100,100); clickImage(300,100); clickImage(300,300); clickImage(100,300); assert.equal(e.draftValue.textContent,'400 mm²'); e.finishMeasurement.click();
  select('count'); clickImage(100,100); clickImage(200,100); clickImage(300,100); assert.match(e.draftValue.textContent,/3/); e.finishMeasurement.click();
  assert.equal(e.resultCount.textContent,'6'); assert.equal(e.measurementList.children.length,6);
  e.knownLength.value='200'; e.applyCalibration.click(); assert.match(e.scaleDisplay.textContent,/0\.2 mm/);
  assert.match(e.measurementList.children[0].children[1].children[1].textContent,/85\.2 mm/);
  e.languageButton.click(); assert.equal(document.documentElement.lang,'en'); assert.equal(e.resultCount.textContent,'6');
});


test('v0.8 finalized measurement can be selected, renamed, and undone',async()=>{
  const {elements:e,selectors,clickImage}=harness();
  e.imageFile.fire('change',{target:{files:[{name:'sample.png',size:1000,type:'image/png'}],value:''}}); await tick(); await tick();
  selectors.find(x=>x.dataset.measureSelect==='distance').click(); clickImage(100,100); clickImage(300,100); e.finishMeasurement.click();
  assert.equal(e.resultCount.textContent,'1');
  const item=e.measurementList.children[0]; item.click();
  assert.equal(e.selectionEditor.hidden,false);
  e.measurementName.value='Width'; e.measurementName.fire('change',{target:e.measurementName});
  assert.equal(e.measurementList.children[0].children[1].children[0].children[0].textContent,'Width');
  e.undoAction.click();
  assert.match(e.measurementList.children[0].children[1].children[0].children[0].textContent,/距離/);
  e.redoAction.click();
  assert.equal(e.measurementList.children[0].children[1].children[0].children[0].textContent,'Width');
});

test('v0.8 deleting a selected count point can be undone',async()=>{
  const {elements:e,selectors,clickImage}=harness();
  e.imageFile.fire('change',{target:{files:[{name:'sample.png',size:1000,type:'image/png'}],value:''}}); await tick(); await tick();
  selectors.find(x=>x.dataset.measureSelect==='count').click(); clickImage(100,100); clickImage(200,100); clickImage(300,100); e.finishMeasurement.click();
  e.measurementList.children[0].click();
  // Click the first count marker once more while in Select / Pan to select its point handle.
  clickImage(100,100);
  assert.equal(e.deletePointButton.hidden,false);
  e.deletePointButton.click();
  assert.match(e.measurementList.children[0].children[1].children[1].textContent,/2/);
  e.undoAction.click();
  assert.match(e.measurementList.children[0].children[1].children[1].textContent,/3/);
});


test('v0.8 two-finger pinch never adds a measurement point',async()=>{
  const {elements:e,selectors}=harness();
  e.imageFile.fire('change',{target:{files:[{name:'sample.png',size:1000,type:'image/png'}],value:''}}); await tick(); await tick();
  selectors.find(x=>x.dataset.measureSelect==='distance').click();
  const before=e.zoomValue.textContent;
  const p1={clientX:220,clientY:220,pointerId:11,button:0,pointerType:'touch'};
  const p2={clientX:420,clientY:220,pointerId:12,button:0,pointerType:'touch'};
  e.measurementCanvas.fire('pointerdown',p1);
  e.measurementCanvas.fire('pointerdown',p2);
  e.measurementCanvas.fire('pointermove',{...p2,clientX:520});
  e.measurementCanvas.fire('pointerup',{...p2,clientX:520});
  e.measurementCanvas.fire('pointerup',p1);
  assert.equal(e.draftPointCount.textContent,'0 点');
  assert.notEqual(e.zoomValue.textContent,before);
  const p3={clientX:300,clientY:260,pointerId:13,button:0,pointerType:'touch'};
  e.measurementCanvas.fire('pointerdown',p3); e.measurementCanvas.fire('pointerup',p3);
  assert.equal(e.draftPointCount.textContent,'1 点');
});



test('v1.0 zoom percentage control resets the view to 100 percent',async()=>{
  const {elements:e}=harness();
  e.imageFile.fire('change',{target:{files:[{name:'sample.png',size:1000,type:'image/png'}],value:''}}); await tick(); await tick();
  e.zoomIn.click(); e.zoomIn.click();
  assert.notEqual(e.zoomValue.textContent,'100%');
  e.zoomActual.click();
  assert.equal(e.zoomValue.textContent,'100%');
});
test('v0.8 touch handle drag edits a finalized measurement',async()=>{
  const {elements:e,selectors,clickImage}=harness();
  e.imageFile.fire('change',{target:{files:[{name:'sample.png',size:1000,type:'image/png'}],value:''}}); await tick(); await tick();
  selectors.find(x=>x.dataset.measureSelect==='distance').click(); clickImage(100,100); clickImage(300,100); e.finishMeasurement.click();
  e.measurementList.children[0].click();
  const scale=872/1400,offX=14,offY=(540-800*scale)/2;
  const start={clientX:100*scale+offX,clientY:100*scale+offY,pointerId:21,button:0,pointerType:'touch'};
  const moved={...start,clientX:200*scale+offX};
  e.measurementCanvas.fire('pointerdown',start); e.measurementCanvas.fire('pointermove',moved); e.measurementCanvas.fire('pointerup',moved);
  assert.match(e.measurementList.children[0].children[1].children[1].textContent,/100 px/);
  e.undoAction.click();
  assert.match(e.measurementList.children[0].children[1].children[1].textContent,/200 px/);
});


test('v0.8 stale image decode cannot replace a newer image',async()=>{
  const pending=new Map(); const closed=[];
  const make=(name)=>new Promise(resolve=>pending.set(name,resolve));
  const {elements:e}=harness({createImageBitmap:file=>make(file.name)});
  e.imageFile.fire('change',{target:{files:[{name:'first.png',size:1000,type:'image/png'}],value:''}}); await tick();
  e.imageFile.fire('change',{target:{files:[{name:'second.png',size:1000,type:'image/png'}],value:''}}); await tick();
  pending.get('first.png')({width:100,height:50,close(){closed.push('first');}}); await tick(); await tick();
  pending.get('second.png')({width:200,height:80,close(){closed.push('second');}}); await tick(); await tick();
  assert.match(e.imageMeta.textContent,/second\.png/);
  assert.match(e.imageMeta.textContent,/200 × 80/);
  assert.deepEqual(closed,['first']);
});

test('v0.8 PNG export failure suggests a smaller resolution and preserves the image',async()=>{
  const {elements:e}=harness();
  e.imageFile.fire('change',{target:{files:[{name:'sample.png',size:1000,type:'image/png'}],value:''}}); await tick(); await tick();
  e.outputResolution.value='1';
  e.savePngButton.click(); await tick(); await tick();
  assert.match(e.saveError.textContent,/50%|25%/);
  assert.match(e.imageMeta.textContent,/sample\.png/);
});


test('v0.8 successful image replacement releases the previous bitmap',async()=>{
  const closed=[];
  const {elements:e}=harness({createImageBitmap:async file=>({width:file.name==='first.png'?100:200,height:80,close(){closed.push(file.name);}})});
  e.imageFile.fire('change',{target:{files:[{name:'first.png',size:1000,type:'image/png'}],value:''}}); await tick(); await tick();
  e.imageFile.fire('change',{target:{files:[{name:'second.png',size:1000,type:'image/png'}],value:''}}); await tick(); await tick();
  assert.deepEqual(closed,['first.png']);
  assert.match(e.imageMeta.textContent,/second\.png/);
});


test('v0.8 keyboard coordinate input can create a distance without canvas clicks',async()=>{
  const {elements:e,selectors}=harness();
  e.imageFile.fire('change',{target:{files:[{name:'sample.png',size:1000,type:'image/png'}],value:''}}); await tick(); await tick();
  selectors.find(x=>x.dataset.measureSelect==='distance').click();
  e.draftPointX.value='100'; e.draftPointY.value='100'; e.addDraftPointButton.click();
  e.draftPointX.value='300'; e.draftPointY.value='100'; e.addDraftPointButton.click();
  assert.equal(e.draftValue.textContent,'200 px');
  assert.equal(e.finishMeasurement.disabled,false);
  e.finishMeasurement.click();
  assert.equal(e.resultCount.textContent,'1');
  assert.match(e.a11yStatus.textContent,/測定を追加しました/);
});

test('v0.8 finalized point can be selected and edited numerically',async()=>{
  const {elements:e,selectors}=harness();
  e.imageFile.fire('change',{target:{files:[{name:'sample.png',size:1000,type:'image/png'}],value:''}}); await tick(); await tick();
  selectors.find(x=>x.dataset.measureSelect==='distance').click();
  e.draftPointX.value='100'; e.draftPointY.value='100'; e.addDraftPointButton.click();
  e.draftPointX.value='300'; e.draftPointY.value='100'; e.addDraftPointButton.click(); e.finishMeasurement.click();
  e.measurementList.children[0].click();
  assert.equal(e.selectedPointPicker.children.length,2);
  e.selectedPointPicker.children[1].click();
  assert.equal(e.selectedPointX.value,'300');
  e.selectedPointX.value='400'; e.selectedPointY.value='100'; e.applySelectedPoint.click();
  assert.match(e.measurementList.children[0].children[1].children[1].textContent,/300 px/);
  e.undoAction.click();
  assert.match(e.measurementList.children[0].children[1].children[1].textContent,/200 px/);
});

test('v0.8 coordinate input rejects points outside image bounds',async()=>{
  const {elements:e,selectors}=harness();
  e.imageFile.fire('change',{target:{files:[{name:'sample.png',size:1000,type:'image/png'}],value:''}}); await tick(); await tick();
  selectors.find(x=>x.dataset.measureSelect==='distance').click();
  e.draftPointX.value='1500'; e.draftPointY.value='10'; e.addDraftPointButton.click();
  assert.match(e.keyboardPointError.textContent,/範囲内/);
  assert.equal(e.draftPointCount.textContent,'0 点');
});
