// Relay for Merced The Bus live vehicle positions and arrival predictions.
// The Bus publishes public GTFS-realtime feeds, but they don't allow other
// websites to read them from the browser. This Cloudflare Worker fetches them,
// turns them into small JSON, and allows only mercednextbus.com to read it.
const FEED = "https://thebuslive.com/gtfs-rt/vehiclepositions";
const TRIPS = "https://thebuslive.com/gtfs-rt/tripupdates";
const ALLOW = ["https://mercednextbus.com", "https://www.mercednextbus.com", "https://hotpotatoes3.github.io"];

export default {
  async fetch(req) {
    const origin = req.headers.get("Origin") || "";
    const h = { "Content-Type": "application/json", "Cache-Control": "public, max-age=10", "Vary": "Origin", "X-Content-Type-Options": "nosniff" };
    if (ALLOW.includes(origin)) h["Access-Control-Allow-Origin"] = origin;
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...h, "Access-Control-Allow-Methods": "GET", "Access-Control-Max-Age": "86400" } });
    if (req.method !== "GET") return new Response('{"error":"method not allowed"}', { status: 405, headers: h });
    if (new URL(req.url).pathname !== "/vehicles") return new Response('{"error":"not found"}', { status: 404, headers: h });
    try {
      const get = u => fetch(u, { cf: { cacheTtl: 10, cacheEverything: true } });
      const [r, tr] = await Promise.all([get(FEED), get(TRIPS).catch(() => null)]);
      if (!r.ok) throw new Error(String(r.status));
      const out = parse(new Uint8Array(await r.arrayBuffer()));
      try { if (tr && tr.ok) out.trips = parseTrips(new Uint8Array(await tr.arrayBuffer())); } catch (e) {}
      return new Response(JSON.stringify(out), { headers: h });
    } catch (e) {
      return new Response('{"error":"feed unavailable"}', { status: 502, headers: h });
    }
  },
};

// Minimal GTFS-realtime (protobuf) reader for vehicle positions.
const td = new TextDecoder();
function rd(b, s, e) {
  const out = [], dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
  let p = s;
  const vi = () => { let x = 0, m = 1, c; do { c = b[p++]; x += (c & 127) * m; m *= 128; } while (c & 128 && p < e); return x; };
  while (p < e) {
    const k = vi(), f = Math.floor(k / 8), t = k % 8;
    let v;
    if (t === 0) v = vi();
    else if (t === 1) { v = dv.getFloat64(p, true); p += 8; }
    else if (t === 2) { const n = vi(); v = [p, p + n]; p += n; }
    else if (t === 5) { v = dv.getFloat32(p, true); p += 4; }
    else break;
    out.push([f, t, v]);
  }
  return out;
}
const str = (b, v) => td.decode(b.subarray(v[0], v[1]));
function parse(b) {
  let ts = 0;
  const vehicles = [];
  for (const [f, t, x] of rd(b, 0, b.length)) {
    if (f === 1 && t === 2) for (const [g, u, y] of rd(b, x[0], x[1])) if (g === 3 && u === 0) ts = y;
    if (f !== 2 || t !== 2) continue;
    let vp = null;
    const o = {};
    for (const [g, u, y] of rd(b, x[0], x[1])) { if (g === 1 && u === 2) o.id = str(b, y); if (g === 4 && u === 2) vp = y; }
    if (!vp) continue;
    for (const [g, u, y] of rd(b, vp[0], vp[1])) {
      if (g === 5 && u === 0) o.ts = y;
      if (g === 7 && u === 2) o.stop = str(b, y);
      if (g === 1 && u === 2) for (const [h, w, z] of rd(b, y[0], y[1])) { if (h === 1 && w === 2) o.trip = str(b, z); if (h === 5 && w === 2) o.route = str(b, z); if (h === 6 && w === 0) o.dir = z; }
      if (g === 2 && u === 2) for (const [h, w, z] of rd(b, y[0], y[1])) { if (h === 1) o.lat = +z.toFixed(6); if (h === 2) o.lon = +z.toFixed(6); if (h === 3) o.bearing = Math.round(z); if (h === 5) o.speed = +z.toFixed(1); }
      if (g === 8 && u === 2) for (const [h, w, z] of rd(b, y[0], y[1])) { if (h === 1 && w === 2) o.vid = str(b, z); if (h === 2 && w === 2) o.label = str(b, z); }
    }
    o.r = routeOf(o.trip);
    if (o.lat != null && o.lon != null) vehicles.push(o);
  }
  return { ts, vehicles };
}

// Trip ids look like "M1B-4" or "UCA-6": the route is the part before the variant letter.
function routeOf(trip) {
  const m = /^(UC|M[1-7])[A-Z]*-\d+$/.exec(trip || "");
  return m ? m[1] : null;
}

// Trip updates: The Bus's predicted arrival time at each stop still ahead,
// for Route UC and M1 to M7 only. Each stop is [GTFS stop id, epoch seconds].
function parseTrips(b) {
  const now = Date.now() / 1000, trips = [];
  for (const [f, t, x] of rd(b, 0, b.length)) {
    if (f !== 2 || t !== 2) continue;
    for (const [g, u, y] of rd(b, x[0], x[1])) {
      if (g !== 3 || u !== 2) continue;
      const o = { s: [] };
      for (const [h, w, z] of rd(b, y[0], y[1])) {
        if (h === 1 && w === 2) for (const [i, q, a] of rd(b, z[0], z[1])) { if (i === 1 && q === 2) o.trip = str(b, a); if (i === 2 && q === 2) o.start = str(b, a); if (i === 6 && q === 0) o.dir = a; }
        if (h === 3 && w === 2) for (const [i, q, a] of rd(b, z[0], z[1])) if (i === 1 && q === 2) o.vid = str(b, a);
        if (h === 2 && w === 2) {
          let sid = null, at = 0;
          for (const [i, q, a] of rd(b, z[0], z[1])) {
            if (i === 4 && q === 2) sid = str(b, a);
            if ((i === 2 || i === 3) && q === 2) for (const [j, r, c] of rd(b, a[0], a[1])) if (j === 2 && r === 0 && !at) at = c;
          }
          if (sid && at && at > now - 120) o.s.push([sid, at]);
        }
      }
      o.r = routeOf(o.trip);
      if (o.r && o.s.length) trips.push(o);
    }
  }
  return trips;
}
