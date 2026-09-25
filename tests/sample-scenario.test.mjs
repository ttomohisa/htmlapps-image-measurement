import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const source = fs.readFileSync(new URL('../src/index.template.html', import.meta.url), 'utf8');
const scenario = JSON.parse(fs.readFileSync(new URL('../examples/sample-scenario.json', import.meta.url), 'utf8'));
const start = source.indexOf('      const unitToMm=');
const end = source.indexOf('      // MATH:END', start);
assert(start > 0 && end > start, 'measurement math must be available in editable source');
const math = vm.runInNewContext(`${source.slice(start, end)}\n({validateCalibration,measurementResult})`);
const approx = (actual, expected, tolerance = 1e-9) => assert(Math.abs(actual - expected) <= tolerance, `${actual} != ${expected}`);

function compareExpected(actual, expected) {
  if (typeof expected === 'number') return approx(actual, expected, 1e-9);
  if (expected && typeof expected === 'object') {
    for (const [key, value] of Object.entries(expected)) compareExpected(actual[key], value);
    return;
  }
  assert.equal(actual, expected);
}

test('v0.8 synthetic sample scenario matches documented expected values', () => {
  const c = scenario.calibration;
  const calibration = math.validateCalibration(c.points, c.knownLength, c.unit);
  assert.equal(calibration.error, undefined);
  approx(calibration.mmPerPx, c.expectedScaleMmPerPx);
  for (const measurement of scenario.measurements) {
    const result = math.measurementResult(measurement.type, measurement.points, calibration);
    assert.equal(result.error, undefined, measurement.type);
    compareExpected(result, measurement.expected);
  }
});

test('v0.8 sample image exists and matches documented 1400x800 PNG header', () => {
  const bytes = fs.readFileSync(new URL('../assets/sample-reference.png', import.meta.url));
  assert.equal(bytes.subarray(1, 4).toString('ascii'), 'PNG');
  assert.equal(bytes.readUInt32BE(16), scenario.imageSize.width);
  assert.equal(bytes.readUInt32BE(20), scenario.imageSize.height);
});
