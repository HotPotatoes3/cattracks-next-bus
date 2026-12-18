# Builds data/places.json: named places around Merced from the Overture Maps places dataset.
# Run on GitHub Actions (needs duckdb and network access to the public Overture bucket).
import json, re, subprocess, sys, duckdb

BBOX = (-120.62, 37.22, -120.36, 37.43)  # Merced, Atwater edge to UC Merced
OUT = "data/places.json"

def latest_release():
    out = subprocess.run(["aws", "s3", "ls", "--no-sign-request", "s3://overturemaps-us-west-2/release/"],
                         capture_output=True, text=True, check=True).stdout
    rels = sorted(l.split()[-1].strip("/") for l in out.splitlines() if l.strip().startswith("PRE"))
    return rels[-1]

def main():
    rel = latest_release()
    c = duckdb.connect()
    c.sql("INSTALL spatial; LOAD spatial; INSTALL httpfs; LOAD httpfs; SET s3_region='us-west-2';")
    x0, y0, x1, y1 = BBOX
    rows = c.sql(f"""
      select names.primary as name, basic_category as cat, confidence,
             round(st_y(geometry), 6) as lat, round(st_x(geometry), 6) as lng,
             addresses[1].freeform as addr, addresses[1].locality as town
      from read_parquet('s3://overturemaps-us-west-2/release/{rel}/theme=places/type=place/*', hive_partitioning=1)
      where bbox.xmin between {x0} and {x1} and bbox.ymin between {y0} and {y1}
        and names.primary is not null and confidence >= 0.6
        and coalesce(operating_status, 'open') = 'open'
      order by confidence desc
    """).fetchall()
    seen, places = set(), []
    for name, cat, conf, lat, lng, addr, town in rows:
        nm = re.sub(r"[^a-z0-9]+", " ", name.lower()).strip()
        keys = [(nm, round(lat, 3), round(lng, 3))]
        # The same business is sometimes listed twice at one address with the street spelled
        # differently ("M L King Jr Way", "Martin Luther King Jr Way"); keep the surer one.
        m = re.match(r"\s*(\d+)\s+(.*)", (addr or "").lower())
        if m:
            words = re.sub(r"[^a-z0-9 ]+", " ", m.group(2)).split()
            keys.append((nm, m.group(1), " ".join(words[-2:])))
        if any(k in seen for k in keys):
            continue
        seen.update(keys)
        addr = (addr or "").strip()
        # Name the town when it isn't Merced, so "801 Bellevue Road" in Atwater isn't mistaken for Merced's Bellevue Rd.
        if addr and town and town.strip().lower() != "merced":
            addr += ", " + town.strip().title()
        places.append([name.strip(), lat, lng, (cat or "").replace("_", " "), addr, round(conf, 2)])
    if len(places) < 500:
        sys.exit(f"Only {len(places)} places found, keeping the old file")
    data = {
        "about": f"Named places around Merced from the Overture Maps Foundation places dataset (release {rel}), "
                 "confidence 0.6 or higher. Each place is [name, lat, lng, category, address, confidence].",
        "places": places,
    }
    with open(OUT, "w") as f:
        json.dump(data, f, separators=(",", ":"), ensure_ascii=False)
    print(f"Wrote {len(places)} places from {rel}")

main()
