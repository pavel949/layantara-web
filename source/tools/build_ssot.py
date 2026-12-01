"""Layantara SSOT import: Google Sheet 'reservations_improved'
(1bxxwjKAhcqel1i0AHsTk4cpXO9lhHU1wj5nehQ-w9Tg, xlsx export).
  Reservations tab -> availability (avail.json): unit code + dates only, no guest data.
  Price List tab   -> tariffs (rates.json): per category, plus per-unit overrides.
Usage: python3 build_ssot.py ri.xlsx avail.json rates.json"""
import sys, json, os, datetime as dt, collections, openpyxl
src, out_av, out_rt = sys.argv[1], sys.argv[2], sys.argv[3]
UNITS = {
 '2gr':['V1','V7'], '3gr':['V2','V3','V4','V5','V6'],
 '2sup':['A8','A9','A10','A11','A12','A13','A14','A15','A16','A17','A18','A19','B27','B28','B29'],
 '2gd':['B20','B21','B22','B24','B25','B26'], '3sup':['B23','GUY1','GUY2'],
 '3gd15':['G1','G2','G3','G4','G5'], '3gd67':['G6','G7'], '3gd8':['G8']}
ALIAS = {'AA':'A13','GUY 1':'GUY1','GUY 2':'GUY2'}
CAT = {u:c for c,us in UNITS.items() for u in us}
wb = openpyxl.load_workbook(src, data_only=True)
norm = lambda u: ALIAS.get(str(u).strip().upper(), str(u).strip().upper())
# ---- availability
today = dt.date.today(); book, unknown, n, stays = {}, set(), 0, []
_hdr = [str(c.value or '').strip().lower() for c in wb['Reservations'][2]]
_bcol = next((i for i, h in enumerate(_hdr) if h.startswith('booked on') or h.startswith('booking date') or 'วันที่จอง' in h or h.startswith('created')), None)
_seen_p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'booking_seen.json')
_first_run = not os.path.exists(_seen_p)
seen = json.load(open(_seen_p)) if not _first_run else {}
_num = lambda x: round(float(x)) if isinstance(x, (int, float)) else None
for r in wb['Reservations'].iter_rows(min_row=3, values_only=True):
    bid, ci, co, rooms, status = r[0], r[5], r[6], r[8], r[12]
    if not bid or not rooms or not isinstance(ci, dt.datetime) or not isinstance(co, dt.datetime): continue
    if str(status).strip().lower().startswith('cancel'): continue
    if co.date() <= today: continue
    for u in str(rooms).replace(';', ',').split(','):
        u = norm(u)
        if not u: continue
        if u not in CAT: unknown.add(u); continue
        book.setdefault(u, []).append([ci.date().isoformat(), co.date().isoformat(), 0 if str(status).strip().lower().startswith('confirm') else 1]); n += 1
        # Sales desk only (never published to partners/clients): booking id + channel, no guest data or revenue
        _id = str(bid).strip()
        if _id not in seen:  # first time this booking is in the sheet: Booked-on column, else Last Synced, else today
            bo = r[_bcol] if _bcol is not None and _bcol < len(r) else None
            ls = r[22] if len(r) > 22 else None
            # '<' = upper bound only (ledger baseline 13 Oct 2026 or a bulk calendar sync); plain date = first seen by the daily refresh (±1 day)
            lsd = ls.date() if isinstance(ls, dt.datetime) else None
            seen[_id] = (bo.date().isoformat() if isinstance(bo, dt.datetime) else bo.isoformat() if isinstance(bo, dt.date) else
                         ('<' if _first_run else '') + (min(lsd, today) if lsd else today).isoformat())
        bo = r[_bcol] if _bcol is not None and _bcol < len(r) else None
        stays.append({'id': _id, 'ch': str(r[1] or '').strip() or '—', 'u': u, 'ci': ci.date().isoformat(), 'co': co.date().isoformat(),
            'p': 0 if str(status).strip().lower().startswith('confirm') else 1, 'g': str(r[2] or '').strip(), 'nat': str(r[4] or '').strip(),
            'units': int(r[9]) if isinstance(r[9], (int, float)) and r[9] else 1, 'rev': _num(r[10]), 'paid': _num(r[14]), 'bal': _num(r[15]),
            'pay': str(r[13] or '').strip(), 'ad': _num(r[23]) if len(r) > 23 else None, 'kid': _num(r[24]) if len(r) > 24 else None,
            'rate': str(r[25] or '').strip() if len(r) > 25 else '', 'note': str(r[19] or '').strip(),
            'ct': str(r[16] or '').strip(), 'link': str(r[17] or '').strip() if str(r[17] or '').strip().startswith('http') else '', 'avg': _num(r[11]),
            'bf': str(r[26] or '').strip() if len(r) > 26 else '', 'diet': str(r[27] or '').strip() if len(r) > 27 else '',
            'bo': (bo.date().isoformat() if isinstance(bo, dt.datetime) else bo.isoformat() if isinstance(bo, dt.date) else seen[_id]), 'exact': isinstance(bo, (dt.date, dt.datetime))})
mb = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'manual_blocks.json')
if os.path.exists(mb):
    for u, a, b in json.load(open(mb)).get('blocks', []):
        if u in CAT and dt.date.fromisoformat(b) > today and [a, b] not in [x[:2] for x in book.get(u, [])]:
            book.setdefault(u, []).append([a, b, 0]); n += 1; stays.append({'id': 'manual', 'ch': 'Manual block', 'u': u, 'ci': a, 'co': b, 'p': 0})
for u in book: book[u].sort()
now = dt.datetime.now(dt.timezone(dt.timedelta(hours=7)))
json.dump({'asOf': now.strftime('%Y-%m-%dT%H:%M+07:00'), 'src': 'reservations_improved', 'units': UNITS, 'booked': book}, open(out_av, 'w'), separators=(',', ':'))
# internal sidecar for the Sales desk: booking source per stay (build.py injects it into sales.html only)
stays.sort(key=lambda x: (x['ci'], x['u']))
json.dump(seen, open(_seen_p, 'w'), indent=0, sort_keys=True)
json.dump({'asOf': now.strftime('%Y-%m-%dT%H:%M+07:00'), 'stays': stays}, open(os.path.join(os.path.dirname(os.path.abspath(out_av)), 'avail_int.json'), 'w'), separators=(',', ':'), ensure_ascii=False)
print('channels', dict(collections.Counter(x['ch'] for x in stays)), '| booked-on column:', _hdr[_bcol] if _bcol is not None else 'none (first-seen ledger)')
# ---- tariffs. Sheet columns: unit, daily cat, monthly cat, Green, Shoulder, High, EDC, Peak, M-low, M-shoulder, M-high, 12-month
# engine order: d = [green, shoulder, high, peak, festive(EDC)], m = [low, shoulder, high, 12-month per month]
unit_rates, missing, bad = {}, [], []
for r in wb['Price List'].iter_rows(min_row=4, values_only=True):
    if not r[0] or str(r[0]).strip().lower().startswith('unit code'): continue
    u = norm(r[0])
    if u not in CAT: bad.append(u); continue
    v = r[3:12]
    if any(not isinstance(x, (int, float)) or x <= 0 for x in v): bad.append(u + ' (empty or invalid price)'); continue
    g, s, h, edc, pk, ml, ms, mh, y = [int(round(x)) for x in v]
    unit_rates[u] = {'d': [g, s, h, pk, edc], 'm': [ml, ms, mh, y]}
cats, over = {}, {}
for c, us in UNITS.items():
    have = [unit_rates[u] for u in us if u in unit_rates]
    missing += [u for u in us if u not in unit_rates]
    if not have: sys.exit('no prices for category ' + c)
    key = collections.Counter(json.dumps(x) for x in have).most_common(1)[0][0]
    cats[c] = json.loads(key)
    for u in us:
        if u in unit_rates and json.dumps(unit_rates[u]) != key: over[u] = unit_rates[u]
json.dump({'asOf': now.strftime('%Y-%m-%dT%H:%M+07:00'), 'cat': cats, 'unit': over}, open(out_rt, 'w'), separators=(',', ':'))
print('stays', n, '| units booked', len(book), '| unknown room codes', sorted(unknown))
print('prices: categories', len(cats), '| unit overrides', sorted(over), '| units without price', missing, '| rejected rows', bad)
