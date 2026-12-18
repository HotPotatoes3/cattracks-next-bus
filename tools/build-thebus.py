# Builds data/thebus.json and two GeoJSON files from Merced County Transit's (The Bus) public GTFS feed.
# Run on GitHub Actions. Only stdlib. Keeps the old files if the download or the parse fails.
import csv, io, json, math, sys, urllib.request, zipfile
from collections import defaultdict

FEED = "https://thebuslive.com/gtfs"
OUT, OUT_STOPS, OUT_ROUTES = "data/thebus.json", "data/thebus-stops.geojson", "data/thebus-routes.geojson"
MERGE_M = 100  # a city stop this close to a CatTracks stop uses the CatTracks stop's code


def hav(a, b):
    r = math.pi / 180
    x = math.sin((b[0] - a[0]) * r / 2) ** 2 + math.cos(a[0] * r) * math.cos(b[0] * r) * math.sin((b[1] - a[1]) * r / 2) ** 2
    return 12742000 * math.asin(math.sqrt(x))


def mins(t):
    h, m, s = (int(x) for x in t.strip().split(":"))
    return h * 60 + m + (1 if s >= 30 else 0)


def simplify(pts, tol=0.00008):
    if len(pts) < 3:
        return pts
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        (y1, x1), (y2, x2) = pts[a], pts[b]
        best, idx = 0, None
        dx, dy = x2 - x1, y2 - y1
        seg = math.hypot(dx, dy)
        for i in range(a + 1, b):
            y, x = pts[i]
            # A loop starts and ends at the same point, so measure from that point instead
            d = abs(dy * x - dx * y + x2 * y1 - y2 * x1) / seg if seg > 1e-9 else math.hypot(x - x1, y - y1)
            if d > best:
                best, idx = d, i
        if idx is not None and best > tol:
            keep[idx] = True
            stack += [(a, idx), (idx, b)]
    return [p for p, k in zip(pts, keep) if k]


def main():
    if len(sys.argv) > 1:  # a local copy of the feed, for testing
        raw = open(sys.argv[1], "rb").read()
    else:
        raw = urllib.request.urlopen(FEED, timeout=60).read()
    z = zipfile.ZipFile(io.BytesIO(raw))
    names = set(z.namelist())

    def rows(name):
        if name not in names:
            return []
        return list(csv.DictReader(io.TextIOWrapper(z.open(name), encoding="utf-8-sig")))

    agency = rows("agency.txt")
    feed_info = (rows("feed_info.txt") or [{}])[0]
    routes = {r["route_id"]: r for r in rows("routes.txt")}
    stops = {s["stop_id"]: s for s in rows("stops.txt")}
    trips = {t["trip_id"]: t for t in rows("trips.txt")}

    services = {}
    for c in rows("calendar.txt"):
        days = "".join(c[d] for d in ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"])
        services[c["service_id"]] = {"days": days, "start": c["start_date"], "end": c["end_date"], "add": [], "remove": []}
    for c in rows("calendar_dates.txt"):
        s = services.setdefault(c["service_id"], {"days": "0000000", "start": "", "end": "", "add": [], "remove": []})
        (s["add"] if c["exception_type"] == "1" else s["remove"]).append(c["date"])

    st_by_trip = defaultdict(list)
    has_tp = False
    for r in rows("stop_times.txt"):
        st_by_trip[r["trip_id"]].append(r)
        if r.get("timepoint", "").strip() == "1":
            has_tp = True

    # CatTracks stops, so shared stops (like Merced Transpo) get one code
    cat = []
    try:
        for f in json.load(open("data/stops.geojson"))["features"]:
            lng, lat = f["geometry"]["coordinates"]
            cat.append((f["properties"]["code"], lat, lng))
    except Exception:
        pass

    code_of, out_stops = {}, {}

    def stop_code(sid):
        if sid in code_of:
            return code_of[sid]
        s = stops[sid]
        lat, lng = float(s["stop_lat"]), float(s["stop_lon"])
        near = min(cat, key=lambda c: hav((lat, lng), (c[1], c[2])), default=None)
        if near and hav((lat, lng), (near[1], near[2])) <= MERGE_M:
            code = near[0]
        else:
            code = "B" + "".join(ch for ch in sid if ch.isalnum())
            out_stops[code] = [s["stop_name"].strip(), round(lat, 6), round(lng, 6)]
        code_of[sid] = code
        return code

    out_trips = []
    for tid, sts in st_by_trip.items():
        t = trips.get(tid)
        if not t or t["route_id"] not in routes:
            continue
        sts.sort(key=lambda r: int(r["stop_sequence"]))
        keep = []
        for i, r in enumerate(sts):
            tm = (r.get("departure_time") or r.get("arrival_time") or "").strip()
            if not tm:
                continue
            if has_tp and r.get("timepoint", "").strip() != "1" and 0 < i < len(sts) - 1:
                continue
            keep.append([stop_code(r["stop_id"]), mins(tm)])
        if len(keep) < 2:
            continue
        out_trips.append([t["route_id"], t["service_id"], t.get("direction_id", "") or "0",
                          (t.get("trip_headsign") or "").strip(), (t.get("block_id") or "").strip(), keep])
    out_trips.sort(key=lambda x: (x[0], x[1], x[5][0][1]))

    used_routes = sorted({t[0] for t in out_trips})
    out_routes = []
    for rid in used_routes:
        r = routes[rid]
        out_routes.append({"id": rid, "short": (r.get("route_short_name") or "").strip(),
                           "long": (r.get("route_long_name") or "").strip(),
                           "color": "#" + (r.get("route_color") or "2e7d32").strip().lstrip("#"),
                           "text": "#" + (r.get("route_text_color") or "ffffff").strip().lstrip("#")})
    used_services = sorted({t[1] for t in out_trips})

    if len(out_trips) < 20 or not out_routes:
        sys.exit(f"Only {len(out_trips)} trips found, keeping the old files")

    agency_name = (agency[0].get("agency_name") if agency else "") or "Merced County Transit (The Bus)"
    data = {
        "about": f"Scheduled times for {agency_name} routes, from its public GTFS feed ({FEED}). "
                 "Only timepoints (the stops with printed times) are kept, so times between them are left out. "
                 "Stop codes that are 3 capital letters are shared CatTracks stops. Times are minutes after midnight of the service day. "
                 "Each trip is [route_id, service_id, direction_id, headsign, block_id, [[stop code, minutes], ...]].",
        "agency": agency_name,
        "feedVersion": feed_info.get("feed_version", ""),
        "feedStart": feed_info.get("feed_start_date", ""),
        "feedEnd": feed_info.get("feed_end_date", ""),
        "routes": out_routes,
        "services": {k: services[k] for k in used_services if k in services},
        "stops": out_stops,
        "trips": out_trips,
    }
    with open(OUT, "w") as f:
        json.dump(data, f, separators=(",", ":"), ensure_ascii=False)

    # GeoJSON for maps
    route_stops = defaultdict(set)
    for t in out_trips:
        for c, _ in t[5]:
            route_stops[c].add(t[0])
    feats = []
    for sid, code in sorted(code_of.items(), key=lambda x: x[1]):
        s = stops[sid]
        feats.append({"type": "Feature", "geometry": {"type": "Point", "coordinates": [round(float(s["stop_lon"]), 6), round(float(s["stop_lat"]), 6)]},
                      "properties": {"code": code, "name": s["stop_name"].strip(), "gtfsStopId": sid,
                                     "routes": sorted(routes[r].get("route_short_name") or r for r in route_stops.get(code, []))}})
    with open(OUT_STOPS, "w") as f:
        json.dump({"type": "FeatureCollection", "about": f"Timepoint stops of {agency_name} routes from its public GTFS feed. Coordinates are longitude, latitude (WGS84).", "features": feats}, f, separators=(",", ":"), ensure_ascii=False)

    shapes = defaultdict(list)
    for r in rows("shapes.txt"):
        shapes[r["shape_id"]].append((int(r["shape_pt_sequence"]), float(r["shape_pt_lat"]), float(r["shape_pt_lon"])))
    shape_count = defaultdict(lambda: defaultdict(int))
    for t in trips.values():
        if t.get("shape_id") and t["route_id"] in used_routes:
            shape_count[t["route_id"]][t["shape_id"]] += 1
    rfeats = []
    for r in out_routes:
        lines = []
        for sh in sorted(shape_count[r["id"]], key=lambda s: -shape_count[r["id"]][s])[:2]:
            pts = [(la, lo) for _, la, lo in sorted(shapes.get(sh, []))]
            pts = simplify(pts)
            if len(pts) > 1:
                lines.append([[round(lo, 5), round(la, 5)] for la, lo in pts])
        if lines:
            rfeats.append({"type": "Feature", "geometry": {"type": "MultiLineString", "coordinates": lines},
                           "properties": {"id": r["id"], "name": r["short"] or r["long"], "longName": r["long"], "color": r["color"], "operator": agency_name}})
    with open(OUT_ROUTES, "w") as f:
        json.dump({"type": "FeatureCollection", "about": f"{agency_name} route lines from its public GTFS feed. Coordinates are longitude, latitude (WGS84).", "features": rfeats}, f, separators=(",", ":"), ensure_ascii=False)

    print(f"{agency_name}: {len(out_routes)} routes, {len(out_trips)} trips, {len(code_of)} timepoint stops "
          f"({len(code_of) - len(out_stops)} shared with CatTracks), timepoints {'from the feed' if has_tp else 'all timed stops'}")
    print("Routes:", ", ".join(f"{r['id']}={r['short'] or r['long']}" for r in out_routes))
    print("Services:", json.dumps(data["services"]))


main()
