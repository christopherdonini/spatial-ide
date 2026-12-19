**A lead, not gate evidence:** by the advisor's ruling ADV-2026-12-19-28, item 5 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-28-the-humans-third-text-on-the-reference-job-filed-whole-the-measured-lead-filed-as-a-consult.md`), this file is filed as a consult: a lead from outside the project's own runs, never a form's fact; no merge, gate or build waits for it.
*Custodian's filing note (2026-12-19): measurements of two public files for one commune, made by the Cowork chat in its own cloud sandbox and not by any run of this project, for the architect's consult after the v0.2 tag (ADV-2026-12-19-28 item 4) and named in the human's third text (`state/directives/2026-12-19-the-humans-third-text-typed-in-the-advisors-session-the-reference-job-as-a-ladder-of-nine-steps-for-the-record-and-the-consult.md`); a reading and not Authority. It was read whole for a personal matter before filing (ADV-2026-11-26-07): it names the human once by their first name, in its first paragraph (line 3 of the file as found); that one word is masked here to `<user>`, the only change to it, as the ruling orders. Its lines naming each source, its file, its edition and its licence stand as they are. No session of this project fetched or opened either source, and no data file of either enters the repository (item 6). Provenance: the human's advisory folder for this project, `BURGUNDY-FILES-MEASURED-VOSNE-ROMANEE-2026-12-19.md` (32825 bytes, sha256 0354bc63a4f2d0edc260f338e46ff0fbfc3ca957eeea345f6a8e8a2f7be00457; modified 2026-12-19T12:03:43Z); the masked text below is 32826 bytes, sha256 814becc360feac1ebb632804e1686fd767d651b71def0c7e8fd0384f96d4ef13.*

# The two public files measured for one commune: Vosne-Romanée, 2026-12-19 (Cowork chat)

Provenance. Run by the Cowork chat (Fable) in its own cloud sandbox on 2026-12-19, at <user>'s word, to put figures behind the reference job before he sends it. Two files were downloaded from their official pages and read with geopandas 1.2.1, pyogrio 0.13.0, shapely 2.2.0 and pyproj 3.8.0. Nothing of the application was run; what the application would do with these files is by reading its records, and is marked so. This is a lead, not a gate and not a ruling. No data file was copied to the laptop.

The data, both under Licence Ouverte / Open Licence:
- **INAO, "Délimitation parcellaire des AOC viticoles"**, file `2026-11-30-delim-parcellaire-aoc-shp.zip`, 267,465,065 bytes, sha256 150c177796d2e0ead49ae2a6591d8dddff3b3e75e68f9be695cf2514b48ffb37, from data.gouv.fr (last modified 2026-11-30). INAO says on that page that the data is for information only and that the official delimitations are the plans filed at the town hall or with INAO.
- **Cadastre Etalab, parcels of commune 21714**, file `cadastre-21714-parcelles.json.gz`, edition 2026-09-01, 174,180 bytes, sha256 4d19dc7b2170deff8665cbfc6a42ae89a6ab93fdc2d1eb27a409c8a73526c2f0, from cadastre.data.gouv.fr. Its page says the layers are made by putting the sheets side by side with no correction of topology.

## What the files are

- **The appellation file** is a Shapefile in Lambert-93 (EPSG:2154), 11,765 polygons for the whole of France: one polygon, often in several parts, for each appellation or denomination in each commune. Appellations and denominations have integer ids. Coordinates are stored to the centimetre or the millimetre.
- **The parcel file** is GeoJSON in degrees of longitude and latitude, stored to 7 decimals (at most 6.7 mm of rounding here). 2,282 parcels, all simple polygons. Each has a text id of 14 characters, for example `217140000C0019`; none is a number. Each also carries its official area, and the dates it was created and updated.
- So as published the two are not in the same coordinate system. A desktop GIS shows them together by converting one on the fly.
- Commune 21714 is Vosne-Romanée in both files. INAO has 27 polygons there.

## What was measured

The parcels were converted to Lambert-93 and each appellation polygon was compared with them.

**1. Twenty-one of the 27 polygons sit within millimetres of the parcels.** These are the village appellation, the premier cru and its named climats, the six grands crus, and Bourgogne Côte d'Or. Their vertices are a median 3.3 to 4.1 mm from the nearest parcel vertex, and 92% to 100% of them are within 1 cm. That is the size coordinate rounding alone produces; this run cannot say more about the cause.

**2. Six polygons sit about 1.3 m off, all in the same direction.** These are the regional appellations: Bourgogne, Bourgogne aligoté, Bourgogne mousseux, Bourgogne Passe-tout-grains, Coteaux Bourguignons and Crémant de Bourgogne. Their vertices are a median 1.32 m from the nearest parcel vertex, and the displacement is uniform: 0.00 m east-west and 1.32 m north-south, the polygon lying north of the parcels. Moving a polygon back by that amount brings the median distance down to between 4.5 and 9 cm, so there is a uniform shift and a smaller difference on top of it. A uniform shift in one direction does not look like drawing error; this run cannot say which file it comes from.

**3. What that shift does to a selection by location.** For Bourgogne aligoté, of the parcels that touch the polygon, 824 are 99.9% or more inside, 365 are between 99% and 99.9%, 337 between 50% and 99%, 119 between 1% and 50%, and 48 under 1%. With the polygon moved back by the shift, 1,370 are 99.9% or more inside. So about 550 whole parcels read as partial because of the shift alone.

**4. Parcels that are really only partly inside exist, and are few.** For the village appellation Vosne-Romanée, whose polygon sits within millimetres: 1,108 parcels are whole, 110 only touch (under 0.1% inside), and 24 are in between. For the premier cru: 357 whole, 56 touching, 4 in between.

**5. Two appellations with the same footprint are not the same polygon.** Bourgogne Passe-tout-grains and Crémant de Bourgogne cover the same 214.14 ha here, but the two polygons differ: 3,735 vertices against 3,908, no vertex of one within 1 mm of a vertex of the other, vertices up to 15 cm apart, and 1,799 m² in one and not the other. Bourgogne Passe-tout-grains, Bourgogne aligoté, Bourgogne mousseux and Coteaux Bourguignons are one identical polygon.

**Checks of the method.** The parcel areas computed here sum to 348.61 ha against 348.05 ha for the file's own official areas, and one vertex converted by two routes gives the same coordinates to a tenth of a millimetre. The polygons of finding 1 and those of finding 2 were measured against the same converted parcels, so the 1.3 m is not an effect of the conversion.

**Limits.** One commune, one edition of each file. Vertices are paired with the nearest parcel vertex within 3 m, which can mis-pair a few. Nothing here says which source is right, and nothing compares either with the ground.

## Where today's application would stop, by reading its records (nothing was run)

- The application opens GeoParquet. Neither file is published that way for a commune (the cadastre has a GeoParquet edition for the whole of France only), so both need converting outside it.
- Lambert-93 is not one of the two built-in coordinate systems (EPSG:2056 and EPSG:3857); main's README says v0.2 adds files that declare EPSG:4326.
- The parcels' ids are text. By pre-read B of 2026-12-18 the application then identifies features by row position for the session, which does not last.
- The appellation polygons are multi-part; main's README lists MultiPolygon for v0.2.
- One dataset is open at a time. So step 1 of the ladder (open each file and explore it) is within reach once the files are converted, and step 2 (both together) is where it stops.

## The scripts and their output

### inspect_files.py (sha256 3e0001d34cb7ca6a048a16310ea5ad6796377f66e547622489aadc72c3894041)

```python
import sys, gzip, json, re, collections
import geopandas as gpd, pyogrio, shapely
D = sys.argv[1]
shp = D + "/inao/2026-11-30_delim-parcellaire-aoc-shp.shp"
a = pyogrio.read_dataframe(shp, where="insee = '21714'")
print("INAO features with insee 21714:", len(a), "| nomcom:", sorted(set(a.nomcom)), "| nomcom2011:", sorted(set(a.nomcom2011)))
print("geometry types:", collections.Counter(a.geom_type), "| crs:", a.crs.to_string() if a.crs else None, "| epsg guess:", a.crs.to_epsg(min_confidence=20) if a.crs else None)
a["parts"] = a.geometry.apply(lambda g: len(getattr(g, "geoms", [g])))
a["nv"] = a.geometry.apply(lambda g: shapely.get_num_coordinates(g))
a["area_ha"] = a.geometry.area / 1e4
a["valid"] = a.geometry.is_valid
for _, r in a.sort_values("area_ha", ascending=False).iterrows():
    print(f"  id_app {r.id_app:5} id_denom {r.id_denom:6} {r.signe:4} {r.type_denom[:12]:12} app={r.app[:38]:38} denom={(r.denom or '')[:34]:34} parts {r.parts:3} verts {r.nv:6} area {r.area_ha:8.2f} ha valid {r.valid}")
# coordinate precision of INAO (decimals actually used)
xs = shapely.get_coordinates(a.geometry.values)[:5000].ravel()
dec = collections.Counter(len(repr(float(v)).split(".")[1]) if "." in repr(float(v)) else 0 for v in xs)
print("INAO coordinate decimals used (sample of 10000 numbers):", sorted(dec.items()))
# cadastre
raw = gzip.open(D + "/cadastre-21714-parcelles.json.gz", "rt", encoding="utf-8").read()
fc = json.loads(raw)
print("\ncadastre: features", len(fc["features"]), "| top-level keys", [k for k in fc if k != "features"], "| crs member:", fc.get("crs"))
f0 = fc["features"][0]; print("first feature id:", repr(f0.get("id")), "| properties:", f0["properties"])
print("geometry types:", collections.Counter(f["geometry"]["type"] for f in fc["features"]))
nums = re.findall(r"-?\d+\.\d+", raw[:2_000_000]); print("coordinate decimals used:", sorted(collections.Counter(len(n.split(".")[1]) for n in nums).items()))
ids = [f["properties"].get("id") for f in fc["features"]]; print("ids unique:", len(set(ids)) == len(ids), "| id lengths:", collections.Counter(len(i) for i in ids), "| all digits:", sum(i.isdigit() for i in ids), "of", len(ids))
print("communes in file:", collections.Counter(f["properties"].get("commune") for f in fc["features"]))
```

```text
INAO features with insee 21714: 27 | nomcom: ['VOSNE-ROMANEE'] | nomcom2011: ['VOSNE-ROMANEE']
geometry types: Counter({'MultiPolygon': 18, 'Polygon': 9}) | crs: IGNF:LAMB93 | epsg guess: 2154
  id_app   140 id_denom    389 AOC  appellation  app=Bourgogne aligoté                      denom=Bourgogne aligoté                  parts  51 verts   3735 area   214.14 ha valid True
  id_app   141 id_denom    391 AOC  appellation  app=Bourgogne mousseux                     denom=Bourgogne mousseux                 parts  51 verts   3735 area   214.14 ha valid True
  id_app   144 id_denom    394 AOC  appellation  app=Bourgogne Passe-tout-grains            denom=Bourgogne Passe-tout-grains        parts  51 verts   3735 area   214.14 ha valid True
  id_app  1027 id_denom   2338 AOC  appellation  app=Coteaux Bourguignons ou Bourgogne gran denom=Coteaux Bourguignons ou Bourgogne  parts  51 verts   3735 area   214.14 ha valid True
  id_app   175 id_denom    561 AOC  appellation  app=Crémant de Bourgogne                   denom=Crémant de Bourgogne               parts  51 verts   3908 area   214.14 ha valid True
  id_app   138 id_denom    362 AOC  appellation  app=Bourgogne                              denom=Bourgogne                          parts  46 verts   3230 area   190.30 ha valid True
  id_app   138 id_denom   2840 AOC  dénomination app=Bourgogne                              denom=Bourgogne Côte d'Or                parts  47 verts   3248 area   190.13 ha valid True
  id_app   241 id_denom   1262 AOC  appellation  app=Vosne-Romanée                          denom=Vosne-Romanée                      parts  40 verts   2979 area   161.00 ha valid True
  id_app   241 id_denom   1277 AOC  dénomination app=Vosne-Romanée                          denom=Vosne-Romanée premier cru          parts  17 verts   1301 area    73.66 ha valid True
  id_app   241 id_denom   1276 AOC  dénomination app=Vosne-Romanée                          denom=Vosne-Romanée premier cru Les Such parts   2 verts    187 area    13.08 ha valid True
  id_app   223 id_denom   1085 AOC  appellation  app=Romanée-Saint-Vivant                   denom=Romanée-Saint-Vivant               parts   3 verts    153 area     9.44 ha valid True
  id_app   221 id_denom   1083 AOC  appellation  app=Richebourg                             denom=Richebourg                         parts   3 verts    210 area     8.03 ha valid True
  id_app   241 id_denom   1272 AOC  dénomination app=Vosne-Romanée                          denom=Vosne-Romanée premier cru Les Chau parts   1 verts    101 area     6.91 ha valid True
  id_app   191 id_denom    656 AOC  appellation  app=La Tâche                               denom=La Tâche                           parts   1 verts     66 area     6.05 ha valid True
  id_app   241 id_denom   1265 AOC  dénomination app=Vosne-Romanée                          denom=Vosne-Romanée premier cru Aux Malc parts   3 verts     99 area     5.86 ha valid True
  id_app   241 id_denom   1264 AOC  dénomination app=Vosne-Romanée                          denom=Vosne-Romanée premier cru Aux Brul parts   3 verts    155 area     4.62 ha valid True
  id_app   241 id_denom   1271 AOC  dénomination app=Vosne-Romanée                          denom=Vosne-Romanée premier cru Les Beau parts   2 verts    136 area     4.44 ha valid True
  id_app   241 id_denom   1274 AOC  dénomination app=Vosne-Romanée                          denom=Vosne-Romanée premier cru Les Peti parts   1 verts     76 area     3.72 ha valid True
  id_app   241 id_denom   1268 AOC  dénomination app=Vosne-Romanée                          denom=Vosne-Romanée premier cru Clos des parts   1 verts     40 area     2.12 ha valid True
  id_app   222 id_denom   1084 AOC  appellation  app=Romanée-Conti                          denom=Romanée-Conti                      parts   2 verts     58 area     1.81 ha valid True
  id_app   189 id_denom    654 AOC  appellation  app=La Grande Rue                          denom=La Grande Rue                      parts   1 verts     48 area     1.65 ha valid True
  id_app   241 id_denom   1266 AOC  dénomination app=Vosne-Romanée                          denom=Vosne-Romanée premier cru Aux Raig parts   2 verts     81 area     1.64 ha valid True
  id_app   241 id_denom   1263 AOC  dénomination app=Vosne-Romanée                          denom=Vosne-Romanée premier cru Au-dessu parts   1 verts     41 area     1.08 ha valid True
  id_app   241 id_denom   1267 AOC  dénomination app=Vosne-Romanée                          denom=Vosne-Romanée premier cru Cros Par parts   1 verts     42 area     1.02 ha valid True
  id_app   190 id_denom    655 AOC  appellation  app=La Romanée                             denom=La Romanée                         parts   1 verts     45 area     0.84 ha valid True
  id_app   241 id_denom   1273 AOC  dénomination app=Vosne-Romanée                          denom=Vosne-Romanée premier cru Les Gaud parts   3 verts     64 area     0.80 ha valid True
  id_app   241 id_denom   1270 AOC  dénomination app=Vosne-Romanée                          denom=Vosne-Romanée premier cru La Croix parts   1 verts     52 area     0.60 ha valid True
INAO coordinate decimals used (sample of 10000 numbers): [(1, 720), (2, 6045), (3, 2716), (9, 142), (10, 377)]

cadastre: features 2282 | top-level keys ['type'] | crs member: None
first feature id: '217140000C0019' | properties: {'id': '217140000C0019', 'commune': '21714', 'prefixe': '000', 'section': 'C', 'numero': '19', 'contenance': 95255, 'arpente': False, 'created': '2007-05-08', 'updated': '2014-02-24'}
geometry types: Counter({'Polygon': 2282})
coordinate decimals used: [(3, 5), (4, 44), (5, 544), (6, 4799), (7, 50194)]
ids unique: True | id lengths: Counter({14: 2282}) | all digits: 0 of 2282
communes in file: Counter({'21714': 2282})
```

### measure.py (sha256 2d7f7cdc61ec7218923d92b4c1601100052121c985cd18957c43b6114954d354)

```python
import sys, collections, numpy as np
import geopandas as gpd, pyogrio, shapely
from shapely import STRtree
D = sys.argv[1]
a = pyogrio.read_dataframe(D + "/inao/2026-11-30_delim-parcellaire-aoc-shp.shp", where="insee = '21714'").set_crs(2154, allow_override=True)
import gzip, json
p = gpd.GeoDataFrame.from_features(json.load(gzip.open(D + "/cadastre-21714-parcelles.json.gz", "rt", encoding="utf-8"))["features"], crs=4326).to_crs(2154)
p["geometry"] = shapely.make_valid(p.geometry.values); a["geometry"] = shapely.make_valid(a.geometry.values)
p["area"] = p.geometry.area
print("parcels", len(p), "| sum of parcel areas", round(p.area.sum()/1e4, 2), "ha | computed area vs the file's 'contenance' (m2): median abs diff", round(float(np.median(np.abs(p.area - p.contenance))), 2), "m2, median relative", round(float(np.median(np.abs(p.area - p.contenance)/p.contenance))*100, 3), "%")

# ---------- A. share of each parcel inside each appellation polygon
tree = STRtree(p.geometry.values)
bands = [("whole: 99.9% or more inside", 0.999, 1.01), ("99% to 99.9%", 0.99, 0.999), ("50% to 99%", 0.5, 0.99), ("1% to 50%", 0.01, 0.5), ("0.1% to 1%", 0.001, 0.01), ("sliver: under 0.1%", 1e-12, 0.001)]
tot = collections.Counter(); rowsA = []; partial_examples = []
for _, r in a.iterrows():
    idx = tree.query(r.geometry, predicate="intersects")
    inter = shapely.area(shapely.intersection(p.geometry.values[idx], r.geometry))
    share = inter / p.area.values[idx]
    c = collections.Counter()
    for name, lo, hi in bands:
        m = (share >= lo) & (share < hi); c[name] = int(m.sum()); tot[name] += int(m.sum())
    rowsA.append((r.denom, c))
    for i, s, ia in zip(idx, share, inter):
        if 0.001 <= s < 0.999: partial_examples.append((r.denom, p.id.values[i], float(s), float(ia), float(p.area.values[i])))
print("\nA. Parcels by the share of their area inside an appellation polygon (27 polygons, every parcel that touches one):")
for name, _, _ in bands: print(f"   {name:30} {tot[name]:6}")
n_all = sum(tot.values()); print(f"   pairs in all: {n_all}; not whole and not a sliver: {sum(tot[n] for n,_,_ in bands[1:5])}")
print("   per appellation (whole / 99-99.9 / 50-99 / 1-50 / 0.1-1 / sliver):")
for denom, c in rowsA: print(f"     {denom[:46]:46} " + " / ".join(str(c[n]) for n, _, _ in bands))

# ---------- B. distance from each appellation boundary vertex to the parcels
from scipy.spatial import cKDTree
pv = shapely.get_coordinates(p.geometry.values); kd = cKDTree(pv)
pb = shapely.union_all(shapely.boundary(p.geometry.values))   # all parcel boundary lines
def stats(d):
    d = np.asarray(d); q = lambda x: float(np.quantile(d, x))
    return f"n {len(d):6}  median {q(.5)*1000:8.1f} mm  p90 {q(.9)*1000:8.1f} mm  p99 {q(.99)*1000:9.1f} mm  max {d.max():8.3f} m"
allv, alll = [], []
print("\nB. Distance from each vertex of an appellation boundary to (i) the nearest parcel vertex and (ii) the nearest parcel boundary line:")
for _, r in a.iterrows():
    v = shapely.get_coordinates(r.geometry); dv, _ = kd.query(v)
    dl = shapely.distance(shapely.points(v), pb)
    allv.append(dv); alll.append(dl)
allv = np.concatenate(allv); alll = np.concatenate(alll)
print("   to nearest parcel vertex:", stats(allv)); print("   to nearest parcel line:  ", stats(alll))
for lab, lim in (("0.1 mm", 1e-4), ("1 mm", 1e-3), ("5 mm", 5e-3), ("1 cm", 1e-2), ("2 cm", 2e-2), ("5 cm", 5e-2), ("10 cm", .1), ("50 cm", .5), ("1 m", 1.0), ("5 m", 5.0)):
    print(f"   within {lab:7}: of a parcel vertex {100*np.mean(allv <= lim):6.2f}%   of a parcel line {100*np.mean(alll <= lim):6.2f}%")
print("   exactly on a parcel vertex (distance 0):", int(np.sum(allv == 0)), "of", len(allv))

# ---------- C. what rounding alone could explain
lat = 47.16; r_lat = 0.5e-7 * 111_320; r_lon = 0.5e-7 * 111_320 * np.cos(np.radians(lat))
print(f"\nC. Rounding. The parcel file stores 7 decimals of a degree: at most {r_lat*1000:.1f} mm north-south and {r_lon*1000:.1f} mm east-west, {np.hypot(r_lat, r_lon)*1000:.1f} mm in all. The appellation file mostly stores centimetres or millimetres.")

# ---------- D. two appellations with the same footprint
def pick(name): return a[a.denom == name].geometry.values[0]
for x, y in (("Bourgogne Passe-tout-grains", "Crémant de Bourgogne"), ("Bourgogne Passe-tout-grains", "Bourgogne aligoté"), ("Bourgogne", "Bourgogne Côte d'Or")):
    gx, gy = pick(x), pick(y); sd = shapely.symmetric_difference(gx, gy)
    vx = shapely.get_coordinates(gx); vy = shapely.get_coordinates(gy); d, _ = cKDTree(vy).query(vx)
    print(f"\nD. {x} vs {y}: areas {gx.area/1e4:.4f} and {gy.area/1e4:.4f} ha; identical geometry: {bool(shapely.equals(gx, gy))}; area in one and not the other: {sd.area:.3f} m2; vertices {len(vx)} and {len(vy)}; vertices of the first with no twin within 1 mm in the second: {int(np.sum(d > 1e-3))}; largest such distance {d.max():.3f} m")
np.save("partial.npy", np.array(partial_examples, dtype=object), allow_pickle=True)
```

```text
parcels 2282 | sum of parcel areas 350.06 ha | computed area vs the file's 'contenance' (m2): median abs diff nan m2, median relative nan %

A. Parcels by the share of their area inside an appellation polygon (27 polygons, every parcel that touches one):
   whole: 99.9% or more inside      7867
   99% to 99.9%                     2125
   50% to 99%                       1978
   1% to 50%                         691
   0.1% to 1%                        224
   sliver: under 0.1%                511
   pairs in all: 13396; not whole and not a sliver: 5018
   per appellation (whole / 99-99.9 / 50-99 / 1-50 / 0.1-1 / sliver):
     Bourgogne                                      689 / 296 / 267 / 79 / 28 / 9
     Bourgogne aligoté                              824 / 365 / 337 / 119 / 37 / 11
     Bourgogne Côte d'Or                            1235 / 1 / 14 / 5 / 3 / 150
     Bourgogne mousseux                             824 / 365 / 337 / 119 / 37 / 11
     Bourgogne Passe-tout-grains                    824 / 365 / 337 / 119 / 37 / 11
     Coteaux Bourguignons ou Bourgogne grand ordina 824 / 365 / 337 / 119 / 37 / 11
     Crémant de Bourgogne                           826 / 365 / 336 / 121 / 34 / 10
     La Grande Rue                                  3 / 0 / 0 / 0 / 0 / 3
     La Romanée                                     1 / 0 / 0 / 0 / 0 / 3
     La Tâche                                       2 / 0 / 0 / 0 / 1 / 9
     Richebourg                                     57 / 1 / 0 / 0 / 0 / 8
     Romanée-Conti                                  2 / 0 / 0 / 0 / 1 / 2
     Romanée-Saint-Vivant                           17 / 0 / 0 / 0 / 0 / 12
     Vosne-Romanée                                  1108 / 2 / 13 / 4 / 5 / 110
     Vosne-Romanée premier cru                      357 / 0 / 0 / 3 / 1 / 56
     Vosne-Romanée premier cru Au-dessus des Malcon 7 / 0 / 0 / 0 / 0 / 8
     Vosne-Romanée premier cru Aux Brulées          43 / 0 / 0 / 3 / 0 / 1
     Vosne-Romanée premier cru Aux Malconsorts      13 / 0 / 0 / 0 / 0 / 7
     Vosne-Romanée premier cru Aux Raignots         20 / 0 / 0 / 0 / 1 / 3
     Vosne-Romanée premier cru Clos des Réas        3 / 0 / 0 / 0 / 0 / 4
     Vosne-Romanée premier cru Cros Parantoux       3 / 0 / 0 / 0 / 0 / 15
     Vosne-Romanée premier cru La Croix Rameau      6 / 0 / 0 / 0 / 0 / 11
     Vosne-Romanée premier cru Les Beaux Monts      60 / 0 / 0 / 0 / 0 / 16
     Vosne-Romanée premier cru Les Chaumes          33 / 0 / 0 / 0 / 0 / 6
     Vosne-Romanée premier cru Les Gaudichots       8 / 0 / 0 / 0 / 1 / 10
     Vosne-Romanée premier cru Les Petis Monts      33 / 0 / 0 / 0 / 1 / 14
     Vosne-Romanée premier cru Les Suchots          45 / 0 / 0 / 0 / 0 / 0

B. Distance from each vertex of an appellation boundary to (i) the nearest parcel vertex and (ii) the nearest parcel boundary line:
   to nearest parcel vertex: n  31260  median   1290.3 mm  p90   1369.9 mm  p99    3849.5 mm  max   18.961 m
   to nearest parcel line:   n  31260  median    246.2 mm  p90   1294.9 mm  p99    1383.9 mm  max   12.898 m
   within 0.1 mm : of a parcel vertex   0.02%   of a parcel line   0.87%
   within 1 mm   : of a parcel vertex   1.02%   of a parcel line   7.93%
   within 5 mm   : of a parcel vertex  24.14%   of a parcel line  28.68%
   within 1 cm   : of a parcel vertex  28.93%   of a parcel line  29.99%
   within 2 cm   : of a parcel vertex  28.93%   of a parcel line  30.68%
   within 5 cm   : of a parcel vertex  29.01%   of a parcel line  33.03%
   within 10 cm  : of a parcel vertex  29.13%   of a parcel line  37.52%
   within 50 cm  : of a parcel vertex  31.63%   of a parcel line  65.27%
   within 1 m    : of a parcel vertex  35.05%   of a parcel line  76.09%
   within 5 m    : of a parcel vertex  99.29%   of a parcel line  99.76%
   exactly on a parcel vertex (distance 0): 0 of 31260

C. Rounding. The parcel file stores 7 decimals of a degree: at most 5.6 mm north-south and 3.8 mm east-west, 6.7 mm in all. The appellation file mostly stores centimetres or millimetres.

D. Bourgogne Passe-tout-grains vs Crémant de Bourgogne: areas 214.1392 and 214.1382 ha; identical geometry: False; area in one and not the other: 1798.660 m2; vertices 3735 and 3908; vertices of the first with no twin within 1 mm in the second: 3735; largest such distance 0.150 m

D. Bourgogne Passe-tout-grains vs Bourgogne aligoté: areas 214.1392 and 214.1392 ha; identical geometry: True; area in one and not the other: 0.000 m2; vertices 3735 and 3735; vertices of the first with no twin within 1 mm in the second: 0; largest such distance 0.000 m

D. Bourgogne vs Bourgogne Côte d'Or: areas 190.2963 and 190.1342 ha; identical geometry: False; area in one and not the other: 30781.903 m2; vertices 3230 and 3248; vertices of the first with no twin within 1 mm in the second: 3229; largest such distance 8.120 m
```

### measure2.py (sha256 5eb147c6479e46efcfd8959120b69dfd43bd500e1f07f37551077e34783f2c0e)

```python
import sys, gzip, json, collections, numpy as np
import geopandas as gpd, pyogrio, shapely, pyproj
from shapely import STRtree
from scipy.spatial import cKDTree
D = sys.argv[1]
a = pyogrio.read_dataframe(D + "/inao/2026-11-30_delim-parcellaire-aoc-shp.shp", where="insee = '21714'").set_crs(2154, allow_override=True)
fc = json.load(gzip.open(D + "/cadastre-21714-parcelles.json.gz", "rt", encoding="utf-8"))
p = gpd.GeoDataFrame.from_features(fc["features"], crs=4326).to_crs(2154)
p["geometry"] = shapely.make_valid(p.geometry.values); a["geometry"] = shapely.make_valid(a.geometry.values)
# cross-checks of my own reading and projection
ok = p.contenance.notna() & (p.contenance > 0)
rel = (p.geometry.area[ok] - p.contenance[ok]).abs() / p.contenance[ok]
print(f"check 1: parcel area computed here against the file's own 'contenance': {int(ok.sum())} parcels, median difference {100*float(rel.median()):.2f}%, 90th percentile {100*float(rel.quantile(.9)):.2f}%; sums {p.geometry.area[ok].sum()/1e4:.2f} ha and {p.contenance[ok].sum()/1e4:.2f} ha")
t = pyproj.Transformer.from_crs(4326, 2154, always_xy=True); c0 = fc["features"][0]["geometry"]["coordinates"][0][0]
x, y = t.transform(*c0); g0 = shapely.get_coordinates(p.geometry.values[0])[0]
print(f"check 2: first vertex projected two ways: pyproj {x:.4f}, {y:.4f}; geopandas {g0[0]:.4f}, {g0[1]:.4f}")
pv = shapely.get_coordinates(p.geometry.values); kd = cKDTree(pv)
tree = STRtree(p.geometry.values)
def shares(geom):
    idx = tree.query(geom, predicate="intersects")
    s = shapely.area(shapely.intersection(p.geometry.values[idx], geom)) / p.geometry.area.values[idx]
    return [int(((s >= lo) & (s < hi)).sum()) for lo, hi in ((0.999, 1.01), (0.99, 0.999), (0.5, 0.99), (0.01, 0.5), (0.001, 0.01), (1e-12, 0.001))]
print("\nPer appellation polygon: how far its vertices are from the nearest parcel vertex, and the mean displacement where that distance is under 3 m")
print(f"{'polygon':48} {'verts':>6} {'median':>9} {'<=1cm':>7} {'mean dx':>8} {'mean dy':>8} {'spread':>7}  whole/99-99.9/50-99/1-50/0.1-1/sliver")
groups = {}
for _, r in a.sort_values("denom").iterrows():
    v = shapely.get_coordinates(r.geometry); d, j = kd.query(v); m = d < 3
    dx = (pv[j][m, 0] - v[m, 0]); dy = (pv[j][m, 1] - v[m, 1])
    med = float(np.median(d)); groups[r.denom] = (med, float(dx.mean()), float(dy.mean()))
    print(f"{r.denom[:48]:48} {len(v):6} {med*1000:7.1f}mm {100*np.mean(d <= .01):6.1f}% {dx.mean():8.3f} {dy.mean():8.3f} {np.hypot(dx.std(), dy.std()):7.3f}  " + "/".join(map(str, shares(r.geometry))))
# does a plain shift explain the regional polygons?
for name in ("Bourgogne aligoté", "Crémant de Bourgogne", "Bourgogne"):
    g = a[a.denom == name].geometry.values[0]; med, mx, my = groups[name]
    v = shapely.get_coordinates(g); d, j = kd.query(v); m = d < 3
    # use the median displacement of the far population only
    far = m & (d > 0.5); sx = float(np.median(pv[j][far, 0] - v[far, 0])); sy = float(np.median(pv[j][far, 1] - v[far, 1]))
    g2 = shapely.affinity.translate(g, sx, sy); v2 = shapely.get_coordinates(g2); d2, _ = kd.query(v2)
    print(f"\n{name}: {int(far.sum())} of {len(v)} vertices are 0.5 to 3 m from a parcel vertex; their median displacement is dx {sx:+.3f} m, dy {sy:+.3f} m (length {np.hypot(sx, sy):.3f} m).")
    print(f"   as published : median distance {np.median(d)*1000:8.1f} mm, within 1 cm {100*np.mean(d <= .01):5.1f}%, shares {shares(g)}")
    print(f"   shifted by it: median distance {np.median(d2)*1000:8.1f} mm, within 1 cm {100*np.mean(d2 <= .01):5.1f}%, shares {shares(g2)}")
```

```text
check 1: parcel area computed here against the file's own 'contenance': 2273 parcels, median difference 0.98%, 90th percentile 4.26%; sums 348.61 ha and 348.05 ha
check 2: first vertex projected two ways: pyproj 846917.0310, 6675453.2237; geopandas 846917.0310, 6675453.2237

Per appellation polygon: how far its vertices are from the nearest parcel vertex, and the mean displacement where that distance is under 3 m
polygon                                           verts    median   <=1cm  mean dx  mean dy  spread  whole/99-99.9/50-99/1-50/0.1-1/sliver
Bourgogne                                          3230  1318.5mm    0.0%    0.005   -1.179   0.488  689/296/267/79/28/9
Bourgogne Côte d'Or                                3248     3.6mm   99.0%   -0.001   -0.001   0.071  1235/1/14/5/3/150
Bourgogne Passe-tout-grains                        3735  1317.9mm    0.0%    0.005   -1.177   0.497  824/365/337/119/37/11
Bourgogne aligoté                                  3735  1317.9mm    0.0%    0.006   -1.176   0.499  824/365/337/119/37/11
Bourgogne mousseux                                 3735  1317.9mm    0.0%    0.006   -1.176   0.499  824/365/337/119/37/11
Coteaux Bourguignons ou Bourgogne grand ordinair   3735  1317.9mm    0.0%    0.006   -1.176   0.498  824/365/337/119/37/11
Crémant de Bourgogne                               3908  1322.4mm    0.0%    0.006   -1.166   0.585  826/365/336/121/34/10
La Grande Rue                                        48     3.8mm  100.0%   -0.000    0.001   0.004  3/0/0/0/0/3
La Romanée                                           45     3.7mm  100.0%   -0.000   -0.001   0.004  1/0/0/0/0/3
La Tâche                                             66     3.6mm  100.0%   -0.000    0.001   0.004  2/0/0/0/1/9
Richebourg                                          210     3.3mm  100.0%    0.000   -0.000   0.004  57/1/0/0/0/8
Romanée-Conti                                        58     3.4mm  100.0%   -0.000   -0.000   0.004  2/0/0/0/1/2
Romanée-Saint-Vivant                                153     3.5mm  100.0%   -0.000   -0.000   0.004  17/0/0/0/0/12
Vosne-Romanée                                      2979     3.7mm   97.4%    0.005    0.000   0.181  1108/2/13/4/5/110
Vosne-Romanée premier cru                          1301     3.6mm   99.1%    0.000    0.001   0.062  357/0/0/3/1/56
Vosne-Romanée premier cru Au-dessus des Malconso     41     3.5mm  100.0%    0.000   -0.001   0.004  7/0/0/0/0/8
Vosne-Romanée premier cru Aux Brulées               155     3.7mm   92.3%    0.004    0.010   0.184  43/0/0/3/0/1
Vosne-Romanée premier cru Aux Malconsorts            99     3.7mm  100.0%    0.000   -0.001   0.004  13/0/0/0/0/7
Vosne-Romanée premier cru Aux Raignots               81     3.8mm   96.3%   -0.000    0.002   0.013  20/0/0/0/1/3
Vosne-Romanée premier cru Clos des Réas              40     4.1mm  100.0%   -0.000    0.000   0.004  3/0/0/0/0/4
Vosne-Romanée premier cru Cros Parantoux             42     3.8mm  100.0%    0.000   -0.000   0.004  3/0/0/0/0/15
Vosne-Romanée premier cru La Croix Rameau            52     3.6mm  100.0%   -0.000   -0.000   0.004  6/0/0/0/0/11
Vosne-Romanée premier cru Les Beaux Monts           136     3.7mm  100.0%   -0.000   -0.000   0.004  60/0/0/0/0/16
Vosne-Romanée premier cru Les Chaumes               101     3.6mm  100.0%   -0.000   -0.000   0.004  33/0/0/0/0/6
Vosne-Romanée premier cru Les Gaudichots             64     3.6mm  100.0%   -0.000   -0.000   0.004  8/0/0/0/1/10
Vosne-Romanée premier cru Les Petis Monts            76     3.5mm   93.4%   -0.000    0.000   0.005  33/0/0/0/1/14
Vosne-Romanée premier cru Les Suchots               187     3.5mm  100.0%    0.000   -0.000   0.004  45/0/0/0/0/0

Bourgogne aligoté: 3557 of 3735 vertices are 0.5 to 3 m from a parcel vertex; their median displacement is dx -0.002 m, dy -1.319 m (length 1.319 m).
   as published : median distance   1317.9 mm, within 1 cm   0.0%, shares [824, 365, 337, 119, 37, 11]
   shifted by it: median distance     45.3 mm, within 1 cm   2.3%, shares [1370, 130, 30, 25, 70, 107]

Crémant de Bourgogne: 3657 of 3908 vertices are 0.5 to 3 m from a parcel vertex; their median displacement is dx +0.003 m, dy -1.317 m (length 1.317 m).
   as published : median distance   1322.4 mm, within 1 cm   0.0%, shares [826, 365, 336, 121, 34, 10]
   shifted by it: median distance     89.3 mm, within 1 cm   0.4%, shares [1250, 238, 42, 26, 90, 88]

Bourgogne: 3077 of 3230 vertices are 0.5 to 3 m from a parcel vertex; their median displacement is dx -0.001 m, dy -1.321 m (length 1.321 m).
   as published : median distance   1318.5 mm, within 1 cm   0.0%, shares [689, 296, 267, 79, 28, 9]
   shifted by it: median distance     45.2 mm, within 1 cm   2.2%, shares [1139, 98, 16, 11, 53, 91]
```
