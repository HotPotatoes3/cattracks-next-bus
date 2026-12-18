// Builds the public data files in data/ from index.html (timetables) and the
// CatTracks live tracker's map feed (stop locations and route lines).
// Run: node tools/build-data.mjs   (no packages needed, Node 18+)
import {readFileSync, writeFileSync, mkdirSync, existsSync} from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const cut = (from, to) => { const a = html.indexOf(from), b = html.indexOf(to, a); if (a < 0 || b < 0) throw new Error("index.html changed: " + from); return html.slice(a, b); };
const src = [
  cut("const S={", "\nconst $="),
  cut("const dow=", "\nconst nice="),
  cut("const inRange=", "\n// Stop list"),
  cut("const ADDR={", "\nlet openInfo"),
  cut("const LMAP={", "\nconst SHORT="),
].join("\n");
const {S, R, service, ADDR, LMAP} = new Function(src + "\nreturn {S,R,service,ADDR,LMAP};")();

const hhmm = m => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const out = new URL("../data/", import.meta.url);
mkdirSync(out, {recursive: true});
const save = (name, obj) => writeFileSync(new URL(name, out), JSON.stringify(obj) + "\n");

// ---------- Timetables ----------
const routes = {};
for (const id in R) {
  const r = R[id];
  routes[id] = {
    name: r.name, color: r.color, days: r.days, source: r.url,
    stops: [...new Set(r.rows.map(([s]) => s))],
    trips: r.blocks.map(b => b.map(e => e.req ? {stop: e.s, request: true} : {stop: e.s, time: hhmm(e.t)})),
  };
}
const calendar = {};
for (let d = new Date(Date.UTC(2026, 11, 1)); d <= new Date(Date.UTC(2027, 4, 31)); d.setUTCDate(d.getUTCDate() + 1)) {
  const day = d.toISOString().slice(0, 10), sv = service(day);
  calendar[day] = {routes: sv.ids, note: sv.msg, ...(sv.warn ? {warning: sv.warn} : {})};
}
const servedBy = {};
for (const id in routes) for (const s of routes[id].stops) (servedBy[s] ||= []).push(id);
save("timetables.json", {
  about: "CatTracks timetables copied from the UC Merced TAPS route pages (Fall 2026). Times are local Merced time (America/Los_Angeles), 24-hour. A stop with request: true is a drop-off on request with no printed time. Each trip is one bus's run in order. calendar says which routes run on each date.",
  stops: Object.fromEntries(Object.keys(S).filter(s => servedBy[s]).map(s => [s, {name: S[s], routes: servedBy[s]}])),
  routes, calendar,
});

// ---------- Stops and route lines from the live tracker's map feed ----------
function decode(str) { let i = 0, lat = 0, lng = 0; const o = []; while (i < str.length) { for (const k of [0, 1]) { let b, sh = 0, r = 0; do { b = str.charCodeAt(i++) - 63; r |= (b & 31) << sh; sh += 5 } while (b >= 32); const d = r & 1 ? ~(r >> 1) : r >> 1; if (k) lng += d; else lat += d } o.push([+(lng / 1e5).toFixed(5), +(lat / 1e5).toFixed(5)]) } return o; }
const CODE = {}; for (const c in ADDR) for (const a of ADDR[c]) CODE[a] = c;
let feed;
try {
  const r = await fetch("https://cattracks.transloc.com/Services/JSONPRelay.svc/GetRoutesForMapWithScheduleWithEncodedLine?apiKey=8882812681", {signal: AbortSignal.timeout(30000)});
  if (!r.ok) throw new Error("HTTP " + r.status);
  feed = await r.json();
  if (!Array.isArray(feed) || !feed.length) throw new Error("empty feed");
} catch (e) {
  console.warn("Live tracker feed not reachable, keeping the existing stops and route files:", e.message);
  if (!existsSync(new URL("stops.geojson", out))) process.exitCode = 1;
}
if (feed) {
  const stops = {}, lines = [];
  for (const rt of feed) {
    const tid = LMAP[rt.Description] || null;
    if (rt.EncodedPolyline) lines.push({type: "Feature", geometry: {type: "LineString", coordinates: decode(rt.EncodedPolyline)},
      properties: {route: tid, name: tid ? R[tid].name : rt.Description, color: rt.MapLineColor || (tid && R[tid].color) || null, feedRouteId: rt.RouteID}});
    for (const s of rt.Stops || []) {
      if (!s.Latitude || /buffer/i.test(s.Name || "")) continue;
      const code = CODE[s.AddressID] || null;
      const st = stops[s.AddressID] ||= {type: "Feature", geometry: {type: "Point", coordinates: [+(+s.Longitude).toFixed(6), +(+s.Latitude).toFixed(6)]},
        properties: {code, name: code ? S[code] : (s.Description || s.Name), feedName: s.Name, feedAddressId: s.AddressID, routes: []}};
      if (tid && !st.properties.routes.includes(tid)) st.properties.routes.push(tid);
    }
  }
  const about = "From the CatTracks live tracker's public map feed (cattracks.transloc.com). Not an official API, so it can change without notice. code matches the stop codes in timetables.json.";
  writeFileSync(new URL("stops.geojson", out), JSON.stringify({type: "FeatureCollection", about, features: Object.values(stops)}) + "\n");
  writeFileSync(new URL("routes.geojson", out), JSON.stringify({type: "FeatureCollection", about, features: lines}) + "\n");
  console.log(`Wrote ${Object.keys(stops).length} stops and ${lines.length} route lines.`);
}
console.log(`Wrote timetables for ${Object.keys(routes).length} routes.`);
