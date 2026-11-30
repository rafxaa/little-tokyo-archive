import json, sys, math, re
src, out = sys.argv[1], sys.argv[2]
els = json.load(open(src))['elements']
M = 6.0                                   # metres per unit in the room
LAT0, LON0 = 34.0500, -118.2400
def proj(lat, lon):
    return ((lon - LON0) * math.cos(math.radians(LAT0)) * 111320.0, -(lat - LAT0) * 110574.0)   # metres: x east, z south

def tag(e, k): return e.get('tags', {}).get(k)
nodes = [e for e in els if e['type'] == 'node']
ways = [e for e in els if e['type'] == 'way' and 'geometry' in e]
def addr_node(num, street=r'1st|First'):
    r = [proj(e['lat'], e['lon']) for e in nodes if tag(e, 'addr:housenumber') == num and re.search(street, tag(e, 'addr:street') or '')]
    return (sum(p[0] for p in r) / len(r), sum(p[1] for p in r) / len(r)) if r else None
def named_node(pat, **kw):
    for e in nodes:
        if re.search(pat, tag(e, 'name') or '') and all(tag(e, k) == v for k, v in kw.items()): return proj(e['lat'], e['lon'])
def way_centroid(pat):
    for e in ways:
        if re.search(pat, tag(e, 'name') or '') and tag(e, 'building'):
            g = [proj(p['lat'], p['lon']) for p in e['geometry']]
            return (sum(p[0] for p in g) / len(g), sum(p[1] for p in g) / len(g))

places, how = {}, {}
for pid, num in [('first-309', '309'), ('first-315', '315'), ('first-324', '324'), ('first-337', '337'), ('first-341', '341'), ('first-347', '347')]:
    places[pid] = addr_node(num); how[pid] = 'address'
places['first-342'] = way_centroid(r'Koyasan'); how['first-342'] = 'building'
# 369 is the corner building at First and Central. The map's three '369' points sit across the plaza at the museum pavilion,
# so use the point mapped inside the corner building itself (Go For Broke National Education Center, which is housed there).
places['first-369'] = named_node(r'^Go For Broke National Education Center$'); how['first-369'] = 'building'
places['first-422'] = named_node(r'^Little Tokyo/Arts District$', railway='station'); how['first-422'] = 'station'
# 220 and 230½ are not in the data: carry on along the street from 226 and 228, at the spacing the 300 block shows
a226, a228, a312, a362 = addr_node('226'), addr_node('228'), addr_node('312'), addr_node('362')
per = ((a362[0] - a312[0]) / 50.0, (a362[1] - a312[1]) / 50.0)       # metres per street number, south side
places['first-220'] = (a226[0] - 4.5 * per[0], a226[1] - 4.5 * per[1]); how['first-220'] = 'by number'   # the west end of the building that holds 226
places['first-230'] = (a228[0] + 2.5 * per[0], a228[1] + 2.5 * per[1]); how['first-230'] = 'by number'
for pid, (lat, lon) in {'second-232': (34.0490385, -118.2421325), 'jaccc': (34.0477789, -118.2417969), 'weller': (34.0501213, -118.2424768),
                        'janm': (34.0496133, -118.2386120), 'jvp': (34.0490456, -118.2398778)}.items():
    places[pid] = proj(lat, lon); how[pid] = 'landmark'
# North Central Avenue stands for two things on that street: mark both, and put the name midway between them
tree = named_node(r'^Aoyama Tree$'); mon = proj(34.051139, -118.239138)
places['central'] = ((tree[0] + mon[0]) / 2, (tree[1] + mon[1]) / 2); how['central'] = 'landmark'
marks = [tree, mon]
# 128 N. Main St. is not in the map data: use the U.S. Census geocoder's point for that street number (interpolated, so approximate)
def street_pts(pat): return [proj(p['lat'], p['lon']) for e in ways if tag(e, 'highway') and re.search(pat, tag(e, 'name') or '') for p in e['geometry']]
main, first, temple = street_pts(r'^North Main Street$'), street_pts(r'^(East|West) 1st Street$'), street_pts(r'Temple Street$')
def nearest(a, b):
    return min(((p, q) for p in a for q in b), key=lambda pq: (pq[0][0] - pq[1][0]) ** 2 + (pq[0][1] - pq[1][1]) ** 2)[0]
main_all = street_pts(r'^(North|South) Main Street$')
p1, p2 = nearest(main_all, first), nearest(main_all, temple)
print('128 N Main: fraction estimate was', (p1[0] + (p2[0] - p1[0]) * .28, p1[1] + (p2[1] - p1[1]) * .28))
places['main-128'] = proj(34.052984, -118.242576); how['main-128'] = 'by number'
print('first/main', p1, 'temple/main', p2, 'dist', math.dist(p1, p2))

# centre the map under the middle of the First Street places
fs = [places[k] for k in places if k.startswith('first-')]
cx, cz = sum(p[0] for p in fs) / len(fs), sum(p[1] for p in fs) / len(fs)
U = lambda p: [round((p[0] - cx) / M, 2), round((p[1] - cz) / M, 2)]
R_B, R_S = 560.0, 760.0
near = lambda p, r: math.hypot(p[0] - cx, p[1] - cz) < r

HALF = {'primary': 9, 'secondary': 8, 'tertiary': 6, 'residential': 5, 'unclassified': 5, 'living_street': 0, 'pedestrian': 0}
def nice(n):
    n = re.sub(r'\b1st\b', 'First', n); n = re.sub(r'\b2nd\b', 'Second', n); n = re.sub(r'\b3rd\b', 'Third', n)
    n = re.sub(r'\b4th\b', 'Fourth', n); n = re.sub(r'\b5th\b', 'Fifth', n); n = re.sub(r'^Astronaut Ellison S ', '', n)
    return n
streets, labels_c = [], {}
for e in ways:
    h = tag(e, 'highway')
    if not h or h not in HALF: continue
    g = [proj(p['lat'], p['lon']) for p in e['geometry']]
    if not any(near(p, R_S) for p in g): continue
    name = tag(e, 'name')
    streets.append({'w': round(HALF[h] / M, 2), 'p': [U(p) for p in g]})
    if not name or h in ('pedestrian', 'living_street') and 'Onizuka' not in name: continue
    # a label at the middle of this stretch
    L = [0]
    for i in range(1, len(g)): L.append(L[-1] + math.dist(g[i - 1], g[i]))
    if L[-1] < 55: continue
    half = L[-1] / 2; i = next(k for k in range(1, len(g)) if L[k] >= half)
    t = (half - L[i - 1]) / max(1e-6, L[i] - L[i - 1])
    mid = (g[i - 1][0] + (g[i][0] - g[i - 1][0]) * t, g[i - 1][1] + (g[i][1] - g[i - 1][1]) * t)
    dx, dz = g[i][0] - g[i - 1][0], g[i][1] - g[i - 1][1]
    if dx < 0: dx, dz = -dx, -dz
    if near(mid, 520): labels_c.setdefault(nice(name), []).append((math.hypot(mid[0] - cx, mid[1] - cz), mid, math.atan2(dz, dx), L[-1]))
labels = []
for name, c in labels_c.items():
    kept = []
    for d, mid, ang, ln in sorted(c):
        if all(math.dist(mid, k) > 170 for k in kept) and len(kept) < 3:
            kept.append(mid); labels.append({'t': name, 'p': U(mid), 'a': round(ang, 3), 'l': round(ln / M, 1)})

def inside(pt, poly):
    x, z = pt; c = False
    for i in range(len(poly)):
        a, b = poly[i], poly[i - 1]
        if (a[1] > z) != (b[1] > z) and x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]: c = not c
    return c
buildings, hi = [], {}
for e in ways:
    if not tag(e, 'building'): continue
    g = [proj(p['lat'], p['lon']) for p in e['geometry']]
    c = (sum(p[0] for p in g) / len(g), sum(p[1] for p in g) / len(g))
    if not near(c, R_B): continue
    idx = len(buildings); buildings.append([U(p) for p in g])
    for pid, p in places.items():
        if how[pid] in ('address', 'building', 'landmark') and inside(p, g): hi[pid] = idx
data = {'m': M, 'streets': streets, 'buildings': buildings, 'labels': labels, 'marks': [U(m) for m in marks],
        'places': {k: {'p': U(v), 'how': how[k], **({'b': hi[k]} if k in hi else {})} for k, v in places.items()}}
js = ('/*\n  Little Tokyo Archive — the street map under the room.\n'
      '  Streets and building outlines: © OpenStreetMap contributors, Open Database License (openstreetmap.org/copyright).\n'
      '  Downloaded 2026-11-20. One unit in the room is ' + str(int(M)) + ' metres; x runs east and z runs south.\n'
      '  places: where each archive place sits. how = "address" (an address point in the map data), "building" or "landmark"\n'
      '  (a mapped feature), "station" (the Metro station now on the site), "by number" (not in the map data, so approximate:\n'
      '  220 and 230½ E. First are placed from the mapped addresses next door, 226 and 228; 128 N. Main is the U.S. Census\n'
      '  geocoder\'s point for that street number). b = index of the building outline the point falls inside.\n'
      '  Checked 2026-11-20 against the U.S. Census geocoder: every First Street place is on the correct side, in street-number order.\n'
      '  marks: extra points to mark (the Aoyama Tree and the Go For Broke Monument on North Central Avenue).\n*/\n'
      'window.LT_MAP = ' + json.dumps(data, separators=(',', ':')) + ';\n')
open(out, 'w').write(js)
print(len(streets), 'streets', len(buildings), 'buildings', len(labels), 'labels', len(js) // 1024, 'KB')
for k, v in data['places'].items(): print(' ', k, v)
print(sorted(set(l['t'] for l in labels)))
