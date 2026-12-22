"""Build the Cloudflare Pages repo (no Claude URLs).
Usage: python3 build_cf.py <avail.json> <rates.json> [public_base] [desk_base]
Repo layout written to /home/claude/work/cf/:
  public/  -> Cloudflare project 1 (public):  / = client offer, /agents, /agents-ru, /agents-th, /agents-new(-ru|-th)
  The Sales desk (guest data) is never written here; it stays a private claude.ai artifact.
"""
import sys, os, re, shutil, subprocess, tempfile
tools = '/home/claude/work/tools/'; site = '/home/claude/work/site/'; repo = '/home/claude/work/cf/'
avail, rates = sys.argv[1], sys.argv[2]
PUB = (sys.argv[3] if len(sys.argv) > 3 else 'https://layantara.pages.dev').rstrip('/')
DESK = (sys.argv[4] if len(sys.argv) > 4 else 'https://layantara-desk.pages.dev').rstrip('/')
tmp = tempfile.mkdtemp() + '/'
subprocess.run([sys.executable, tools + 'build.py', avail, PUB + '/', rates], check=True,
               env=dict(os.environ, SITE_OUT=tmp))

def doc(lang, frag):
    return ('<!doctype html>\n<html lang="%s">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
            '<meta name="robots" content="noindex, nofollow">\n'
            '<meta name="referrer" content="strict-origin-when-cross-origin">\n'
            % lang) + frag + '\n</html>\n'

for d in ('public',):
    p = repo + d
    if os.path.exists(p): shutil.rmtree(p)
    os.makedirs(p)
# public project
w = lambda path, s: open(path, 'w').write(s)
# Availability HIDDEN on the public site (22 Dec 2026, Pavel): agents must not see which villas are booked.
# The public page keeps the villa list but no booked dates and no as-of date; availability is "on request" via WhatsApp.
def hide_avail(html):
    import json as _j
    def _s(m):
        a = _j.loads(m.group(1)); return '/*AVAIL*/' + _j.dumps({'units': a.get('units', {}), 'booked': {}, 'hidden': True}) + '/*END*/'
    html = re.sub(r'/\*AVAIL\*/(.*?)/\*END\*/', _s, html, count=1, flags=re.S)
    return html.replace('</style>', '.strip,.strip-head,.ust,.okc,.sold,.sold-box{display:none!important}</style>', 1)
_off = hide_avail(open(tmp + 'offer.html').read())
assert '"hidden": true' in _off and '"booked": {}' in _off
w(repo + 'public/index.html', doc('en', _off))
w(repo + 'public/offer.html', doc('en', _off))
# Agent desks CLOSED (22 Dec 2026, Pavel): every /agents* link shows a page that sends agents to WhatsApp.
WA = '66954243332'
CLOSED = {
 'en': ('The agent desk is closed', 'For availability, prices and bookings, message us on WhatsApp.', 'Message on WhatsApp', 'Hello! I am an agent. Please send availability and prices for Layantara Villa Resort.'),
 'ru': ('Агентский кабинет закрыт', 'Доступность, цены и бронирование — напишите нам в WhatsApp.', 'Написать в WhatsApp', 'Здравствуйте! Я агент. Пришлите, пожалуйста, наличие и цены Layantara Villa Resort.'),
 'th': ('ปิดหน้าสำหรับเอเจนต์แล้ว', 'สอบถามห้องว่าง ราคา และการจอง กรุณาติดต่อทาง WhatsApp', 'ติดต่อทาง WhatsApp', 'สวัสดีครับ ผมเป็นเอเจนต์ ขอห้องว่างและราคาของ Layantara Villa Resort'),
}
def closed_page(lang):
    import urllib.parse
    h, p_, b, msg = CLOSED[lang]
    url = 'https://wa.me/%s?text=%s' % (WA, urllib.parse.quote(msg))
    return doc(lang, '<title>Layantara Villa Resort</title>\n<style>'
      ':root{color-scheme:light}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;'
      'background:#123D2B;color:#F6F8F5;font:17px/1.5 Manrope,system-ui,sans-serif;padding:24px;box-sizing:border-box}'
      '.c{max-width:460px;text-align:center}h1{font:400 30px/1.25 Prata,Georgia,serif;margin:0 0 12px}'
      'p{margin:0 0 28px;color:#D5E3DA}a.b{display:inline-block;background:#25D366;color:#0B2318;text-decoration:none;'
      'font-weight:700;padding:14px 26px;border-radius:999px}.n{margin-top:18px;font-size:15px;color:#BFD3C7}.n a{color:#BFD3C7}'
      '</style>\n<div class="c"><p style="letter-spacing:.14em;font-size:13px;color:#E3C98F;margin-bottom:14px">LAYANTARA VILLA RESORT</p>'
      '<h1>%s</h1><p>%s</p><a class="b" href="%s">%s</a>'
      '<p class="n"><a href="%s">+66 95 424 3332</a></p></div>' % (h, p_, url, b, url))
for name_, lg_ in (('agents', 'en'), ('agents-ru', 'ru'), ('agents-th', 'th'),
                   ('agents-new', 'en'), ('agents-new-ru', 'ru'), ('agents-new-th', 'th')):
    w(repo + 'public/%s.html' % name_, closed_page(lg_))
# static assets used by the pages (images, fonts, film)
for name in os.listdir(site):
    if name.endswith('.html'): continue
    for d in ('public',):
        src, dst = site + name, repo + d + '/' + name
        (shutil.copytree if os.path.isdir(src) else shutil.copy2)(src, dst)
# client offer pages (14 Dec 2026): source/tools/offers/*.html -> /o/<name> (kept across refreshes)
_od = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'offers')
if os.path.isdir(_od):
    os.makedirs(repo + 'public/o', exist_ok=True)
    for _n in os.listdir(_od):
        if _n.endswith('.html'): shutil.copy2(os.path.join(_od, _n), repo + 'public/o/' + _n)
# ---- iCal feeds for Airbnb / Booking "import calendar" (dates only, no guest data). Rebuilt on every refresh.
# Per villa: /cal/<CAL_KEY>/<unit>.ics (busy nights). Per category: /cal/<CAL_KEY>/<cat>.ics (busy when no villa of it is free).
import json, datetime as _dt
CAL_KEY = 'lt7q4m'  # fixed: links pasted into Airbnb must never change
A = json.load(open(avail)); D = _dt.date
day = lambda s: D.fromisoformat(s[:10])
def ranges(days):
    out = [];
    for d in sorted(days):
        if out and d == out[-1][1]: out[-1][1] = d + _dt.timedelta(1)
        else: out.append([d, d + _dt.timedelta(1)])
    return out
def ics(name, rr):
    stamp = _dt.datetime.now(_dt.timezone.utc).strftime('%Y%m%dT%H%M%SZ')
    L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Layantara//Availability//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Layantara ' + name]
    for a, b in rr:
        L += ['BEGIN:VEVENT', 'UID:%s-%s-%s@layantara' % (name, a.isoformat(), b.isoformat()), 'DTSTAMP:' + stamp,
              'DTSTART;VALUE=DATE:' + a.strftime('%Y%m%d'), 'DTEND;VALUE=DATE:' + b.strftime('%Y%m%d'), 'SUMMARY:Not available', 'END:VEVENT']
    L.append('END:VCALENDAR'); return '\r\n'.join(L) + '\r\n'
busy = {}
for u, arr in (A.get('booked') or {}).items():
    s0 = busy.setdefault(u, set())
    for x in arr:
        d = day(x[0])
        while d < day(x[1]): s0.add(d); d += _dt.timedelta(1)
cdir = repo + 'public/cal/' + CAL_KEY + '/'; os.makedirs(cdir, exist_ok=True); feeds = []
for cat, units in (A.get('units') or {}).items():
    for u in units:
        w(cdir + u + '.ics', ics(u, ranges(busy.get(u, set())))); feeds.append(u)
    full = set.intersection(*[busy.get(u, set()) for u in units]) if units else set()
    w(cdir + cat + '.ics', ics(cat, ranges(full))); feeds.append(cat)
print('ical feeds:', len(feeds), '->', PUB + '/cal/' + CAL_KEY + '/<villa>.ics')
hdr_cal = '/cal/*\n  Content-Type: text/calendar; charset=utf-8\n  Cache-Control: max-age=900\n'
hdr = '/*\n  X-Robots-Tag: noindex, nofollow\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Content-Type-Options: nosniff\n'
w(repo + 'public/_headers', hdr + hdr_cal)
w(repo + 'public/robots.txt', 'User-agent: *\nDisallow: /\n')
shutil.rmtree(tmp)
print('cf build ok ->', PUB, DESK)
