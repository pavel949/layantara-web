"""Decide which villa photo folders changed since the last sync.
usage: python3 photo_plan.py <drive_listing.json> [<drive_listing2.json> ...]
  drive_listing.json = saved result(s) of a Drive search for images whose parentId is any folder in photo_folders.json
  (JSON with a "files" list: id, title, parentId, fileSize, modifiedTime, mimeType).
Reads photos_manifest.json (last synced state). Writes plan.json:
  {"changed": {code: [ {id,title} ... up to 10 picks ]}, "skipped": [...], "signatures": {code: [...]}}
Rule per villa: image files sorted by title; files over 5 MB are skipped (reported); first 10 are used; the first is the cover.
A folder whose contents did not change is left alone (hand-picked sets stay)."""
import sys, json, os
here = os.path.dirname(os.path.abspath(__file__))
folders = json.load(open(os.path.join(here, 'photo_folders.json')))
by_parent = {v: k for k, v in folders.items()}
man_p = os.path.join(here, 'photos_manifest.json')
manifest = json.load(open(man_p)) if os.path.exists(man_p) else {}
files = []
for p in sys.argv[1:]: files += json.load(open(p)).get('files', [])
per = {k: [] for k in folders}
for f in files:
    code = by_parent.get(f.get('parentId'))
    if code and str(f.get('mimeType', '')).startswith('image/'): per[code].append(f)
plan = {'changed': {}, 'skipped': [], 'signatures': {}}
for code, fs in per.items():
    sig = sorted(f"{f['id']}:{f.get('modifiedTime','')}" for f in fs)
    plan['signatures'][code] = sig
    if sig == manifest.get(code, []): continue
    picks = []
    for f in sorted(fs, key=lambda f: f['title'].lower()):
        if int(f.get('fileSize', 0)) > 5_000_000: plan['skipped'].append(f"{code}/{f['title']} (over 5 MB)"); continue
        if len(picks) < 10: picks.append({'id': f['id'], 'title': f['title']})
    plan['changed'][code] = picks
json.dump(plan, open(os.path.join(here, 'plan.json'), 'w'), ensure_ascii=False, indent=1)
print('changed:', {k: len(v) for k, v in plan['changed'].items()} or 'none', '| skipped:', plan['skipped'] or 'none')
