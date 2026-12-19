**A lead, not gate evidence:** by the advisor's ruling ADV-2026-12-19-31, item 9 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-31-the-public-documents-a-direction-and-the-readme-piece-the-humans-fourth-text-on-the-reference-job.md`), this file is filed as a consult beside the first version (`state/consults/2026-12-19-the-two-public-files-measured-for-one-commune-a-lead-from-outside-the-projects-runs.md`), which stays on the record: a lead from outside the project's own runs, never a form's fact; no merge, gate or build waits for it.
*Custodian's filing note (2026-12-19): the second version of the measurements of public files, corrected and extended by the Cowork chat (Fable) under the same name after the first was filed, for the architect's consult after the v0.2 tag (ADV-2026-12-19-28 item 4, as ADV-2026-12-19-31 item 8 changes it), and named in the human's fourth text (`state/directives/2026-12-19-the-humans-message-in-the-advisors-session-the-public-documents-and-a-fourth-text-on-the-reference-job.md`); its first lines say what changed; a reading and not Authority. Read for a personal matter before filing (ADV-2026-11-26-07): its prose and headings whole, every output block, the first script and part of the second, and a search of the whole file for names, e-mail addresses, web addresses and paths; the other scripts were not read line by line. It names the human by their first name twice, in lines 3 and 7 of the file as found; those two words are masked here to `<user>`, the only change to it, as the ruling orders. No e-mail address, path or key was found, and no web address beyond the sources' site names. Its lines naming each source, file, edition and licence stand as they are. By the human's message, neither it nor the README draft is changed again under the same name; a further version gets a new name. No session of this project fetched or opened any of its sources, and no data file enters the repository. Provenance: the human's advisory folder for this project, `BURGUNDY-FILES-MEASURED-VOSNE-ROMANEE-2026-12-19.md` as it stands now (61120 bytes, sha256 17a8b7e41ee7112741f3240101140d720d65db5f70c84081b13a81579c136f09; modified 2026-12-19T13:53:09Z); the masked text below is 61122 bytes, sha256 029bf830d6c7773b2b66f7b92c9ec500ae634930b7b5a5f2cef42164867db28d.*

# The public appellation and cadastre files measured: Vosne-Romanée and two neighbours, 2026-12-19 (Cowork chat)

Provenance. Run by the Cowork chat (Fable) in its own cloud sandbox on 2026-12-19, at <user>'s word, to put figures behind the reference job before he sends it. Two files were downloaded from their official pages and read with geopandas 1.2.1, pyogrio 0.13.0, shapely 2.2.0 and pyproj 3.8.0. Nothing of the application was run; what the application would do with these files is by reading its records, and is marked so. This is a lead, not a gate and not a ruling. No data file was copied to the laptop.

Corrected later on 2026-12-19 after Astra's reading of this note. Three statements claimed more than the measurement showed and are reworded below (findings 3 and 4, and two points on what the application does); a third script was run on the same two files to compare parcel by parcel, in square metres, and to test the shift on a held-out half; finding 2 gained what that script shows. The first two scripts and their output are unchanged.

Added later still on 2026-12-19, at <user>'s word and on Astra's proposal: the official cadastre in Lambert-93 for the same commune, and the parcels of two neighbouring communes (findings 6 to 8, fourth script). Finding 1's last sentence was changed to say what finding 6 shows.

The data, both under Licence Ouverte / Open Licence:
- **INAO, "Délimitation parcellaire des AOC viticoles"**, file `2026-11-30-delim-parcellaire-aoc-shp.zip`, 267,465,065 bytes, sha256 150c177796d2e0ead49ae2a6591d8dddff3b3e75e68f9be695cf2514b48ffb37, from data.gouv.fr (last modified 2026-11-30). INAO says on that page that the data is for information only and that the official delimitations are the plans filed at the town hall or with INAO.
- **Plan cadastral informatisé (PCI Vecteur), EDIGÉO in Lambert-93, commune 21714**, edition 2026-09-01, the 11 sheets `edigeo-217140000C01.tar.bz2` to `edigeo-21714000AN01.tar.bz2`, 840,967 bytes in all, sha256 of the 11 files joined in name order 69ac9a7484f1096c6793cf33e8df451dc592c4e4795e00ba6827faea797f95bf, from cadastre.data.gouv.fr.
- **Cadastre Etalab, parcels of communes 21267 (Flagey-Echézeaux) and 21464 (Nuits-Saint-Georges)**, edition 2026-09-01: `cadastre-21267-parcelles.json.gz`, 130,149 bytes, sha256 f1bbecdbc3facc54fc4b219bfd3b3fc83167bca8468d66e5e71be4acfd48dcdd; `cadastre-21464-parcelles.json.gz`, 522,074 bytes, sha256 dcfb88fdb68fbfe0b6b9cbb1833dd55832e8aeeb5de7187c5820283e2b53d74e.
- **Cadastre Etalab, parcels of commune 21714**, file `cadastre-21714-parcelles.json.gz`, edition 2026-09-01, 174,180 bytes, sha256 4d19dc7b2170deff8665cbfc6a42ae89a6ab93fdc2d1eb27a409c8a73526c2f0, from cadastre.data.gouv.fr. Its page says the layers are made by putting the sheets side by side with no correction of topology.

## What the files are

- **The appellation file** is a Shapefile in Lambert-93 (EPSG:2154), 11,765 polygons for the whole of France: one polygon, often in several parts, for each appellation or denomination in each commune. Appellations and denominations have integer ids. Coordinates are stored to the centimetre or the millimetre.
- **The parcel file** is GeoJSON in degrees of longitude and latitude, stored to 7 decimals (at most 6.7 mm of rounding here). 2,282 parcels, all simple polygons. Each has a text id of 14 characters, for example `217140000C0019`; none is a number. Each also carries its official area, and the dates it was created and updated.
- So as published the two are not in the same coordinate system. A desktop GIS shows them together by converting one on the fly.
- Commune 21714 is Vosne-Romanée in both files. INAO has 27 polygons there.

## What was measured

The parcels were converted to Lambert-93 and each appellation polygon was compared with them.

**1. Twenty-one of the 27 polygons sit within millimetres of the parcels.** These are the village appellation, the premier cru and its named climats, the six grands crus, and Bourgogne Côte d'Or. Their vertices are a median 3.3 to 4.1 mm from the nearest parcel vertex, and 92% to 100% of them are within 1 cm. That is the size coordinate rounding alone produces, and finding 6 shows it is the rounding of the GeoJSON edition: against the official cadastre in Lambert-93 most of these vertices coincide exactly.

**2. Six polygons sit about 1.3 m off, all in the same direction.** These are the regional appellations: Bourgogne, Bourgogne aligoté, Bourgogne mousseux, Bourgogne Passe-tout-grains, Coteaux Bourguignons and Crémant de Bourgogne. Their vertices are a median 1.32 m from the nearest parcel vertex, and the displacement is uniform: 0.00 m east-west and 1.32 m north-south, the polygon lying north of the parcels. Moving a polygon back by that amount brings the median distance down to between 4.5 and 9 cm, so there is a uniform shift and a smaller difference on top of it. A uniform shift in one direction does not look like drawing error; this run cannot say which file it comes from, or why. The shift is the same across the commune: estimated on one half and applied to the other it gives the same result, and by quarter it varies by less than a centimetre, so it is a plain translation and not a rotation. What remains after it (4.5 to 9 cm) is not explained. The shift belongs to particular polygons, not to the layer and not to an appellation: Bourgogne and Bourgogne Côte d'Or carry the same appellation id (138), and the first is shifted while the second sits within millimetres.

**3. What that shift does to a selection by location.** For Bourgogne aligoté, of the parcels that touch the polygon, 824 are 99.9% or more inside, 365 are between 99% and 99.9%, 337 between 50% and 99%, 119 between 1% and 50%, and 48 under 1%. With the polygon moved back by the estimated shift, 1,370 are 99.9% or more inside. Compared by parcel id: 784 meet that line both times, 586 only after the shift and 40 only before. This does not prove that each of them is wholly inside the appellation. The line itself hides square metres: of the 1,370, 88 have 1 m² or more outside the moved polygon and 5 have 5 m² or more (9.7 m² at most). The parcels touching the polygon are also not the same set before (1,693) and after (1,732).

**4. Candidates for a real partial parcel are few.** For the village appellation Vosne-Romanée, whose polygon sits within millimetres: 1,108 parcels are 99.9% or more inside, 110 only touch (under 0.1% inside), and 24 are in between. Those 24 are candidates to inspect, not confirmed splits; they are listed in the third script's output with their square metres inside and outside, and they range from a parcel with 5 m² outside to large parcels with a small corner inside. For this polygon the 99.9% line hides little: no parcel counted as whole has more than 0.54 m² outside, and none counted as only touching has more than 0.25 m² inside. For the premier cru: 357 at 99.9% or more, 56 touching, 4 in between.

**5. Two appellations with the same footprint are not the same polygon.** Bourgogne Passe-tout-grains and Crémant de Bourgogne cover the same 214.14 ha here, but the two polygons differ: 3,735 vertices against 3,908, no vertex of one within 1 mm of a vertex of the other, vertices up to 15 cm apart, and 1,799 m² in one and not the other. Bourgogne Passe-tout-grains, Bourgogne aligoté, Bourgogne mousseux and Coteaux Bourguignons are one identical polygon.

**6. The GeoJSON edition is the official cadastre, rounded.** The official cadastre in Lambert-93 has the same 2,282 parcels with the same ids and the same number of vertices each. The two outlines of a parcel are never more than 6.7 mm apart, which is the rounding bound, and there is no offset between them on average (0.03 mm and 0.04 mm). So the conversion to GeoJSON explains millimetres and nothing more.

**7. Against the official cadastre, both as published in Lambert-93, the picture is sharper.** For the 21 polygons of finding 1, between 55% and 73% of INAO's vertices have exactly the coordinates of a cadastral vertex, and 79% to 99% are within 1 mm. For the six regional polygons no vertex is within 1 cm, and the shift is 0.00 m east-west and 1.32 m north-south, as before. INAO's page says its delimitation rests on the cadastre's limits; against the cadastre its village, premier cru and grand cru polygons match vertex for vertex, and its regional polygons are displaced. Which of the two matches the ground is not something these files can say.

**8. The same holds in two neighbouring communes.** At Flagey-Echézeaux and at Nuits-Saint-Georges the regional polygons (the same six, and Bourgogne Hautes Côtes de Nuits) are displaced north-south by 1.33 m and 1.31 m, and the village, premier cru and grand cru polygons and Bourgogne Côte d'Or sit within 4 mm of the GeoJSON parcels. The displacement is 1.31 m at Nuits-Saint-Georges, 1.32 m at Vosne-Romanée and 1.33 m at Flagey-Echézeaux, which lie in that order from south to north. Its cause is not established.

**Checks of the method.** The parcel areas computed here sum to 348.61 ha against 348.05 ha for the file's own official areas, and one vertex converted by two routes gives the same coordinates to a tenth of a millimetre. The polygons of finding 1 and those of finding 2 were measured against the same converted parcels, so the 1.3 m is not an effect of the conversion.

**Limits.** Three neighbouring communes of the Côte de Nuits, one edition of each file; the parcel-by-parcel figures are for Vosne-Romanée alone. Vertices are paired with the nearest parcel vertex within 3 m, which can mis-pair a few. Nothing here says which source is right, and nothing compares either with the ground.

## Where today's application would stop, by reading its records (nothing was run)

- The application opens GeoParquet. Neither file is published that way for a commune (the cadastre has a GeoParquet edition for the whole of France only), so both need converting outside it.
- Lambert-93: the engine's admission takes the coordinate system a file itself declares, without asking whether it is one of the two built-in ones (`admit` in `engine/src/crs.rs`, read at c706f5e6: the file declares and the caller asserts nothing, so it is admitted as the file's). The two built-in systems serve a file that declares none. So a GeoParquet file that declares Lambert-93 with easting first should open; nobody has run it. Opening is not transforming: the engine performs no transform, so showing the two files together needs both in one coordinate system, or a transform that does not exist yet.
- The parcels' ids are text. On the v0.2 branch a row position stands in for identity only when a file has no `id` column (its KNOWN-LIMITATIONS). On main a file whose `id` column cannot serve is refused, and the application then offers to open it for the session by row position; nothing of that choice is saved. Either way no identity lasts. INAO's own page says its `id_aire` cannot be used for updates.
- The appellation polygons are multi-part; main's README lists MultiPolygon for v0.2.
- One dataset is open at a time. So step 1 of the ladder (open each file and explore it) looks within reach once the files are converted, subject to the two points above, and step 2 (both together) is where it stops.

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


### measure3.py, added after Astra's reading (sha256 a948b2c0dfb89fc05ac5ae651a7163cbbefb4a741bce32d9b7d7cf92f089847a)

```python
import sys, gzip, json, collections, numpy as np
import geopandas as gpd, pyogrio, shapely
from shapely import STRtree
from scipy.spatial import cKDTree
D = sys.argv[1]
a = pyogrio.read_dataframe(D + "/inao/2026-11-30_delim-parcellaire-aoc-shp.shp", where="insee = '21714'").set_crs(2154, allow_override=True)
fc = json.load(gzip.open(D + "/cadastre-21714-parcelles.json.gz", "rt", encoding="utf-8"))
p = gpd.GeoDataFrame.from_features(fc["features"], crs=4326).to_crs(2154)
p["geometry"] = shapely.make_valid(p.geometry.values); a["geometry"] = shapely.make_valid(a.geometry.values)
PA = p.geometry.area.values; PID = p.id.values; PG = p.geometry.values
tree = STRtree(PG); pv = shapely.get_coordinates(PG); kd = cKDTree(pv)
def per_parcel(geom):
    idx = tree.query(geom, predicate="intersects")
    inside = shapely.area(shapely.intersection(PG[idx], geom))
    return {PID[i]: (float(ins / PA[i]), float(ins), float(PA[i] - ins)) for i, ins in zip(idx, inside)}   # share, m2 inside, m2 outside
def cls(s):
    return "whole (>=99.9%)" if s >= .999 else "99-99.9%" if s >= .99 else "50-99%" if s >= .5 else "1-50%" if s >= .01 else "0.1-1%" if s > 0 and s >= .001 else "touch (<0.1%)" if s > 0 else "none"
ORDER = ["whole (>=99.9%)", "99-99.9%", "50-99%", "1-50%", "0.1-1%", "touch (<0.1%)", "none"]
def pick(name): return a[a.denom == name].geometry.values[0]
def est_shift(geom, mask=None):
    v = shapely.get_coordinates(geom); d, j = kd.query(v); far = (d > 0.5) & (d < 3)
    if mask is not None: far &= mask(v)
    return float(np.median(pv[j][far, 0] - v[far, 0])), float(np.median(pv[j][far, 1] - v[far, 1])), int(far.sum())

print("1. Bourgogne aligoté, each parcel before and after the estimated shift, compared by parcel id")
g = pick("Bourgogne aligoté"); sx, sy, n = est_shift(g); g2 = shapely.affinity.translate(g, sx, sy)
b, af = per_parcel(g), per_parcel(g2); ids = sorted(set(b) | set(af))
trans = collections.Counter((cls(b.get(i, (0, 0, 0))[0]), cls(af.get(i, (0, 0, 0))[0])) for i in ids)
print(f"   shift used: dx {sx:+.3f} m, dy {sy:+.3f} m, from {n} vertices. Parcels touching the polygon: before {len(b)}, after {len(af)}, either {len(ids)}")
print("   rows = class before, columns = class after")
print("   " + " " * 18 + "".join(f"{c[:11]:>12}" for c in ORDER))
for r in ORDER:
    if any(trans[(r, c)] for c in ORDER): print(f"   {r:18}" + "".join(f"{trans[(r, c)]:12}" for c in ORDER))
gain = [i for i in ids if cls(b.get(i, (0,0,0))[0]) != ORDER[0] and cls(af.get(i, (0,0,0))[0]) == ORDER[0]]
lost = [i for i in ids if cls(b.get(i, (0,0,0))[0]) == ORDER[0] and cls(af.get(i, (0,0,0))[0]) != ORDER[0]]
print(f"   reach 99.9% only after the shift: {len(gain)}; meet it before and not after: {len(lost)}; meet it both times: {trans[(ORDER[0], ORDER[0])]}")
def outside_stats(dct, keys, label):
    o = np.array([dct[k][2] for k in keys]); 
    print(f"   {label}: n {len(o)}; square metres outside the polygon: median {np.median(o):.2f}, 90th pct {np.quantile(o,.9):.2f}, max {o.max():.2f}; with 1 m2 or more outside: {int((o>=1).sum())}; with 5 m2 or more: {int((o>=5).sum())}")
outside_stats(af, [i for i in af if af[i][0] >= .999], "after the shift, parcels at 99.9% or more")
outside_stats(b, [i for i in b if b[i][0] >= .999], "before the shift, parcels at 99.9% or more")

print("\n2. The village appellation Vosne-Romanée (no shift applied): what the 99.9% line hides, in square metres")
v = per_parcel(pick("Vosne-Romanée"))
whole = [i for i in v if v[i][0] >= .999]; mid = [i for i in v if .001 <= v[i][0] < .999]; touch = [i for i in v if 0 < v[i][0] < .001]
outside_stats(v, whole, "parcels at 99.9% or more")
ins = np.array([v[i][1] for i in touch]); print(f"   parcels under 0.1% inside: n {len(ins)}; square metres INSIDE the polygon: median {np.median(ins):.3f}, 90th pct {np.quantile(ins,.9):.3f}, max {ins.max():.2f}; with 1 m2 or more inside: {int((ins>=1).sum())}")
print(f"   parcels between 0.1% and 99.9% inside: {len(mid)}, listed (id, share inside, m2 inside, m2 outside):")
for i in sorted(mid, key=lambda k: -v[k][0]): print(f"     {i}  {100*v[i][0]:7.3f}%  {v[i][1]:10.2f}  {v[i][2]:10.2f}")

print("\n3. Is it one shift? Estimated on one half of the commune, tested on the other; and by quarter")
for name in ("Bourgogne aligoté", "Crémant de Bourgogne", "Bourgogne"):
    g = pick(name); vv = shapely.get_coordinates(g); mx, my = np.median(vv[:, 0]), np.median(vv[:, 1])
    for lab, tr, te in (("west -> east", lambda q: q[:, 0] < mx, lambda q: q[:, 0] >= mx), ("south -> north", lambda q: q[:, 1] < my, lambda q: q[:, 1] >= my)):
        sx, sy, n = est_shift(g, tr); v2 = vv[te(vv)] + (sx, sy); d2, _ = kd.query(v2); d0, _ = kd.query(vv[te(vv)])
        print(f"   {name[:22]:22} {lab:14}: shift from {n:4} vertices dx {sx:+.3f} dy {sy:+.3f}; on the other half ({len(v2)} vertices) median distance {np.median(d0)*1000:7.1f} mm -> {np.median(d2)*1000:6.1f} mm, within 1 cm {100*np.mean(d2<=.01):4.1f}%, within 10 cm {100*np.mean(d2<=.1):4.1f}%")
    q = []
    for qx in (0, 1):
        for qy in (0, 1):
            m = lambda z, qx=qx, qy=qy: ((z[:, 0] >= mx) == bool(qx)) & ((z[:, 1] >= my) == bool(qy))
            sx, sy, n = est_shift(g, m); q.append(f"{'E' if qx else 'W'}{'N' if qy else 'S'} dx {sx:+.3f} dy {sy:+.3f} (n {n})")
    print("      by quarter: " + "; ".join(q))
```

```text
1. Bourgogne aligoté, each parcel before and after the estimated shift, compared by parcel id
   shift used: dx -0.002 m, dy -1.319 m, from 3557 vertices. Parcels touching the polygon: before 1693, after 1732, either 1746
   rows = class before, columns = class after
                      whole (>=99    99-99.9%      50-99%       1-50%      0.1-1% touch (<0.1        none
   whole (>=99.9%)            784          37           1           2           0           0           0
   99-99.9%                   352          12           0           0           1           0           0
   50-99%                     230          79          25           3           0           0           0
   1-50%                        3           1           3          19          41          42          10
   0.1-1%                       0           0           0           0          11          22           4
   touch (<0.1%)                0           0           0           0           3           8           0
   none                         1           1           1           1          14          35           0
   reach 99.9% only after the shift: 586; meet it before and not after: 40; meet it both times: 784
   after the shift, parcels at 99.9% or more: n 1370; square metres outside the polygon: median 0.03, 90th pct 0.68, max 9.69; with 1 m2 or more outside: 88; with 5 m2 or more: 5
   before the shift, parcels at 99.9% or more: n 824; square metres outside the polygon: median 0.00, 90th pct 0.00, max 11.52; with 1 m2 or more outside: 24; with 5 m2 or more: 2

2. The village appellation Vosne-Romanée (no shift applied): what the 99.9% line hides, in square metres
   parcels at 99.9% or more: n 1108; square metres outside the polygon: median 0.00, 90th pct 0.08, max 0.54; with 1 m2 or more outside: 0; with 5 m2 or more: 0
   parcels under 0.1% inside: n 110; square metres INSIDE the polygon: median 0.022, 90th pct 0.088, max 0.25; with 1 m2 or more inside: 0
   parcels between 0.1% and 99.9% inside: 24, listed (id, share inside, m2 inside, m2 outside):
     21714000AC0287   99.802%        1.70        0.00
     21714000AC0310   99.491%        6.05        0.03
     21714000AC0353   98.954%      504.62        5.33
     21714000AL0317   96.670%     5344.25      184.08
     21714000AK0416   94.003%      394.38       25.16
     21714000AK0414   93.946%      659.08       42.47
     21714000AK0420   85.995%      720.55      117.35
     21714000AK0415   85.577%      654.86      110.37
     21714000AK0418   83.963%      355.85       67.97
     21714000AK0417   81.812%      370.75       82.43
     21714000AK0419   79.997%      355.01       88.77
     21714000AC0328   78.817%      190.60       51.22
     21714000AC0354   77.571%      294.25       85.08
     21714000AL0335   63.026%     2968.24     1741.28
     21714000AL0359   51.310%      636.15      603.67
     21714000AL0077   45.207%      288.68      349.90
     21714000AC0264   24.640%      134.20      410.44
     217140000C0020    4.329%      668.28    14768.65
     217140000C0019    2.220%     2148.94    94640.29
     21714000AL0394    0.738%        0.00        0.61
     217140000C0028    0.599%      884.86   146787.19
     217140000C0012    0.252%      129.92    51519.73
     21714000AL0357    0.126%        0.03       21.41
     21714000AL0355    0.119%        0.00        3.11

3. Is it one shift? Estimated on one half of the commune, tested on the other; and by quarter
   Bourgogne aligoté      west -> east  : shift from 1771 vertices dx -0.001 dy -1.321; on the other half (1870 vertices) median distance  1316.3 mm ->   44.6 mm, within 1 cm  2.5%, within 10 cm 98.4%
   Bourgogne aligoté      south -> north: shift from 1776 vertices dx -0.002 dy -1.317; on the other half (1868 vertices) median distance  1318.8 mm ->   44.4 mm, within 1 cm  2.6%, within 10 cm 99.4%
      by quarter: WS dx +0.000 dy -1.320 (n 758); WN dx -0.002 dy -1.323 (n 1013); ES dx -0.003 dy -1.315 (n 1018); EN dx -0.003 dy -1.318 (n 768)
   Crémant de Bourgogne   west -> east  : shift from 1819 vertices dx +0.001 dy -1.320; on the other half (1954 vertices) median distance  1319.3 mm ->   87.7 mm, within 1 cm  0.5%, within 10 cm 59.3%
   Crémant de Bourgogne   south -> north: shift from 1829 vertices dx +0.007 dy -1.315; on the other half (1955 vertices) median distance  1321.8 mm ->   89.8 mm, within 1 cm  0.5%, within 10 cm 57.7%
      by quarter: WS dx +0.007 dy -1.315 (n 780); WN dx -0.001 dy -1.322 (n 1039); ES dx +0.007 dy -1.315 (n 1049); EN dx +0.007 dy -1.315 (n 789)
   Bourgogne              west -> east  : shift from 1535 vertices dx +0.000 dy -1.322; on the other half (1616 vertices) median distance  1317.2 mm ->   44.2 mm, within 1 cm  2.2%, within 10 cm 99.2%
   Bourgogne              south -> north: shift from 1537 vertices dx -0.001 dy -1.319; on the other half (1616 vertices) median distance  1318.9 mm ->   44.9 mm, within 1 cm  2.3%, within 10 cm 99.8%
      by quarter: WS dx +0.001 dy -1.320 (n 671); WN dx -0.000 dy -1.324 (n 864); ES dx -0.007 dy -1.318 (n 866); EN dx -0.002 dy -1.319 (n 676)
```


### measure4.py, the official Lambert-93 cadastre and two neighbouring communes (sha256 9cf1266e7081a7975745fd3ffd24f16ad7b3dae9182c7a8fbec906a93249dc0e)

```python
import sys, gzip, json, glob, collections, numpy as np, pandas as pd
import geopandas as gpd, pyogrio, shapely
from scipy.spatial import cKDTree
D = sys.argv[1]; SHP = D + "/inao/2026-11-30_delim-parcellaire-aoc-shp.shp"
def etalab(code):
    fc = json.load(gzip.open(f"{D}/cadastre-{code}-parcelles.json.gz", "rt", encoding="utf-8"))
    g = gpd.GeoDataFrame.from_features(fc["features"], crs=4326).to_crs(2154); g["geometry"] = shapely.make_valid(g.geometry.values); return g
def inao(code):
    a = pyogrio.read_dataframe(SHP, where=f"insee = '{code}'").set_crs(2154, allow_override=True); a["geometry"] = shapely.make_valid(a.geometry.values); return a

# ---------- A. the official cadastre in Lambert-93 (PCI Vecteur, EDIGEO) against the converted GeoJSON, parcel by parcel
pci = pd.concat([pyogrio.read_dataframe(t, layer="PARCELLE_id") for t in sorted(glob.glob(D + "/pci/*/*.THF"))], ignore_index=True)
pci = gpd.GeoDataFrame(pci, geometry="geometry", crs=2154); pci["id"] = "21" + pci.IDU; pci["geometry"] = shapely.make_valid(pci.geometry.values)
e = etalab("21714")
print(f"A. PCI Vecteur (EDIGEO, Lambert-93, 11 sheets): {len(pci)} parcels, ids unique {pci.id.is_unique}. Converted GeoJSON: {len(e)} parcels.")
m = pci.merge(e[["id", "geometry"]], on="id", suffixes=("_pci", "_geo"))
print(f"   same id in both: {len(m)}; only in PCI: {len(set(pci.id) - set(e.id))}; only in GeoJSON: {len(set(e.id) - set(pci.id))}")
hd = shapely.hausdorff_distance(m.geometry_pci.values, m.geometry_geo.values)
nv = (shapely.get_num_coordinates(m.geometry_pci.values) == shapely.get_num_coordinates(m.geometry_geo.values))
print(f"   same number of vertices: {int(nv.sum())} of {len(m)}; largest distance between the two outlines of a parcel: median {np.median(hd)*1000:.1f} mm, 99th pct {np.quantile(hd,.99)*1000:.1f} mm, max {hd.max()*1000:.1f} mm; parcels over 1 cm: {int((hd>0.01).sum())}")
vp = shapely.get_coordinates(pci.geometry.values); ve = shapely.get_coordinates(e.geometry.values)
d, j = cKDTree(vp).query(ve); print(f"   every GeoJSON vertex to its nearest PCI vertex: median {np.median(d)*1000:.2f} mm, max {d.max()*1000:.1f} mm; mean offset dx {np.mean(vp[j][:,0]-ve[:,0])*1000:+.2f} mm, dy {np.mean(vp[j][:,1]-ve[:,1])*1000:+.2f} mm")

# ---------- B. INAO against the PCI parcels directly (no conversion on either side)
kd = cKDTree(vp); a = inao("21714")
print("\nB. Each INAO polygon of Vosne-Romanée against the PCI parcels, both as published in Lambert-93")
print(f"   {'polygon':46} {'verts':>6} {'median':>10} {'exact':>7} {'<=1mm':>7} {'<=1cm':>7}  shift of far vertices (dx, dy)")
for _, r in a.sort_values("denom").iterrows():
    v = shapely.get_coordinates(r.geometry); dd, jj = kd.query(v); far = (dd > .5) & (dd < 3)
    sh = f"{np.median(vp[jj][far,0]-v[far,0]):+.3f}, {np.median(vp[jj][far,1]-v[far,1]):+.3f} (n {int(far.sum())})" if far.sum() > 20 else "-"
    print(f"   {r.denom[:46]:46} {len(v):6} {np.median(dd)*1000:8.2f}mm {100*np.mean(dd==0):6.1f}% {100*np.mean(dd<=.001):6.1f}% {100*np.mean(dd<=.01):6.1f}%  {sh}")

# ---------- C. two neighbouring communes, converted GeoJSON parcels
for code in ("21267", "21464"):
    pa = etalab(code); v0 = shapely.get_coordinates(pa.geometry.values); k = cKDTree(v0); a = inao(code)
    print(f"\nC. {sorted(set(a.nomcom))[0]} ({code}): {len(pa)} parcels, {len(a)} INAO polygons")
    print(f"   {'polygon':46} {'verts':>6} {'median':>10} {'<=1cm':>7}  shift of far vertices (dx, dy)")
    for _, r in a.sort_values("denom").iterrows():
        v = shapely.get_coordinates(r.geometry); dd, jj = k.query(v); far = (dd > .5) & (dd < 3)
        sh = f"{np.median(v0[jj][far,0]-v[far,0]):+.3f}, {np.median(v0[jj][far,1]-v[far,1]):+.3f} (n {int(far.sum())})" if far.sum() > 20 else "-"
        print(f"   {r.denom[:46]:46} {len(v):6} {np.median(dd)*1000:8.1f}mm {100*np.mean(dd<=.01):6.1f}%  {sh}")
```

```text
A. PCI Vecteur (EDIGEO, Lambert-93, 11 sheets): 2282 parcels, ids unique True. Converted GeoJSON: 2282 parcels.
   same id in both: 2282; only in PCI: 0; only in GeoJSON: 0
   same number of vertices: 2282 of 2282; largest distance between the two outlines of a parcel: median 5.2 mm, 99th pct 6.5 mm, max 6.7 mm; parcels over 1 cm: 0
   every GeoJSON vertex to its nearest PCI vertex: median 3.64 mm, max 6.7 mm; mean offset dx +0.03 mm, dy -0.04 mm

B. Each INAO polygon of Vosne-Romanée against the PCI parcels, both as published in Lambert-93
   polygon                                         verts     median   exact   <=1mm   <=1cm  shift of far vertices (dx, dy)
   Bourgogne                                        3230  1320.15mm    0.0%    0.0%    0.0%  +0.000, -1.320 (n 3077)
   Bourgogne Côte d'Or                              3248     0.00mm   71.1%   99.0%   99.0%  -
   Bourgogne Passe-tout-grains                      3735  1317.30mm    0.0%    0.0%    0.0%  -0.003, -1.319 (n 3556)
   Bourgogne aligoté                                3735  1317.30mm    0.0%    0.0%    0.0%  -0.003, -1.319 (n 3557)
   Bourgogne mousseux                               3735  1317.30mm    0.0%    0.0%    0.0%  -0.003, -1.319 (n 3557)
   Coteaux Bourguignons ou Bourgogne grand ordina   3735  1317.37mm    0.0%    0.0%    0.0%  -0.003, -1.319 (n 3556)
   Crémant de Bourgogne                             3908  1321.36mm    0.0%    0.0%    0.0%  +0.000, -1.320 (n 3658)
   La Grande Rue                                      48     0.00mm   64.6%   91.7%   97.9%  -
   La Romanée                                         45     0.00mm   60.0%   88.9%  100.0%  -
   La Tâche                                           66     0.00mm   72.7%   92.4%  100.0%  -
   Richebourg                                        210     0.00mm   63.3%   93.8%  100.0%  -
   Romanée-Conti                                      58     0.00mm   62.1%   94.8%   98.3%  -
   Romanée-Saint-Vivant                              153     0.00mm   66.7%   90.8%   98.7%  -
   Vosne-Romanée                                    2979     0.00mm   62.6%   88.0%   95.6%  +0.270, +0.190 (n 21)
   Vosne-Romanée premier cru                        1301     0.00mm   64.0%   89.5%   97.2%  -
   Vosne-Romanée premier cru Au-dessus des Malcon     41     0.00mm   70.7%   92.7%  100.0%  -
   Vosne-Romanée premier cru Aux Brulées             155     0.00mm   55.5%   78.7%   87.7%  -
   Vosne-Romanée premier cru Aux Malconsorts          99     0.00mm   67.7%   93.9%   99.0%  -
   Vosne-Romanée premier cru Aux Raignots             81     0.00mm   58.0%   86.4%   96.3%  -
   Vosne-Romanée premier cru Clos des Réas            40     0.00mm   65.0%   87.5%  100.0%  -
   Vosne-Romanée premier cru Cros Parantoux           42     0.00mm   64.3%   95.2%  100.0%  -
   Vosne-Romanée premier cru La Croix Rameau          52     0.00mm   65.4%   94.2%  100.0%  -
   Vosne-Romanée premier cru Les Beaux Monts         136     0.00mm   62.5%   87.5%   97.8%  -
   Vosne-Romanée premier cru Les Chaumes             101     0.00mm   65.3%   91.1%   97.0%  -
   Vosne-Romanée premier cru Les Gaudichots           64     0.00mm   70.3%   93.8%  100.0%  -
   Vosne-Romanée premier cru Les Petis Monts          76     0.00mm   67.1%   84.2%   90.8%  -
   Vosne-Romanée premier cru Les Suchots             187     0.00mm   69.5%   92.5%   97.3%  -

C. FLAGEY-ECHEZEAUX (21267): 1957 parcels, 15 INAO polygons
   polygon                                         verts     median   <=1cm  shift of far vertices (dx, dy)
   Bourgogne                                        1421   1327.3mm    0.0%  -0.002, -1.327 (n 1388)
   Bourgogne Côte d'Or                              1315      3.8mm   98.6%  -
   Bourgogne Hautes Côtes de Nuits                    85   1333.0mm    0.0%  +0.004, -1.333 (n 84)
   Bourgogne Passe-tout-grains                      1577   1327.9mm    0.0%  -0.002, -1.328 (n 1539)
   Bourgogne aligoté                                1577   1327.9mm    0.0%  -0.002, -1.328 (n 1539)
   Bourgogne mousseux                               1577   1327.9mm    0.0%  -0.002, -1.328 (n 1539)
   Coteaux Bourguignons ou Bourgogne grand ordina   1577   1327.9mm    0.0%  -0.002, -1.328 (n 1539)
   Crémant de Bourgogne                             1654   1332.9mm    0.0%  +0.006, -1.326 (n 1575)
   Echezeaux                                         562      3.8mm   92.9%  -
   Grands-Echezeaux                                  114      4.1mm  100.0%  -
   Vosne-Romanée                                    1087      3.8mm   97.9%  -
   Vosne-Romanée premier cru                         773      3.8mm   96.6%  -
   Vosne-Romanée premier cru En Orveaux               43      4.0mm   79.1%  -
   Vosne-Romanée premier cru Les Beaux Monts         127      3.7mm   96.1%  -
   Vosne-Romanée premier cru Les Rouges               86      4.0mm  100.0%  -

C. NUITS-SAINT-GEORGES (21464): 7085 parcels, 39 INAO polygons
   polygon                                         verts     median   <=1cm  shift of far vertices (dx, dy)
   Bourgogne                                        6226   1309.8mm    0.0%  -0.007, -1.310 (n 6067)
   Bourgogne Côte d'Or                              5188      3.7mm   99.4%  -
   Bourgogne Hautes Côtes de Nuits                   983   1320.3mm    0.0%  -0.003, -1.320 (n 965)
   Bourgogne Passe-tout-grains                      7066   1309.2mm    0.0%  -0.005, -1.309 (n 6904)
   Bourgogne aligoté                                7066   1309.2mm    0.0%  -0.005, -1.309 (n 6904)
   Bourgogne mousseux                               7066   1309.2mm    0.0%  -0.005, -1.309 (n 6904)
   Coteaux Bourguignons ou Bourgogne grand ordina   7066   1309.2mm    0.0%  -0.005, -1.309 (n 6904)
   Crémant de Bourgogne                             7367   1313.1mm    0.0%  +0.001, -1.306 (n 7049)
   Nuits-Saint-Georges                              4712      3.7mm   98.5%  -
   Nuits-Saint-Georges premier cru                  1677      3.7mm   99.2%  -
   Nuits-Saint-Georges premier cru Aux Argillas       38      3.4mm  100.0%  -
   Nuits-Saint-Georges premier cru Aux Boudots        61      3.7mm  100.0%  -
   Nuits-Saint-Georges premier cru Aux Bousselots     54      3.6mm  100.0%  -
   Nuits-Saint-Georges premier cru Aux Chaignots      96      3.9mm  100.0%  -
   Nuits-Saint-Georges premier cru Aux Champs Per     58      4.2mm   93.1%  -
   Nuits-Saint-Georges premier cru Aux Cras           66      3.7mm  100.0%  -
   Nuits-Saint-Georges premier cru Aux Murgers       102      3.8mm  100.0%  -
   Nuits-Saint-Georges premier cru Aux Thorey         92      3.7mm   96.7%  -
   Nuits-Saint-Georges premier cru Aux Vigneronde     54      4.1mm  100.0%  -
   Nuits-Saint-Georges premier cru Chaines Cartea     77      3.6mm  100.0%  -
   Nuits-Saint-Georges premier cru Château Gris       83      3.5mm  100.0%  -
   Nuits-Saint-Georges premier cru Clos des Porre     47      3.5mm  100.0%  -
   Nuits-Saint-Georges premier cru En la Perrière     25      3.9mm   84.0%  -
   Nuits-Saint-Georges premier cru La Richemone       78      3.8mm   94.9%  -
   Nuits-Saint-Georges premier cru Les Cailles        36      3.3mm  100.0%  -
   Nuits-Saint-Georges premier cru Les Chabœufs       97      4.0mm  100.0%  -
   Nuits-Saint-Georges premier cru Les Crots          65      3.4mm  100.0%  -
   Nuits-Saint-Georges premier cru Les Damodes       167      3.7mm   98.8%  -
   Nuits-Saint-Georges premier cru Les Hauts Prul     25      4.1mm  100.0%  -
   Nuits-Saint-Georges premier cru Les Perrières     121      3.7mm  100.0%  -
   Nuits-Saint-Georges premier cru Les Porrets-Sa     37      3.2mm  100.0%  -
   Nuits-Saint-Georges premier cru Les Poulettes     202      3.5mm   99.0%  -
   Nuits-Saint-Georges premier cru Les Procès         23      3.2mm  100.0%  -
   Nuits-Saint-Georges premier cru Les Pruliers       84      3.8mm  100.0%  -
   Nuits-Saint-Georges premier cru Les Saints-Geo     65      3.9mm  100.0%  -
   Nuits-Saint-Georges premier cru Les Vallerots      70      4.0mm  100.0%  -
   Nuits-Saint-Georges premier cru Les Vaucrains     176      3.5mm  100.0%  -
   Nuits-Saint-Georges premier cru Roncière           48      3.5mm  100.0%  -
   Nuits-Saint-Georges premier cru Rue de Chaux       41      3.3mm  100.0%  -
```

---

*Custodian's filing note, an addendum (2026-12-19), by ADV-2026-12-19-33 item 3 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-33-the-humans-correction-to-the-fourth-text-on-the-reference-job.md`): by the human's message (`state/directives/2026-12-19-the-humans-correction-typed-in-the-advisors-session-to-the-fourth-text-on-the-reference-job.md`), the lead's phrase "match vertex for vertex" in its finding 7 says too much. The lead's own figures, as the message has them: "55% to 73% of vertices exactly on a cadastral vertex and 79% to 99% within 1 mm". The consult takes the figures, not the phrase. The lead's text above is not changed; this addendum is the only change to the file since it was filed.*
