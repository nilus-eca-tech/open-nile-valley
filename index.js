'use strict';

const fs = require('fs');
const path = require('path');

const EARTH_RADIUS_M = 6378137;
const SQ_METERS_PER_FEDDAN = 4200.83;
const SQ_METERS_PER_HECTARE = 10000;

/**
 * Compute approximate geodesic area (m²) of a GeoJSON Polygon ring
 * using the spherical excess formula (sufficient for smallholder plot scale).
 */
function calculateRingAreaSqMeters(ring) {
  if (!Array.isArray(ring) || ring.length < 4) return 0;
  let total = 0;
  for (let i = 0; i < ring.length - 1; i++) {
    const [lon1, lat1] = ring[i];
    const [lon2, lat2] = ring[i + 1];
    const radLon1 = (lon1 * Math.PI) / 180;
    const radLon2 = (lon2 * Math.PI) / 180;
    const radLat1 = (lat1 * Math.PI) / 180;
    const radLat2 = (lat2 * Math.PI) / 180;
    total += (radLon2 - radLon1) * (2 + Math.sin(radLat1) + Math.sin(radLat2));
  }
  return Math.abs((total * EARTH_RADIUS_M * EARTH_RADIUS_M) / 2);
}

/**
 * Compute NDVI = (NIR - RED) / (NIR + RED)
 */
function calculateNDVI(red, nir) {
  if (red + nir === 0) return 0;
  return (nir - red) / (nir + red);
}

/**
 * Compute NDMI = (NIR - SWIR1) / (NIR + SWIR1)
 */
function calculateNDMI(nir, swir1) {
  if (nir + swir1 === 0) return 0;
  return (nir - swir1) / (nir + swir1);
}

/**
 * Classify smallholder plot status for cooperative field triage.
 */
function classifyStatus(ndvi, ndmi) {
  if (ndvi >= 0.6 && ndmi >= 0.25) return 'Healthy';
  if (ndvi >= 0.4 && ndmi >= 0.05) return 'Moderate Stress - Monitor';
  return 'High Stress - Inspect Field';
}

function analyzeCollection(collection) {
  const features = collection.features || [];
  return features.map((feature) => {
    const props = feature.properties || {};
    const bands = props.sentinel_bands || {};
    const ring =
      feature.geometry && feature.geometry.type === 'Polygon'
        ? feature.geometry.coordinates[0]
        : [];

    const areaM2 = calculateRingAreaSqMeters(ring);
    const areaHa = areaM2 / SQ_METERS_PER_HECTARE;
    const areaFeddan = areaM2 / SQ_METERS_PER_FEDDAN;

    const ndvi = calculateNDVI(Number(bands.B04_red || 0), Number(bands.B08_nir || 0));
    const ndmi = calculateNDMI(Number(bands.B08_nir || 0), Number(bands.B11_swir1 || 0));

    return {
      plot_id: props.plot_id || 'UNKNOWN',
      crop: props.crop || 'Unspecified',
      observation_date: props.observation_date || 'N/A',
      area_m2: Number(areaM2.toFixed(1)),
      area_ha: Number(areaHa.toFixed(3)),
      area_feddan: Number(areaFeddan.toFixed(3)),
      ndvi: Number(ndvi.toFixed(3)),
      ndmi: Number(ndmi.toFixed(3)),
      status: classifyStatus(ndvi, ndmi)
    };
  });
}

function toCSV(rows) {
  const headers = [
    'plot_id',
    'crop',
    'observation_date',
    'area_m2',
    'area_ha',
    'area_feddan',
    'ndvi',
    'ndmi',
    'status'
  ];
  const lines = [headers.join(',')];
  for (const row of rows) {
    lines.push(headers.map((h) => `"${String(row[h]).replace(/"/g, '""')}"`).join(','));
  }
  return lines.join('\n') + '\n';
}

function main() {
  const inputPath = path.join(__dirname, '..', 'data', 'sample_minya_plots.geojson');
  const outDir = path.join(__dirname, '..', 'output');
  fs.mkdirSync(outDir, { recursive: true });

  const collection = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  const results = analyzeCollection(collection);

  const report = {
    project: 'Open Nile Valley',
    note: 'Output generated from anonymized synthetic sample data.',
    generated_at: new Date().toISOString(),
    plot_count: results.length,
    total_area_feddan: Number(
      results.reduce((acc, r) => acc + r.area_feddan, 0).toFixed(3)
    ),
    plots: results
  };

  fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
  fs.writeFileSync(path.join(outDir, 'summary.csv'), toCSV(results));

  console.log('\nOpen Nile Valley — Smallholder Plot Analysis');
  console.log('---------------------------------------------');
  console.table(results);
  console.log(`Saved JSON -> ${path.join(outDir, 'report.json')}`);
  console.log(`Saved CSV  -> ${path.join(outDir, 'summary.csv')}\n`);
}

if (require.main === module) {
  main();
}

module.exports = {
  calculateRingAreaSqMeters,
  calculateNDVI,
  calculateNDMI,
  classifyStatus,
  analyzeCollection,
  toCSV
};
