# Merced Next Bus

A phone-friendly UC Merced CatTracks bus page: next departures from any stop, trips between two stops, a live bus map with arrival estimates, and the full route timetables.

- Timetables: copied from UC Merced TAPS route pages (Fall 2026) and the Fall Finals and Winter Break 2026-2027 service calendar.
- Merced city buses: Route UC and the M1 to M7 routes come from Merced County Transit's (The Bus) public GTFS schedule feed (thebuslive.com/gtfs), rebuilt weekly. Route UC also follows the TAPS break calendar. Their live positions and arrival estimates come from The Bus's GTFS-realtime feeds (thebuslive.com/gtfs-rt/vehiclepositions and tripupdates) through a small Cloudflare Worker at rt.mercednextbus.com, since those feeds can't be read from other websites directly. The Worker's code is in `relay/worker.js`.
- Live data: the CatTracks live tracker's public map feed (cattracks.transloc.com). It isn't an official API and could change without notice.
- Place search: Google Maps Places first (when the site has a key), then Overture Maps Foundation places data for anything Google lacks, then Photon and Nominatim (OpenStreetMap).
- Map tiles: OpenStreetMap contributors.

It's a static page (`index.html` with its script in `app.js`), so it runs on GitHub Pages with no build step.

## Embedding and data files

### Embed in another site

Add `?embed=1` to the page URL to hide the title bar and footer, so it fits inside an iframe. Add `&tab=` to open one tab and hide the tab bar:

| `tab=` | Opens |
| --- | --- |
| `map` | Live map |
| `next` | Next bus |
| `ab` | A to B |
| `places` | Places |
| `routes` | Routes |

Optional: `&stop=UTC` for Next bus, `&from=UTC&to=AMT` for A to B. Codes are the keys in `stops` in `timetables.json`. Embed mode doesn't save anything to the visitor's browser.

```html
<iframe src="https://hotpotatoes3.github.io/cattracks-next-bus/?embed=1&tab=map"
        style="width:100%;height:640px;border:0" title="CatTracks live map"></iframe>
```

### Data files

Served from GitHub Pages at fixed URLs, with no key needed:

- `https://hotpotatoes3.github.io/cattracks-next-bus/data/stops.geojson`: a FeatureCollection of stop Points. Properties: `code`, `name`, `feedName`, `feedAddressId`, `routes`.
- `https://hotpotatoes3.github.io/cattracks-next-bus/data/routes.geojson`: a FeatureCollection of route LineStrings. Properties: `route`, `name`, `color`, `feedRouteId`.
- `https://hotpotatoes3.github.io/cattracks-next-bus/data/timetables.json`: `stops` (code to name and routes), `routes` (id to name, color, days and `trips`, where each trip is a list of `{stop, time}` in 24-hour `HH:MM`, or `{stop, request: true}` for on-request stops), and `calendar` (date to the routes running that day, with notes).

- `https://hotpotatoes3.github.io/cattracks-next-bus/data/places.json`: named restaurants, shops and other places around Merced used by the Places search, from the [Overture Maps Foundation](https://overturemaps.org/) places data. Each place is `[name, lat, lng, category, address, confidence]`.

- `https://hotpotatoes3.github.io/cattracks-next-bus/data/thebus.json`: Merced County Transit (The Bus) timetables from its public GTFS feed, timed stops only. Has `routes`, `services` (days of the week and date ranges), `stops` (code to `[name, lat, lng]`; 3-letter codes are shared with CatTracks) and `trips`, each `[route_id, service_id, direction_id, headsign, block_id, [[stop code, minutes after midnight], ...]]`. The page shows Route UC and M1 to M7; the file has every route in the feed.
- `https://hotpotatoes3.github.io/cattracks-next-bus/data/thebus-stops.geojson` and `thebus-routes.geojson`: The Bus stop Points and simplified route lines.

In the GeoJSON files, coordinates are longitude, latitude (WGS84). The files are rebuilt by `tools/build-data.mjs`, `tools/build-thebus.py` and `tools/build-places.py` when those or `app.js` change, and once a week.

Live bus positions come from the CatTracks live tracker's map feed (cattracks.transloc.com), which is unofficial and may change or stop without notice. Stop locations and route lines in the GeoJSON come from that same feed.
