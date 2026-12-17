# Open Soil-to-Satellite Calibration Protocol

This document defines the planned open-source validation protocol for benchmarking 10-meter Sentinel-2 spectral indices against physical laboratory Soil Organic Carbon (SOC) measurements on fragmented smallholder plots.

## 1. Plot Mapping & Stratification

- Record plot boundaries as WGS84 (`EPSG:4326`) GeoJSON polygons.
- Group participating plots by crop type, soil texture, and irrigation practice.
- Exclude edge pixels within 10 meters of canals, roads, or buildings where mixed-pixel noise is highest.

## 2. Composite Soil Sampling

- Collect representative composite soil samples across each zone (0–30 cm standard depth) with GPS-stamped locations.
- Record collection date, recent irrigation events, and basic farm-management logs.

## 3. Laboratory Analysis

- Run physical SOC, moisture, and fertility analyses through a certified agricultural soil laboratory (e.g., Agricultural Research Center soil fertility labs in Egypt).
- Store anonymized results under an open tabular schema linked only to pseudonymous `plot_id` codes.

## 4. Accuracy Evaluation Metrics

Satellite-derived model estimates are compared directly against physical laboratory values using:

- **RMSE** (Root Mean Square Error)
- **R²** (Coefficient of Determination)
- **Mean Bias** (systematic over- or under-estimation)

All anonymized validation tables and evaluation notebooks are intended to be published under an open license so independent researchers and cooperatives can inspect and improve the model.
