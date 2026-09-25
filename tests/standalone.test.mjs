import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import path from 'node:path';
const root = new URL('../', import.meta.url);
const src = fs.readFileSync(new URL('src/index.template.html',root),'utf8');
const conf = JSON.parse(fs.readFileSync(new URL('app.config.json',root),'utf8'));
const dist = new URL('dist/',root);

test('template contract is preserved',()=>{
  for(const token of ['__APP_CONFIG_JSON__','__BUILD_MANIFEST_JSON__','__EMBEDDED_ASSET_BUNDLE_JSON__']) assert.equal(src.split(token).length-1,1,token);
  assert.equal(src.split('__APP_ICON_DATA_URI__').length-1,2);
  for(const token of ['APP:BEGIN','APP:END','APP:HELP:BEGIN','APP:HELP:END','window.AppToast','window.AppConfirm','bytesAsync','blobUrlAsync','outputFilename']) assert(src.includes(token),token);
  assert(src.includes("connect-src 'none'"));
  assert.equal(conf.version,'1.0.0');
  assert.equal(conf.build.blockRuntimeNetwork,true);
});

test('built HTML is self-contained, canonical icon is embedded twice',()=>{
  const html=fs.readFileSync(new URL('index.html',dist),'utf8');
  const icon=fs.readFileSync(new URL('assets/favicon.svg',root));
  const data='data:image/svg+xml;base64,'+icon.toString('base64');
  assert.equal(html.split(data).length-1,2);
  assert(!/__APP_CONFIG_JSON__|__BUILD_MANIFEST_JSON__|__EMBEDDED_ASSET_BUNDLE_JSON__|__APP_ICON_DATA_URI__/.test(html));
  assert(!/<script[^>]+src=['"]https?:|<link[^>]+href=['"]https?:|@import\s+url\(['"]?https?:/i.test(html));
  assert(html.includes("connect-src 'none'"));
  assert(html.includes('v1.0.0'));
  for(const token of ['activePointers','beginPinchGesture','drawMagnifier','mobileDraftActions','mobileGestureHint','saveProjectZip','buildCsvText','zipPack','loadProjectFile','captureProjectSnapshot','staleOperation','saveFailedSmaller','keyboardPointDetails','addDraftPointFromInputs','selectedPointPicker','applySelectedPointCoordinates','a11yStatus']) assert(html.includes(token),token);
});

test('self-extract archive contains byte-identical standalone HTML',()=>{
  const wrapper=fs.readFileSync(new URL('index.self-extract.html',dist));
  assert([...wrapper].every(byte=>byte<=127),'loader must be ASCII-only');
  const payload=wrapper.toString('ascii').match(/<script id="self-extract-payload" type="application\/octet-stream">([A-Za-z0-9+/=]+)<\/script>/)?.[1];
  assert(payload,'embedded gzip payload');
  const unzipped=zlib.gunzipSync(Buffer.from(payload,'base64'));
  const readable=fs.readFileSync(new URL('index.html',dist));
  assert(unzipped.equals(readable));
  const sha=crypto.createHash('sha256').update(readable).digest('hex');
  const manifest=JSON.parse(fs.readFileSync(new URL('self-extract-manifest.json',dist)));
  assert.equal(manifest.source.sha256,sha);
  assert.equal(manifest.runtime.networkRequired,false);
});

test('v1.0.0 release workspace and zoom controls are present',()=>{
  const html=fs.readFileSync(new URL('index.html',dist),'utf8');
  assert(!html.includes('id="headerSaveButton"'));
  assert(!html.includes('class="im-callout"'));
  assert(html.includes('class="im-panel-tabs"'));
  assert.equal((html.match(/class="im-panel-tab"/g)||[]).length,5);
  assert(html.includes('data-i18n="localBadge"'));
  assert(html.includes('background:#1d705a'));
  assert(html.includes('max-height:min(720px, calc(100dvh - 94px))'));
  assert(html.includes('class="im-zoom-stepper"'));
  assert(html.includes('.im-toolrail .im-mode-divider { width:100%; height:1px; min-height:1px; margin:4px 0; background:var(--line); }'));
  assert(html.includes('class="im-tool im-zoom-value" id="zoomActual"'));
  assert(html.includes('class="im-tool im-zoom-fit" id="zoomFit"'));
  assert(!html.includes('data-i18n="fit">全体表示</button>'));
});
