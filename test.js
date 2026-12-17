'use strict';

const assert = require('assert');
const {
  calculateRingAreaSqMeters,
  calculateNDVI,
  calculateNDMI,
  classifyStatus
} = require('./index');

// 1. Test NDVI
const ndviHealthy = calculateNDVI(0.065, 0.48);
assert(ndviHealthy > 0.7 && ndviHealthy < 0.8, `Unexpected NDVI: ${ndviHealthy}`);
assert.strictEqual(calculateNDVI(0, 0), 0);

// 2. Test NDMI
const ndmiHealthy = calculateNDMI(0.48, 0.19);
assert(ndmiHealthy > 0.4 && ndmiHealthy < 0.5, `Unexpected NDMI: ${ndmiHealthy}`);
assert.strictEqual(calculateNDMI(0, 0), 0);

// 3. Test status classification
assert.strictEqual(classifyStatus(0.72, 0.41), 'Healthy');
assert.strictEqual(classifyStatus(0.51, 0.15), 'Moderate Stress - Monitor');
assert.strictEqual(classifyStatus(0.25, -0.07), 'High Stress - Inspect Field');

// 4. Test geodesic polygon area (roughly 100m x 80m plot in Minya)
const sampleRing = [
  [30.7412, 28.0981],
  [30.7422, 28.0981],
  [30.7422, 28.0988],
  [30.7412, 28.0988],
  [30.7412, 28.0981]
];
const areaM2 = calculateRingAreaSqMeters(sampleRing);
assert(areaM2 > 6000 && areaM2 < 9500, `Unexpected plot area: ${areaM2} m²`);

console.log('All Open Nile Valley unit tests passed.');
