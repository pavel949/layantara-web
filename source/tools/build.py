import sys,re,os
tools='/home/claude/work/tools/'; site=os.environ.get('SITE_OUT','/home/claude/work/site/')
avail=open(sys.argv[1]).read().strip(); offer_url=sys.argv[2] if len(sys.argv)>2 else ''
css=open(tools+'base.css').read()+open(tools+'extra.css').read()
core=open(tools+'core.js').read()
import os as _os
_rt=sys.argv[3] if len(sys.argv)>3 else tools+'rates.json'
if _os.path.exists(_rt):
    core=re.sub(r'/\*RATES\*/.*?/\*RATESEND\*/', lambda m:'/*RATES*/'+open(_rt).read().strip()+'/*RATESEND*/', core, flags=re.S)
else: print('WARNING: no rates.json, fallback prices in core.js')
fonts='<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Prata&family=Manrope:wght@400;500;600;700&family=Sarabun:wght@400;600;700&display=swap&subset=cyrillic">\n'
libs='<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>\n<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"></script>\n'
def fill(b):
    b=b.replace('/*CORE*/',core)
    b=re.sub(r'/\*AVAIL\*/.*?/\*END\*/', lambda m:'/*AVAIL*/'+avail+'/*END*/', b, flags=re.S)
    b=re.sub(r"/\*OFFERURL\*/.*?/\*OFFERURLEND\*/", lambda m:"/*OFFERURL*/"+repr(offer_url)+"/*OFFERURLEND*/", b)
    import json as _j, os as _o
    _f=_j.load(open(tools+'photo_folders.json')); _m=_j.load(open(tools+'photos_manifest.json')) if _o.path.exists(tools+'photos_manifest.json') else {}
    b=re.sub(r'/\*UFOLDER\*/.*?/\*UFOLDEREND\*/', lambda m:'/*UFOLDER*/'+_j.dumps(_j.load(open(tools+'link_folders.json')) if _o.path.exists(tools+'link_folders.json') else {k:_f[k] for k in _f if _m.get(k)})+'/*UFOLDEREND*/', b)
    # code comments about commissions, Net, margins and the price list never ship (partners and clients can open the page source)
    _k=r'(?:commission|\bNet\b|margin|markup|price list|floor)'
    b=re.sub(r'(?m)^[ \t]*//[^\n]*'+_k+r'[^\n]*\n', '', b, flags=re.I)
    b=re.sub(r'(?m)(?<=[;,{(\[])[ \t]+//[^\n`]*'+_k+r'[^\n`]*$', '', b, flags=re.I)
    # neutral names for the commission constants in the shipped code (the page source is public)
    for a,z in (('AGENT_COMM','K_A'),('LONG_COMM','K_L'),('LEASE_COMM','K_Y'),('AGENT_NET','K_N'),('AGENT_MK','K_M')): b=re.sub(r'\b'+a+r'\b', z, b)
    return b
body=fill(open(tools+'body.html').read())
for lang,fn,title in [('en','index.html','Layantara Villa Resort for partners'),('ru','ru.html','Layantara Villa Resort для партнёров'),('th','th.html','Layantara Villa Resort สำหรับพาร์ทเนอร์')]:
    b=body.replace("/*UIL*/'en'/*UILEND*/", "/*UIL*/'%s'/*UILEND*/"%lang)
    open(site+fn,'w').write('<title>%s</title>\n'%title+fonts+libs+'<style>'+css+'</style>\n'+b)
# internal sales desk: partner desk + internal.js/internal.css, never shipped to partners
intjs=open(tools+'internal.js').read()
_ai=os.path.join(os.path.dirname(os.path.abspath(sys.argv[1])), 'avail_int.json')
intjs=intjs.replace('/*AVINT*/{}/*AVINTEND*/', '/*AVINT*/'+(open(_ai).read() if os.path.exists(_ai) else '{}')+'/*AVINTEND*/'); intcss=open(tools+'internal.css').read()
tail="setLangSilently(UIL);\nrenderAll();"
assert body.count(tail)==1
sb=body.replace(tail, intjs+'\n'+tail).replace("/*UIL*/'en'/*UILEND*/", "/*UIL*/'ru'/*UILEND*/")
open(site+'sales.html','w').write('<title>Layantara · Sales desk</title>\n'+fonts+libs+'<style>'+css+intcss+'</style>\n'+sb)
ob=fill(open(tools+'offer_body.html').read())
open(site+'offer.html','w').write('<title>Layantara Villa Offer</title>\n'+fonts+'<style>'+css+'</style>\n'+ob)
# "New" agent desk (25 Nov 2026): one page, video hero, catalog, villa sheet. Own CSS inside new_body.html.
# Optional: if new_body.html is missing or fails, the pages above are already written and stay valid.
try:
    if os.path.exists(tools+'new_body.html'):
        nb=fill(open(tools+'new_body.html').read())
        for lang,fn in [('en','new.html'),('ru','new-ru.html'),('th','new-th.html')]:
            open(site+fn,'w').write('<title>Layantara · Agents</title>\n'+fonts+nb.replace("/*UIL*/'en'/*UILEND*/", "/*UIL*/'%s'/*UILEND*/"%lang))
        print('new agent desk built')
except Exception as e:
    print('WARNING: new agent desk skipped:', e)
print('built', bool(offer_url))
