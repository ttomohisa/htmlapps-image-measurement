import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../src/index.template.html',import.meta.url),'utf8');
const start=source.indexOf('      // EXPORT:BEGIN');
const end=source.indexOf('      // EXPORT:END',start);
assert(start>0&&end>start);
const code=source.slice(start,end).replace('      // EXPORT:BEGIN','');
const api=vm.runInNewContext(`${code}\n({safeBaseName,csvTextCell,crc32,zipPack,zipUnpack,sha256Hex})`,{TextEncoder,TextDecoder,Uint8Array,DataView,Map,Array,String,Number,Object,Math});

test('safe filename removes path and OS-dangerous characters',()=>{
  assert.equal(api.safeBaseName('  report: a/b?.  '),'report- a-b-');
  assert.equal(api.safeBaseName('...'),'image-measurement');
  assert.equal(api.safeBaseName('CON'),'_CON');
  assert.equal(api.safeBaseName(' report\u202Egpj.exe '),'report-gpj.exe');
  assert.equal(api.safeBaseName('x'.repeat(200)).length,120);
});

test('CSV text cells escape formulas, quotes and newlines',()=>{
  assert.equal(api.csvTextCell('=1+1'),"'=1+1");
  assert.equal(api.csvTextCell('a"b'),'"a""b"');
  assert.equal(api.csvTextCell('a\nb'),'"a\nb"');
});


test('SHA-256 fallback matches the standard abc vector',async()=>{
  assert.equal(await api.sha256Hex(new TextEncoder().encode('abc')),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
});

test('store-only project ZIP round-trips and validates CRC',()=>{
  const files=[{name:'project.json',bytes:new TextEncoder().encode('{"schemaVersion":1}')},{name:'images/source.png',bytes:new Uint8Array([1,2,3,4,5])}];
  const zip=api.zipPack(files),out=api.zipUnpack(zip);
  assert.equal(new TextDecoder().decode(out.get('project.json')),'{"schemaVersion":1}');
  assert.deepEqual(Array.from(out.get('images/source.png')),[1,2,3,4,5]);
  const broken=new Uint8Array(zip);broken[35]^=0xff;
  assert.throws(()=>api.zipUnpack(broken));
});


test('project ZIP rejects path traversal and malformed central directory metadata',()=>{
  const files=[{name:'project.json',bytes:new TextEncoder().encode('{}')},{name:'images/source.png',bytes:new Uint8Array([1,2,3])}];
  const good=api.zipPack(files);
  const traversal=api.zipPack([{name:'project.json',bytes:new Uint8Array([1])},{name:'../source.png',bytes:new Uint8Array([2])}]);
  assert.throws(()=>api.zipUnpack(traversal));
  const malformed=new Uint8Array(good); const view=new DataView(malformed.buffer);
  let eocd=-1; for(let i=malformed.length-22;i>=0;i--){if(view.getUint32(i,true)===0x06054b50){eocd=i;break;}}
  assert(eocd>0); view.setUint32(eocd+12,0xffffffff,true);
  assert.throws(()=>api.zipUnpack(malformed));
});
