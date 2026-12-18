// Relay for Merced The Bus live vehicle positions.
// The Bus publishes a public GTFS-realtime feed, but it doesn't allow other
// websites to read it from the browser. This Cloudflare Worker fetches it,
// turns it into small JSON, and allows only mercednextbus.com to read it.
const FEED = "https://thebuslive.com/gtfs-rt/vehiclepositions";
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
      const r = await fetch(FEED, { cf: { cacheTtl: 10, cacheEverything: true } });
      if (!r.ok) throw new Error(String(r.status));
      return new Response(JSON.stringify(parse(new Uint8Array(await r.arrayBuffer()))), { headers: h });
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
    // Trip ids look like "M1B-4" or "UCA-6": the route is the part before the variant letter.
    const m = /^(UC|M[1-7])[A-Z]*-\d+$/.exec(o.trip || "");
    o.r = m ? m[1] : null;
    if (o.lat != null && o.lon != null) vehicles.push(o);
  }
  return { ts, vehicles };
}
