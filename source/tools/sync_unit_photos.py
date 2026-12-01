"""Apply plan.json: turn downloaded photos into site/img/u/<code>-N.jpg and update UPHOTOS in core.js.
usage: python3 sync_unit_photos.py <download_dir>
  <download_dir>/<code>/<fileId> = the downloaded original of each pick in plan.json.
Portrait photos are skipped (cards are landscape). A villa left with no usable photo falls back to the
reference villa / category photos. Updates photos_manifest.json and prints the img files to publish."""
import sys, json, os, re, glob
from PIL import Image, ImageOps
here = os.path.dirname(os.path.abspath(__file__)); site = os.path.join(here, '..', 'site')
dl = sys.argv[1]; plan = json.load(open(os.path.join(here, 'plan.json')))
core_p = os.path.join(here, 'core.js'); core = open(core_p).read()
m = re.search(r"const UPHOTOS = \{\n(.*?)\n\};", core, re.S)
cur = {}
for line in m.group(1).split('\n'):
    mm = re.match(r"\s*'([A-Z0-9]+)':\[(.*)\],?$", line)
    if mm: cur[mm.group(1)] = re.findall(r"'([^']+)'", mm.group(2))
out_files = []; os.makedirs(os.path.join(site, 'img/u'), exist_ok=True)
for code, picks in plan['changed'].items():
    paths = []
    for p in picks:
        src = os.path.join(dl, code, p['id'])
        if not os.path.exists(src): print('missing download', code, p['title']); continue
        try: im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
        except Exception as e: print('unreadable', code, p['title'], e); continue
        w, h = im.size
        if h > w: print('portrait skipped', code, p['title']); continue
        if w / h > 1.5: nw = int(h * 1.5); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
        else: nh = int(w / 1.5); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
        im = im.resize((1200, 800), Image.LANCZOS)
        rel = f'img/u/{code}-{len(paths)+1}.jpg'; im.save(os.path.join(site, rel), quality=78, optimize=True, progressive=True)
        paths.append(rel); out_files.append(rel)
    if paths: cur[code] = paths
    elif picks == []: cur.pop(code, None)   # folder emptied: fall back to reference/category photos
    # (if all downloads failed, keep the previous set)
body = ",\n".join(f" '{k}':[{', '.join(repr(x) for x in v)}]" for k, v in sorted(cur.items()))
core = core[:m.start()] + "const UPHOTOS = {\n" + body + "\n};" + core[m.end():]
open(core_p, 'w').write(core)
man_p = os.path.join(here, 'photos_manifest.json'); man = json.load(open(man_p)) if os.path.exists(man_p) else {}
for code in plan['changed']: man[code] = plan['signatures'][code]
json.dump(man, open(man_p, 'w'), indent=0)
print('publish files:', json.dumps([{'path': f} for f in out_files]))
