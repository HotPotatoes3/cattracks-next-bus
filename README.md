# CatTracks next bus

A phone-friendly UC Merced CatTracks bus page: next departures from any stop, trips between two stops, a live bus map with arrival estimates, and the full route timetables.

- Timetables: copied from UC Merced TAPS route pages (Fall 2026) and the Fall Finals and Winter Break 2026-2027 service calendar.
- Live data: the CatTracks live tracker's public map feed (cattracks.transloc.com). It isn't an official API and could change without notice.
- Map tiles: OpenStreetMap contributors.

It's a single static `index.html`, so it runs on GitHub Pages with no build step.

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

Coordinates are longitude, latitude (WGS84). The files are rebuilt by `tools/build-data.mjs` when `index.html` changes and once a week.

Live bus positions come from the CatTracks live tracker's map feed (cattracks.transloc.com), which is unofficial and may change or stop without notice. Stop locations and route lines in the GeoJSON come from that same feed.
