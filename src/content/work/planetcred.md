---
title: PlanetCred DI — Earth Observation Intelligence
publishDate: 2026-11-15 22:00:00
img: /assets/planetcred-dashboard-forest.png
img_alt: Illustrated map locating Mauritius in the Indian Ocean
description: |
  An Earth observation platform connecting climate-action projects, satellite trends, and open environmental data.
liveUrl: https://planetcred-spaceapp-portlouis-2026.vercel.app/waste.html
tags:
  - JavaScript
  - Python
  - Leaflet
  - NASA POWER
  - OpenStreetMap
  - Landsat 8 & Sentinel-2
  - XLSX export
---

> **Climate action needs evidence people can examine.** PlanetCred DI brings project records, public sources, and satellite observations together so environmental trends are easier to explore. The prototype was built for NASA Space Apps 2026 in Port Louis.

[Open the waste and climate explorer ↗](https://planetcred-spaceapp-portlouis-2026.vercel.app/waste.html) · [Open the project dashboard ↗](https://planetcred-spaceapp-portlouis-2026.vercel.app/index.html)

<figure>
  <img
    src="/assets/planetcred-dashboard-forest.png"
    alt="PlanetCred forest-restoration dashboard showing the Ebony Forest project, Landsat trend indicators, and satellite map."
    loading="lazy"
    decoding="async"
  />
  <figcaption>Forest-restoration dashboard — Ebony Forest Endemic Restoration.</figcaption>
</figure>

<figure>
  <img
    src="/assets/planetcred-dashboard-waste.png"
    alt="PlanetCred waste-management dashboard showing mapped waste facilities and NASA climate and satellite data for Mauritius."
    loading="lazy"
    decoding="async"
  />
  <figcaption>Waste and climate explorer — mapped facilities and regional environmental context.</figcaption>
</figure>

## Project overview

The public prototype presents two climate-action use cases: endemic forest restoration at Ebony Forest in Chamarel, Mauritius, and a location-based view of waste facilities alongside regional climate data.

The dashboard lets visitors select a registered project, review its public profile and evidence sources, and explore satellite observations. The waste explorer lets visitors search for a country or city, view mapped waste facilities, compare regional temperature records, and export a report.

## Forest restoration dashboard

The Ebony Forest project view combines the organisation, site location, project start date, public evidence gallery, satellite indicators, and a milestone review log. Public photos and records are identified by their source; illustrative material is not presented as an audit of specific planting or maintenance work.

The reviewed dashboard snapshot reports an increasing Landsat 8 NDVI trend from 2015 to 31 August 2026: 79 valid observations, a first-to-last change of **+0.046 NDVI (+5.6%)**, and a Mann–Kendall p-value of **0.04895**. NDVI describes vegetation greenness. This trend does not establish that the project caused the change or verify individual activities.

The map includes before-and-after satellite context, a Landsat 8 NDVI chart, Sentinel-2 imagery previews, and a milestone log that distinguishes satellite observations from site-level public documentation and ground verification.

## Waste and climate explorer

On the [Waste Management page](https://planetcred-spaceapp-portlouis-2026.vercel.app/waste.html), visitors can:

- Search a country or city and locate waste facilities listed by OpenStreetMap contributors.
- Explore the locations on an interactive map with a regional MODIS land-surface-temperature layer.
- Compare NASA POWER annual means of daily maximum air temperature for 2015 and the latest complete year.
- Review facility names, coordinates, OSM feature types, source records, and regional temperature context in a table.
- Export the current results as an Excel workbook.

Facility locations come from OpenStreetMap; location search uses OpenStreetMap's Nominatim service. Climate summaries use NASA POWER data, and the thermal map layer comes from NASA EOSDIS GIBS / MODIS Terra.

## Data and interpretation

The restoration dashboard uses Landsat 8 surface-reflectance observations for its NDVI trend. Its methodology masks invalid, cloud, cirrus, shadow, snow/ice, and saturated pixels, and keeps an observation only when at least 60% of the project area remains usable. Before-and-after composites use the median of clear pixels; missing or cloudy areas are not filled with invented values.

Sentinel-2 imagery provides a separate 10 m visual reference, while the Landsat 8 NDVI series is at 30 m resolution. The two datasets are not combined, and 10 m imagery should not be interpreted as showing individual trees.

Waste-page temperature values are regional annual averages, not measurements at each facility. The MODIS layer is a regional visualization, not a facility-level reading. Neither a temperature pattern nor an NDVI trend proves that a specific project activity caused an environmental change. Facility coverage and satellite observations also depend on the availability and quality of their underlying public data.

## Technology and data sources

| Area                        | Tools and sources                                         |
| --------------------------- | --------------------------------------------------------- |
| Interface and maps          | JavaScript, Leaflet                                       |
| Backend and data processing | Python                                                    |
| Waste locations             | OpenStreetMap, Nominatim, and Overpass                    |
| Climate context             | NASA POWER daily `T2M_MAX`                                |
| Satellite imagery           | Landsat 8, Sentinel-2, and NASA EOSDIS GIBS / MODIS Terra |
| Report export               | XLSX                                                      |
