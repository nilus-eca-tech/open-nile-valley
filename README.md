# Open Nile Valley

An open-source agri-climate data toolkit built for fragmented smallholder farming plots (under 2 hectares) in Egypt's Nile Valley and comparable arid regions.

> **Status:** Early working prototype (`TRL 4`) — designed for independent agricultural cooperatives, grassroots NGOs, and local researchers to inspect, audit, and run their own crop and soil-moisture monitoring workflows without proprietary vendor lock-in.

## Why Open Nile Valley?

Across Egypt's Nile Valley, 85–90% of agricultural land is farmed by smallholders on fragmented plots averaging under 1 hectare. Commercial monitoring and carbon platforms are engineered for large industrial farms (100+ ha) and rely on expensive manual sampling workflows, locking local cooperatives out of environmental data.

**Open Nile Valley** provides transparent, community-owned open infrastructure built on free 10-meter Sentinel-2 earth observation data and open calibration protocols.

## Features

- **Zero-Dependency Core (Node.js):** Runs easily in low-resource environments without heavy cloud dependencies.
- **Smallholder Polygon Area Engine:** Computes exact plot area in square meters, hectares, and Egyptian **feddans** (`1 feddan = 4,200.83 m²`) from standard GeoJSON polygons.
- **Spectral Index Pipeline:** Calculates **NDVI** (vegetation health) and **NDMI** (crop/soil moisture stress) from Sentinel-2 L2A bands (`B04`, `B08`, `B11`).
- **Moisture & Health Triage:** Flags plots needing irrigation or field inspection so cooperative agronomists can prioritize visits.
- **Open Outputs:** Exports structured `JSON` and `CSV` summaries ready for community reporting, open research, or GIS tools.

## Quick Start

Requires Node.js 18+.

```bash
# Run unit tests
npm test

# Run the analysis pipeline on anonymized sample plots in Minya
npm start
```

Outputs are written to `output/report.json` and `output/summary.csv`.

## Repository Structure

```text
open-nile-valley/
├── data/
│   └── sample_minya_plots.geojson   # Anonymized synthetic demo plots (Minya, Egypt)
├── docs/
│   └── CALIBRATION_PROTOCOL.md      # Open Sentinel-2 to soil-lab calibration guide
├── src/
│   ├── index.js                     # Core CLI pipeline (area, NDVI, NDMI, export)
│   └── test.js                      # Zero-dependency unit tests
├── LICENSE                          # MIT License
├── package.json
└── README.md
```

## Calibration & Methodology

Satellite indices alone are estimates. See [`docs/CALIBRATION_PROTOCOL.md`](docs/CALIBRATION_PROTOCOL.md) for the planned open protocol to benchmark Sentinel-2 estimates against laboratory Soil Organic Carbon (SOC) analyses using standard statistical metrics (`RMSE`, `R²`, and mean bias).

## 12-Month Open Roadmap (2027–2028)

1. **Q1 (Jun–Aug 2027):** Expand Sentinel-2 NDVI/NDMI ingestion scripts, GeoJSON mapping templates, and cooperative data-governance guides.
2. **Q2 (Sep–Nov 2027):** Conduct baseline soil sampling and laboratory calibration across pilot smallholder zones in Minya.
3. **Q3 (Dec 2027–Feb 2028):** Publish open calibration datasets, bilingual (Arabic/English) field manuals, and cooperative training workshops.
4. **Q4 (Mar–May 2028):** Release replication guide for other arid smallholder regions and transition to community-stewarded maintenance.

## Earlier Interactive Proof-of-Concept

An earlier Arabic-language interactive map and field calculator proof-of-concept is hosted at:
[https://nilus-eca-tech.github.io/nilus-eca/#calculator](https://nilus-eca-tech.github.io/nilus-eca/#calculator)

## License

Released under the [MIT License](LICENSE). All code, sample datasets, and documentation are free to use, audit, modify, and redistribute.
