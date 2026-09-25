import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../src/index.template.html', import.meta.url), 'utf8');
const start = source.indexOf('      const unitToMm=');
const end = source.indexOf('      // MATH:END', start);
assert(start > 0 && end > start, 'measurement math must be available in editable source');
const math = vm.runInNewContext(`${source.slice(start, end)}\n({lengthPx,validateCalibration,measuredDistance,polylineLengthPx,polygonAreaPx2,angleDegrees,polygonSelfIntersects,measurementResult,imageToView,viewToImage})`);
const approx = (actual, expected, tolerance=1e-9) => assert(Math.abs(actual-expected) <= tolerance, `${actual} != ${expected}`);
const A={x:0,y:0}, B={x:1000,y:0};
const cal=math.validateCalibration([A,B],100,'mm');

test('AC-01: 1000px = 100mm and 426px = 42.6mm',()=>{
  assert.equal(cal.error,undefined); approx(cal.mmPerPx,.1);
  const r=math.measurementResult('distance',[A,{x:426,y:0}],cal);
  assert.equal(r.unit,'mm'); approx(r.value,42.6);
});

test('MEA-02 polyline sums consecutive segments',()=>{
  const points=[{x:0,y:0},{x:300,y:0},{x:300,y:400}];
  approx(math.polylineLengthPx(points),700);
  approx(math.measurementResult('polyline',points,cal).value,70);
});

test('MEA-03 angle reports 90 degrees for a right angle',()=>{
  const points=[{x:0,y:100},{x:0,y:0},{x:100,y:0}];
  approx(math.angleDegrees(points),90);
  approx(math.measurementResult('angle',points,cal).value,90);
});

test('MEA-04 circle uses two diameter endpoints',()=>{
  const r=math.measurementResult('circle',[{x:0,y:0},{x:100,y:0}],cal);
  approx(r.value,10); // diameter mm
  approx(r.secondary.radius,5);
  approx(r.secondary.circumference,Math.PI*10);
  approx(r.secondary.area,Math.PI*25);
  assert.equal(r.secondary.areaUnit,'mm²');
});

test('MEA-05 rectangle area and perimeter are correct',()=>{
  const points=[{x:0,y:0},{x:200,y:0},{x:200,y:100},{x:0,y:100}];
  approx(math.polygonAreaPx2(points),20000);
  const r=math.measurementResult('area',points,cal);
  approx(r.value,200); // 20mm x 10mm
  approx(r.secondary.perimeter,60);
  assert.equal(r.unit,'mm²');
});

test('MEA-05 self-intersecting polygon is rejected',()=>{
  const bowtie=[{x:0,y:0},{x:100,y:100},{x:0,y:100},{x:100,y:0}];
  assert.equal(math.polygonSelfIntersects(bowtie),true);
  assert.equal(math.measurementResult('area',bowtie,cal).error,'selfIntersect');
});

test('MEA-06 count returns number of marked items',()=>{
  const points=[{x:1,y:1},{x:2,y:2},{x:3,y:3},{x:4,y:4}];
  const r=math.measurementResult('count',points,cal);
  assert.equal(r.value,4); assert.equal(r.unit,'count');
});

test('changing calibration doubles lengths and quadruples areas; angle/count stay unchanged',()=>{
  const c2=math.validateCalibration([A,B],200,'mm');
  const line=[{x:0,y:0},{x:300,y:0}];
  approx(math.measurementResult('distance',line,c2).value,math.measurementResult('distance',line,cal).value*2);
  const rect=[{x:0,y:0},{x:200,y:0},{x:200,y:100},{x:0,y:100}];
  approx(math.measurementResult('area',rect,c2).value,math.measurementResult('area',rect,cal).value*4);
  const angle=[{x:0,y:100},{x:0,y:0},{x:100,y:0}];
  approx(math.measurementResult('angle',angle,c2).value,90);
  assert.equal(math.measurementResult('count',[A,B],c2).value,2);
});

test('view transform remains independent from measurement geometry',()=>{
  const p={x:426.17,y:652.89};
  for(const scale of [.08,.2,1,2.75,13]){
    const view={scale,offsetX:-163.5,offsetY:55.7};
    const roundTrip=math.viewToImage(math.imageToView(p,view),view);
    approx(roundTrip.x,p.x,1e-8); approx(roundTrip.y,p.y,1e-8);
  }
});

test('CAL-05 display unit changes without changing calibration scale',()=>{
  const display={...cal,displayUnit:'cm'};
  const line=[{x:0,y:0},{x:1000,y:0}];
  const r=math.measurementResult('distance',line,display);
  assert.equal(r.unit,'cm'); approx(r.value,10);
  const area=math.measurementResult('area',[{x:0,y:0},{x:1000,y:0},{x:1000,y:1000},{x:0,y:1000}],display);
  assert.equal(area.unit,'cm²'); approx(area.value,100);
  approx(display.mmPerPx,cal.mmPerPx);
});
