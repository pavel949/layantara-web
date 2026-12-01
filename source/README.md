# Layantara desks: source

Source of everything under `public/` plus the private Sales desk. `public/` is built output; edit here, then build.

## What is here (`tools/`, flat, same layout as the build expects in `/home/claude/work/tools/`)

| File | What it is |
|---|---|
| `core.js` | Shared engine: villas, units, seasons, pricing, payment terms, offer-link codec. Used by every page. |
| `body.html` | Classic agent desk (`/agents`, `/agents-ru`, `/agents-th`). |
| `new_body.html` | New agent desk (`/agents-new`, `-ru`, `-th`): video hero, catalog, villa sheet, compare, full-screen photos. Own CSS inside. |
| `offer_body.html` | Client offer / catalog page (`/`, `/offer`). |
| `internal.js`, `internal.css` | Sales desk add-on (Pavel and Reyaa only): occupancy, booking sources, discounts, posts, request parser. Built into `sales.html` only. |
| `base.css`, `extra.css` | Shared styles for the classic desk, offer page and Sales desk. |
| `build.py` | Fills markers (`/*CORE*/`, `/*AVAIL*/`, `/*RATES*/`, `/*OFFERURL*/`, `/*UFOLDER*/`) and writes every page. Strips pricing comments and renames commission constants in shipped code. |
| `build_cf.py` | Wraps pages for this Cloudflare repo, writes `public/`, iCal feeds and headers. Never writes the Sales desk. |
| `build_ssot.py` | Reads the reservations sheet (xlsx): availability, tariffs, and the Sales desk sidecar `avail_int.json`. |
| `photo_plan.py`, `sync_unit_photos.py`, `decode.py` | Villa photo sync from Drive. |
| `link_folders.json`, `photo_folders.json` | Drive folders per villa (links and photo sources). |

## Build

```
python3 build_ssot.py ri.xlsx avail.json rates.json
python3 build.py avail.json https://layantara-web.pavel-aa0.workers.dev/ rates.json   # site/*.html incl. sales.html
python3 build_cf.py avail.json rates.json https://layantara-web.pavel-aa0.workers.dev  # public/
```

## Never in this repo

- Guest data: `avail_int.json`, built `sales.html`, the reservations xlsx, guest contact lists.
- Pipeline state: `booking_seen.json`, `manual_blocks.json`, `photos_manifest.json`, `rates.json`, `avail.json` (they live in the claude.ai project).
- Passwords, keys, tokens.

The live working copy of these sources is the claude.ai project "Layantara" (`claude/agent-desk-src/`); the daily refresh builds from there. Keep both in step when you change code.
