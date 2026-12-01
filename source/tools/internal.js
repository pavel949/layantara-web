// ===== INTERNAL SALES DESK (sales.html only; never built into partner pages) =====
// Our own sales (direct client, our posts, our client links): floor = price list (Google Sheet), public = Net + 30%,
// our discount comes off the public price, never below Net. Engine share code: -(5 + d).
// Partner quote: partners sell at the public price, which includes their 10% commission (agent Net = public × 0.9), 17 Oct 2026.
const SELLERS = {pavel:{n:'Pavel', p:'+66 95 424 3332'}, rea:{n:'Reyaa', p:'+66 96 165 9119'}, sales:{n:'Layantara Sales', p:'+66 87 282 8118'}};
const CO_NAME = 'Layantara Villa Resort';
const PRICE_SHEET = 'https://docs.google.com/spreadsheets/d/1bxxwjKAhcqel1i0AHsTk4cpXO9lhHU1wj5nehQ-w9Tg/edit'; // the one place prices are edited (SSOT)
const MAPS_RESORT = 'https://maps.app.goo.gl/pi7fJYrRNxS89kuu9'; // the resort's Google Maps listing: our own posts and direct offers
const DESKS = {en:'https://layantara-web.pavel-aa0.workers.dev/agents', ru:'https://layantara-web.pavel-aa0.workers.dev/agents-ru', th:'https://layantara-web.pavel-aa0.workers.dev/agents-th'};
// Reyaa (Thai/English) is added to every Layantara post and direct offer unless she is already the seller
const reyaaLine = (T, s) => s===SELLERS.rea ? '' : `📲 ${T('Thai / English','Тайский / английский','ภาษาไทย / อังกฤษ')}: WhatsApp ${SELLERS.rea.p} (${T('Reyaa','Рейя','เรยา')})`;
const IS = {aud:'direct', seller:'pavel', disc:0, ovr:false, partner:{n:'',co:'',p:'',tg:''}};
try{ Object.assign(IS, JSON.parse(localStorage.getItem('lt-int')||'{}')); }catch(e){}
const saveIS = () => { try{ localStorage.setItem('lt-int', JSON.stringify(IS)); }catch(e){} };
const TI = (en, ru, th) => UIL==='ru' ? ru : UIL==='th' ? th : en;
const pct = d => (Math.round(d*10)/10).toLocaleString('en-US') + '%';
// our discount off the public price (Net + 30%), %; 'net' = down to Net (the price list), never lower
const MAXD = Math.round((1 - 1/OWN_PUBLIC)*1000)/10; // 23.1%
const discEff = () => IS.disc==='net' || IS.disc==='rec' ? 'net' : Math.max(0, Math.min(+IS.disc || 0, MAXD));
const discFrac = () => { const d = discEff(); return d==='net' ? 1 : d/100; };
const shareNow = () => IS.aud==='partner' ? 0 : -500 - Math.round(discFrac()*1000)/10;
window.__direct = () => IS.aud==='direct';

const panel = document.createElement('div');
panel.className = 'field full int-panel';
{ const w = document.createElement('div'); w.className = 'card int-top'; w.id = 'intTop'; w.appendChild(panel); $('#srForm').after(w); }
function panelHTML(){
  const chips = [[0, TI('Public','Публичная','ราคาสาธารณะ')],[5],[10],[15],[20],['net', TI('Net (floor)','Net (минимум)','ราคาตามตาราง (ขั้นต่ำ)')]];
  const ra = RATES && RATES.asOf ? new Date(RATES.asOf).toLocaleString(loc(UIL), {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit', timeZone:'Asia/Bangkok'}) : '—';
  return `<div class="int-tag">${TI('Internal · Pavel and Reyaa only','Внутреннее · только Павел и Рейя','ภายใน · เฉพาะพาเวลและเรยา')}</div>
  <div class="int-rates">${TI('Prices: Price List tab of the reservations sheet, loaded','Цены: вкладка Price List таблицы бронирований, загружены','ราคา: แท็บ Price List ในชีตการจอง โหลดเมื่อ')} ${ra} · <a href="${PRICE_SHEET}" target="_blank" rel="noopener">${TI('Edit prices in the sheet ↗','Изменить цены в таблице ↗','แก้ราคาในชีต ↗')}</a> <span class="note">${TI('Changes reach every page at the next morning refresh (07:00).','Изменения попадают на все страницы при утреннем обновлении (07:00).','การเปลี่ยนแปลงจะขึ้นทุกหน้าในการอัปเดตเช้า (07:00)')}</span></div>
  <div class="int-row"><span class="lbl">${TI('Offer for','Предложение для','ข้อเสนอสำหรับ')}</span>
    <div class="seg" role="group">${[['direct',TI('Direct client','Прямой клиент','ลูกค้าตรง')],['partner',TI('Partner / agent','Партнёр / агент','พาร์ทเนอร์ / เอเจนต์')]].map(([k,l])=>`<button type="button" data-aud="${k}" aria-pressed="${IS.aud===k}">${l}</button>`).join('')}</div></div>
  <div class="int-row"><span class="lbl">${TI('Seller','Продавец','ผู้ขาย')}</span>
    <div class="seg" role="group">${Object.keys(SELLERS).map(k=>`<button type="button" data-seller="${k}" aria-pressed="${IS.seller===k}">${k==='sales'?TI('Sales line','Отдел продаж','ฝ่ายขาย'):SELLERS[k].n==='Reyaa'?TI('Reyaa','Рейя','เรยา'):TI('Pavel','Павел','พาเวล')}</button>`).join('')}</div></div>
  ${IS.aud==='direct' ? `<div class="int-row"><span class="lbl">${TI('Our discount off the public price (Net + 30%)','Наша скидка от публичной цены (Net + 30%)','ส่วนลดของเราจากราคาสาธารณะ (ราคาตามตาราง + 30%)')}</span>
    <div class="alts">${chips.map(([d,l,ov])=>{ const lock = ov && !IS.ovr, on = String(discEff())===String(d); return `<button type="button" class="btn small" data-disc="${d}" aria-pressed="${on}" ${lock?'disabled':''}>${typeof d==='string' ? l : (l ? `${pct(d)} ${l}` : pct(d))}</button>`; }).join('')}</div>
    <div class="int-inline"><input type="number" id="intDisc" min="0" max="23" step="0.5" value="${typeof discEff()==='string' ? '' : discEff()}" aria-label="%"><span>%</span></div></div>`
  : `<p class="note">${TI("Partner quote: the partner sells at our public price, which includes their 10% commission. Fill in the partner's details below: they appear on the client link and PDF. The message to the partner is under “Send the offer”.",
      'Предложение для партнёра: партнёр продаёт по нашей публичной цене, в ней его комиссия 10%. Заполните ниже данные партнёра: они появятся в ссылке и PDF для клиента. Сообщение партнёру — в блоке «Отправить предложение».',
      'ข้อเสนอสำหรับพาร์ทเนอร์: พาร์ทเนอร์ขายในราคาสาธารณะซึ่งรวมค่าคอม 10% แล้ว กรอกข้อมูลพาร์ทเนอร์ด้านล่าง')}</p>`}`;
}
function fillContacts(){
  const s = SELLERS[IS.seller] || SELLERS.pavel;
  if(IS.aud==='direct'){ $('#agName').value = s.n; $('#agCo').value = CO_NAME; $('#agPh').value = s.p; $('#agTg').value = ''; }
  else { const p = IS.partner; $('#agName').value = p.n; $('#agCo').value = p.co; $('#agPh').value = p.p; $('#agTg').value = p.tg; }
  ['agName','agCo','agPh','agTg'].forEach(id => $('#'+id).readOnly = IS.aud==='direct');
}
function syncShare(){ const s = shareNow(); $('#share').value = s; BASKET.forEach(x => x.s = s/100); }
function intApply(){ panel.innerHTML = panelHTML(); syncShare(); }
['agName','agCo','agPh','agTg'].forEach(id => $('#'+id).addEventListener('input', () => { if(IS.aud==='partner'){ IS.partner = {n:$('#agName').value, co:$('#agCo').value, p:$('#agPh').value, tg:$('#agTg').value}; saveIS(); } }));
panel.addEventListener('click', e => {
  const a = e.target.closest('[data-aud]'), s = e.target.closest('[data-seller]'), d = e.target.closest('[data-disc]');
  if(a){ IS.aud = a.dataset.aud; fillContacts(); }
  else if(s){ IS.seller = s.dataset.seller; if(IS.aud==='direct') fillContacts(); }
  else if(d){ IS.disc = isNaN(+d.dataset.disc) ? d.dataset.disc : +d.dataset.disc; }
  else return;
  saveIS(); intApply(); applyLabels(); update(); if(window.__sr) renderSearch();
});
panel.addEventListener('change', e => {
  if(e.target.id==='intOvr'){ IS.ovr = e.target.checked; }
  else if(e.target.id==='intDisc'){ IS.disc = Math.max(0, +e.target.value || 0); }
  else return;
  saveIS(); intApply(); update(); if(window.__sr) renderSearch();
});
$('#share').min = -700; $('#share').step = 0.1;

function applyLabels(){
  const y = $('[data-i="lYou"]'); if(y) y.textContent = IS.aud==='direct'
    ? TI('Contact on the offer · Layantara (set by the seller above)','Контакт в предложении · Layantara (по продавцу выше)','ผู้ติดต่อในข้อเสนอ · Layantara (ตามผู้ขายด้านบน)')
    : TI("Partner's details · shown to their client",'Данные партнёра · увидит его клиент','ข้อมูลพาร์ทเนอร์ · แสดงให้ลูกค้าของพาร์ทเนอร์เห็น');
  const b = $('.brand small'); if(b) b.textContent = TI('VILLA RESORT · SALES DESK','VILLA RESORT · ОТДЕЛ ПРОДАЖ','VILLA RESORT · ฝ่ายขาย');
  document.title = TI('Layantara · Sales desk','Layantara · Отдел продаж','Layantara · ฝ่ายขาย');
  const he = $('[data-i="heroEyebrow"]'); if(he) he.textContent = TI('Sales desk · prices and offers','Отдел продаж · цены и предложения','ฝ่ายขาย · ราคาและข้อเสนอ');
  const hs = $('[data-i="heroSub"]'); if(hs) hs.textContent = TI('Price any stay, give a direct client a discount or prepare a partner quote, and send the offer in English, Russian or Thai.','Рассчитайте любое проживание, дайте скидку прямому клиенту или подготовьте предложение для партнёра и отправьте его на русском, английском или тайском.','คำนวณราคาการเข้าพัก ให้ส่วนลดลูกค้าตรง หรือเตรียมข้อเสนอสำหรับพาร์ทเนอร์ แล้วส่งเป็นภาษาไทย อังกฤษ หรือรัสเซีย');
}
const _applyStatic = applyStatic;
applyStatic = function(){ _applyStatic(); applyLabels(); intApply(); };

const _renderResult = renderResult;
renderResult = function(){
  _renderResult(); const r = Q; if(!r || r.err) return;
  const off = r.public ? Math.max(0, (1 - r.price/r.public)*100) : 0, own = !!r.own;
  const row = (l, v, cls) => `<div class="${cls||''}"><span>${l}</span><b class="num">THB ${fmt(v)}</b></div>`;
  $('#result').insertAdjacentHTML('beforeend', `<div class="int-box">
    <div class="hd">${TI('Internal price ladder','Внутренняя лестница цен','ลำดับราคาภายใน')}</div>
    ${row(TI('Public (Net + 30%) · price for clients and agents','Публичная (Net + 30%) · цена для клиентов и агентов','ราคาสาธารณะ (ราคาตามตาราง + 30%) · ขั้นต่ำในช่องทางเปิด'), r.public)}
    ${r.kind==='lease' ? row(TI('Via an agent we receive (12 months: commission = 1 month)','Через агента получаем (12 мес.: комиссия = 1 месяц аренды)','เน็ตเอเจนต์ (12 เดือน: ค่าคอม = 1 เดือน)'), r.net)
      : row(TI('Via an agent we receive (public − 10% agent commission)','Через агента получаем (публичная − 10% комиссии агента)','ผ่านเอเจนต์เราได้รับ (ราคาสาธารณะ − ค่าคอม 10%)'), r.net)}
    ${row(TI('Net (Price List in the sheet) · our floor','Net (прайс из таблицы) · наш минимум','ราคาตามตาราง · ขั้นต่ำของเรา'), r.list)}
    ${row(own ? TI(`This offer · −${pct(off)} vs public`,`Это предложение · −${pct(off)} от публичной`,`ข้อเสนอนี้ · −${pct(off)} จากราคาสาธารณะ`) : TI('Client price in this offer','Цена клиента в предложении','ราคาลูกค้าในข้อเสนอนี้'), r.price, 'big')}
    ${own ? row(TI('Above Net (ours)','Сверх Net (наш доход)','ส่วนเกินจากราคาตามตาราง (ของเรา)'), r.price - r.list, 'mg') : row(TI('Agent commission','Комиссия агента','กำไรพาร์ทเนอร์'), r.price - r.net, 'mg')}
    ${r.unitRate ? `<p class="note">${TI('This villa has its own price in the sheet.','У этой виллы своя цена в таблице.','วิลล่านี้มีราคาเฉพาะในตาราง')}</p>` : ''}
  </div>` + longCmpHTML(r));
};
// ---- long stays: compare 1–6 months and 12 months from the same check-in (Sales desk)
const addMonths = (t, n) => addMon(t, n); // same rule as the date picker: N calendar months, never under 30 nights a month (1 Feb + 3 mo = 2 May, 90 nights)
function longCmpHTML(r){
  if(!r || r.err || !r.v || isNaN(r.ci)) return '';
  const v = r.v, u = $('#unitSel') ? $('#unitSel').value : '', sh = +$('#share').value/100 || 0;
  const rows = [1,2,3,4,5,6].map(n => { const co = addMonths(r.ci, n), x = priceStay(v, r.ci, co, 'stay', sh, 0, u || undefined); return x.err ? null : {n, x, co}; }).filter(Boolean);
  const ls = priceStay(v, r.ci, NaN, 'lease', sh, 0, u || undefined); if(!ls.err) rows.push({n:12, x:ls, co:ls.co, lease:true});
  const disc = x => { const d = (x.adj||[]).filter(a => a.sub < 0 && /Long-stay|Length/.test(a.en)).reduce((t,a) => t - a.sub, 0); return d; };
  const tr = ({n, x, co, lease}) => { const per = lease ? x.monthly : Math.round(x.price / x.nights * 30), d = disc(x), comm = x.price - x.net;
    return `<tr data-lcmp="${n}" class="bk-row"><td><b>${lease ? TI('12 months (lease)','12 мес. (аренда на год)','12 เดือน (เช่ารายปี)') : n + ' ' + TI(n>1?'months':'month', plural(n,['месяц','месяца','месяцев']), 'เดือน')}</b><br><small class="note">${fshort(r.ci,UIL)} → ${fshort(co,UIL)}</small></td>
      <td class="num"><b>THB ${fmt(x.price)}</b></td><td class="num">THB ${fmt(per)}</td>
      <td class="num">${d > 0.5 ? '−' + fmt(Math.round(d)) : '—'}</td>
      <td class="num">THB ${fmt(Math.round(x.price - Math.max(comm,0)))}<br><small class="note">${TI('agent','агенту','เอเจนต์')} ${fmt(Math.round(comm))}</small></td></tr>`; };
  return `<div class="int-box lcmp"><div class="hd">${TI('Long stay · compare terms from this check-in','Длительная аренда · сравнение сроков с этой даты','พักระยะยาว · เทียบระยะเวลาจากวันเช็กอินนี้')} · ${esc(vTitle(r,UIL))}</div>
    <div class="tablewrap"><table class="src-t"><thead><tr><th>${TI('Term','Срок','ระยะเวลา')}</th><th>${TI('Client price','Цена клиенту','ราคาลูกค้า')}</th><th>${TI('Per month','В месяц','ต่อเดือน')}</th><th>${TI('Term discount','Скидка за срок','ส่วนลด')}</th><th>${TI('Ours after agent','Нам после агента','ของเราหลังหักเอเจนต์')}</th></tr></thead>
    <tbody>${rows.map(tr).join('')}</tbody></table></div>
    <p class="note">${TI('Rule: the monthly rate of each month you stay, minus a term discount: 3 months −5%, 4–5 months −7%, 6 months −10%; never below the 12-month rate. From 3 months: no peak surcharge, agent commission 10% of the client price, payment month by month. 12 months: commission = one month. Tap a row to price it.','Правило: месячный тариф каждого месяца проживания минус скидка за срок: 3 мес. −5%, 4–5 мес. −7%, 6 мес. −10%; не дешевле годового тарифа. От 3 месяцев: без надбавки за пик, комиссия агента 10% от цены клиента, оплата помесячно. 12 месяцев: комиссия = 1 месяц аренды. Нажмите строку, чтобы рассчитать.','กฎ: ราคารายเดือนของแต่ละเดือนที่เข้าพัก หักส่วนลดตามระยะเวลา 3 เดือน −5% 4–5 เดือน −7% 6 เดือน −10% ไม่ต่ำกว่าราคาเช่า 12 เดือน แตะแถวเพื่อคำนวณ')}</p></div>`;
}
document.addEventListener('click', e => { const t = e.target.closest('[data-lcmp]'); if(!t || !Q || Q.err) return; const n = +t.dataset.lcmp;
  if(n === 12){ if(mode !== 'lease') $$('[data-mode]')[1].click(); }
  else { if(mode === 'lease') $$('[data-mode]')[0].click(); $('#outDate').value = isoD(addMonths(Q.ci, n)); $('#outDate').dispatchEvent(new Event('input', {bubbles:true})); update(); }
  $('#calculator').scrollIntoView(); });
// month buttons now live in the date picker itself (all desks), 17 Oct 2026

// message to the partner (partner mode)
const pbox = document.createElement('div');
pbox.className = 'card int-pbox'; pbox.hidden = true;
$('#offer .wrap').appendChild(pbox);
function partnerText(L){
  const rs = priced(); if(!rs.length) return '';
  const T = (en,ru,th) => L==='ru' ? ru : L==='th' ? th : en, s = SELLERS[IS.seller] || SELLERS.pavel;
  const nm = $('#agName').value.trim(), url = offerLink(L), out = [];
  out.push(nm ? T(`Hello ${nm},`, `${nm}, здравствуйте!`, `สวัสดีคุณ ${nm}`) : T('Hello,', 'Здравствуйте!', 'สวัสดีครับ/ค่ะ'));
  out.push(T(`here is offer *${OFFER_NO}* for your client at Layantara Villa Resort, Phuket.`, `предложение *${OFFER_NO}* для вашего клиента: Layantara Villa Resort, Пхукет.`, `ข้อเสนอ *${OFFER_NO}* สำหรับลูกค้าของคุณ ที่ Layantara Villa Resort ภูเก็ต`));
  rs.forEach((r,i) => {
    out.push(''); out.push(`${rs.length>1?`${i+1}. `:''}🏡 ${optLabel(r, L)}`);
    out.push(`• ${T('Client price (public, incl. VAT)','Цена для клиента (публичная, с НДС)','ราคาลูกค้า (ราคาสาธารณะ รวม VAT)')}: *THB ${fmt(r.price)}*`);
  });
  out.push('');
  if(url){ out.push(T('Ready client page with your contacts:','Готовая страница для клиента с вашими контактами:','หน้าข้อเสนอพร้อมข้อมูลติดต่อของคุณสำหรับส่งลูกค้า (ไม่แสดงราคาเน็ต):')); out.push(url); out.push(''); }
  out.push(T('Partner desk (availability, rates, offers):','Кабинет партнёра (наличие, цены, предложения):','ระบบพาร์ทเนอร์ (สถานะว่าง ราคา ข้อเสนอ):')); out.push(DESKS[L] || DESKS.en);
  out.push('');
  out.push(T(`Prices include 7% VAT. Valid until ${fdate(parse($('#validTo').value),'en')}. Availability is confirmed at booking.`, `Цены с НДС 7%. Действует до ${fdate(parse($('#validTo').value),'ru').replace(/\.$/,'')}. Наличие подтверждается при бронировании.`, `ราคารวม VAT 7% ใช้ได้ถึง ${fdate(parse($('#validTo').value),'th')} สถานะว่างยืนยันเมื่อทำการจอง`));
  out.push(`— ${s.n}, ${CO_NAME}, ${s.p}`);
  return out.join('\n');
}
function renderPBox(){
  pbox.hidden = IS.aud!=='partner'; if(pbox.hidden) return;
  const L = lang, txt = partnerText(L), ph = ($('#agPh').value||'').replace(/\D/g,'');
  pbox.innerHTML = `<div class="int-tag">${TI('Internal · message to the partner','Внутреннее · сообщение партнёру','ภายใน · ข้อความถึงพาร์ทเนอร์')}</div>
    <p class="note">${TI(`Language: ${L.toUpperCase()} (the offer language above). Public price only; the partner's commission is set in their agreement.`,`Язык: ${L.toUpperCase()} (язык предложения выше). Только публичная цена; комиссия партнёра — по договору.`,`ภาษา: ${L.toUpperCase()} (ตามภาษาข้อเสนอด้านบน) มีราคาเน็ตและค่าคอมมิชชั่น ส่งให้พาร์ทเนอร์เท่านั้น ห้ามส่งให้ลูกค้า`)}</p>
    <textarea readonly rows="14" id="intPText"></textarea>
    <div class="sharebtns"><button class="btn primary" type="button" id="intPCopy">${TI('Copy','Скопировать','คัดลอก')}</button>${txt ? `<a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${ph}?text=${encodeURIComponent(txt)}">WhatsApp${ph?' '+esc($('#agPh').value):''}</a>` : ''}</div>`;
  $('#intPText').value = txt;
  $('#intPCopy').addEventListener('click', () => copy(txt));
}
const _renderOffer = renderOffer;
renderOffer = function(){ syncShare(); _renderOffer(); renderPBox(); };
fillContacts();

// ---------- our own client links: catalog page priced on our channel (public = Net + 30%, our discount) ----------
const ownShare = () => (-500 - Math.round(discFrac()*1000)/10) / 100;
const _catalogLink = catalogLink;
catalogLink = function(L){ const u = _catalogLink(L); if(IS.aud!=='direct' || !u) return u;
  const o = decodeOffer(u.split('#')[1]); if(!o) return u; o.inc = (o.inc||'') + 'o' + Math.round(discFrac()*1000); return OFFER_URL + '#' + encodeOffer(o); };

// ---------- occupancy and villa calendar (internal) ----------
const occSec = document.createElement('section'); occSec.className = 'block'; occSec.id = 'occ';
$('#search').before(occSec);
const PEND = {}; Object.entries(AVAIL.booked || {}).forEach(([u, arr]) => arr.forEach(([a, b, p]) => { if(p) for(let x = parse(a); x < parse(b); x += DAY) (PEND[u] = PEND[u] || new Set()).add(x); }));
const ALLU = VILLAS.flatMap(v => unitsOf(v.id).map(u => ({u, c:v.id})));
// ---- booking source (Reservations Improved → Channel). Sales desk only; build.py injects it, partner pages never get it.
const AVINT = /*AVINT*/{}/*AVINTEND*/;
function chInfo(raw){ const s = String(raw||'').toLowerCase().trim();
  const ota = (k, n) => ({k, n, g:'ota'});
  if(/booking\.?com/.test(s)) return ota('BK','Booking.com'); if(/expedia/.test(s)) return ota('EX','Expedia'); if(/trip\.?com|ctrip/.test(s)) return ota('TR','Trip.com');
  if(/agoda/.test(s)) return ota('AG','Agoda'); if(/airbnb/.test(s)) return ota('AB','Airbnb'); if(/hotels\.?com/.test(s)) return ota('HC','Hotels.com');
  if(/direct|website|сайт|прям/.test(s)) return {k:'D', n:'Direct', g:'dir'}; if(/walk/.test(s)) return {k:'W', n:'Walk-in', g:'dir'};
  if(/manual/.test(s)) return {k:'M', n:TI('Manual block','Ручная блокировка','บล็อกด้วยมือ'), g:'man'};
  if(/owner|владел/.test(s)) return {k:'O', n:raw, g:'man'};
  if(!s || s==='—') return {k:'?', n:TI('No channel in sheet','Канал не указан','ไม่ระบุช่องทาง'), g:'unk'};
  const nm = String(raw).replace(/^agent\s*\/\s*/i,'').trim() || 'Agent';
  return {k:(nm.replace(/[^A-Za-zА-Яа-я]/g,'').slice(0,2) || 'Ag'), n: /^agent$/i.test(String(raw).trim()) ? TI('Agent','Агент','เอเจนต์') : (/^agent/i.test(raw) ? TI('Agent: ','Агент: ','เอเจนต์: ') + nm : nm), g:'agt'}; }
const GRP = {ota:TI('OTA','OTA','OTA'), dir:TI('Direct','Прямые','จองตรง'), agt:TI('Agents and partners','Агенты и партнёры','เอเจนต์และพาร์ทเนอร์'), man:TI('Blocks','Блокировки','บล็อก'), unk:TI('Unknown','Не указан','ไม่ระบุ')};
const STAYS = (AVINT.stays || []).map(o => Array.isArray(o) ? {id:o[0], ch:o[1], u:o[2], ci:o[3], co:o[4], p:o[5]} : o).map(o => Object.assign({}, o, {a:parse(o.ci), b:parse(o.co), c:chInfo(o.ch)}));
const SRC = {}; STAYS.forEach((st, i) => { for(let x = st.a; x < st.b; x += DAY) (SRC[st.u] = SRC[st.u] || {})[x] = i; });
const stayAt = (u, x) => SRC[u] && SRC[u][x] !== undefined ? STAYS[SRC[u][x]] : null;
const thb = n => n == null ? '—' : 'THB ' + fmt(n);
const boTxt = st => { const v = st.bo || ''; if(!v) return '—'; const up = v[0]==='<', d = parse(up ? v.slice(1) : v); return isNaN(d) ? '—' : (up ? '≤ ' : '') + fshort(d, UIL); };
const boTitle = st => (st.bo||'')[0]==='<' ? TI('Not later than this date (the sheet has no booking-date column; the log starts on 13 Oct 2026)','Не позднее этой даты (в таблице нет колонки с датой брони; журнал ведётся с 13 окт. 2026)','ไม่ช้ากว่าวันนี้') : st.exact ? TI('Booked-on column of the sheet','Колонка даты брони в таблице','คอลัมน์วันที่จอง') : TI('First seen in the sheet by the daily refresh','Появилась в таблице (по ежедневному обновлению)','พบครั้งแรกในตาราง');
const guestTxt = st => [st.g || '—', [st.ad ? st.ad + TI(' ad.',' взр.',' ผู้ใหญ่') : '', st.kid ? st.kid + TI(' ch.',' дет.',' เด็ก') : ''].filter(Boolean).join(' + '), st.nat].filter(Boolean).join(' · ');
const payTxt = st => st.id==='manual' ? '' : [st.pay, st.paid ? TI('paid ','оплачено ','ชำระแล้ว ') + fmt(st.paid) : '', st.bal ? TI('due ','остаток ','คงเหลือ ') + fmt(st.bal) : ''].filter(Boolean).join(' · ');
// one row per booking (a booking can hold several villas)
function bookings(list){ const m = new Map(); list.forEach(st => { const key = st.id + '|' + st.ci + '|' + st.co; const b = m.get(key); if(b) b.us.push(st.u); else m.set(key, Object.assign({}, st, {us:[st.u]})); }); return [...m.values()]; }
// ---- booking details: click a booked night (villa calendar, villa sheet) or an arrivals row
function stayDetail(st){
  if(!st) return;
  const nights = Math.round((st.b - st.a)/DAY), sib = STAYS.filter(x => x.id === st.id && x.ci === st.ci && x.co === st.co).map(x => x.u);
  const row = (k, v) => v || v === 0 ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '';
  const html = `<div class="sheet bk-sheet" data-bkx><div class="sheet-panel bk-panel" role="dialog" aria-modal="true">
    <div class="sh-top"><div><span class="eyebrow">${TI('Booking','Бронь','การจอง')} ${esc(st.id === 'manual' ? TI('manual block','ручная блокировка','บล็อกด้วยมือ') : st.id)}</span><h2>${esc(sib.join(', '))} · ${fshort(st.a,UIL)} → ${fshort(st.b,UIL)}</h2></div><button type="button" class="sh-x" data-bkx aria-label="${TI('Close','Закрыть','ปิด')}">×</button></div>
    <div class="bk-body">
      <div class="bk-src"><span class="src-chip g-${st.c.g}">${esc(st.c.k)}</span> <b>${esc(st.c.n)}</b> <span class="note">${GRP[st.c.g]}</span>${st.p ? ` <span class="badge warn">${TI('pending','ожидает','รอยืนยัน')}</span>` : ` <span class="badge ok">${TI('confirmed','подтверждена','ยืนยันแล้ว')}</span>`}</div>
      <dl class="bk-dl">
        ${row(TI('Guest','Гость','ผู้เข้าพัก'), esc(st.g || '—'))}
        ${row(TI('Guests','Гостей','จำนวนแขก'), [st.ad ? st.ad + TI(' adults',' взр.',' ผู้ใหญ่') : '', st.kid ? st.kid + TI(' children',' дет.',' เด็ก') : ''].filter(Boolean).join(' + '))}
        ${row(TI('Nationality','Национальность','สัญชาติ'), esc(st.nat))}
        ${row(TI('Contact','Контакт','ติดต่อ'), esc(st.ct))}
        ${row(TI('Stay','Проживание','การเข้าพัก'), `${fdate(st.a,UIL)} → ${fdate(st.b,UIL)} · ${nightsW(nights,UIL)}`)}
        ${row(TI('Villas in this booking','Виллы в брони','วิลล่าในการจองนี้'), sib.length > 1 ? esc(sib.join(', ')) : '')}
        ${row(TI('Rate type','Тип тарифа','ประเภทเรท'), esc(st.rate))}
        ${row(TI('Amount','Сумма','ยอดรวม'), st.rev != null ? `<b>${thb(st.rev)}</b>${st.avg ? ` <span class="note">· ${thb(st.avg)} ${TI('/ night','/ ночь','/ คืน')}</span>` : ''}` : '')}
        ${row(TI('Payment','Оплата','การชำระ'), esc(st.pay))}
        ${row(TI('Paid','Оплачено','ชำระแล้ว'), st.paid != null ? thb(st.paid) : '')}
        ${row(TI('Balance','Остаток','คงเหลือ'), st.bal != null ? `<b>${thb(st.bal)}</b>` : '')}
        ${row(TI('Breakfast','Завтрак','อาหารเช้า'), esc(st.bf))}
        ${row(TI('Dietary / allergy','Питание / аллергии','อาหาร / แพ้อาหาร'), esc(st.diet))}
        ${row(TI('Notes','Заметки','หมายเหตุ'), esc(st.note))}
        ${row(TI('Booked','Добавлена','จองเมื่อ'), `<span title="${esc(boTitle(st))}">${boTxt(st)}</span>`)}
      </dl>
      <div class="sharebtns">${st.link ? `<a class="btn small ext" href="${esc(st.link)}" target="_blank" rel="noopener">${TI('Booking link','Ссылка на бронь','ลิงก์การจอง')}</a>` : ''}
        <button type="button" class="btn small" data-bkcopy="${esc(st.id)}">${TI('Copy summary','Скопировать сводку','คัดลอกสรุป')}</button></div>
      <p class="note">${TI('From the Reservations tab of Reservations Improved; change it there.','Из вкладки Reservations таблицы Reservations Improved; изменения вносите там.','จากแท็บ Reservations ของ Reservations Improved แก้ไขที่นั่น')}</p>
    </div></div></div>`;
  closeStay(); document.body.insertAdjacentHTML('beforeend', html);
  const el = document.querySelector('.bk-sheet'); el._st = st;
}
function closeStay(){ document.querySelectorAll('.bk-sheet').forEach(x => x.remove()); }
document.addEventListener('click', e => {
  if(e.target.closest('[data-bkcopy]')){ const st = document.querySelector('.bk-sheet')._st;
    const t = [`${st.id} · ${st.c.n}${st.p ? ' (pending)' : ''}`, `${st.u} · ${fshort(st.a,UIL)} → ${fshort(st.b,UIL)} (${nightsW(Math.round((st.b-st.a)/DAY),UIL)})`, st.g ? `${st.g}${st.ad ? ' · ' + st.ad + TI(' ad.',' взр.',' ad.') : ''}${st.kid ? ' + ' + st.kid + TI(' ch.',' дет.',' ch.') : ''}` : '', st.rev != null ? `${thb(st.rev)} · ${st.pay || ''}${st.bal ? ' · ' + TI('due ','остаток ','due ') + fmt(st.bal) : ''}` : '', st.note || ''].filter(Boolean).join('\n');
    try { navigator.clipboard.writeText(t).then(() => toast(TI('Copied','Скопировано','คัดลอกแล้ว'))); } catch(_){} return; }
  const x = e.target.closest('[data-bkx]'); if(x && (x.classList.contains('sh-x') || e.target === x)){ closeStay(); return; }
  const sp = e.target.closest('[data-bk]'); if(sp){ const [u, xs] = sp.dataset.bk.split('|'); const st = stayAt(u, +xs); if(st){ e.preventDefault(); e.stopPropagation(); stayDetail(st); } return; }
  const tr = e.target.closest('[data-stay]'); if(tr){ const [u, ci] = tr.dataset.stay.split('|'); stayDetail(STAYS.find(s => s.u === u && s.ci === ci)); }
}, true);
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeStay(); });
function srcHTML(){
  if(!STAYS.length) return '';
  const A = TODAY, B = TODAY + 90*DAY, rows = {};
  STAYS.forEach(st => { const n = Math.max(0, Math.round((Math.min(st.b, B) - Math.max(st.a, A))/DAY)); if(!n) return;
    const r = rows[st.c.n] = rows[st.c.n] || {c:st.c, nights:0, ids:new Set(), rev:0}; r.nights += n; r.ids.add(st.id + st.ci);
    const all = Math.max(1, Math.round((st.b - st.a)/DAY)); if(st.rev) r.rev += st.rev / (st.units || 1) * n / all; });
  const list = Object.values(rows).sort((x,y) => y.nights - x.nights), tot = list.reduce((t,r) => t + r.nights, 0) || 1, totRev = list.reduce((t,r) => t + r.rev, 0) || 1;
  const grp = {}; list.forEach(r => grp[r.c.g] = (grp[r.c.g]||0) + r.nights);
  const chip = c => `<span class="src-chip g-${c.g}">${esc(c.k)}</span>`;
  const bk = bookings(STAYS.filter(st => st.id !== 'manual'));
  const arr = bk.filter(st => st.a >= TODAY && st.a < TODAY + 30*DAY).sort((x,y) => x.a - y.a || x.u.localeCompare(y.u));
  const recent = bk.filter(st => st.bo && st.bo[0] !== '<' && parse(st.bo) >= TODAY - 14*DAY).sort((x,y) => parse(y.bo) - parse(x.bo));
  const row = st => `<tr class="bk-row" data-stay="${esc(st.u)}|${st.ci}" title="${TI('Open booking details','Открыть детали брони','เปิดรายละเอียดการจอง')}"><td>${fshort(st.a,UIL)}<br><small class="note">${nightsW(Math.round((st.b-st.a)/DAY),UIL)}</small></td><td><b>${esc(st.us.join(', '))}</b></td>
      <td>${esc(guestTxt(st))}${st.rate ? `<br><small class="note">${esc(st.rate)}</small>` : ''}${st.note ? `<br><small class="note">📝 ${esc(st.note)}</small>` : ''}</td>
      <td>${chip(st.c)} ${esc(st.c.n)}</td>
      <td class="num"><b>${thb(st.rev)}</b>${st.us.length > 1 ? `<br><small class="note">${TI('for','за','สำหรับ')} ${st.us.length} ${TI('villas','виллы','วิลล่า')}</small>` : ''}<br><small class="note">${esc(payTxt(st))}</small></td>
      <td title="${esc(boTitle(st))}">${boTxt(st)}</td><td>${esc(st.id)}${st.p ? `<br><span class="badge warn">${TI('pending','ожидает','รอยืนยัน')}</span>` : ''}</td></tr>`;
  const head = `<thead><tr><th>${TI('Check-in','Заезд','เช็กอิน')}</th><th>${TI('Villa','Вилла','วิลล่า')}</th><th>${TI('Guest','Гость','ผู้เข้าพัก')}</th><th>${TI('Source','Источник','ที่มา')}</th><th class="num">${TI('Amount · payment','Сумма · оплата','ยอด · การชำระ')}</th><th>${TI('Booked','Добавлена','จองเมื่อ')}</th><th>${TI('Booking','Бронь','การจอง')}</th></tr></thead>`;
  return `<div class="card" style="margin-top:14px"><h3>${TI('Where the bookings come from','Откуда брони','การจองมาจากไหน')} · ${TI('next 90 nights','ближайшие 90 ночей','90 คืนถัดไป')}</h3>
    <div class="src-bar">${Object.entries(grp).sort((a,b)=>b[1]-a[1]).map(([g,n]) => `<span class="g-${g}" style="flex:${n}" title="${GRP[g]} ${Math.round(n/tot*100)}%">${GRP[g]} ${Math.round(n/tot*100)}%</span>`).join('')}</div>
    <div class="tablewrap"><table class="src-t"><thead><tr><th>${TI('Channel','Канал','ช่องทาง')}</th><th>${TI('Bookings','Броней','การจอง')}</th><th>${TI('Villa-nights','Вилло-ночей','วิลล่า-คืน')}</th><th>${TI('Share','Доля','สัดส่วน')}</th><th>${TI('Revenue in these 90 nights','Выручка за эти 90 ночей','รายได้ใน 90 คืนนี้')}</th></tr></thead>
      <tbody>${list.map(r => `<tr><td>${chip(r.c)} ${esc(r.c.n)} <small class="note">${GRP[r.c.g]}</small></td><td class="num">${r.ids.size}</td><td class="num">${r.nights}</td><td class="num">${Math.round(r.nights/tot*100)}%</td><td class="num">${r.rev ? 'THB ' + fmt(Math.round(r.rev)) : '—'}</td></tr>`).join('')}
      <tr><td><b>${TI('Total','Итого','รวม')}</b></td><td></td><td class="num"><b>${tot}</b></td><td></td><td class="num"><b>THB ${fmt(Math.round(totRev))}</b></td></tr></tbody></table></div>
    <p class="note">${TI('Revenue is spread over the stay by nights; only the part inside the next 90 nights is counted.','Выручка распределена по ночам брони; учтена только часть, попадающая в ближайшие 90 ночей.','กระจายรายได้ตามจำนวนคืน นับเฉพาะส่วนที่อยู่ใน 90 คืนถัดไป')}</p>
    <h3 style="margin-top:16px">${TI('New bookings in the last 14 days','Новые брони за 14 дней','การจองใหม่ใน 14 วัน')} · ${recent.length}</h3>
    ${recent.length ? `<div class="tablewrap"><table class="src-t src-w">${head}<tbody>${recent.map(row).join('')}</tbody></table></div>` : `<p class="note">${TI('None yet. The log of new bookings starts on 13 Oct 2026: from now on each new booking shows the day it appeared in the sheet.','Пока нет. Журнал новых броней ведётся с 13 окт. 2026: дальше у каждой новой брони будет день, когда она появилась в таблице.','ยังไม่มี บันทึกเริ่ม 13 ต.ค. 2026')}</p>`}
    <h3 style="margin-top:16px">${TI('Arrivals in the next 30 days','Заезды в ближайшие 30 дней','เช็กอินใน 30 วันข้างหน้า')} · ${arr.length}</h3>
    ${arr.length ? `<div class="tablewrap"><table class="src-t src-w">${head}<tbody>${arr.map(row).join('')}</tbody></table></div>` : `<p class="note">${TI('No arrivals.','Заездов нет.','ไม่มีเช็กอิน')}</p>`}
    <p class="note">${TI('Source: the Reservations tab of Reservations Improved (Channel, Guest name, Revenue, Payment status, Amount paid, Balance). Booking IDs match the sheet. Passports are never shown. This data is in the Sales desk only.','Источник: вкладка Reservations таблицы Reservations Improved (Channel, Guest name, Revenue, Payment status, Amount paid, Balance). Номера броней совпадают с таблицей. Паспорта не показываются. Эти данные есть только в Sales desk.','ที่มา: แท็บ Reservations ของ Reservations Improved ไม่แสดงพาสปอร์ต ข้อมูลนี้อยู่ใน Sales desk เท่านั้น')}</p></div>`;
}
const isB = (u, x) => !!(BOOKED[u] && BOOKED[u].has(x));
function occPct(us, a, b){ let t = 0, n = 0; for(let x = a; x < b; x += DAY){ us.forEach(u => { n++; if(isB(u, x)) t++; }); } return n ? t/n*100 : 0; }
let occOff = 0, occSel = null;
function occHTML(){
  const all = ALLU.map(x => x.u), tonight = all.filter(u => isB(u, TODAY)).length;
  const k = (l, v, s) => `<div><span>${l}</span><b class="num">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  const t0 = new Date(TODAY), months = Array.from({length:6}, (_, i) => { const a = Date.UTC(t0.getUTCFullYear(), t0.getUTCMonth()+i, 1), b = Date.UTC(t0.getUTCFullYear(), t0.getUTCMonth()+i+1, 1); return [Math.max(a, TODAY), b, a]; });
  const cell = p => `<td class="num" style="background:color-mix(in srgb,var(--leaf) ${Math.round(p*0.6)}%,transparent)">${Math.round(p)}%</td>`;
  const mrow = (name, us) => `<tr><td class="v">${name}</td>${months.map(([a,b]) => cell(occPct(us, a, b))).join('')}</tr>`;
  const N = 45, start = TODAY + occOff*DAY, days = Array.from({length:N}, (_, i) => start + i*DAY);
  const head = days.map(x => { const d = new Date(x), w = d.getUTCDay(); return `<th class="${w===0||w===6?'we':''}" style="--sc:var(${DS[dailyIdx(x)].c})">${d.getUTCDate()===1 || x===start ? `<i>${d.toLocaleDateString(loc(UIL),{month:'short',timeZone:'UTC'})}</i>` : ''}${d.getUTCDate()}</th>`; }).join('');
  const rows = VILLAS.map(v => `<tr class="cat"><td colspan="${N+1}">${esc(v.name)} · ${TI('free tonight','свободно сегодня','ว่างคืนนี้')} ${unitsOf(v.id).filter(u => !isB(u, TODAY)).length}/${unitsOf(v.id).length}</td></tr>` +
    unitsOf(v.id).map(u => `<tr><td class="u">${u}</td>${days.map(x => { const b = isB(u, x), p = PEND[u] && PEND[u].has(x), sel = occSel && occSel.u===u && x===occSel.x;
      const st = b ? stayAt(u, x) : null, first = st && (x === st.a || x === start);
      const tip = `${u} · ${fshort(x,UIL)}` + (b ? ' · ' + (st ? `${st.c.n} · ${st.id}${st.g ? ' · ' + st.g : ''}${st.rev ? ' · ' + thb(st.rev) : ''} · ${fshort(st.a,UIL)}–${fshort(st.b,UIL)}${st.p ? ' · ' + TI('pending','ожидает','รอยืนยัน') : ''}` : TI('booked','занято','ไม่ว่าง')) : '');
      return `<td class="${b ? (p ? 'p' : 'b') : 'f'}${st ? ' g-' + st.c.g : ''}${sel ? ' s' : ''}" data-oc="${u}|${v.id}|${x}" title="${esc(tip)}">${first ? `<em>${esc(st.c.k)}</em>` : ''}</td>`; }).join('')}</tr>`).join('')).join('');
  return `<div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">${TI('Internal · occupancy','Внутреннее · заполняемость','ภายใน · อัตราการเข้าพัก')}</span>
      <h2>${TI('Resort occupancy and villa calendar','Заполняемость комплекса и календарь вилл','อัตราการเข้าพักและปฏิทินวิลล่า')}</h2>
      <p class="lede">${TI('From the Reservations Improved sheet','Из таблицы Reservations Improved','จากตาราง Reservations Improved')} · ${asOfText(UIL)}. ${TI('Confirmed and pending bookings count as booked.','Подтверждённые и ожидающие брони считаются занятыми.','การจองที่ยืนยันและรอยืนยันนับเป็นไม่ว่าง')}</p></div></div>
    <div class="occ-k">${k(TI('Booked tonight','Занято сегодня','ไม่ว่างคืนนี้'), `${tonight} / ${all.length}`, `${Math.round(tonight/all.length*100)}%`)}${k(TI('Next 7 nights','Ближайшие 7 ночей','7 คืนถัดไป'), Math.round(occPct(all, TODAY, TODAY+7*DAY)) + '%')}${k(TI('Next 30 nights','Ближайшие 30 ночей','30 คืนถัดไป'), Math.round(occPct(all, TODAY, TODAY+30*DAY)) + '%')}${k(TI('Next 90 nights','Ближайшие 90 ночей','90 คืนถัดไป'), Math.round(occPct(all, TODAY, TODAY+90*DAY)) + '%')}</div>
    <div class="card" style="margin-top:14px"><div class="tablewrap"><table class="occ-m"><thead><tr><th>${TI('Occupancy by month','Заполняемость по месяцам','อัตราการเข้าพักรายเดือน')}</th>${months.map(([,,a]) => `<th>${new Date(a).toLocaleDateString(loc(UIL),{month:'short',year:'2-digit',timeZone:'UTC'})}</th>`).join('')}</tr></thead>
      <tbody>${mrow(`<b>${TI('Whole resort','Весь комплекс','ทั้งรีสอร์ต')}</b>`, all)}${VILLAS.map(v => mrow(esc(v.name), unitsOf(v.id))).join('')}</tbody></table></div>
      <p class="note">${TI('Current month counts from today.','Текущий месяц считается с сегодняшнего дня.','เดือนปัจจุบันนับจากวันนี้')}</p></div>
    ${srcHTML()}
    <div class="card" style="margin-top:14px">
      <div class="calnav"><h3>${TI('Villa calendar','Календарь вилл','ปฏิทินวิลล่า')} · ${fshort(start,UIL)} – ${fshort(start+(N-1)*DAY,UIL)}</h3>
        <div class="arrows"><button class="btn small" type="button" data-occnav="-30" ${occOff<=0?'disabled':''}>‹ 30</button><button class="btn small" type="button" data-occnav="0">${TI('Today','Сегодня','วันนี้')}</button><button class="btn small" type="button" data-occnav="30">30 ›</button></div></div>
      <div class="occ-g"><table><thead><tr><th></th>${head}</tr></thead><tbody>${rows}</tbody></table></div>
      <div class="legend" style="margin-top:10px"><span><i class="occ-lf"></i>${TI('Available','Свободно','ว่าง')}</span>${STAYS.length ? ['ota','dir','agt','man'].map(g => `<span><i class="occ-lg g-${g}"></i>${GRP[g]}</span>`).join('') + `<span><i class="occ-lg occ-lpd"></i>${TI('Pending (faded)','Ожидает (бледнее)','รอยืนยัน (สีจาง)')}</span><span>${TI('Letters on the first night: BK Booking.com · EX Expedia · TR Trip.com · AG Agoda · AB Airbnb · D direct · W walk-in · others = agent name','Буквы в первую ночь: BK Booking.com · EX Expedia · TR Trip.com · AG Agoda · AB Airbnb · D прямая · W walk-in · остальные = имя агента','ตัวอักษรคืนแรก: BK Booking.com · EX Expedia · TR Trip.com · AG Agoda · AB Airbnb · D จองตรง · W walk-in · อื่นๆ = ชื่อเอเจนต์')}</span>` : `<span><i class="occ-lb"></i>${TI('Confirmed','Подтверждено','ยืนยันแล้ว')}</span><span><i class="occ-lp"></i>${TI('Pending','Ожидает','รอยืนยัน')}</span>`}</div>
      <p class="note" style="margin-top:6px">${occSel ? TI(`Check-in ${occSel.u} ${fshort(occSel.x,UIL)}. Now tap the last night.`,`Заезд ${occSel.u} ${fshort(occSel.x,UIL)}. Теперь нажмите последнюю ночь.`,`เช็กอิน ${occSel.u} ${fshort(occSel.x,UIL)} แตะคืนสุดท้าย`) : TI('Tap a free night, then the last night in the same row: the stay is priced in the calculator. Tap a booked night to see the booking.','Нажмите свободную ночь, затем последнюю ночь в той же строке: проживание рассчитается в калькуляторе. Нажмите занятую ночь — откроются детали брони.','แตะคืนที่ว่าง แล้วแตะคืนสุดท้ายในแถวเดียวกัน แตะคืนที่ไม่ว่างเพื่อดูการจอง')}</p>
    </div></div>`;
}
function renderOcc(){ occSec.innerHTML = occHTML(); }
occSec.addEventListener('click', e => {
  const n = e.target.closest('[data-occnav]'); if(n){ const v = +n.dataset.occnav; occOff = v ? Math.max(0, occOff + v) : 0; renderOcc(); return; }
  const c = e.target.closest('[data-oc]'); if(!c) return; const [u, cat, xs] = c.dataset.oc.split('|'), x = +xs;
  if(!occSel || occSel.u !== u || x < occSel.x){ if(isB(u, x)){ const st = stayAt(u, x); if(st) stayDetail(st); else toast(TI('Booked','Занято','ไม่ว่าง')); return; } occSel = {u, cat, x}; renderOcc(); return; }
  for(let y = occSel.x; y <= x; y += DAY) if(isB(u, y)){ toast(TI('Booked inside this range','В этом диапазоне есть занятые ночи','มีคืนที่ไม่ว่างในช่วงนี้')); occSel = null; renderOcc(); return; }
  if(mode==='lease') $$('[data-mode]')[0].click();
  $('#villaSel').value = cat; calCat = cat; fillUnits(); $('#unitSel').value = u; $('#inDate').value = isoD(occSel.x); $('#outDate').value = isoD(x + DAY);
  occSel = null; update(); renderUnits(); renderSearch(); renderOcc(); $('#calculator').scrollIntoView();
});

// ---------- posts for channels, chats and social media (internal) ----------
const postSec = document.createElement('section'); postSec.className = 'block'; postSec.id = 'post';
$('#offer').after(postSec);
postSec.innerHTML = `<div class="wrap"><div id="psHead"></div>
  <form id="psStay" class="card ps-stay" onsubmit="return false" autocomplete="off">
    <div class="ps-top"><b id="psTitle"></b><div id="psSrc"></div></div>
    <div class="ps-row">
      <div class="field"><label for="psCat" id="psLCat"></label><select id="psCat">${VILLAS.map(v => `<option value="${v.id}">${v.name}</option>`).join('')}</select></div>
      <div class="field"><label for="psUnit" id="psLUnit"></label><select id="psUnit"></select></div>
      <div class="field"><label for="psIn" id="psLIn"></label><input type="hidden" id="psIn"></div>
      <div class="field"><label for="psOut" id="psLOut"></label><input type="hidden" id="psOut"></div>
    </div>
    <div class="ps-sum" id="psSum" aria-live="polite"></div>
  </form><div id="psBody"></div></div>`;
// the post's own date fields use the shared range picker (RP) and drive the calculator
RP.post = {a:'#psIn', b:'#psOut', off:0, phase:'a', open:false};
['#psIn','#psOut'].forEach((sel, i) => { const inp = $(sel), btn = document.createElement('button'); btn.type = 'button'; btn.className = 'dbtn'; btn.id = inp.id + 'Btn';
  btn.dataset.rpk = 'post'; btn.dataset.rpw = i ? 'b' : 'a'; btn.setAttribute('aria-haspopup', 'dialog'); inp.after(btn); $('label[for="' + inp.id + '"]').htmlFor = btn.id; });
RP.post.host = document.createElement('div'); RP.post.host.className = 'rp'; RP.post.host.hidden = true; RP.post.host.setAttribute('role', 'dialog'); $('#psStay').appendChild(RP.post.host);
{ const _rpAll = rpRenderAll; rpRenderAll = function(){ _rpAll(); rpRender('post'); }; }
// what the post prices: this stay (the fields here) or the offer basket
const postRaw = () => (PS.src==='basket' && BASKET.length) ? BASKET : (currentOption() ? [currentOption()] : []);
const postLink = L => { if(postRaw()===BASKET || !BASKET.length) return offerLink(L); const keep = BASKET; BASKET = []; try{ return offerLink(L); } finally { BASKET = keep; } };
function psSync(){
  $('#psTitle').textContent = TI('Villa and dates for the post','Вилла и даты для поста','วิลล่าและวันที่สำหรับโพสต์');
  $('#psLCat').textContent = TI('Villa type','Тип виллы','ประเภทวิลล่า'); $('#psLUnit').textContent = TI('Villa','Вилла','วิลล่า');
  $('#psLIn').textContent = TI('Check-in','Заезд','เช็กอิน'); $('#psLOut').textContent = TI('Check-out','Выезд','เช็กเอาต์');
  const cat = $('#villaSel').value, ci = parse($('#inDate').value), co = parse($('#outDate').value), lease = mode==='lease';
  $('#psCat').value = cat; $('#psIn').value = $('#inDate').value; $('#psOut').value = lease ? '' : $('#outDate').value;
  const us = unitsOf(cat), ok = !isNaN(ci) && !isNaN(co) && co > ci, fr = ok ? freeUnits(cat, ci, co) : us;
  $('#psUnit').innerHTML = `<option value="">${TI(`Any free villa · ${fr.length} of ${us.length}`,`Любая свободная · ${fr.length} из ${us.length}`,`วิลล่าว่างใดก็ได้ · ${fr.length}/${us.length}`)}</option>`
    + us.map(u => { const free = !ok || unitFree(u, ci, co); return `<option value="${u}">${u}${UNITS[u] ? ' · ' + m2(UNITS[u].tot) + ' m²' : ''} · ${free ? TI('free','свободна','ว่าง') : TI('booked','занята','ไม่ว่าง')}</option>`; }).join('');
  $('#psUnit').value = $('#unitSel').value || '';
  const useB = PS.src==='basket' && BASKET.length;
  $('#psSrc').innerHTML = BASKET.length ? `<div class="seg" role="group"><button type="button" data-pssrc="calc" aria-pressed="${!useB}">${TI('These dates','Эти даты','วันที่นี้')}</button><button type="button" data-pssrc="basket" aria-pressed="${!!useB}">${TI(`Offer basket (${BASKET.length})`,`Корзина предложения (${BASKET.length})`,`ตะกร้าข้อเสนอ (${BASKET.length})`)}</button></div>` : '';
  $('#psStay').classList.toggle('ps-off', !!useB);
  let sum = '';
  if(useB) sum = TI('The post uses the villas in the offer basket. Switch to “These dates” to price a different stay.','Пост собран из корзины предложения. Нажмите «Эти даты», чтобы посчитать другой вариант.','โพสต์ใช้วิลล่าในตะกร้า กด “วันที่นี้” เพื่อคำนวณใหม่');
  else if(lease) sum = TI('The calculator is in 12-month lease mode; pick dates here to switch to a stay.','Калькулятор в режиме аренды на 12 месяцев; выберите даты здесь, чтобы перейти к проживанию.','เครื่องคำนวณอยู่ในโหมดเช่า 12 เดือน');
  else if(!ok) sum = TI('Pick check-in and check-out.','Выберите даты заезда и выезда.','เลือกวันเช็กอินและเช็กเอาต์');
  else { const v = villaById(cat), u = $('#unitSel').value, r = priceStay(v, ci, co, 'stay', ownShare(), 0, u);
    if(r.err) sum = `<span class="rp-warn">${t(r.err)}</span>`;
    else { const n = r.nights, freeN = freeUnits(cat, ci, co).length, uOk = u ? unitFree(u, ci, co) : freeN > 0;
      sum = `<b class="num">THB ${fmt(r.price)}</b> · ${nightsW(n, UIL)} · ≈ ${fmt(r.price/n)} ${TI('/night','/ночь','/คืน')}`
        + (r.price < r.public*0.98 ? ` <s class="muted">THB ${fmt(r.public)}</s>` : '')
        + ` · ${uOk ? `<span class="ok">✓ ${u ? TI(`${u} is free`,`${u} свободна`,`${u} ว่าง`) : TI(`${freeN} free`,`свободно ${freeN}`,`ว่าง ${freeN}`)}</span>` : `<span class="rp-warn">⚠ ${u ? TI(`${u} is booked on these dates`,`${u} занята в эти даты`,`${u} ไม่ว่างในวันที่นี้`) : TI('No free villa of this type','Нет свободных вилл этого типа','ไม่มีวิลล่าว่าง')}</span>`}`; } }
  $('#psSum').innerHTML = sum; rpBtns('post');
}
const psCalc = () => { PS.src = 'calc'; try{ localStorage.setItem('lt-post', JSON.stringify(PS)); }catch(_){} };
$('#psCat').addEventListener('change', e => { psCalc(); $('#villaSel').value = e.target.value; $('#unitSel').value = ''; $('#villaSel').dispatchEvent(new Event('change')); update(); renderUnits(); renderSearch(); });
$('#psUnit').addEventListener('change', e => { psCalc(); fillUnits(); $('#unitSel').value = e.target.value; update(); renderUnits(); });
$('#psIn').addEventListener('input', () => { psCalc(); if(mode==='lease') $$('[data-mode]')[0].click();
  $('#inDate').value = $('#psIn').value; if($('#psOut').value) $('#outDate').value = $('#psOut').value; $('#inDate').dispatchEvent(new Event('input')); });
$('#psSrc').addEventListener('click', e => { const b = e.target.closest('[data-pssrc]'); if(!b) return; PS.src = b.dataset.pssrc; try{ localStorage.setItem('lt-post', JSON.stringify(PS)); }catch(_){} renderPost(); });
const PS = {kind:'offer', fmt:'wa', L:UIL, old:true, link:true, photos:true, tags:true, map:true};
try{ Object.assign(PS, JSON.parse(localStorage.getItem('lt-post')||'{}')); }catch(e){}
const TAGS = {en:'#Phuket #PhuketVilla #PoolVilla #Layan #Laguna #VillaRental', ru:'#Пхукет #ВиллаПхукет #АрендаПхукет #Лаян #ВиллаСБассейном #Таиланд', th:'#ภูเก็ต #พูลวิลล่า #ลายัน #วิลล่าภูเก็ต #เที่ยวภูเก็ต'};
function postText(){
  if(PS.fmt==='fb' || PS.fmt==='li') return socialText();
  // WhatsApp: *bold* ~strike~ · Telegram: **bold** ~~strike~~ · Instagram: plain text, no links (they are not clickable there)
  const IG = PS.fmt==='ig' || PS.fmt==='plain', TG = PS.fmt==='tg';
  const L = PS.L, T = (en, ru, th) => L==='ru' ? ru : L==='th' ? th : en, b = x => PS.fmt==='wa' ? `*${x}*` : TG ? `**${x}**` : x, st = x => PS.fmt==='wa' ? `~${x}~` : TG ? `~~${x}~~` : x;
  const s = SELLERS[IS.seller] || SELLERS.pavel, out = [];
  const contact = `📲 ${T('Booking','Бронирование','จอง')}: WhatsApp ${s.p} (${s.n==='Reyaa'?T('Reyaa','Рейя','เรยา'):s.n==='Pavel'?T('Pavel','Павел','พาเวล'):s.n})`;
  const price = r => { const nn = r.kind==='lease' ? 0 : r.nights, per = nn ? ` (≈ ${fmt((r.price - r.extra)/nn)} ${T('/night','/ночь','/คืน')})` : '';
    return `💰 ${b('THB ' + fmt(r.price))}${PS.old && r.price < r.public*0.98 ? ' ' + st('THB ' + fmt(r.public)) : ''}${per}`; };
  if(PS.kind==='offer'){
    const rs = offerOptions({x: postRaw().map(x => Object.assign({}, x, {s: ownShare()}))}); if(!rs.length) return '';
    out.push(b(T('🌴 Private pool villa in Layan, Phuket','🌴 Вилла с собственным бассейном · Лаян, Пхукет','🌴 พูลวิลล่าส่วนตัว · ลายัน ภูเก็ต')));
    rs.forEach(r => { out.push('');
      out.push(`🏡 ${b(vTitle(r, L))} · ${r.v.br} ${T('bedrooms','спальни','ห้องนอน')} · ${areaTxt(r, L)}`);
      out.push(r.kind==='lease' ? `📅 ${fdate(r.ci,L)} → ${fdate(r.co,L)} · ${T('12-month lease','аренда на 12 месяцев','เช่า 12 เดือน')}` : `📅 ${fshort(r.ci,L)} – ${fdate(r.co,L)} · ${nightsW(r.nights,L)}`);
      out.push(price(r));
      if(PS.photos && !IG) out.push(`📸 ${galLink(r)}`); });
    out.push(''); out.push(T('✅ Own pool, kitchen, reception, restaurant and 24/7 concierge · beach shuttle 7 min · pets welcome','✅ Свой бассейн и кухня, ресепшн, ресторан и консьерж 24/7 · шаттл до пляжа 7 мин · можно с питомцами','✅ สระว่ายน้ำและครัวส่วนตัว แผนกต้อนรับ ร้านอาหาร คอนเซียร์จ 24/7 · รถรับส่งไปหาด 7 นาที · รับสัตว์เลี้ยง'));
    if(PS.link && !IG){ const u = postLink(L); if(u) out.push(`👉 ${T('Details and booking','Подробнее и бронирование','รายละเอียดและการจอง')}: ${u}`); }
  } else {
    const S = srState(); if(!S.ok) return T('Set the dates in Search (step 1) first.','Сначала укажите даты в поиске (шаг 1).','กรุณาเลือกวันที่ในการค้นหาก่อน');
    const n = Math.round((S.co - S.ci)/DAY), rows = VILLAS.map(v => ({v, f: freeUnits(v.id, S.ci, S.co).length, r: priceStay(v, S.ci, S.co, 'stay', ownShare())})).filter(x => x.f && !x.r.err);
    if(!rows.length) return T('No free villas on these dates.','На эти даты свободных вилл нет.','ไม่มีวิลล่าว่างในวันที่นี้');
    out.push(b(T(`🌴 Free villas in Layan, Phuket · ${fshort(S.ci,L)} – ${fdate(S.co,L)} (${nightsW(n,L)})`,`🌴 Свободные виллы в Лаяне, Пхукет · ${fshort(S.ci,L)} – ${fdate(S.co,L)} (${nightsW(n,L)})`,`🌴 วิลล่าว่างที่ลายัน ภูเก็ต · ${fshort(S.ci,L)} – ${fdate(S.co,L)} (${nightsW(n,L)})`)));
    out.push('');
    rows.forEach(({v, f, r}) => out.push(`🏡 ${b(v.name)} · ${v.br} ${T('BR','сп.','ห้องนอน')} · ${T(`${f} free`,`свободно ${f}`,`ว่าง ${f}`)}\n   💰 ${b('THB ' + fmt(r.price))}${PS.old && r.price < r.public*0.98 ? ' ' + st('THB ' + fmt(r.public)) : ''} · ≈ ${fmt(r.price/n)} ${T('/night','/ночь','/คืน')}`));
    out.push(''); out.push(T('✅ Every villa has its own pool · reception, restaurant, 24/7 concierge · beach 7 min','✅ У каждой виллы свой бассейн · ресепшн, ресторан, консьерж 24/7 · пляж 7 мин','✅ ทุกวิลล่ามีสระว่ายน้ำส่วนตัว · แผนกต้อนรับ ร้านอาหาร คอนเซียร์จ 24/7 · ชายหาด 7 นาที'));
    if(PS.link && !IG){ const u = catalogLink(L); if(u) out.push(`👉 ${T('Choose a villa and dates','Выбрать виллу и даты','เลือกวิลล่าและวันที่')}: ${u}`); }
  }
  if(IG) out.push(T('📩 Message us in Direct or on WhatsApp for photos, dates and booking','📩 Фото, даты и бронирование — пишите в Direct или WhatsApp','📩 สอบถามรูป วันที่ และการจองทาง Direct หรือ WhatsApp'));
  if(PS.map) out.push(`📍 ${T('Location','Локация','ตำแหน่ง')} · Google Maps: ${MAPS_RESORT}`);
  out.push(contact); { const rl = reyaaLine(T, s); if(rl) out.push(rl); }
  out.push(T('Prices for the whole villa, incl. VAT. Availability is confirmed at booking.','Цена за всю виллу, с НДС. Наличие подтверждается при бронировании.','ราคาต่อทั้งหลัง รวม VAT ยืนยันห้องว่างเมื่อจอง'));
  if(PS.tags){ out.push(''); out.push(TAGS[L]); }
  return out.join('\n');
}
// Facebook / LinkedIn: own channel prices (public minus our discount), plain text (no WhatsApp markup).
const TAGS_FB = {en:'#Phuket #PoolVilla #Layan #BangTao #PhuketVilla #VillaRental', ru:'#Пхукет #АрендаПхукет #ВиллаПхукет #Лаян #Бангтао #ВиллаСБассейном', th:'#ภูเก็ต #พูลวิลล่า #ลายัน #บางเทา #วิลล่าภูเก็ต'};
const TAGS_LI = {en:'#Phuket #Hospitality #LongStay #Relocation #RealEstate', ru:'#Пхукет #Гостеприимство #ДолгосрочнаяАренда #Релокация #Недвижимость', th:'#ภูเก็ต #การโรงแรม #เช่าระยะยาว #อสังหาริมทรัพย์'};
function socialText(){
  const L = PS.L, T = (en, ru, th) => L==='ru' ? ru : L==='th' ? th : en, LI = PS.fmt==='li';
  const s = SELLERS[IS.seller] || SELLERS.pavel, out = [], wa = 'https://wa.me/' + s.p.replace(/\D/g,'');
  let items = [];
  if(PS.kind==='offer'){
    const rs = offerOptions({x: postRaw().map(x => Object.assign({}, x, {s: ownShare()}))}); if(!rs.length) return '';
    items = rs.map(r => ({title: vTitle(r, L), br: r.v.br, area: areaTxt(r, L), when: r.kind==='lease' ? `${fdate(r.ci,L)} → ${fdate(r.co,L)} · ${T('12-month lease','аренда на 12 месяцев','เช่า 12 เดือน')}` : `${fshort(r.ci,L)} – ${fdate(r.co,L)} · ${nightsW(r.nights,L)}`, price: r.price, pub: r.public, photos: galLink(r)}));
  } else {
    const S = srState(); if(!S.ok) return T('Set the dates in Search (step 1) first.','Сначала укажите даты в поиске (шаг 1).','กรุณาเลือกวันที่ในการค้นหาก่อน');
    items = VILLAS.map(v => ({v, f: freeUnits(v.id, S.ci, S.co).length, r: priceStay(v, S.ci, S.co, 'stay', ownShare())})).filter(x => x.f && !x.r.err)
      .map(({v, f, r}) => ({title: v.name, br: v.br, area: '', when: `${fshort(S.ci,L)} – ${fdate(S.co,L)} · ${nightsW(r.nights,L)} · ${T(`${f} free`,`свободно ${f}`,`ว่าง ${f}`)}`, price: r.price, pub: r.public, photos: v.gal}));
    if(!items.length) return T('No free villas on these dates.','На эти даты свободных вилл нет.','ไม่มีวิลล่าว่างในวันที่นี้');
  }
  const priceLine = it => `${T('Price','Цена','ราคา')}: THB ${fmt(it.price)}${PS.old && it.price < it.pub*0.98 ? ` (${T('instead of','вместо','จากปกติ')} THB ${fmt(it.pub)})` : ''}, ${T('incl. VAT','с НДС','รวม VAT')}`;
  if(!LI){
    out.push(T('🌴 Your own pool villa in Layan, Phuket — 7 minutes to Bang Tao and Layan beaches',
               '🌴 Своя вилла с бассейном в Лаяне, Пхукет — 7 минут до пляжей Бангтао и Лаян',
               '🌴 พูลวิลล่าส่วนตัวที่ลายัน ภูเก็ต — 7 นาทีถึงหาดบางเทาและหาดลายัน'));
    out.push('');
    out.push(T('Layantara Villa Resort: 39 private pool villas under one hotel management. Quiet, gated, no construction around.',
               'Layantara Villa Resort: 39 вилл с собственными бассейнами под единым отельным управлением. Тихо, закрытая территория, вокруг нет строек.',
               'Layantara Villa Resort: พูลวิลล่าส่วนตัว 39 หลัง ภายใต้การบริหารแบบโรงแรม เงียบสงบ มีรั้วรอบ ไม่มีงานก่อสร้างรอบข้าง'));
    items.forEach(it => { out.push(''); out.push(`🏡 ${it.title} · ${it.br} ${T('bedrooms','спальни','ห้องนอน')}${it.area ? ' · ' + it.area : ''}`); out.push(`📅 ${it.when}`); out.push(`💰 ${priceLine(it)}`); if(PS.photos) out.push(`📸 ${it.photos}`); });
    out.push('');
    out.push(T('✅ Reception and concierge 24/7 · restaurant and café · beach shuttle · housekeeping · pets welcome',
               '✅ Ресепшн и консьерж 24/7 · ресторан и кафе · шаттл до пляжа · уборка · можно с питомцами',
               '✅ แผนกต้อนรับและคอนเซียร์จ 24 ชม. · ร้านอาหารและคาเฟ่ · รถรับส่งไปชายหาด · แม่บ้าน · รับสัตว์เลี้ยง'));
    out.push('');
    if(PS.map) out.push(`📍 ${T('Location','Локация','ตำแหน่ง')} · Google Maps: ${MAPS_RESORT}`);
    out.push(T(`👉 Message us on WhatsApp with your dates and number of guests: ${wa}`, `👉 Напишите в WhatsApp ваши даты и число гостей: ${wa}`, `👉 ส่งวันที่และจำนวนผู้เข้าพักทาง WhatsApp: ${wa}`));
    { const rl = reyaaLine(T, s); if(rl) out.push(rl.replace(/^📲 /,'👉 ') + ' · https://wa.me/' + SELLERS.rea.p.replace(/\D/g,'')); }
  } else {
    if(PS.map) out.push(`📍 Google Maps: ${MAPS_RESORT}`);
    out.push(T('Layantara Villa Resort, Phuket: private pool villas for the season, now taking bookings',
               'Layantara Villa Resort, Пхукет: открыто бронирование вилл с бассейном на сезон',
               'Layantara Villa Resort ภูเก็ต: เปิดรับจองพูลวิลล่าสำหรับซีซั่นนี้'));
    out.push('');
    out.push(T('We manage Layantara, a gated resort of 39 two- and three-bedroom pool villas in Layan, 7 minutes from Bang Tao beach. Hotel licence, 24/7 reception and concierge, in-house maintenance and housekeeping, a restaurant on site. A good fit for families relocating for the season, long-stay guests and corporate travellers.',
               'Мы управляем Layantara — закрытым курортом из 39 вилл с двумя и тремя спальнями и собственными бассейнами в Лаяне, в 7 минутах от пляжа Бангтао. Отельная лицензия, ресепшн и консьерж 24/7, своя техслужба и housekeeping, ресторан на территории. Подходит семьям, которые переезжают на сезон, гостям на длительный срок и корпоративным клиентам.',
               'เราบริหาร Layantara รีสอร์ตพูลวิลล่า 2 และ 3 ห้องนอน 39 หลัง ในลายัน ห่างหาดบางเทา 7 นาที มีใบอนุญาตโรงแรม แผนกต้อนรับและคอนเซียร์จ 24 ชม. ทีมช่างและแม่บ้านของเราเอง และร้านอาหารในรีสอร์ต เหมาะสำหรับครอบครัวที่ย้ายมาอยู่ช่วงซีซั่น ผู้เข้าพักระยะยาว และลูกค้าองค์กร'));
    out.push('');
    out.push(T('Available now:','Сейчас свободно:','ว่างตอนนี้:'));
    items.forEach(it => out.push(`• ${it.title}, ${it.br} ${T('bedrooms','спальни','ห้องนอน')}${it.area ? ', ' + it.area : ''} · ${it.when} · THB ${fmt(it.price)}${PS.photos ? ` · ${T('photos','фото','รูป')}: ${it.photos}` : ''}`));
    out.push('');
    out.push(T('Agents and relocation partners: partner terms on request.','Агентам и релокационным партнёрам: партнёрские условия по запросу.','เอเจนต์และพาร์ทเนอร์ด้านการย้ายถิ่น: สอบถามเงื่อนไขพาร์ทเนอร์ได้'));
    out.push(T(`Contact ${s.n}: WhatsApp ${s.p} · ${wa}`, `Связь: ${s.n==='Pavel'?'Павел':s.n==='Reyaa'?'Рейя':s.n}, WhatsApp ${s.p} · ${wa}`, `ติดต่อ ${s.n}: WhatsApp ${s.p} · ${wa}`));
    { const rl = reyaaLine(T, s); if(rl) out.push(rl.replace(/^📲 /,'') + ' · https://wa.me/' + SELLERS.rea.p.replace(/\D/g,'')); }
  }
  if(PS.link){ const u = PS.kind==='offer' ? postLink(L) : catalogLink(L); if(u){ out.push(''); out.push(`${T('Details and booking','Подробнее и бронирование','รายละเอียดและการจอง')}: ${u}`); } }
  out.push(''); out.push(T('Prices for the whole villa, incl. 7% VAT. Availability is confirmed at booking.','Цена за всю виллу, с НДС 7%. Наличие подтверждается при бронировании.','ราคาต่อทั้งหลัง รวม VAT 7% ยืนยันห้องว่างเมื่อจอง'));
  if(PS.tags){ out.push(''); out.push((LI ? TAGS_LI : TAGS_FB)[L]); }
  return out.join('\n');
}
function renderPost(){
  const seg = (k, opts) => `<div class="seg" role="group">${opts.map(([v,l]) => `<button type="button" data-ps="${k}" data-v="${v}" aria-pressed="${PS[k]===v}">${l}</button>`).join('')}</div>`;
  const chk = (k, l) => `<label class="opt"><input type="checkbox" data-pc="${k}" ${PS[k]?'checked':''}><span>${l}</span></label>`;
  const txt = postText(), link = PS.kind==='offer' ? postLink(PS.L) : catalogLink(PS.L);
  const _h = `<div class="sec-head"><div><span class="eyebrow">${TI('Internal · our channels','Внутреннее · наши каналы','ภายใน · ช่องทางของเรา')}</span>
    <h2>${TI('Quick post: price a villa and publish','Быстрый пост: цена виллы и публикация','โพสต์ด่วน: คำนวณราคาและเผยแพร่')}</h2>
    <p class="lede">${TI('Priced on our channel: public price (Net + 30%) minus our discount from the calculator. Our contact only.','Цены нашего канала: публичная (Net + 30%) минус наша скидка из калькулятора. Только наш контакт.','ราคาช่องทางของเรา: ราคาสาธารณะ (ราคาตามตาราง + 30%) หักส่วนลดของเรา ใช้ข้อมูลติดต่อของเราเท่านั้น')}</p></div></div>
    <div class="offer"><div class="card" style="display:grid;gap:14px">
      <div class="field"><span class="lbl">${TI('What to post','Что публикуем','โพสต์อะไร')}</span>${seg('kind', [['offer', TI('This offer (calculator / basket)','Это предложение (калькулятор / корзина)','ข้อเสนอนี้')],['free', TI('Free villas for the search dates','Свободные виллы на даты поиска','วิลล่าว่างตามวันที่ค้นหา')]])}</div>
      <div class="field"><span class="lbl">${TI('Language','Язык','ภาษา')}</span>${seg('L', [['ru','Русский'],['en','English'],['th','ไทย']])}</div>
      <div class="field"><span class="lbl">${TI('Format','Формат','รูปแบบ')}</span>${seg('fmt', [['wa','WhatsApp'],['tg','Telegram'],['ig','Instagram'],['fb','Facebook'],['li','LinkedIn']])}</div>
      <div class="opts">${chk('old', TI('Show the public price struck out','Показать зачёркнутую публичную цену','แสดงราคาสาธารณะขีดฆ่า'))}${chk('link', TI('Link to the client page','Ссылка на страницу для клиента','ลิงก์หน้าลูกค้า'))}${chk('photos', TI('Photos link','Ссылка на фото','ลิงก์รูปภาพ'))}${chk('map', TI('Google Maps pin','Геометка Google Maps','หมุด Google Maps'))}${chk('tags', TI('Hashtags','Хэштеги','แฮชแท็ก'))}</div>
      <p class="note">${TI('Discount and seller (contact) are set at the top of the Sale tab.','Скидка и продавец (контакт) задаются вверху вкладки «Продажа».','ส่วนลดและผู้ขายตั้งค่าที่ด้านบนของแท็บขาย')} ${TI('Current discount','Текущая скидка','ส่วนลดปัจจุบัน')}: ${discEff()==='net' ? 'Net' : pct(discEff())}.</p>
    </div><div class="card" style="display:grid;gap:12px;align-content:start">
      <textarea id="postText" rows="16" readonly></textarea>
      <div class="sharebtns"><button class="btn primary" type="button" id="postCopy">${TI('Copy post','Скопировать пост','คัดลอกโพสต์')}</button>
        <button class="btn" type="button" id="postLink" ${link ? '' : 'disabled'}>${TI('Copy client link','Скопировать ссылку клиенту','คัดลอกลิงก์ลูกค้า')}</button>
        <a class="btn ext" target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(PS.link && link ? link : SITE)}&text=${encodeURIComponent(txt.replace(link||'\u0000',''))}">Telegram</a>
        <a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt)}">WhatsApp</a>
        <a class="btn ext" target="_blank" rel="noopener" id="postFb" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link || SITE)}">Facebook</a>
        <a class="btn ext" target="_blank" rel="noopener" id="postLi" href="https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(txt)}">LinkedIn</a></div>
      <p class="note">${TI('Facebook does not accept ready text from a link: the post is copied when you press Facebook, paste it there. Photos: tick up to 10 below, then Save photos.','Facebook не принимает готовый текст по ссылке: при нажатии «Facebook» пост копируется, вставьте его там. Фото: отметьте до 10 ниже и нажмите «Сохранить фото».','Facebook ไม่รับข้อความสำเร็จรูปจากลิงก์: เมื่อกด Facebook ระบบจะคัดลอกโพสต์ให้ วางในโพสต์ได้เลย รูปภาพคือรูปที่เลือกในส่วน WhatsApp ด้านบน (สูงสุด 10)')}</p></div>
    </div></div>`;
  const _k = _h.indexOf('<div class="offer">'); $('#psHead').innerHTML = _h.slice(0, _k); $('#psBody').innerHTML = _h.slice(_k);
  $('#psStay').classList.toggle('ps-dates', PS.kind!=='offer'); psSync();
  $('#postText').value = txt;
}
postSec.addEventListener('click', e => { const b = e.target.closest('[data-ps]'); if(b){ PS[b.dataset.ps] = b.dataset.v; try{ localStorage.setItem('lt-post', JSON.stringify(PS)); }catch(_){} renderPost(); return; }
  if(e.target.closest('#postCopy')) copy($('#postText').value);
  if(e.target.closest('#postLink')){ const u = PS.kind==='offer' ? postLink(PS.L) : catalogLink(PS.L); if(u) copy(u); }
  if(e.target.closest('#postFb') || e.target.closest('#postLi')) copy($('#postText').value);
  if(e.target.closest('#postPh')){ const w = $('#waSave'); if(w) w.click(); } });
postSec.addEventListener('change', e => { const c = e.target.closest('[data-pc]'); if(c){ PS[c.dataset.pc] = c.checked; try{ localStorage.setItem('lt-post', JSON.stringify(PS)); }catch(_){} renderPost(); } });
{ const nl = $('.navlinks'); if(nl){ nl.insertAdjacentHTML('afterbegin', `<a href="#occ">${TI('Occupancy','Заполняемость','การเข้าพัก')}</a>`); nl.querySelector('a.cta').insertAdjacentHTML('afterend', `<a href="#post">${TI('Post','Пост','โพสต์')}</a>`); } }
// the photo picker follows you: on the Post tab it sits under the post, on the Sale tab under the WhatsApp text
document.addEventListener('desktab', e => { const ph = $('#waPh'), f = ph && ph.closest('.field'); if(!f) return;
  if(e.detail==='post'){ const pb = $('#psBody'); if(pb && pb.nextElementSibling !== f){ f.classList.add('card','ps-photos'); pb.after(f); } }
  else if(e.detail==='sell'){ const send = $('#waSend') && $('#waSend').closest('.sendrow'); if(send && f.nextElementSibling !== send){ f.classList.remove('card','ps-photos'); send.before(f); } } });
const _renderOffer2 = renderOffer;
renderOffer = function(){ _renderOffer2(); renderPost(); };
const _applyStatic2 = applyStatic;
applyStatic = function(){ _applyStatic2(); renderOcc(); };
// ===== /INTERNAL =====

// ===== Payment & cancellation terms for the final offer (Sales desk only) =====
// Standard = by season (as in the partner desks). Custom terms replace them everywhere in this offer:
// the result card, WhatsApp text, PDF and the client link (carried as o.pt).
IS.pt = Object.assign({on:false, pp:50, bd:0, cx:0, cd:30, dep:'', note:''}, IS.pt || {});
const ptNow = () => IS.pt.on ? {pp:+IS.pt.pp||0, bd:+IS.pt.bd||0, cx:+IS.pt.cx||0, cd:+IS.pt.cd||0, dep:+IS.pt.dep||0, note:String(IS.pt.note||'').trim()} : null;
PAYOVR = ptNow();
const termsBox = document.createElement('div');
termsBox.className = 'field full int-panel int-terms';
$('#offer .offer .card .form').after(termsBox);
function termsHTML(){
  const P = IS.pt, on = !!P.on;
  const seg = (attr, cur, items) => `<div class="seg" role="group">${items.map(([k,l]) => `<button type="button" ${attr}="${k}" aria-pressed="${String(cur)===String(k)}">${l}</button>`).join('')}</div>`;
  return `<div class="int-tag">${TI('Internal · payment and cancellation','Внутреннее · оплата и отмена','ภายใน · การชำระเงินและการยกเลิก')}</div>
  <div class="int-row"><span class="lbl">${TI('Terms in this offer','Условия в этом предложении','เงื่อนไขในข้อเสนอนี้')}</span>
    ${seg('data-pton', on?1:0, [[0, TI('Standard by season','Стандартные по сезону','มาตรฐานตามฤดูกาล')],[1, TI('Custom','Свои','กำหนดเอง')]])}</div>
  ${on ? `
  <div class="int-row"><span class="lbl">${TI('Prepayment to confirm','Предоплата для подтверждения','ชำระล่วงหน้าเพื่อยืนยัน')}</span>
    <div class="int-inline">${[30,50,100].map(v => `<button type="button" class="btn small" data-ptpp="${v}" aria-pressed="${+P.pp===v}">${v}%</button>`).join('')}
    <input type="number" id="ptPp" min="0" max="100" step="5" value="${+P.pp}" aria-label="%"><span>%</span></div></div>
  <div class="int-row"><span class="lbl">${TI('Balance due','Остаток','ยอดคงเหลือ')}</span>
    <div class="int-inline"><input type="number" id="ptBd" min="0" max="120" step="1" value="${+P.bd}"><span>${TI('days before arrival (0 = at check-in)','дн. до заезда (0 = при заезде)','วันก่อนเข้าพัก (0 = เมื่อเช็กอิน)')}</span></div></div>
  <div class="int-row"><span class="lbl">${TI('Cancellation','Отмена','การยกเลิก')}</span>
    ${seg('data-ptcx', +P.cx, [[0, TI('Standard by season','Стандарт по сезону','มาตรฐานตามฤดูกาล')],[1, TI('Free until N days','Бесплатно до N дней','ฟรีถึง N วัน')],[2, TI('Non-refundable','Без возврата','ไม่คืนเงิน')]])}
    ${+P.cx===1 ? `<div class="int-inline"><input type="number" id="ptCd" min="1" max="180" step="1" value="${+P.cd}"><span>${TI('days before arrival','дн. до заезда','วันก่อนเข้าพัก')}</span></div>` : ''}</div>
  <div class="int-row"><span class="lbl">${TI('Security deposit, THB','Залог, THB','เงินประกัน (บาท)')}</span>
    <div class="int-inline"><input type="number" id="ptDep" min="0" step="1000" value="${P.dep}" placeholder="${TI('standard','стандарт','มาตรฐาน')}" style="width:120px"></div></div>
  <div class="int-row"><label class="lbl" for="ptNote">${TI('Extra line (optional, shown as written)','Доп. строка (необязательно, как написано)','ข้อความเพิ่มเติม (ไม่บังคับ)')}</label>
    <input type="text" id="ptNote" maxlength="160" value="${esc(P.note||'')}" placeholder="${TI('e.g. Price valid if paid by 1 Nov','напр. Цена действует при оплате до 1 ноября','เช่น ราคานี้ใช้ได้เมื่อชำระภายใน 1 พ.ย.')}"></div>` : ''}
  <div class="int-row"><span class="lbl">${TI('The client will see','Клиент увидит','ลูกค้าจะเห็น')} (<span id="ptLang">${lang.toUpperCase()}</span>)</span><ul class="paylist" id="ptPrev"></ul></div>
  ${on ? `<p class="note">${TI('Custom terms replace the standard ones in this offer: result, WhatsApp text, PDF and client link. “New offer” resets to standard.','Свои условия заменяют стандартные во всём предложении: расчёт, текст WhatsApp, PDF и ссылка клиенту. «Новое предложение» возвращает стандартные.','เงื่อนไขที่กำหนดเองจะใช้แทนมาตรฐานทั้งข้อเสนอ: ผลคำนวณ ข้อความ WhatsApp PDF และลิงก์ลูกค้า')}</p>` : ''}`;
}
function termsPrev(){
  const el = $('#ptPrev'); if(!el) return; const lg = $('#ptLang'); if(lg) lg.textContent = lang.toUpperCase();
  const rs = priced(), r = rs[0] || (Q && !Q.err ? Q : null);
  el.innerHTML = r ? r.payment[lang].map(x => `<li><span>${esc(x)}</span></li>`).join('') + (rs.length > 1 ? `<li><span class="note">${TI(`Option 1 of ${rs.length}; amounts follow each option's price.`,`Вариант 1 из ${rs.length}; суммы считаются от цены каждого варианта.`,`ตัวเลือก 1 จาก ${rs.length}`)}</span></li>` : '')
    : `<li><span class="note">${TI('Choose a villa and dates first.','Сначала выберите виллу и даты.','เลือกวิลล่าและวันที่ก่อน')}</span></li>`;
}
function termsApply(full){ PAYOVR = ptNow(); saveIS(); if(PAYOVR && $('#mTerms') && !$('#mTerms').checked) $('#mTerms').checked = true; if(full) termsBox.innerHTML = termsHTML(); update(); termsPrev(); }
termsBox.addEventListener('click', e => {
  const on = e.target.closest('[data-pton]'), pp = e.target.closest('[data-ptpp]'), cx = e.target.closest('[data-ptcx]');
  if(on) IS.pt.on = on.dataset.pton==='1';
  else if(pp) IS.pt.pp = +pp.dataset.ptpp;
  else if(cx) IS.pt.cx = +cx.dataset.ptcx;
  else return;
  termsApply(true);
});
termsBox.addEventListener('change', e => {
  const id = e.target.id, v = e.target.value;
  if(id==='ptPp') IS.pt.pp = Math.max(0, Math.min(100, +v || 0));
  else if(id==='ptBd') IS.pt.bd = Math.max(0, +v || 0);
  else if(id==='ptCd') IS.pt.cd = Math.max(1, +v || 1);
  else if(id==='ptDep') IS.pt.dep = v==='' ? '' : Math.max(0, +v || 0);
  else if(id==='ptNote') IS.pt.note = v.slice(0,160);
  else return;
  termsApply(id==='ptPp');
});
$('#newOffer').addEventListener('click', () => { if(IS.pt.on){ IS.pt.on = false; termsApply(true); } });
const _renderOffer3 = renderOffer;
renderOffer = function(){ _renderOffer3(); termsPrev(); };
const _applyStatic3 = applyStatic;
applyStatic = function(){ _applyStatic3(); termsBox.innerHTML = termsHTML(); termsPrev(); };
termsBox.innerHTML = termsHTML();

// ===== Villa descriptions for this offer (Sales desk only) =====
// Default = the category description. A text written here replaces it in the WhatsApp text, PDF and client link (o.ds).
const descBox = document.createElement('div');
descBox.className = 'field full int-panel int-desc';
termsBox.after(descBox);
let DESC_SIG = '';
function descRender(force){
  const rs = priced(), list = rs.length ? rs : (Q && !Q.err ? [Q] : []);
  const cats = [...new Map(list.map(r => [r.v.id, r])).values()];
  const sig = cats.map(r => r.v.id).join(',') + '|' + lang + '|' + UIL;
  if(!force && sig === DESC_SIG) return; DESC_SIG = sig;
  const saved = DESCOVR; DESCOVR = {};
  descBox.innerHTML = `<div class="int-tag">${TI('Internal · villa descriptions in this offer','Внутреннее · описание вилл в предложении','ภายใน · คำอธิบายวิลล่าในข้อเสนอ')}</div>
  ${cats.length ? cats.map(r => `<div class="int-row"><label class="lbl" for="ds_${r.v.id}">${esc(r.v.name)}</label>
    <textarea id="ds_${r.v.id}" data-ds="${r.v.id}" rows="3" placeholder="${esc(descShort(r.v, lang))}">${esc(saved[r.v.id]||'')}</textarea></div>`).join('')
  : `<p class="note">${TI('Choose a villa and dates first.','Сначала выберите виллу и даты.','เลือกวิลล่าและวันที่ก่อน')}</p>`}
  <p class="note">${TI('Empty = standard description (shown in grey). Your text is used as written, in any language. Turn on “Villa description” in the message to show it in WhatsApp.','Пусто = стандартное описание (серым). Ваш текст идёт как написан, на любом языке. В WhatsApp он появится, если включено «Описание виллы».','ว่าง = คำอธิบายมาตรฐาน (สีเทา) ข้อความของคุณจะแสดงตามที่เขียน')}</p>`;
  DESCOVR = saved;
}
descBox.addEventListener('input', e => {
  const t = e.target.closest('[data-ds]'); if(!t) return;
  DESCOVR = Object.assign({}, DESCOVR, {[t.dataset.ds]: t.value});
  if(t.value.trim() && $('#mDesc') && !$('#mDesc').checked){ $('#mDesc').checked = true; }
  renderOffer();
});
const _renderOffer4 = renderOffer;
renderOffer = function(){ _renderOffer4(); descRender(false); };
$('#newOffer').addEventListener('click', () => { DESCOVR = {}; descRender(true); });
const _applyStatic4 = applyStatic;
applyStatic = function(){ _applyStatic4(); descRender(true); };
descRender(true);

// ---------- paste a client request → parsed search → options in a new offer ----------
(function(){
const MON = {jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11, янв:0,фев:1,мар:2,апр:3,мая:4,май:4,июн:5,июл:6,авг:7,сен:8,окт:9,ноя:10,дек:11};
const MONRX = '(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|янв|фев|мар|апр|мая|май|июн|июл|авг|сен|окт|ноя|дек)[a-zа-яё]*';
const WORDN = {a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,один:1,одну:1,одна:1,два:2,две:2,три:3,четыре:4,пять:5};
const num = s => s==null ? NaN : (s in WORDN ? WORDN[s] : +String(s).replace(',', '.'));
function mkDate(d, m, y){ // d 1-31, m 0-11, y optional; no year → next occurrence from today
  d = +d; if(!(d>=1 && d<=31 && m>=0 && m<=11)) return NaN;
  if(y){ y = +y; if(y < 100) y += 2000; return Date.UTC(y, m, d); }
  const t0 = new Date(TODAY), yy = t0.getUTCFullYear(); let x = Date.UTC(yy, m, d); if(x < TODAY) x = Date.UTC(yy+1, m, d); return x;
}
const numDate = (a, b, y) => { a = +a; b = +b; return a > 12 && b <= 12 ? mkDate(a, b-1, y) : b > 12 && a <= 12 ? mkDate(b, a-1, y) : mkDate(a, b-1, y); }; // dd/mm by default
function parseReq(raw){
  const t = ' ' + raw.toLowerCase().replace(/[’']/g,'').replace(/\s+/g,' ') + ' ', R = {warn:[], notes:[]};
  let m;
  // ---- dates
  if((m = /(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?\s*(?:-|–|—|to|till|until|по|до)\s*(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?/.exec(t))){ R.ci = numDate(m[1], m[2], m[3]); R.co = numDate(m[4], m[5], m[6]); if(R.co <= R.ci) R.co = mkDate(new Date(R.co).getUTCDate(), new Date(R.co).getUTCMonth(), new Date(R.ci).getUTCFullYear()+1); }
  else if((m = new RegExp('(\\d{1,2})\\s*(?:-|–|—)\\s*(\\d{1,2})\\s*'+MONRX).exec(t))){ const mo = MON[m[3]]; R.ci = mkDate(m[1], mo); R.co = mkDate(m[2], mo, new Date(R.ci).getUTCFullYear()); }
  else if((m = new RegExp('(\\d{1,2})(?:st|nd|rd|th)?\\s*'+MONRX+'\\s*(?:-|–|—|to|till|until|по|до)\\s*(\\d{1,2})(?:st|nd|rd|th)?\\s*'+MONRX).exec(t))){ R.ci = mkDate(m[1], MON[m[2]]); R.co = mkDate(m[3], MON[m[4]], new Date(R.ci).getUTCFullYear()); if(R.co <= R.ci) R.co = mkDate(m[3], MON[m[4]], new Date(R.ci).getUTCFullYear()+1); }
  else if((m = new RegExp(MONRX+'\\s*(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:-|–|—|to|till|until|по|до)\\s*'+MONRX+'\\s*(\\d{1,2})').exec(t))){ R.ci = mkDate(m[2], MON[m[1]]); R.co = mkDate(m[4], MON[m[3]], new Date(R.ci).getUTCFullYear()); if(R.co <= R.ci) R.co = mkDate(m[4], MON[m[3]], new Date(R.ci).getUTCFullYear()+1); }
  else if((m = new RegExp(MONRX+'\\s*(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:-|–|—)\\s*(\\d{1,2})(?![./\\d])').exec(t))){ R.ci = mkDate(m[2], MON[m[1]]); R.co = mkDate(m[3], MON[m[1]], new Date(R.ci).getUTCFullYear()); }
  else if((m = new RegExp('(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:of\\s*)?'+MONRX).exec(t))) R.ci = mkDate(m[1], MON[m[2]]);
  else if((m = new RegExp(MONRX+'\\s*(\\d{1,2})(?:st|nd|rd|th)?\\b').exec(t))) R.ci = mkDate(m[2], MON[m[1]]);
  else if((m = /(?:^|[^\d])(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?(?![\d])/.exec(t))) R.ci = numDate(m[1], m[2], m[3]);
  else if((m = new RegExp('(?:from|с|from the)?\\s*'+MONRX).exec(t)) && /(month|месяц|weeks?|недел)/.test(t)){ R.ci = mkDate(1, MON[m[1]]); R.warn.push('Указан только месяц — заезд поставлен на 1-е число'); }
  // ---- duration
  const W = '(\\d+(?:[.,]\\d)?|a|an|one|two|three|four|five|six|один|одну|одна|два|две|три|четыре|пять)?';
  let nights = NaN;
  if((m = new RegExp(W+'\\s*(?:weeks?|wks?|недел[а-яё]*)').exec(t))) nights = Math.round((isNaN(num(m[1])) ? 1 : num(m[1])) * 7);
  else if((m = /(\d+)\s*(?:nights?|nts?|ноч[а-яё]*|n\b)/.exec(t))) nights = +m[1];
  else if((m = /(\d+)\s*(?:days?|дн[а-яё]*|день)/.exec(t))) nights = +m[1];
  else if((m = new RegExp(W+'\\s*(?:months?|мес(?:яц)?[а-яё]*)(?![a-zа-яё])').exec(t)) && !/per month|a month\s*(?:budget)|в месяц|\/\s*month|\/\s*мес/.test(t.slice(Math.max(0,m.index-2), m.index+m[0].length+2))) nights = Math.round((isNaN(num(m[1])) ? 1 : num(m[1])) * 30);
  const monthsN = (m = new RegExp(W+'\\s*(?:months?|мес(?:яц)?[а-яё]*)(?![a-zа-яё])').exec(t)) && !/weeks?|недел|nights?|ноч|days?|дн/.test(t) ? (isNaN(num(m[1])) ? 1 : num(m[1])) : 0;
  if(!isNaN(R.ci) && R.ci !== undefined && isNaN(R.co || NaN) && nights > 0) R.co = monthsN && Number.isInteger(monthsN) ? (d => Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + monthsN, d.getUTCDate()))(new Date(R.ci)) : R.ci + nights*DAY;
  if(R.ci !== undefined && !isNaN(R.ci) && (R.co === undefined || isNaN(R.co))){ R.co = R.ci + 7*DAY; R.warn.push('Срок не указан — взято 7 ночей'); }
  if(R.ci === undefined || isNaN(R.ci)) R.warn.push('Даты не распознаны — укажите вручную');
  // ---- bedrooms
  if((m = /(\d)\s*(?:-|–|or|или|\/|to)\s*(\d)\s*(?:br|bdr|bed|bedrooms?|bedroom|спал[а-яё]*|комнат[а-яё]*|-?х?\s*спал)/.exec(t))) R.br = [+m[1], +m[2]];
  else if((m = /(\d)\s*-?\s*(?:br|bdr|bed\b|beds\b|bedrooms?|bedroom|спал[а-яё]*|комнат[а-яё]*|х?\s*спал)/.exec(t))) R.br = [+m[1]];
  // ---- guests
  let g = 0; const ad = /(\d+)\s*(?:adults?|pax|people|persons?|guests?|взрослы[а-яё]*|человек|чел\b|гост[а-яё]*)/.exec(t), kd = /(\d+)\s*(?:kids?|child(?:ren)?|детей|ребен[а-яё]*|дет[а-яё]*)/.exec(t);
  if(ad) g += +ad[1]; if(kd) g += +kd[1];
  if((m = /(?:family|семья)\s*(?:of)?\s*(\d+)/.exec(t))) g = Math.max(g, +m[1]);
  R.g = g || (R.br ? (Math.max(...R.br) >= 3 ? 6 : 4) : 4); R.gGuess = !g;
  // ---- villas needed
  if((m = /(\d+)\s*(?:villas|виллы|вилл\b|houses|домов|дома)/.exec(t))) R.qty = +m[1];
  // ---- budget
  const bseg = /(budget|бюджет|up to|max|maximum|до|не более|within)\b(.{0,40})/.exec(t), src = bseg ? bseg[2] : t;
  const mult = s => /^(k|к|тыс)/.test(s||'') ? 1e3 : /^(m|млн|mil)/.test(s||'') ? 1e6 : 1;
  if((m = /(\d+(?:[.,]\d+)?)\s*(k|к|тыс[а-яё.]*|m\b|млн)?\s*(?:-|–|—|to|до)\s*(\d+(?:[.,]\d+)?)\s*(k|к|тыс[а-яё.]*|m\b|млн)?/.exec(src)) && (bseg || m[2] || m[4] || +m[3] >= 1000)){
    const k2 = mult(m[4]), k1 = m[2] ? mult(m[2]) : k2; R.bMin = Math.round(num(m[1])*k1); R.bMax = Math.round(num(m[3])*k2); }
  else if((m = /(\d+(?:[.,]\d+)?)\s*(k|к|тыс[а-яё.]*|m\b|млн|000\b)/.exec(src)) || (bseg && (m = /(\d[\d ,.]{2,})/.exec(src)))){ R.bMax = m[2] ? Math.round(num(m[1])*(m[2]==='000'?1e3:mult(m[2]))) : +m[1].replace(/[ ,.]/g,''); }
  if(R.bMax && R.bMax < 1000) R.bMax = R.bMin = undefined; // a stray number, not a budget
  if(R.bMax){
    if(/\$|usd|доллар|dollar/.test(t)) R.warn.push('Бюджет похоже в USD — проверьте и пересчитайте в THB');
    if(/per night|a night|\/\s*night|за ночь|в сутки|\/\s*ноч/.test(t)) { R.per = 'night'; }
    else if(/per month|a month|\/\s*month|в месяц|\/\s*мес/.test(t)) { R.per = 'month'; }
    if(/\beach\b|per villa|за виллу|каждую/.test(t)) R.each = true;
  }
  // ---- area
  const AREAS = [['bang ?tao|bangtao|банг ?тао','Bang Tao'],['layan|лаян','Layan'],['laguna|лагун','Laguna'],['surin|сурин','Surin'],['kamala|камала','Kamala'],['nai ?thon|най ?тон','Nai Thon'],['patong|патонг','Patong'],['rawai|раваи|равай','Rawai'],['kata|ката','Kata'],['karon|карон','Karon']];
  R.area = AREAS.filter(([rx]) => new RegExp(rx).test(t)).map(x => x[1]);
  if(R.area.includes('Bang Tao') || R.area.includes('Laguna')) R.notes.push('Мы в Лаяне: 7 минут до пляжей Лаян и Банг Тао, 3 минуты до Лагуны');
  if(R.area.length && !R.area.some(a => /Bang Tao|Layan|Laguna/.test(a))) R.warn.push(`Клиент ищет ${R.area.join(', ')} — мы в Лаяне, это нужно обсудить`);
  if(/pet|dog|cat|собак|кошк|питом/.test(t)) R.notes.push('С питомцем (+THB 10,000 залог)');
  if(/pool|бассейн/.test(t)) R.notes.push('Нужен бассейн — есть в каждой вилле');
  if(/sea ?view|вид на море/.test(t)) R.warn.push('Просят вид на море — у нас вид на бассейн/сад');
  if(/beach ?front|первая линия|на берегу/.test(t)) R.warn.push('Просят первую линию — пляж в 7 минутах, есть шаттл');
  return R;
}
function budgetFor(R, nights){ if(!R.bMax) return {min:0, max:0}; const k = (R.per==='night' ? nights : R.per==='month' ? nights/30 : 1) * (R.each ? (R.qty || 1) : 1); return {min: Math.round((R.bMin||0)*k), max: Math.round(R.bMax*k)}; }
function pickOptions(R){
  const nights = Math.round((R.co - R.ci)/DAY), B = budgetFor(R, nights), qty = R.qty || 1, sh = +$('#share').value/100 || 0;
  const rows = VILLAS.filter(v => !R.br || R.br.includes(v.br)).map(v => { const r = priceStay(v, R.ci, R.co, 'stay', sh); if(r.err) return null; const fr = freeUnits(v.id, R.ci, R.co); return {v, r, tot: r.price*qty, free: fr.length}; }).filter(x => x && x.free >= qty);
  const inB = rows.filter(x => !B.max || x.tot <= B.max*1.02).sort((a,b) => b.tot - a.tot);
  let pick = inB.length > 3 ? inB.slice(0, 2).concat(inB[inB.length-1]) : inB.slice(0, 3), over = false;
  if(!pick.length){ pick = rows.slice().sort((a,b) => a.tot - b.tot).slice(0, 3); over = !!B.max && pick.length > 0; }
  else if(pick.length < 3 && B.max){ rows.filter(x => x.tot > B.max*1.02 && x.tot <= B.max*1.2).sort((a,b) => a.tot - b.tot).slice(0, 3 - pick.length).forEach(x => { x.above = true; pick.push(x); }); }
  // keep at least one option of each requested bedroom count when the budget allows it
  if(R.br && R.br.length > 1) R.br.forEach(n => { if(!pick.some(x => x.v.br===n)){ const alt = inB.find(x => x.v.br===n); if(alt){ pick = pick.slice(0, 2).concat(alt); } } });
  return {pick: pick.sort((a,b) => a.tot - b.tot), over, B, nights, all: rows.length};
}
const fmtD = x => fshort(x, 'ru');
const box = document.createElement('div');
box.className = 'card int-box int-req';
box.innerHTML = `<div class="hd">✨ Запрос клиента · вставьте сообщение из WhatsApp / Facebook / Telegram — AI разберёт и найдёт варианты</div>
  <textarea id="rqText" rows="3" placeholder="Например: Request Villa Bang Tao 2-3 bedrooms · 25/12 3 weeks · Budget 250-300k"></textarea>
  <div class="int-inline"><button type="button" class="btn primary" id="rqGo">Разобрать и подобрать варианты</button><button type="button" class="btn" id="rqFill">Только заполнить поиск</button><button type="button" class="btn" id="rqClr">Очистить</button></div>
  <div id="rqOut"></div>`;
$('#srForm').after(box);
let LASTR = null;
function showParsed(R, res){
  const chip = (k, v, guess) => `<span class="badge ${guess?'warn':''}">${k}: <b>${v}</b></span>`;
  const n = R.ci && R.co && !isNaN(R.ci) ? Math.round((R.co-R.ci)/DAY) : 0;
  const parts = [
    R.ai ? '<span class="badge ok">✨ разобрано AI</span>' : '',
    R.ci && !isNaN(R.ci) ? chip('Даты', `${fmtD(R.ci)} → ${fmtD(R.co)} · ${nightsW(n,'ru')}`) : chip('Даты','не найдены',1),
    chip('Спальни', R.br ? R.br.join('–') : 'любые', !R.br),
    chip('Гостей', R.g + (R.gGuess ? ' (по умолч.)' : ''), R.gGuess),
    R.qty > 1 ? chip('Вилл', R.qty) : '',
    R.bMax ? chip('Бюджет', `${R.bMin?fmt(R.bMin)+'–':'до '}${fmt(R.bMax)} THB${R.per==='night'?' / ночь':R.per==='month'?' / мес.':''}`) : chip('Бюджет','не указан',1),
    R.area.length ? chip('Район', R.area.join(', ')) : ''
  ].filter(Boolean).join(' ');
  const w = R.warn.concat(R.notes).map(x => `<div class="alert warn">${esc(x)}</div>`).join('');
  let r2 = '';
  if(res){ r2 = res.pick.length ? `<div class="alert ok">${res.over ? 'В бюджет ничего не входит — добавлены самые доступные варианты. ' : ''}В предложение добавлено: ${res.pick.map(x => `${esc(x.v.name)} · THB ${fmt(x.tot)}${x.above ? ' (чуть выше бюджета)' : ''}`).join('; ')}. Ниже готовы текст для WhatsApp и ссылка-предложение.</div>`
      : `<div class="alert sold"><div>На эти даты подходящих свободных вилл нет. Смотрите ближайшие даты в поиске ниже.</div></div>`; }
  $('#rqOut').innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:6px">${parts}</div>${w}${r2}`;
}
function applySearch(R){
  if(!R.ci || isNaN(R.ci)) return false;
  const set = (id, v) => { const el = $(id); el.value = v; el.dispatchEvent(new Event('input', {bubbles:true})); el.dispatchEvent(new Event('change', {bubbles:true})); };
  set('#sIn', isoD(R.ci)); set('#sOut', isoD(R.co)); set('#sG', R.g); set('#sQty', R.qty || 1);
  const n = Math.round((R.co-R.ci)/DAY), B = budgetFor(R, n); set('#sBud', B.max || '');
  const br = R.br && R.br.length === 1 ? String(R.br[0]) : 'all'; const b = document.querySelector(`#sBr [data-br="${br}"]`); if(b) b.click();
  return true;
}
// AI parse: Claude reads any language / format and returns the search fields; the rule parser stays as the fallback
let SAMPLE = null; (async () => { try { SAMPLE = await claude.use('sample'); } catch(e){ SAMPLE = null; } })();
const isoTo = s => /^\d{4}-\d{2}-\d{2}$/.test(s||'') ? parse(s) : NaN;
async function aiParse(raw){
  const R0 = parseReq(raw); if(!SAMPLE || !raw.trim()) return R0;
  const prompt = `You extract a villa rental request for Layantara Villa Resort (Layan, Phuket; 2- and 3-bedroom pool villas; prices in THB).
Today is ${isoD(TODAY)}. Dates without a year are the next occurrence on or after today. "3 weeks" = 21 nights, "a month" = the same date next month, "2 months" = same date two months later.
Return ONLY JSON: {"ci":"YYYY-MM-DD"|null,"co":"YYYY-MM-DD"|null,"bedrooms":[2]|[3]|[2,3]|null,"adults":n|null,"children":n|null,"villas":n|null,
"budget_min":n|null,"budget_max":n|null,"budget_currency":"THB"|"USD"|"RUB"|"EUR"|null,"budget_per":"stay"|"night"|"month"|null,"budget_each_villa":true|false,
"areas":["Bang Tao"],"pets":true|false,"notes_ru":["short notes in Russian: wishes the search cannot express, e.g. sea view, beachfront, transfer, baby cot, events"]}
If check-out is missing but a length is given, compute co. If there is nothing about dates, ci and co are null. Budget numbers are plain numbers (250k = 250000).
Message:
<<<${raw.slice(0, 3000)}>>>`;
  try {
    const j = await SAMPLE.json(prompt, {modelTier: 'quick'});
    const R = Object.assign({}, R0, {ai: true, warn: R0.warn.slice(), notes: R0.notes.slice()});
    const ci = isoTo(j.ci), co = isoTo(j.co);
    if(!isNaN(ci)){ R.ci = ci; R.co = !isNaN(co) && co > ci ? co : ci + 7*DAY; R.warn = R.warn.filter(w => !/Даты не распознаны|Срок не указан|Указан только месяц/.test(w)); if(isNaN(co)) R.warn.push('Срок не указан — взято 7 ночей'); }
    if(Array.isArray(j.bedrooms) && j.bedrooms.length){ const b = j.bedrooms.map(Number).filter(n => n===2 || n===3); if(b.length) R.br = b; }
    const g = (+j.adults || 0) + (+j.children || 0); if(g){ R.g = g; R.gGuess = false; }
    if(+j.villas > 1) R.qty = +j.villas;
    if(+j.budget_max > 0){ R.bMax = +j.budget_max; R.bMin = +j.budget_min || undefined; R.per = j.budget_per==='night' ? 'night' : j.budget_per==='month' ? 'month' : undefined; R.each = !!j.budget_each_villa;
      R.warn = R.warn.filter(w => !/USD/.test(w)); if(j.budget_currency && j.budget_currency!=='THB') R.warn.push(`Бюджет в ${j.budget_currency} — пересчитайте в THB`); }
    if(Array.isArray(j.areas) && j.areas.length) R.area = j.areas.map(String);
    if(j.pets && !R.notes.some(n => /питом/.test(n))) R.notes.push('С питомцем (+THB 10,000 залог)');
    if(Array.isArray(j.notes_ru)) j.notes_ru.slice(0, 4).forEach(n => { n = String(n).trim(); if(n && !R.notes.includes(n)) R.notes.push(n); });
    return R;
  } catch(e){ const R = Object.assign({}, R0, {warn: R0.warn.slice()}); if(!(e && e.code==='not_granted')) R.warn.push(e && e.code==='rate_limited' ? 'AI занят — разобрано по правилам' : 'AI не ответил — разобрано по правилам'); return R; }
}
$('#rqGo').addEventListener('click', async () => {
  const btn = $('#rqGo'), lab = btn.textContent; btn.disabled = true; if(SAMPLE) btn.textContent = 'AI разбирает…';
  let R; try { R = await aiParse($('#rqText').value || ''); } finally { btn.disabled = false; btn.textContent = lab; } LASTR = R;
  if(!applySearch(R)){ showParsed(R, null); return; }
  const res = pickOptions(R);
  if(res.pick.length){ $('#newOffer').click(); res.pick.forEach(x => BASKET.push({v:x.v.id, i:isoD(R.ci), o:isoD(R.co), l:0, g:R.g, s:+$('#share').value/100, a:1, u:''})); renderOffer(); }
  if(!$('#note').value && R.area.length) $('#note').value = '';
  showParsed(R, res);
  if(window.renderSearch) renderSearch();
});
$('#rqFill').addEventListener('click', async () => { const R = await aiParse($('#rqText').value || ''); applySearch(R); showParsed(R, null); });
$('#rqClr').addEventListener('click', () => { $('#rqText').value = ''; $('#rqOut').innerHTML = ''; });
window.__parseReq = parseReq; // for testing
})();

// ---------- Sales desk layout: four workspaces (tabs). The shared tab code is in the partner page (initTabs); here only the grouping.
DESK_TABS = [
  ['sell', () => TI('Sale','Продажа','ขาย'), ['search','calculator','offer']],
  ['bk',   () => TI('Bookings','Брони','การจอง'), ['occ','availability']],
  ['post', () => TI('Post','Пост','โพสต์'), ['post']],
  ['ref',  () => TI('Reference','Справочник','ข้อมูล'), ['villas','rates','terms','overview','contacts']]
]; DESK_TAB_KEY = 'lt-tab'; document.body.classList.add('int-tabs');
