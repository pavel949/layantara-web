// ===== Layantara core: villas, seasons, pricing, terms (shared by the Agent Desk and the client offer page) =====
const G = id => 'https://drive.google.com/drive/folders/' + id;
const FILM = 'https://drive.google.com/drive/folders/1FjqA4g1SHkgtm2YQSNbHx3sJ9-MijAVH';
const SITE = 'https://layantararesort.com/';
const PIN = 'https://www.google.com/maps/search/?api=1&query=8.0192824,98.3176731';
const VILLAS = [
 {id:'2gr', name:'2BR Garden Retreat', br:2, area:'115.75', img:'v26.jpg', gal:G('1dCKACKJtp28yFIOkxfKWxwWPuKGNdX-G'), d:[5600,6200,7500,9500,16500], m:[90000,120000,195000,80000],
  en:'Private pool villa with a garden-oriented setting and easy indoor-outdoor living.', ru:'Вилла с 2 спальнями, частным бассейном и садовой атмосферой, с удобным пространством для отдыха в доме и на открытом воздухе.', th: 'พูลวิลล่าส่วนตัวท่ามกลางสวน เชื่อมพื้นที่ในร่มและกลางแจ้งได้อย่างลงตัว'},
 {id:'2sup', name:'2BR Superior', br:2, area:'155.55–175.05', img:'v23.jpg', gal:G('1WzHnZT6i3x-ezr-taoHFvDZ3-ejGfdPt'), d:[6500,7200,8500,10500,18500], m:[105000,145000,220000,95000],
  en:'Spacious 2-bedroom private pool villa for families, couples travelling together and longer stays.', ru:'Просторная вилла с 2 спальнями и частным бассейном для семей, двух пар и длительного проживания.', th: 'พูลวิลล่าส่วนตัว 2 ห้องนอนที่กว้างขวาง เหมาะสำหรับครอบครัว คู่รักที่เดินทางด้วยกัน และการเข้าพักระยะยาว'},
 {id:'2gd', name:'2BR Grand Deluxe · Poolside Garden', br:2, area:'158.86–162.82', img:'v25.jpg', gal:G('1kru38Aw-yAGN9bbHU9pDup6cY9m9szt9'), d:[7700,8500,10000,12500,22500], m:[125000,175000,250000,115000],
  en:'Upgraded 2-bedroom category with a private pool and poolside garden setting.', ru:'Улучшенная категория с 2 спальнями, частным бассейном и садовой зоной у бассейна.', th: 'วิลล่า 2 ห้องนอนระดับอัปเกรด พร้อมสระว่ายน้ำส่วนตัวและสวนริมสระ'},
 {id:'3gr', name:'3BR Garden Retreat', br:3, area:'148', img:'v19.jpg', gal:G('1bbVuWq-d-QHZOKkpwcnxjzn16UBq4vZP'), d:[8100,9000,10700,13500,23500], m:[125000,170000,265000,115000],
  en:'3-bedroom private pool villa with a garden-oriented setting for families and small groups.', ru:'Вилла с 3 спальнями, частным бассейном и садовой атмосферой для семей и небольших компаний.', th: 'พูลวิลล่าส่วนตัว 3 ห้องนอนท่ามกลางสวน สำหรับครอบครัวและกลุ่มเล็ก'},
 {id:'3sup', name:'3BR Superior', br:3, area:'254.74–350', img:'v31.jpg', gal:G('17CmEFGnzIF3i2ilzyNieB0gAAhknrhAJ'), d:[8900,9900,11700,14500,25500], m:[150000,210000,295000,140000],
  en:'Substantially larger 3-bedroom private pool villa for families, groups and extended stays.', ru:'Значительно более просторная вилла с 3 спальнями и частным бассейном для семей, компаний и длительного проживания.', th: 'พูลวิลล่าส่วนตัว 3 ห้องนอนที่ใหญ่ขึ้นอย่างเห็นได้ชัด สำหรับครอบครัว กลุ่มเพื่อน และการเข้าพักระยะยาว'},
 {id:'3gd15', name:'3BR Grand Deluxe G1–G5', br:3, area:'379.8–379.9', img:'v34.jpg', gal:G('1abwuCfVQ5VWgzuHex3iREjPjWe5C303W'), d:[9700,10800,12700,16000,28000], m:[180000,250000,340000,160000],
  en:'Large-format 3-bedroom private pool villas with generous indoor and outdoor living areas.', ru:'Большие виллы с 3 спальнями и частным бассейном, с просторными внутренними и внешними зонами.', th: 'พูลวิลล่าส่วนตัว 3 ห้องนอนขนาดใหญ่ พร้อมพื้นที่นั่งเล่นทั้งในร่มและกลางแจ้งอย่างกว้างขวาง'},
 {id:'3gd67', name:'3BR Grand Deluxe G6–G7', br:3, area:'335.4–345.6', img:'v37.jpg', gal:G('1JcIXPIFryYsJ_DRfXpGqk1w9mJqQHKS9'), d:[13600,15000,17700,22100,39600], m:[210000,285000,380000,180000],
  en:'A separate Grand Deluxe subcategory with large private pool villas and generous living space.', ru:'Отдельная подкатегория Grand Deluxe: большие виллы с частным бассейном и просторными жилыми зонами.', th: 'หมวดย่อยของ Grand Deluxe ที่เป็นพูลวิลล่าส่วนตัวขนาดใหญ่ พร้อมพื้นที่นั่งเล่นกว้างขวาง'},
 {id:'3gd8', name:'3BR Grand Deluxe G8', br:3, area:'402.6', img:'v43.jpg', gal:G('1DjD0I6vWMIXO6xytHRP4t3xJ12wuN3Wp'), d:[14200,15700,18500,23100,41400], m:[240000,330000,430000,200000],
  en:'The flagship Grand Deluxe villa and the largest villa in the current collection.', ru:'Флагманская категория Grand Deluxe и самая большая вилла в текущем коммерческом инвентаре.', th: 'วิลล่า Grand Deluxe ระดับเรือธง และเป็นวิลล่าที่ใหญ่ที่สุดในคอลเลกชันปัจจุบัน'}
];
// Pavel and Reyaa edit prices there; the refresh imports them (build_ssot.py -> rates.json -> RATES below).
// d / m above are only a fallback copy of that tab (9 Oct 2026).
// Daily rates include VAT; monthly and 12-month rates are quoted without VAT and are grossed up by 7% here (rule 8 Oct 2026).
const RATES = /*RATES*/null/*RATESEND*/;
const VAT = 0.07;
const PUBLIC_MULT = 1.30;
const K_N = 1.10;
const K_M = PUBLIC_MULT / K_N;
const NET_K = 1 / PUBLIC_MULT;
const FLOOR_MULT = 1;
const REC_MULT = PUBLIC_MULT;        // default client price = public price
const LEASE_NET = NET_K;
const OWN_PUBLIC = PUBLIC_MULT;
const applyRates = (o, src) => { const d = src.d.slice(), m = src.m.slice(); o.dList = d; o.mList = m; o.d = d.map(x => Math.round(x * PUBLIC_MULT)); o.m = m.map(x => Math.round(x * (1 + VAT) * PUBLIC_MULT)); return o; };
VILLAS.forEach(v => applyRates(v, (RATES && RATES.cat && RATES.cat[v.id]) || v));
// A villa whose price differs from its category (edited per unit in the sheet) is priced on its own rates when that villa is chosen.
const UNIT_RATES = {}; if(RATES && RATES.unit) for(const u in RATES.unit) UNIT_RATES[u] = applyRates({}, RATES.unit[u]);
const rateVilla = (v, unit) => unit && UNIT_RATES[unit] ? Object.assign(Object.create(v), UNIT_RATES[unit]) : v;
const PHOTOS = {
 '2gr':['img/u/V7-1.jpg', 'img/u/V1-3.jpg', 'img/u/V1-6.jpg', 'img/u/V1-8.jpg', 'img/u/V1-1.jpg', 'img/u/V1-4.jpg', 'img/u/V7-2.jpg', 'img/u/V1-7.jpg', 'img/u/V7-5.jpg'],
 '2sup':['img/2sup-1.jpg', 'img/2sup-5.jpg', 'img/2sup-6.jpg', 'img/2sup-7.jpg', 'img/2sup-8.jpg', 'img/2sup-9.jpg', 'img/2sup-10.jpg', 'img/2sup-11.jpg', 'img/2sup-12.jpg', 'img/2sup-4.jpg', 'img/2sup-13.jpg'],
 '2gd':['img/u/B24-1.jpg', 'img/2gd-1.jpg', 'img/u/B24-3.jpg', 'img/u/B24-4.jpg', 'img/2gd-2.jpg', 'img/u/B24-5.jpg', 'img/u/B24-6.jpg', 'img/u/B24-7.jpg', 'img/u/B24-8.jpg', 'img/u/B24-9.jpg', 'img/u/B24-10.jpg', 'img/2gd-4.jpg'],
 '3gr':['img/u/V2-1.jpg', 'img/u/V2-2.jpg', 'img/u/V2-8.jpg', 'img/u/V2-3.jpg', 'img/u/V2-4.jpg', 'img/u/V2-5.jpg', 'img/u/V2-6.jpg', 'img/u/V2-7.jpg', 'img/u/V2-9.jpg'],
 '3sup':['img/u/GUY1-1.jpg', 'img/u/GUY1-4.jpg', 'img/u/GUY1-5.jpg', 'img/u/GUY1-9.jpg', 'img/u/GUY1-6.jpg', 'img/u/GUY1-7.jpg', 'img/u/GUY1-10.jpg', 'img/u/GUY2-3.jpg', 'img/u/GUY1-8.jpg', 'img/u/GUY1-3.jpg'],
 '3gd15':['img/u/G1-1.jpg', 'img/u/G1-2.jpg', 'img/u/G1-3.jpg', 'img/u/G1-4.jpg', 'img/u/G1-5.jpg', 'img/u/G1-6.jpg', 'img/u/G1-7.jpg', 'img/u/G1-8.jpg', 'img/u/G1-9.jpg', 'img/u/G1-10.jpg'],
 '3gd67':['img/u/G7-2.jpg', 'img/u/G7-1.jpg', 'img/u/G7-5.jpg', 'img/u/G7-9.jpg', 'img/u/G6-4.jpg', 'img/u/G6-3.jpg', 'img/u/G6-5.jpg', 'img/u/G7-7.jpg', 'img/u/G7-10.jpg', 'img/u/G7-6.jpg', 'img/u/G7-8.jpg', 'img/u/G6-9.jpg'],
 '3gd8':['img/G8-2.jpg', 'img/G8-11.jpg', 'img/G8-3.jpg', 'img/G8-6.jpg', 'img/G8-1.jpg', 'img/G8-7.jpg', 'img/G8-5.jpg', 'img/G8-8.jpg', 'img/G8-10.jpg', 'img/G8-12.jpg', 'img/G8-9.jpg', 'img/G8-13.jpg']
};
// Photos of an individual villa (code → files). Falls back to the category photos.
const UPHOTOS = {
 'B24':['img/u/B24-1.jpg', 'img/u/B24-2.jpg', 'img/u/B24-3.jpg', 'img/u/B24-4.jpg', 'img/u/B24-5.jpg', 'img/u/B24-6.jpg', 'img/u/B24-7.jpg', 'img/u/B24-8.jpg', 'img/u/B24-9.jpg', 'img/u/B24-10.jpg'],
 'G1':['img/u/G1-1.jpg', 'img/u/G1-2.jpg', 'img/u/G1-3.jpg', 'img/u/G1-4.jpg', 'img/u/G1-5.jpg', 'img/u/G1-6.jpg', 'img/u/G1-7.jpg', 'img/u/G1-8.jpg', 'img/u/G1-9.jpg', 'img/u/G1-10.jpg'],
 'G2':['img/u/G2-2.jpg', 'img/u/G2-3.jpg', 'img/u/G2-4.jpg', 'img/u/G2-5.jpg', 'img/u/G2-6.jpg', 'img/u/G2-7.jpg', 'img/u/G2-8.jpg', 'img/u/G2-9.jpg', 'img/u/G2-10.jpg', 'img/u/G2-1.jpg'],
 'G3':['img/u/G3-1.jpg', 'img/u/G3-2.jpg', 'img/u/G3-3.jpg', 'img/u/G3-4.jpg', 'img/u/G3-5.jpg', 'img/u/G3-6.jpg', 'img/u/G3-7.jpg', 'img/u/G3-8.jpg', 'img/u/G3-9.jpg', 'img/u/G3-10.jpg'],
 'G4':['img/u/G4-1.jpg', 'img/u/G4-2.jpg', 'img/u/G4-3.jpg', 'img/u/G4-4.jpg', 'img/u/G4-5.jpg', 'img/u/G4-6.jpg', 'img/u/G4-7.jpg'],
 'G5':['img/u/G5-2.jpg', 'img/u/G5-3.jpg', 'img/u/G5-4.jpg', 'img/u/G5-5.jpg', 'img/u/G5-6.jpg', 'img/u/G5-7.jpg', 'img/u/G5-8.jpg', 'img/u/G5-9.jpg', 'img/u/G5-10.jpg', 'img/u/G5-1.jpg'],
 'G6':['img/u/G6-2.jpg', 'img/u/G6-3.jpg', 'img/u/G6-4.jpg', 'img/u/G6-5.jpg', 'img/u/G6-6.jpg', 'img/u/G6-7.jpg', 'img/u/G6-8.jpg', 'img/u/G6-9.jpg', 'img/u/G6-10.jpg', 'img/u/G6-1.jpg'],
 'G7':['img/u/G7-1.jpg', 'img/u/G7-2.jpg', 'img/u/G7-3.jpg', 'img/u/G7-4.jpg', 'img/u/G7-5.jpg', 'img/u/G7-6.jpg', 'img/u/G7-7.jpg', 'img/u/G7-8.jpg', 'img/u/G7-9.jpg', 'img/u/G7-10.jpg'],
 'G8':['img/G8-2.jpg', 'img/G8-11.jpg', 'img/G8-3.jpg', 'img/G8-6.jpg', 'img/G8-1.jpg', 'img/G8-7.jpg', 'img/G8-5.jpg', 'img/G8-8.jpg', 'img/G8-10.jpg', 'img/G8-12.jpg', 'img/G8-9.jpg', 'img/G8-13.jpg'],
 'GUY1':['img/u/GUY1-1.jpg', 'img/u/GUY1-2.jpg', 'img/u/GUY1-3.jpg', 'img/u/GUY1-4.jpg', 'img/u/GUY1-5.jpg', 'img/u/GUY1-6.jpg', 'img/u/GUY1-7.jpg', 'img/u/GUY1-8.jpg', 'img/u/GUY1-9.jpg', 'img/u/GUY1-10.jpg'],
 'GUY2':['img/u/GUY2-2.jpg', 'img/u/GUY2-3.jpg', 'img/u/GUY2-4.jpg', 'img/u/GUY2-5.jpg', 'img/u/GUY2-6.jpg', 'img/u/GUY2-7.jpg', 'img/u/GUY2-8.jpg', 'img/u/GUY2-9.jpg', 'img/u/GUY2-10.jpg', 'img/u/GUY2-1.jpg'],
 'V1':['img/u/V1-1.jpg', 'img/u/V1-2.jpg', 'img/u/V1-3.jpg', 'img/u/V1-4.jpg', 'img/u/V1-5.jpg', 'img/u/V1-6.jpg', 'img/u/V1-7.jpg', 'img/u/V1-8.jpg'],
 'V2':['img/u/V2-1.jpg', 'img/u/V2-2.jpg', 'img/u/V2-3.jpg', 'img/u/V2-4.jpg', 'img/u/V2-5.jpg', 'img/u/V2-6.jpg', 'img/u/V2-7.jpg', 'img/u/V2-8.jpg', 'img/u/V2-9.jpg'],
 'V3':['img/u/V3-1.jpg', 'img/u/V3-2.jpg', 'img/u/V3-3.jpg', 'img/u/V3-4.jpg', 'img/u/V3-5.jpg', 'img/u/V3-6.jpg', 'img/u/V3-7.jpg', 'img/u/V3-8.jpg', 'img/u/V3-9.jpg'],
 'V4':['img/u/V4-1.jpg', 'img/u/V4-2.jpg', 'img/u/V4-3.jpg', 'img/u/V4-4.jpg', 'img/u/V4-5.jpg', 'img/u/V4-6.jpg', 'img/u/V4-7.jpg', 'img/u/V4-8.jpg', 'img/u/V4-9.jpg'],
 'V5':['img/u/V5-1.jpg', 'img/u/V5-2.jpg', 'img/u/V5-3.jpg', 'img/u/V5-4.jpg', 'img/u/V5-5.jpg', 'img/u/V5-6.jpg', 'img/u/V5-7.jpg', 'img/u/V5-8.jpg', 'img/u/V5-9.jpg'],
 'V6':['img/u/V6-1.jpg', 'img/u/V6-2.jpg', 'img/u/V6-3.jpg', 'img/u/V6-4.jpg', 'img/u/V6-5.jpg', 'img/u/V6-6.jpg', 'img/u/V6-7.jpg', 'img/u/V6-8.jpg', 'img/u/V6-9.jpg'],
 'V7':['img/u/V7-1.jpg', 'img/u/V7-2.jpg', 'img/u/V7-3.jpg', 'img/u/V7-4.jpg', 'img/u/V7-5.jpg', 'img/u/V7-6.jpg']
};
// Villas without their own photos show a reference villa of the same category (clearly labelled), else the category photos.
const PHOTO_REF = {'2gd':'B24', '3sup':'GUY1'}; // 2sup: no verified villa photos yet (A12 set is AI-generated, removed 13 Oct 2026) — category photos
const PHOTO_REF_SKIP = {B23:1}; // different building type: category photos
VILLAS.forEach(v => { v.imgs = PHOTOS[v.id] || []; v.img = v.imgs[0] || 's45.jpg'; });
// Swipeable photo gallery (scroll-snap); arrows and dots are wired by bindCarousels().
function carHTML(v, note){
  const imgs = v.imgs.length ? v.imgs : ['s45.jpg'];
  return `<div class="car" data-car>
    <div class="car-track">${imgs.map((src,i)=>`<img src="${src}" alt="${v.name} ${i+1}" loading="${i?'lazy':'eager'}" draggable="false">`).join('')}</div>
    ${imgs.length>1?`<button type="button" class="car-btn prev" data-car-go="-1" aria-label="Previous photo">‹</button><button type="button" class="car-btn next" data-car-go="1" aria-label="Next photo">›</button><div class="car-dots">${imgs.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}
    ${!v.imgs.length && note ? `<span class="car-note">${note}</span>` : ''}
  </div>`;
}
function bindCarousels(root){
  (root||document).querySelectorAll('[data-car]:not([data-bound])').forEach(c => {
    c.dataset.bound = '1';
    const tr = c.querySelector('.car-track'), dots = c.querySelectorAll('.car-dots i');
    tr.addEventListener('scroll', () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); dots.forEach((d,j) => d.classList.toggle('on', i===j)); }, {passive:true});
    c.querySelectorAll('[data-car-go]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation();
      const n = tr.children.length, i = Math.round(tr.scrollLeft / tr.clientWidth), j = (i + (+b.dataset.carGo) + n) % n;
      tr.scrollTo({left: j * tr.clientWidth, behavior: 'smooth'}); }));
  });
}
const DS = [
 {k:'G', en:'Green', ru:'Зелёный', th: 'กรีนซีซั่น', cen:'Low (green) season', cru:'Низкий (зелёный) сезон', cth: 'โลว์ซีซั่น (กรีนซีซั่น)', c:'--s-green', den:'May–Sep', dru:'май–сен', dth: 'พ.ค.–ก.ย.'},
 {k:'S', en:'Shoulder', ru:'Межсезонье', th: 'ชอลเดอร์ซีซั่น', cen:'Shoulder season', cru:'Межсезонье', cth: 'ชอลเดอร์ซีซั่น', c:'--s-shoulder', den:'Apr & Oct', dru:'апр. и окт.', dth: 'เม.ย. และ ต.ค.'},
 {k:'H', en:'High', ru:'Высокий', th: 'ไฮซีซั่น', cen:'High season', cru:'Высокий сезон', cth: 'ไฮซีซั่น', c:'--s-high', den:'1 Nov–16 Dec · 11 Jan–31 Mar', dru:'1 нояб.–16 дек. · 11 янв.–31 мар.', dth: '1 พ.ย.–16 ธ.ค. · 11 ม.ค.–31 มี.ค.'},
 {k:'P', en:'Peak', ru:'Пик', th: 'พีคซีซั่น', cen:'Peak season', cru:'Пиковый сезон', cth: 'พีคซีซั่น', c:'--s-peak', den:'22 Dec–10 Jan', dru:'22 дек.–10 янв.', dth: '22 ธ.ค.–10 ม.ค.'},
 {k:'E', en:'Festive', ru:'Праздники', th: 'ช่วงเทศกาล', cen:'Festive season', cru:'Праздничный сезон', cth: 'ช่วงเทศกาล', c:'--s-edc', den:'17–21 Dec', dru:'17–21 дек.', dth: '17–21 ธ.ค.'}
];
const MS = [
 {k:'L', en:'Low', ru:'Низкий', th: 'โลว์ซีซั่น', cen:'Low season', cru:'Низкий сезон', cth: 'โลว์ซีซั่น', c:'--s-green', den:'Apr–Oct', dru:'апр.–окт.', dth: 'เม.ย.–ต.ค.'},
 {k:'S', en:'Shoulder', ru:'Межсезонье', th: 'ชอลเดอร์ซีซั่น', cen:'Shoulder season', cru:'Межсезонье', cth: 'ชอลเดอร์ซีซั่น', c:'--s-shoulder', den:'Nov & Mar', dru:'нояб. и мар.', dth: 'พ.ย. และ มี.ค.'},
 {k:'H', en:'High', ru:'Высокий', th: 'ไฮซีซั่น', cen:'High season', cru:'Высокий сезон', cth: 'ไฮซีซั่น', c:'--s-high', den:'Dec–Feb', dru:'дек.–февр.', dth: 'ธ.ค.–ก.พ.'}
];
const RESORT = {
 en:['39 villas, each with its own large pool; many with a private garden','Every villa looks onto its pool, or onto its pool and garden','Pet friendly','116–403 m² per villa, 2 or 3 bedrooms, full kitchen','Reception, restaurant and 24/7 concierge on site','Gated, guarded private territory','Shuttle to Layan Beach: about 7 minutes','Laguna 3 minutes, airport 25 minutes','Daily, monthly and 12-month stays','Families, groups and retreats return year after year'],
 ru:['39 вилл, у каждой свой большой бассейн; у многих — собственный сад','Из каждой виллы вид на свой бассейн или на бассейн и сад','Можно с питомцами','116–403 м² на виллу, 2 или 3 спальни, полноценная кухня','Ресепшн, ресторан и консьерж 24/7 на территории','Закрытая охраняемая территория','Шаттл до пляжа Лаян: около 7 минут','Лагуна — 3 минуты, аэропорт — 25 минут','Посуточно, помесячно и на 12 месяцев','Семьи, компании и ретриты возвращаются из года в год'], th: ['วิลล่า 39 หลัง ทุกหลังมีสระว่ายน้ำขนาดใหญ่ของตัวเอง หลายหลังมีสวนส่วนตัว','ทุกวิลล่ามองเห็นสระว่ายน้ำ หรือทั้งสระว่ายน้ำและสวน','รับสัตว์เลี้ยง','116–403 m² ต่อวิลล่า 2 หรือ 3 ห้องนอน พร้อมครัวครบชุด','แผนกต้อนรับ ร้านอาหาร และคอนเซียร์จ 24/7 ในรีสอร์ต','พื้นที่ส่วนตัวมีรั้วรอบและรักษาความปลอดภัย','รถรับส่งไปหาดลายัน: ประมาณ 7 นาที','ลากูน่า 3 นาที สนามบิน 25 นาที','เข้าพักรายวัน รายเดือน และเช่า 12 เดือน','ครอบครัว กลุ่มเพื่อน และรีทรีตกลับมาพักทุกปี']
};
// One resort description, used by the desk overview, the WhatsApp message and the client page (no duplicates).
const RESORT_TXT = {
 en:'Layantara is a gated resort of 39 private-pool villas set in a tropical garden in Layan, 3 minutes from Laguna and 7 minutes from Layan Beach. Each villa is a home of its own: two or three bedrooms, a full kitchen and a large pool, many with a private garden, from 116 to 403 m². Every villa looks onto its pool, or its pool and garden. Reception, a restaurant, a 24/7 concierge and a beach shuttle are on site, and pets are welcome. Families, groups and long-stay guests come back year after year for the privacy, the space, the service and the location.',
 ru:'Layantara — закрытый курорт из 39 вилл с собственными бассейнами в тропическом саду Лаяна: 3 минуты до Лагуны и 7 минут до пляжа Лаян. Каждая вилла — отдельный дом: две или три спальни, полноценная кухня и большой бассейн, у многих — собственный сад, от 116 до 403 м². Из каждой виллы вид на свой бассейн или на бассейн и сад. На территории работают ресепшн, ресторан, консьерж 24/7 и шаттл до пляжа, а с питомцами здесь рады. Семьи, компании и гости на долгий срок возвращаются к нам из года в год — за приватностью, простором, сервисом и расположением.', th: 'Layantara คือรีสอร์ตพูลวิลล่าส่วนตัว 39 หลัง ในพื้นที่ส่วนตัวมีรั้วรอบและรักษาความปลอดภัย ท่ามกลางสวนเขตร้อนในย่านลายัน ห่างจากลากูน่าเพียง 3 นาที และหาดลายัน 7 นาที วิลล่าทุกหลังเปรียบเสมือนบ้านของคุณเอง: 2 หรือ 3 ห้องนอน ครัวครบชุด และสระว่ายน้ำขนาดใหญ่ หลายหลังมีสวนส่วนตัว ขนาดตั้งแต่ 116 ถึง 403 m² ทุกวิลล่ามองเห็นสระว่ายน้ำ หรือทั้งสระและสวน ในรีสอร์ตมีแผนกต้อนรับ ร้านอาหาร คอนเซียร์จ 24/7 และรถรับส่งไปชายหาด และยินดีต้อนรับสัตว์เลี้ยง ครอบครัว กลุ่มเพื่อน และผู้เข้าพักระยะยาวต่างกลับมาทุกปี เพราะความเป็นส่วนตัว พื้นที่กว้างขวาง บริการ และทำเลที่ตั้ง'};
const AMEN = [
 {k:'concierge', en:'24/7 concierge', ru:'Консьерж 24/7', th: 'คอนเซียร์จ 24/7', den:'Transfers, tours, restaurant bookings and any request, day and night.', dru:'Трансферы, экскурсии, бронирование ресторанов и любые просьбы — днём и ночью.', dth: 'รถรับส่ง ทัวร์ จองร้านอาหาร และทุกคำขอ ทั้งกลางวันและกลางคืน', ic:'<path d="M4 18v-6a8 8 0 0 1 16 0v6M4 18a2 2 0 0 0 2 2h1v-6H6a2 2 0 0 0-2 2zM20 18a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2z"/>'},
 {k:'reception', en:'Reception', ru:'Ресепшн', th: 'แผนกต้อนรับ', den:'Check-in, keys and help on site.', dru:'Заселение, ключи и помощь прямо на месте.', dth: 'เช็กอิน รับกุญแจ และช่วยเหลือในรีสอร์ต', ic:'<path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 9V7M10 7h4"/>'},
 {k:'restaurant', en:'Restaurant on site', ru:'Ресторан на территории', th: 'ร้านอาหารในรีสอร์ต', den:'Breakfast is included in daily stays; lunch and dinner without leaving the resort.', dru:'Завтрак включён в посуточное проживание; обед и ужин — не выходя с территории.', dth: 'รวมอาหารเช้าสำหรับการเข้าพักรายวัน มื้อกลางวันและมื้อเย็นได้โดยไม่ต้องออกจากรีสอร์ต', ic:'<path d="M7 2v20M4 2v6a3 3 0 0 0 6 0V2M17 2c-2 2-3 4-3 7h3v13"/>'},
 {k:'shuttle', en:'Beach shuttle', ru:'Шаттл до пляжа', th: 'รถรับส่งไปชายหาด', den:'The resort shuttle takes you to Layan Beach in about 7 minutes.', dru:'Шаттл курорта довезёт до пляжа Лаян примерно за 7 минут.', dth: 'รถรับส่งของรีสอร์ตพาคุณไปหาดลายันในเวลาประมาณ 7 นาที', ic:'<rect x="3" y="6" width="18" height="11" rx="2"/><path d="M3 11h18M7 17v2M17 17v2"/>'},
 {k:'security', en:'Gated and guarded', ru:'Закрытая территория', th: 'มีรั้วรอบและรักษาความปลอดภัย', den:'A private territory with security around the clock.', dru:'Частная территория с круглосуточной охраной.', dth: 'พื้นที่ส่วนตัวพร้อมรักษาความปลอดภัยตลอด 24 ชั่วโมง', ic:'<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/>'},
 {k:'pool', en:'Large private pool', ru:'Большой собственный бассейн', th: 'สระว่ายน้ำส่วนตัวขนาดใหญ่', den:'Every villa has its own pool, with a pool view or a pool and garden view.', dru:'У каждой виллы свой бассейн: вид на бассейн или на бассейн и сад.', dth: 'วิลล่าทุกหลังมีสระว่ายน้ำของตัวเอง พร้อมวิวสระ หรือวิวสระและสวน', ic:'<path d="M2 16c2 0 2-1.5 4-1.5S8 16 10 16s2-1.5 4-1.5S16 16 18 16s2-1.5 4-1.5M2 20c2 0 2-1.5 4-1.5S8 20 10 20s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M8 12V5a2 2 0 0 1 4 0M16 12V5a2 2 0 0 0-4 0"/>'},
 {k:'kitchen', en:'Ready for any length of stay', ru:'Для отдыха любой длины', th: 'พร้อมสำหรับการเข้าพักทุกระยะเวลา', den:'A full kitchen and everything you need for a week or a whole season.', dru:'Полноценная кухня и всё необходимое — на неделю или на весь сезон.', dth: 'ครัวครบชุดและทุกสิ่งที่คุณต้องการ ไม่ว่าจะพักหนึ่งสัปดาห์หรือทั้งซีซั่น', ic:'<path d="M4 10h16v10H4zM4 14h16M9 7c0-1 1-2 1-3M14 7c0-1 1-2 1-3"/>'},
 {k:'pets', en:'Pet friendly', ru:'Можно с питомцами', th: 'รับสัตว์เลี้ยง', den:'Pets are welcome, with an additional refundable deposit of THB 10,000. Mention your pet in the booking request.', dru:'Питомцам рады, дополнительный возвратный залог THB 10,000. Укажите питомца в запросе на бронирование.', dth: 'ยินดีต้อนรับสัตว์เลี้ยง โดยมีเงินประกันเพิ่มเติม THB 10,000 (คืนเงินได้) โปรดแจ้งเรื่องสัตว์เลี้ยงในคำขอจอง', ic:'<circle cx="5" cy="10" r="2"/><circle cx="9" cy="5" r="2"/><circle cx="15" cy="5" r="2"/><circle cx="19" cy="10" r="2"/><path d="M12 11c-3 0-6 4-6 7 0 2 2 3 6 3s6-1 6-3c0-3-3-7-6-7z"/>'},
 {k:'parking', en:'Private parking', ru:'Своя парковка', th: 'ที่จอดรถส่วนตัว', den:'Parking inside the resort.', dru:'Парковка на территории комплекса.', dth: 'ที่จอดรถภายในรีสอร์ต', ic:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>'}
];
// Why guests return (client page), distances, audience fit, partner pitch and objections. Facts confirmed by Pavel 8 Oct 2026.
const WHY = [
 {en:'Privacy', ru:'Приватность', th: 'ความเป็นส่วนตัว', den:'Your own house and pool on a gated, guarded territory, with a view of your pool or your pool and garden. No shared pool, no hotel corridors.', dru:'Свой дом и бассейн на закрытой охраняемой территории, с видом на свой бассейн или на бассейн и сад. Без общего бассейна и гостиничных коридоров.', dth: 'บ้านและสระว่ายน้ำของคุณเองในพื้นที่ส่วนตัวมีรั้วรอบและรักษาความปลอดภัย พร้อมวิวสระ หรือวิวสระและสวน ไม่มีสระรวม ไม่มีทางเดินแบบโรงแรม'},
 {en:'Space', ru:'Простор', th: 'พื้นที่', den:'116 to 403 m² per villa, two or three bedrooms, a full kitchen and a large private pool. Room for everyone.', dru:'От 116 до 403 м² на виллу, две или три спальни, полноценная кухня и большой собственный бассейн. Места хватит всем.', dth: '116 ถึง 403 m² ต่อวิลล่า 2 หรือ 3 ห้องนอน ครัวครบชุด และสระว่ายน้ำส่วนตัวขนาดใหญ่ มีพื้นที่เพียงพอสำหรับทุกคน'},
 {en:'Service', ru:'Сервис', th: 'บริการ', den:'Reception, a restaurant and a 24/7 concierge on site. Requests are handled quickly and quietly.', dru:'Ресепшн, ресторан и консьерж 24/7 прямо на территории. Просьбы решаются быстро и без лишнего шума.', dth: 'แผนกต้อนรับ ร้านอาหาร และคอนเซียร์จ 24/7 ในรีสอร์ต ทุกคำขอได้รับการดูแลอย่างรวดเร็วและไม่รบกวน'},
 {en:'Location', ru:'Расположение', th: 'ทำเลที่ตั้ง', den:'Quiet Layan: 3 minutes to Laguna, 7 to the beach, 25 to the airport.', dru:'Тихий Лаян: 3 минуты до Лагуны, 7 — до пляжа, 25 — до аэропорта.', dth: 'ลายันที่เงียบสงบ: 3 นาทีถึงลากูน่า 7 นาทีถึงชายหาด 25 นาทีถึงสนามบิน'}
];
// Views: categories with a garden get "pool & garden view", the rest "pool view" (from category descriptions; confirm 2sup/3sup have no garden).
const GARDEN_CATS = ['2gr','3gr','2gd','3gd15','3gd67','3gd8'];
const viewTxt = (v, L) => GARDEN_CATS.includes(v.id) ? (L==='ru' ? 'Вид на бассейн и сад' : L==='th' ? 'วิวสระว่ายน้ำและสวน' : 'Pool & garden view') : (L==='ru' ? 'Вид на бассейн' : L==='th' ? 'วิวสระว่ายน้ำ' : 'Pool view');
const DIST = [{en:'Laguna Phuket', ru:'Лагуна Пхукет', th: 'ลากูน่า ภูเก็ต', m:3}, {en:'Layan Beach', ru:'Пляж Лаян', th: 'หาดลายัน', m:7}, {en:'Phuket Airport', ru:'Аэропорт Пхукета', th: 'สนามบินภูเก็ต', m:25}];
const distTxt = (d, L) => `${d[L]} · ${d.m} ${L==='ru' ? 'мин' : L==='th' ? 'นาที' : 'min'}`;
const FIT = {
 family:{en:'For your family', ru:'Для Вашей семьи', th: 'สำหรับครอบครัวของคุณ', den:'The pool is steps from the bedroom, on a guarded territory: children swim within sight, and parents can rest. Your own kitchen, no hotel schedule, and the family pet is welcome too.', dru:'Бассейн в нескольких шагах от спальни, на охраняемой территории: дети плавают на виду, а взрослые отдыхают. Своя кухня, никакого гостиничного распорядка — и семейного питомца тоже можно взять с собой.', dth: 'สระว่ายน้ำอยู่ห่างจากห้องนอนเพียงไม่กี่ก้าว ในพื้นที่ที่มีการรักษาความปลอดภัย เด็ก ๆ ว่ายน้ำได้ในสายตาผู้ปกครอง และผู้ใหญ่ได้พักผ่อนเต็มที่ มีครัวของตัวเอง ไม่ต้องทำตามตารางของโรงแรม และยินดีต้อนรับสัตว์เลี้ยงของครอบครัวด้วย'},
 group:{en:'For your group', ru:'Для Вашей компании', th: 'สำหรับกลุ่มของคุณ', den:'Several villas on one territory: everyone has their own house and pool, and you are together for dinner. One contact for the whole group, including retreats and celebrations.', dru:'Несколько вилл на одной территории: у каждого свой дом и бассейн, а ужинать можно вместе. Один контакт на всю группу — в том числе для ретритов и праздников.', dth: 'วิลล่าหลายหลังในพื้นที่เดียวกัน ทุกคนมีบ้านและสระว่ายน้ำของตัวเอง แต่ยังได้มาร่วมมื้อเย็นด้วยกัน มีผู้ประสานงานคนเดียวสำหรับทั้งกลุ่ม รวมถึงรีทรีตและงานเฉลิมฉลอง'},
 long:{en:'For your long stay', ru:'Для долгого проживания', th: 'สำหรับการพักระยะยาว', den:'A fixed monthly price, with weekly cleaning and pool and garden care included. A fully equipped home in Phuket for the season.', dru:'Фиксированная цена за месяц, уборка раз в неделю, уход за бассейном и садом включены. Полностью оборудованный дом на Пхукете на весь сезон.', dth: 'ราคารายเดือนคงที่ รวมทำความสะอาดรายสัปดาห์ และดูแลสระว่ายน้ำและสวน บ้านพร้อมอยู่ครบครันในภูเก็ตตลอดทั้งซีซั่น'},
 quiet:{en:'For a quiet holiday', ru:'Для спокойного отдыха', th: 'สำหรับวันหยุดที่เงียบสงบ', den:'Your own pool instead of a hotel room, with the resort\'s service whenever you need it.', dru:'Свой бассейн вместо гостиничного номера — и сервис курорта, когда он нужен.', dth: 'สระว่ายน้ำของคุณเองแทนห้องพักโรงแรม พร้อมบริการของรีสอร์ตทุกครั้งที่คุณต้องการ'}
};
function fitKey(rs){ if(rs.some(r => r.kind==='monthly' || r.kind==='lease')) return 'long'; const g = Math.max(0, ...rs.map(r => +r.guests || 0)); if(g>=7) return 'group'; if(g>=3 || rs.some(r => r.v && r.v.br===3)) return 'family'; return 'quiet'; }
const PITCH = {
 s10:{en:'Layantara is 39 private-pool villas on one gated, guarded territory in Layan: the space of a private villa with the service of a resort. Reception, a restaurant, a 24/7 concierge, 7 minutes to the beach and 3 to Laguna. Many guests come back every year.',
      ru:'Layantara — 39 вилл с собственными бассейнами на одной закрытой охраняемой территории в Лаяне: простор частной виллы и сервис курорта. Ресепшн, ресторан, консьерж 24/7, 7 минут до пляжа и 3 — до Лагуны. Многие гости возвращаются каждый год.', th: 'Layantara คือพูลวิลล่าส่วนตัว 39 หลัง ในพื้นที่ส่วนตัวมีรั้วรอบและรักษาความปลอดภัยแห่งเดียวในลายัน: ความกว้างขวางของวิลล่าส่วนตัว พร้อมบริการระดับรีสอร์ต มีแผนกต้อนรับ ร้านอาหาร คอนเซียร์จ 24/7 ห่างชายหาด 7 นาที และลากูน่า 3 นาที ผู้เข้าพักจำนวนมากกลับมาทุกปี'},
 s30:{en:'Most villas in Phuket are one house and one owner on WhatsApp. Layantara is 39 villas with private pools, two or three bedrooms and 116 to 403 m² each, on one gated, guarded territory with a team on site. You get privacy and room for the whole family, plus reception, a restaurant, a 24/7 concierge and a shuttle to Layan Beach, 7 minutes away. Laguna is 3 minutes, the airport 25. Every villa has a full kitchen, so it works for a week or a whole winter, and pets are welcome. That is why so many guests come back.',
      ru:'Большинство вилл на Пхукете — это один дом и хозяин в WhatsApp. Layantara — 39 вилл с собственными бассейнами, две или три спальни, от 116 до 403 м², на одной закрытой охраняемой территории с командой на месте. Вы получаете приватность и простор для всей семьи, а ещё ресепшн, ресторан, консьерж 24/7 и шаттл до пляжа Лаян — 7 минут. До Лагуны 3 минуты, до аэропорта 25. В каждой вилле полноценная кухня, поэтому здесь удобно и на неделю, и на всю зиму, а питомцев тоже можно взять с собой. Поэтому многие гости возвращаются снова.', th: 'วิลล่าส่วนใหญ่ในภูเก็ตคือบ้านหนึ่งหลังกับเจ้าของหนึ่งคนที่ติดต่อผ่าน WhatsApp แต่ Layantara คือวิลล่า 39 หลังพร้อมสระว่ายน้ำส่วนตัว 2 หรือ 3 ห้องนอน ขนาด 116 ถึง 403 m² ในพื้นที่ส่วนตัวมีรั้วรอบและรักษาความปลอดภัยแห่งเดียว พร้อมทีมงานประจำรีสอร์ต คุณได้ทั้งความเป็นส่วนตัวและพื้นที่สำหรับทั้งครอบครัว พร้อมแผนกต้อนรับ ร้านอาหาร คอนเซียร์จ 24/7 และรถรับส่งไปหาดลายันซึ่งอยู่ห่างไป 7 นาที ลากูน่า 3 นาที สนามบิน 25 นาที ทุกวิลล่ามีครัวครบชุด จึงเหมาะทั้งการพักหนึ่งสัปดาห์หรือตลอดฤดูหนาว และรับสัตว์เลี้ยง นี่คือเหตุผลที่ผู้เข้าพักจำนวนมากกลับมาอีก'}
};
const OBJ = [
 {qen:'It is not on the beach.', qru:'Это не первая линия.', qth: 'ไม่ได้อยู่ติดชายหาด', aen:'That is why it is quiet. The beach is 7 minutes away by the resort shuttle, and the villa has its own large pool. Your client gets both without paying beachfront prices.', aru:'Поэтому здесь тихо. До пляжа 7 минут на шаттле курорта, а у виллы свой большой бассейн. Клиент получает и то и другое без переплаты за первую линию.', ath: 'จึงเงียบสงบ ชายหาดอยู่ห่างเพียง 7 นาทีด้วยรถรับส่งของรีสอร์ต และวิลล่ามีสระว่ายน้ำขนาดใหญ่ของตัวเอง ลูกค้าของคุณได้ทั้งสองอย่างโดยไม่ต้องจ่ายราคาแบบติดชายหาด'},
 {qen:'A private villa in Bang Tao is cheaper.', qru:'В Банг Тао частная вилла дешевле.', qth: 'วิลล่าส่วนตัวในบางเทาราคาถูกกว่า', aen:'Compare what is included: a guarded territory, reception, a restaurant, a 24/7 concierge and a shuttle. With a stand-alone villa your client deals with the owner alone.', aru:'Сравните, что входит в цену: охраняемая территория, ресепшн, ресторан, консьерж 24/7 и шаттл. В отдельной вилле клиент остаётся один на один с хозяином.', ath: 'ลองเทียบสิ่งที่รวมอยู่ในราคา: พื้นที่ที่มีการรักษาความปลอดภัย แผนกต้อนรับ ร้านอาหาร คอนเซียร์จ 24/7 และรถรับส่ง หากเป็นวิลล่าเดี่ยว ลูกค้าของคุณต้องติดต่อกับเจ้าของเพียงลำพัง'},
 {qen:'Is it a hotel or a villa?', qru:'Это отель или вилла?', qth: 'เป็นโรงแรมหรือวิลล่า?', aen:'A villa with resort service: a whole house with a kitchen and pool, and a team on site.', aru:'Вилла с сервисом курорта: целый дом с кухней и бассейном, а команда — рядом.', ath: 'เป็นวิลล่าพร้อมบริการระดับรีสอร์ต: บ้านทั้งหลังพร้อมครัวและสระว่ายน้ำ และมีทีมงานประจำรีสอร์ต'},
 {qen:'What if something breaks?', qru:'А если что-то сломается?', qth: 'ถ้ามีอะไรเสียจะทำอย่างไร?', aen:'The team is on site 24/7, so a request goes straight to the people who fix it, not to an owner abroad.', aru:'Команда на месте круглосуточно: просьба сразу попадает к тем, кто решает вопрос, а не к хозяину за границей.', ath: 'ทีมงานประจำรีสอร์ตตลอด 24/7 คำขอจึงส่งตรงถึงคนที่ซ่อมได้ทันที ไม่ใช่เจ้าของที่อยู่ต่างประเทศ'},
 {qen:'Can a big group stay together?', qru:'Большая компания поместится вместе?', qth: 'กลุ่มใหญ่พักด้วยกันได้ไหม?', aen:'Yes, several villas on one territory. Ask Reservations which villas are available next to each other.', aru:'Да, несколько вилл на одной территории. Какие свободны рядом, подскажет отдел бронирования.', ath: 'ได้ วิลล่าหลายหลังในพื้นที่เดียวกัน สอบถามฝ่ายสำรองห้องพักว่าวิลล่าไหนว่างและอยู่ติดกัน'},
 {qen:'Can we bring our dog?', qru:'Можно с собакой?', qth: 'พาสุนัขมาด้วยได้ไหม?', aen:'Yes, Layantara is pet friendly. There is an additional refundable deposit of THB 10,000; mention the pet in the booking request.', aru:'Да, в Layantara можно с питомцами. Дополнительный возвратный залог THB 10,000; укажите питомца в запросе на бронирование.', ath: 'ได้ Layantara รับสัตว์เลี้ยง โดยมีเงินประกันเพิ่มเติม THB 10,000 (คืนเงินได้) โปรดแจ้งเรื่องสัตว์เลี้ยงในคำขอจอง'},
 {qen:'Is it far from everything?', qru:'Далеко ли от всего?', qth: 'อยู่ไกลจากทุกที่หรือเปล่า?', aen:'Laguna is 3 minutes away, the beach 7 and the airport 25.', aru:'До Лагуны 3 минуты, до пляжа 7, до аэропорта 25.', ath: 'ลากูน่าอยู่ห่าง 3 นาที ชายหาด 7 นาที และสนามบิน 25 นาที'}
];
const fmt = n => Math.round(n).toLocaleString('en-US');
function plural(n, f){ const a=n%10, b=n%100; if(a===1&&b!==11) return f[0]; if(a>=2&&a<=4&&(b<10||b>=20)) return f[1]; return f[2]; }
const nightsW = (n, L) => L==='th' ? `${n} คืน` : L==='ru' ? `${n} ${plural(n,['ночь','ночи','ночей'])}` : `${n} night${n>1?'s':''}`;
const guestsW = (n, L) => L==='th' ? `${n} ท่าน` : L==='ru' ? `${n} ${plural(+n,['гость','гостя','гостей'])}` : `${n} guest${+n>1?'s':''}`;
function dailyIdx(t){ const d=new Date(t), m=d.getUTCMonth()+1, day=d.getUTCDate();
  if(m===12 && day>=17 && day<=21) return 4;
  if((m===12 && day>=22) || (m===1 && day<=10)) return 3;
  if(m===11||m===12||m===1||m===2||m===3) return 2;
  if(m===4||m===10) return 1;
  return 0; }
function monthlyIdx(t){ const m=new Date(t).getUTCMonth()+1; if(m>=4 && m<=10) return 0; if(m===11||m===3) return 1; return 2; }
const parse = v => { if(!v) return NaN; const [y,mo,d]=String(v).split('-').map(Number); return Date.UTC(y,mo-1,d); };
const DAY = 86400000;
const loc = L => L==='ru' ? 'ru-RU' : L==='th' ? 'th-TH-u-ca-gregory' : 'en-GB';
const fdate = (t, L) => new Date(t).toLocaleDateString(loc(L),{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const fwd = (t, L) => new Date(t).toLocaleDateString(loc(L),{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const fshort = (t, L) => new Date(t).toLocaleDateString(loc(L),{day:'numeric',month:'short',timeZone:'UTC'});
const isoD = t => new Date(t).toISOString().slice(0,10);
const villaById = id => VILLAS.find(v => v.id===id);

// ===== Unit inventory: every villa has a code, a category (price) and its own areas =====
// Areas from the Layantara area schedule (internal / external, m²). Price and terms always come from the category.
const PHASE = {I:{en:'Phase I',ru:'Фаза I', th: 'เฟส I'}, II:{en:'Phase II',ru:'Фаза II', th: 'เฟส II'}, GZ:{en:'Garden Zone',ru:'Садовая зона', th: 'Garden Zone'}, AD:{en:'Separate villas',ru:'Отдельные виллы', th: 'วิลล่าแยก'}};
const UNITS = {};
[ ['2gr','I',85.25,30.50,'V1 V7'], ['3gr','I',106.10,41.90,'V2 V3 V4 V5 V6'],
  ['2sup','II',113.82,61.23,'A8 A9 A10 A11 A12 A13 A14 A15 A16 A17 A18 B27 B28 B29'], ['2sup','II',111.40,44.15,'A19'],
  ['2gd','II',118.00,44.82,'B20 B21 B24 B25'], ['2gd','II',114.04,44.82,'B22 B26'],
  ['3sup','II',193.49,61.25,'B23'], ['3sup','AD',275,75,'GUY1 GUY2'],
  ['3gd15','GZ',171.00,208.80,'G1 G2 G3 G4'], ['3gd15','GZ',174.00,205.90,'G5'],
  ['3gd67','GZ',189.20,146.20,'G6'], ['3gd67','GZ',183.70,161.90,'G7'], ['3gd8','GZ',218.90,183.70,'G8']
].forEach(([c,ph,a,b,codes]) => codes.split(' ').forEach(u => UNITS[u] = {c, ph, in:a, ex:b, tot:Math.round((a+b)*100)/100}));
const m2 = n => (Math.round(n*100)/100).toLocaleString('en-US',{maximumFractionDigits:2});
function unitPhotos(u){ const x = UNITS[u]; if(!x) return {imgs:[], kind:'cat'};
  if(UPHOTOS[u]) return {imgs:UPHOTOS[u], kind:'own'};
  const ref = PHOTO_REF[x.c]; if(ref && UPHOTOS[ref] && !PHOTO_REF_SKIP[u]) return {imgs:UPHOTOS[ref], kind:'ref', ref};
  return {imgs:(villaById(x.c)||{imgs:[]}).imgs, kind:'cat'}; }
const unitImgs = u => unitPhotos(u).imgs;
// Drive folders of villas that have their own photos there (filled in by build.py from photos_manifest.json).
const UFOLDER = /*UFOLDER*/{}/*UFOLDEREND*/;
// Photo link follows the photos shown: own villa folder → reference villa of the same category → category folder.
function galInfo(r){
  if(r.unit && UFOLDER[r.unit]) return {url:G(UFOLDER[r.unit]), kind:'own', u:r.unit};
  const p = r.unit ? unitPhotos(r.unit) : null;
  if(p && p.kind==='ref' && UFOLDER[p.ref]) return {url:G(UFOLDER[p.ref]), kind:'ref', u:p.ref};
  return {url:r.v.gal, kind:'cat'};
}
const galLink = r => galInfo(r).url;
const galLabel = (r, L) => { const g = galInfo(r);
  if(g.kind==='own') return L==='ru' ? `Фото виллы ${g.u}` : L==='th' ? `รูปวิลล่า ${g.u}` : `Villa ${g.u} photos`;
  if(g.kind==='ref') return L==='ru' ? `Фото такой же виллы ${g.u}` : L==='th' ? `รูปวิลล่าแบบเดียวกัน ${g.u}` : `Photos of the same villa type (${g.u})`;
  return L==='ru' ? 'Фото виллы этой категории' : L==='th' ? 'รูปวิลล่าประเภทนี้' : 'Photos of this villa type'; };
const photoNote = (u, L) => { const p = unitPhotos(u); if(p.kind==='own') return '';
  return p.kind==='ref' ? (L==='ru' ? `Фото виллы-образца ${p.ref} этой же категории. Фото виллы ${u} готовятся; отделка и вид могут немного отличаться.` : L==='th' ? `ภาพวิลล่าตัวอย่าง ${p.ref} ในหมวดเดียวกัน ภาพของวิลล่า ${u} กำลังจัดเตรียม` : `Photos of reference villa ${p.ref} in the same category. Photos of villa ${u} are coming; finishes and views may differ slightly.`)
    : (L==='ru' ? `Фото категории. Фото виллы ${u} готовятся.` : L==='th' ? `ภาพของหมวดวิลล่า ภาพของวิลล่า ${u} กำลังจัดเตรียม` : `Category photos. Photos of villa ${u} are coming.`); };
const unitArea = (u, L) => { const x = UNITS[u]; if(!x) return ''; return L==='th' ? `${m2(x.tot)} m² (ภายใน ${m2(x.in)} + ภายนอก ${m2(x.ex)})` : L==='ru' ? `${m2(x.tot)} м² (внутри ${m2(x.in)} + снаружи ${m2(x.ex)})` : `${m2(x.tot)} m² (${m2(x.in)} indoor + ${m2(x.ex)} outdoor)`; };
const vTitle = (r, L) => r.split ? [...new Set(r.legs.map(x => x.v.name))].join(' + ') + ` · ${r.legs.map(x => x.unit).join(' → ')}` : r.unit ? `${r.v.name} · ${L==='ru'?'Вилла':L==='th'?'วิลล่า':'Villa'} ${r.unit}` : r.v.name;
const unitChoice = (u, L) => u ? (L==='ru' ? `конкретная вилла ${u}` : L==='th' ? `เฉพาะวิลล่า ${u}` : `specific villa ${u}`) : (L==='ru' ? 'любая свободная вилла категории' : L==='th' ? 'วิลล่าว่างหลังใดก็ได้ในหมวดนี้' : 'any available villa in the category');
const areaTxt = (r, L) => r.unit && UNITS[r.unit] ? unitArea(r.unit, L) : `${r.v.area} ${L==='ru'?'м²':'m²'}`;
const DISCL = {
  agent:{en:'Availability and prices are indicative. Always confirm availability, price and terms with the Layantara reservations team before you confirm a booking to your client. Layantara may change prices and terms without prior notice.',
         ru:'Наличие и цены — ориентировочные. Перед подтверждением брони клиенту всегда сверяйте наличие, цену и условия с отделом бронирования Layantara. Layantara может менять цены и условия без предварительного уведомления.', th: 'สถานะว่างและราคาเป็นข้อมูลเบื้องต้น โปรดยืนยันสถานะว่าง ราคา และเงื่อนไขกับฝ่ายสำรองห้องพักของ Layantara ทุกครั้งก่อนยืนยันการจองกับลูกค้า Layantara อาจเปลี่ยนแปลงราคาและเงื่อนไขโดยไม่ต้องแจ้งให้ทราบล่วงหน้า'},
  client:{en:'Availability and price are confirmed by your agent at the time of booking. Prices and terms may change without prior notice.',
          ru:'Наличие и цена подтверждаются агентом в момент бронирования. Цены и условия могут меняться без предварительного уведомления.', th: 'เอเจนต์ของคุณจะยืนยันสถานะว่างและราคาในขณะจอง ราคาและเงื่อนไขอาจเปลี่ยนแปลงโดยไม่ต้องแจ้งให้ทราบล่วงหน้า'}
};
// Guest-facing category copy (Layantara Villa Collection, CMS master copy).
const CATDOC = {
 '2gr':{t:{en:'Tropical Two-Bedroom Villa with a Private Pool',ru:'Тропическая вилла с 2 спальнями и приватным бассейном', th: 'วิลล่าทรอปิคอล 2 ห้องนอน พร้อมสระว่ายน้ำส่วนตัว'}, tag:{en:'Phase I · tropical-colonial character',ru:'Фаза I · тропико-колониальный стиль', th: 'เฟส I · สไตล์ทรอปิคอล-โคโลเนียล'},
  en:'A welcoming private retreat for couples, families, or close friends seeking an unhurried Phuket stay. The villa combines tropical Thai character with subtle colonial influences, creating the warmth of a genuine island home. Two bedrooms with en-suite bathrooms give every guest comfort and privacy, while the airy living room flows naturally into the dining area and kitchen. At the heart of the villa is a private swimming pool framed by greenery and an open space for relaxing in the sun.',
  ru:'Уютное пространство для спокойного отдыха вдвоём, с семьёй или близкими друзьями. Архитектура виллы объединяет тропический тайский стиль и лёгкие колониальные мотивы, создавая атмосферу настоящего дома на Пхукете. Две спальни с собственными ванными комнатами обеспечивают гостям комфорт и приватность, а просторная гостиная естественно переходит в обеденную зону и кухню. В центре повседневной жизни находится приватный бассейн, окружённый зеленью и открытой площадкой для отдыха на солнце.', th: 'ที่พักส่วนตัวแสนอบอุ่นสำหรับคู่รัก ครอบครัว หรือเพื่อนสนิทที่ต้องการพักผ่อนในภูเก็ตอย่างไม่เร่งรีบ วิลล่าผสานเสน่ห์ไทยเขตร้อนเข้ากับกลิ่นอายโคโลเนียลอย่างลงตัว ให้ความอบอุ่นเหมือนบ้านบนเกาะอย่างแท้จริง ห้องนอน 2 ห้องพร้อมห้องน้ำในตัว มอบความสะดวกสบายและความเป็นส่วนตัวแก่ทุกคน ห้องนั่งเล่นโปร่งสบายเชื่อมต่อกับส่วนรับประทานอาหารและครัวอย่างเป็นธรรมชาติ หัวใจของวิลล่าคือสระว่ายน้ำส่วนตัวที่รายล้อมด้วยต้นไม้เขียวขจี และพื้นที่เปิดโล่งสำหรับนอนอาบแดด'},
 '2sup':{t:{en:'Contemporary Two-Bedroom Villa Designed Around the Pool',ru:'Современная вилла с 2 спальнями — жизнь у собственного бассейна', th: 'วิลล่าร่วมสมัย 2 ห้องนอน ออกแบบรอบสระว่ายน้ำ'}, tag:{en:'Phase II · contemporary single-level design',ru:'Фаза II · современная одноэтажная архитектура', th: 'เฟส II · ดีไซน์ร่วมสมัยชั้นเดียว'},
  en:'A bright, single-level villa where indoor comfort and poolside living come together naturally. Clean architectural lines, fresh interiors, and a calm neutral palette create a contemporary space that still feels warm and personal. Both generous bedrooms face the private swimming pool. The open living and dining area suits slow family breakfasts and relaxed evenings. The master bedroom includes a fitted wardrobe and an en-suite bathroom with a bathtub and separate outdoor rain shower.',
  ru:'Светлая одноэтажная вилла, в которой внутреннее и открытое пространство становятся единым целым. Чистые архитектурные линии, свежий интерьер и спокойная нейтральная палитра формируют современную, но по-домашнему тёплую атмосферу. Обе просторные спальни обращены к приватному бассейну. Открытая гостиная и обеденная зона подходят и для семейных завтраков, и для расслабленных вечеров. В главной спальне — встроенный гардероб и собственная ванная комната с ванной и отдельным открытым тропическим душем.', th: 'วิลล่าชั้นเดียวที่สว่างโปร่ง ผสานความสะดวกสบายภายในเข้ากับการใช้ชีวิตริมสระได้อย่างเป็นธรรมชาติ เส้นสายสถาปัตยกรรมเรียบง่าย การตกแต่งภายในที่สดใส และโทนสีกลางที่สงบ สร้างพื้นที่ร่วมสมัยที่ยังคงอบอุ่นและเป็นกันเอง ห้องนอนกว้างขวางทั้งสองห้องหันหน้าสู่สระว่ายน้ำส่วนตัว ส่วนนั่งเล่นและรับประทานอาหารแบบเปิดเหมาะสำหรับมื้อเช้าสบาย ๆ กับครอบครัวและค่ำคืนแสนผ่อนคลาย ห้องนอนใหญ่มีตู้เสื้อผ้าบิวท์อิน และห้องน้ำในตัวพร้อมอ่างอาบน้ำและฝักบัวเรนชาวเวอร์กลางแจ้งแยกต่างหาก'},
 '2gd':{t:{en:'Grand Deluxe Two-Bedroom Villa with Extra Space and Privacy',ru:'Просторная Grand Deluxe вилла с 2 спальнями и бассейном', th: 'วิลล่า Grand Deluxe 2 ห้องนอน พื้นที่กว้างขึ้นและเป็นส่วนตัวยิ่งขึ้น'}, tag:{en:'Phase II · larger villa setting',ru:'Фаза II · увеличенная территория', th: 'เฟส II · วิลล่าขนาดใหญ่ขึ้น'},
  en:'More room, more privacy, and more freedom to enjoy each day at your own pace. Grand Deluxe is Layantara’s most spacious two-bedroom category, designed for families and friends who want generous shared areas without giving up personal comfort. Its single-level layout connects two bedrooms with the living room, dining area, kitchen, private pool and outdoor space. Contemporary minimalist architecture keeps the atmosphere calm and uncluttered.',
  ru:'Больше пространства, больше приватности и больше возможностей отдыхать в собственном ритме. Grand Deluxe — самая просторная категория двухспальных вилл Layantara для семей и друзей, которые не хотят выбирать между совместным отдыхом и личным комфортом. Одноэтажная планировка объединяет две спальни, гостиную, обеденную зону и кухню, сохраняя удобную связь с приватным бассейном и открытой частью виллы. Современная минималистичная архитектура создаёт ощущение порядка и лёгкости.', th: 'พื้นที่มากขึ้น ความเป็นส่วนตัวมากขึ้น และอิสระในการใช้ชีวิตแต่ละวันในจังหวะของคุณเอง Grand Deluxe คือหมวดวิลล่า 2 ห้องนอนที่กว้างขวางที่สุดของ Layantara ออกแบบสำหรับครอบครัวและเพื่อนฝูงที่ต้องการพื้นที่ส่วนกลางกว้างขวางโดยไม่ต้องลดทอนความสะดวกสบายส่วนตัว ผังชั้นเดียวเชื่อมห้องนอน 2 ห้องเข้ากับห้องนั่งเล่น ส่วนรับประทานอาหาร ครัว สระว่ายน้ำส่วนตัว และพื้นที่กลางแจ้ง สถาปัตยกรรมมินิมอลร่วมสมัยช่วยให้บรรยากาศสงบและโปร่งโล่ง'},
 '3gr':{t:{en:'Three-Bedroom Tropical Villa for Time Together',ru:'Тропическая вилла с 3 спальнями для отдыха всей семьёй', th: 'วิลล่าทรอปิคอล 3 ห้องนอน สำหรับช่วงเวลาที่ได้อยู่ด้วยกัน'}, tag:{en:'Phase I · tropical-colonial character',ru:'Фаза I · тропико-колониальный стиль', th: 'เฟส I · สไตล์ทรอปิคอล-โคโลเนียล'},
  en:'A private villa where a larger family or group of friends can stay connected while everyone keeps their own space. Three bedrooms with en-suite bathrooms are complemented by generous living, dining and kitchen areas. The architecture blends colonial influences with traditional tropical Thai design. A private swimming pool forms the natural centre of the stay, and the open poolside area invites guests to spend much of the day outdoors.',
  ru:'Вилла, где большая семья или компания друзей может быть вместе, не отказываясь от личного пространства. Три спальни с собственными ванными комнатами дополняют просторные гостиная, столовая и кухня. Архитектура сочетает колониальные мотивы с традиционным тропическим дизайном Таиланда. Приватный бассейн — естественный центр отдыха, а открытая площадка у воды позволяет проводить большую часть дня на свежем воздухе.', th: 'วิลล่าส่วนตัวที่ครอบครัวใหญ่หรือกลุ่มเพื่อนได้ใช้เวลาร่วมกัน ขณะที่ทุกคนยังมีพื้นที่เป็นของตัวเอง ห้องนอน 3 ห้องพร้อมห้องน้ำในตัว เสริมด้วยส่วนนั่งเล่น ส่วนรับประทานอาหาร และครัวที่กว้างขวาง สถาปัตยกรรมผสานกลิ่นอายโคโลเนียลเข้ากับการออกแบบไทยเขตร้อนแบบดั้งเดิม สระว่ายน้ำส่วนตัวคือศูนย์กลางของการพักผ่อน และพื้นที่เปิดโล่งริมสระชวนให้ใช้เวลาส่วนใหญ่ของวันกลางแจ้ง'},
 '3sup':{t:{en:'Contemporary Three-Bedroom Villa with a Private Pool',ru:'Современная вилла с 3 спальнями и приватным бассейном', th: 'วิลล่าร่วมสมัย 3 ห้องนอน พร้อมสระว่ายน้ำส่วนตัว'}, tag:{en:'Phase II · contemporary single-level design',ru:'Фаза II · современная одноэтажная архитектура', th: 'เฟส II · ดีไซน์ร่วมสมัยชั้นเดียว'},
  en:'A spacious single-level villa for families and groups who value contemporary comfort without the formality of a hotel. Three bedrooms let guests stay together while keeping privacy. Clean lines, bright interiors and understated décor create a calm setting. The bedrooms and shared areas face the private pool. The generous master bedroom has a fitted wardrobe and en-suite bathroom. Equally suited to a family with children or several couples.',
  ru:'Просторная одноэтажная вилла для семей и компаний, которым нужен современный комфорт без ощущения отеля. Три спальни позволяют разместиться вместе, сохранив приватность каждого. Чистые линии, светлые интерьеры и лаконичный декор создают спокойную атмосферу. Спальни и общие пространства ориентированы на приватный бассейн. Главная спальня — со встроенным гардеробом и собственной ванной. Подходит и для семей с детьми, и для нескольких пар.', th: 'วิลล่าชั้นเดียวกว้างขวางสำหรับครอบครัวและกลุ่มเพื่อนที่ชื่นชอบความสะดวกสบายร่วมสมัย โดยไม่ต้องมีพิธีรีตองแบบโรงแรม ห้องนอน 3 ห้องให้ทุกคนได้อยู่ด้วยกันพร้อมความเป็นส่วนตัว เส้นสายเรียบง่าย การตกแต่งภายในที่สว่างโปร่ง และของตกแต่งที่เรียบหรู สร้างบรรยากาศที่สงบ ห้องนอนและพื้นที่ส่วนกลางหันหน้าสู่สระว่ายน้ำส่วนตัว ห้องนอนใหญ่กว้างขวางมีตู้เสื้อผ้าบิวท์อินและห้องน้ำในตัว เหมาะทั้งสำหรับครอบครัวที่มีเด็กและหลายคู่ที่เดินทางด้วยกัน'}
};
CATDOC['3gd15'] = CATDOC['3gd67'] = CATDOC['3gd8'] = {t:{en:'Grand Deluxe Three-Bedroom Garden Villa',ru:'Grand Deluxe Garden Villa — тропическое уединение с 3 спальнями', th: 'วิลล่า Grand Deluxe 3 ห้องนอน พร้อมสวน'}, tag:{en:'Garden Zone · private garden and outdoor sala',ru:'Садовая зона · собственный сад и открытая сала', th: 'Garden Zone · สวนส่วนตัวและศาลากลางแจ้ง'},
  en:'Layantara’s most spacious and distinctive category: a private three-bedroom residence set within its own tropical garden. European-inspired interiors, manicured greenery, a private pool and an outdoor sala for relaxed dinners beside the water. Two double bedrooms and one twin bedroom. The master suite has an en-suite bathroom with shower and bathtub; the guest bedroom has its own shower room and an open-air bath. Fitted kitchen, generous living room and dedicated dining area.',
  ru:'Самая просторная и выразительная категория Layantara — частная трёхспальная вилла в собственном саду. Интерьер с европейскими мотивами, ухоженная зелень, приватный бассейн и открытая сала для ужинов у воды. Две спальни с двуспальными кроватями и одна с двумя отдельными. В главной спальне — ванная комната с душем и ванной; у гостевой — своя душевая и необычная открытая ванна. Оборудованная кухня, просторные гостиная и столовая.', th: 'หมวดวิลล่าที่กว้างขวางและโดดเด่นที่สุดของ Layantara: ที่พักส่วนตัว 3 ห้องนอนในสวนเขตร้อนของตัวเอง ตกแต่งภายในสไตล์ยุโรป สวนเขียวขจีที่ได้รับการดูแลอย่างดี สระว่ายน้ำส่วนตัว และศาลากลางแจ้งสำหรับมื้อค่ำสบาย ๆ ริมน้ำ มีห้องนอนเตียงใหญ่ 2 ห้อง และห้องนอนเตียงคู่ 1 ห้อง ห้องสวีทหลักมีห้องน้ำในตัวพร้อมฝักบัวและอ่างอาบน้ำ ห้องนอนแขกมีห้องอาบน้ำของตัวเองและอ่างอาบน้ำกลางแจ้ง ครัวบิวท์อิน ห้องนั่งเล่นกว้างขวาง และส่วนรับประทานอาหารแยกเป็นสัดส่วน'};

// ---- availability by villa (BOOKED and unitsOf are defined by the page) ----
function unitFree(u, ci, co){ const b = BOOKED[u]; if(!b) return true; for(let x=ci; x<co; x+=DAY) if(b.has(x)) return false; return true; }
const freeUnits = (id, ci, co) => unitsOf(id).filter(u => unitFree(u, ci, co));
// Nearest stays of the same length with at least one available villa (or the given villa), never before `from`.
function nearDates(id, ci, nights, from, unit){
  const ok = x => unit ? unitFree(unit, x, x + nights*DAY) : freeUnits(id, x, x + nights*DAY).length > 0;
  const res = [];
  for(let k=1; k<=60 && res.length<4; k++) for(const s of [-k, k]){ const x = ci + s*DAY; if(x < from || res.length>=4) continue; if(ok(x) && res.every(y => Math.abs(y-x) >= 3*DAY)) res.push(x); }
  return res.sort((a,b) => a-b);
}

// ---- split stays (17 Oct 2026): when no single villa is free for the whole stay, cover it with up to 3 villas in a row.
// Plan: greedy "farthest reach" (fewest moves). Tiers: the requested category first, then other categories with the same
// bedrooms, then larger ones. Price: every leg at its own villa's rates, but the tariff regime and length discounts come from
// the WHOLE stay (35 nights in two villas = a 35-night monthly stay), so splitting never makes a stay dearer for the guest.
const SPLIT_MAX = 3, SPLIT_MIN_LEG = 1; let SPLIT_NOFLOOR = false;
function planSplit(cat, ci, co, maxLegs){
  maxLegs = maxLegs || SPLIT_MAX; const v0 = villaById(cat); if(!v0 || !(co > ci)) return null;
  const tiers = [[cat], VILLAS.filter(v => v.br===v0.br && v.id!==cat).map(v => v.id), VILLAS.filter(v => v.br > v0.br).map(v => v.id)];
  const reach = (u, from) => { let x = from; while(x < co && !(BOOKED[u] && BOOKED[u].has(x))) x += DAY; return x; };
  let allowed = [];
  for(const t of tiers){ allowed = allowed.concat(t); if(!t.length) continue;
    const pool = allowed.flatMap(c => unitsOf(c).map(u => ({u, c})));
    const legs = []; let x = ci, prev = '';
    while(x < co && legs.length < maxLegs){
      let best = null;
      for(const p of pool){ const end = reach(p.u, x); if(end <= x) continue;
        const sc = [end, p.c===cat ? 1 : 0, p.u===prev ? 1 : 0];
        if(!best || sc[0] > best.sc[0] || (sc[0]===best.sc[0] && (sc[1] > best.sc[1] || (sc[1]===best.sc[1] && sc[2] > best.sc[2])))) best = {p, end, sc}; }
      if(!best) break;
      legs.push({u: best.p.u, c: best.p.c, i: x, o: best.end}); x = best.end; prev = best.p.u;
    }
    if(x >= co && legs.length > 1) return legs;
    if(x >= co) return null; // a single villa covers it: not a split
  }
  return null;
}
function priceSplit(legs, share, beds, guests){
  const ci = legs[0].i, co = legs[legs.length-1].o, tot = Math.round((co - ci)/DAY);
  SPLIT_NOFLOOR = true; let rs; try { rs = legs.map(l => priceStay(villaById(l.c), l.i, l.o, 'stay', share, beds, l.u, tot)); } finally { SPLIT_NOFLOOR = false; }
  if(rs.some(r => r.err)) return null;
  if(tot >= LONG_MIN){ const fl = legs.reduce((a, l) => a + villaById(l.c).m[3] / 30 * Math.round((l.o - l.i)/DAY), 0), cur = rs.reduce((a, r) => a + r.rent, 0);
    if(cur < fl){ const k = fl / cur; rs.forEach(r => { const add = Math.round(r.rent * (k - 1)); r.rent += add; r.public += add; r.price += add; r.net = Math.max(r.public * (1 - K_A), r.rentList + r.extra); }); } }
  rs.forEach((r, k) => { r.unit = legs[k].u; r.segs.forEach(s => { s.mr = r.v.m[s.idx]; s.u = legs[k].u; }); });
  const sum = k => rs.reduce((a, r) => a + (r[k] || 0), 0);
  const r = Object.assign({}, rs[0], {split: true, legs: rs, ci, co, nights: tot, kind: tot >= 30 ? 'monthly' : 'daily', unit: '',
    price: sum('price'), public: sum('public'), net: sum('net'), list: sum('list'), extra: sum('extra'), rent: sum('rent'),
    segs: rs.flatMap(x => x.segs), adj: rs.flatMap(x => x.adj || []), warn: [...new Set(rs.flatMap(x => x.warn || []))],
    hasPeak: rs.some(x => x.hasPeak), hasHigh: rs.some(x => x.hasHigh), hasShoulder: rs.some(x => x.hasShoulder), longStay: tot >= LONG_MIN, guests});
  r.margin = r.price - r.net; r.payment = payTerms(r); return r;
}
const splitLine = (r, L) => (r.legs || []).map(x => `${x.unit} ${fshort(x.ci, L)}–${fshort(x.co, L)}`).join(' → ');
const movesW = (n, L) => L==='ru' ? `${n} ${n===1 ? 'переезд' : 'переезда'}` : L==='th' ? `ย้าย ${n} ครั้ง` : `${n} move${n>1?'s':''}`;
// price per month for multi-month stays (2+ months, not the 12-month lease): total / months, months as in the payment schedule
function perMonth(r){ if(!r || r.kind==='lease' || !(r.nights >= 45)) return null; const n = Math.max(1, Math.round(r.nights / 30.44)); return n >= 2 ? {n, pm: Math.round(r.price / n)} : null; }
const perMonthTxt = (r, L) => { const x = perMonth(r); if(!x) return ''; return L==='ru' ? `THB ${fmt(x.pm)} в месяц × ${x.n} мес.` : L==='th' ? `THB ${fmt(x.pm)} ต่อเดือน × ${x.n} เดือน` : `THB ${fmt(x.pm)} per month × ${x.n} months`; };
// the move plan in plain words: which villa on which dates, and what happens on each move day (client text, page, PDF)
function movePlan(r, L){
  if(!r || !r.legs || r.legs.length < 2) return [];
  const T = (en, ru, th) => L==='ru' ? ru : L==='th' ? th : en, n = r.legs.length, cats = new Set(r.legs.map(x => x.v.id)).size > 1;
  const out = [T(`One booking, ${n} villas, ${movesW(n-1,'en')}:`, `Одно бронирование, ${n} виллы, ${movesW(n-1,'ru')}:`, `การจองเดียว ${n} วิลล่า ${movesW(n-1,'th')}:`)];
  r.legs.forEach((x, k) => {
    const nn = Math.round((x.co - x.ci)/DAY);
    out.push(`${k+1}) ${fshort(x.ci,L)} – ${fshort(x.co,L)} · ${T('villa','вилла','วิลล่า')} ${x.unit}${cats ? ` (${x.v.name})` : ''} · ${nightsW(nn,L)}`);
    if(k < n-1){ const y = r.legs[k+1];
      out.push(`   🔁 ${fshort(x.co,L)}: ${T(`check out of ${x.unit} by 12:00 and move straight into ${y.unit}; our team carries your luggage`,
                                           `выезд из ${x.unit} до 12:00 и сразу заезд в ${y.unit}; вещи перенесёт наша команда`,
                                           `เช็กเอาต์จาก ${x.unit} ก่อน 12:00 แล้วเข้า ${y.unit} ได้ทันที ทีมงานช่วยขนสัมภาระ`)}`); }
  });
  out.push(T('One price for all dates; no extra charge for the move.','Одна цена за все даты, переезд бесплатно.','ราคาเดียวสำหรับทุกวัน ไม่มีค่าใช้จ่ายในการย้าย'));
  return out;
}

// ---- villa sheet: category → villas → photos, areas, availability; shared by the desk and the client page ----
let SHEET = null;
function sheetHTML(){
  const {id, L, ci, co, unit, view, today, mode} = SHEET, T = (en,ru,th) => L==='ru' ? ru : (L==='th' && th !== undefined ? th : en), v = villaById(id), cd = CATDOC[id] || {};
  const has = !isNaN(ci) && !isNaN(co) && co > ci, us = unitsOf(id), fr = has ? freeUnits(id, ci, co) : us;
  const shown = view && UNITS[view] ? view : '', imgs = shown ? unitImgs(shown) : v.imgs;
  const N = 42, start = has ? Math.max(today, ci - 7*DAY) : today;
  const nights = has ? Math.round((co-ci)/DAY) : 0;
  const days = Array.from({length:N}, (_,i) => start + i*DAY);
  const head = days.map((x,i) => i%7===0 ? `<i style="grid-row:1;grid-column:${i+1}/span 7">${fshort(x,L)}</i>` : '').join('');
  const strip = u => days.map(x => { const bk = BOOKED[u] && BOOKED[u].has(x); return `<span class="${bk ? 'b' : ''} ${has && x>=ci && x<co ? 's' : ''}"${bk ? ` data-bk="${u}|${x}"` : ''}></span>`; }).join('');
  const sold = has && !fr.length;
  const near = sold ? nearDates(id, ci, nights, today) : [];
  const alts = sold ? VILLAS.filter(x => x.id!==id && freeUnits(x.id, ci, co).length) : [];
  const rows = us.map(u => { const x = UNITS[u] || {}, ok = has ? unitFree(u, ci, co) : null;
    return `<div class="urow ${u===unit?'chosen':''} ${u===shown?'viewing':''}">
      <div class="uh">
        <button type="button" class="ucode" data-sv="${u}" aria-label="${T('Show villa','Показать виллу', 'ดูวิลล่า')} ${u}">${u}${UPHOTOS[u]?' <small>📷</small>':''}</button>
        <span class="uph">${x.ph ? PHASE[x.ph][L] : ''}</span>
        <span class="uarea num">${x.in ? `<b>${m2(x.tot)}</b> ${T('m²','м²', 'm²')} <small>${m2(x.in)} + ${m2(x.ex)}</small>` : ''}</span>
        ${has ? `<span class="ust ${ok?'ok':'no'}">${ok ? T('Available','Свободна', 'ว่าง') : T('Booked','Занята', 'ไม่ว่าง')}</span>` : ''}
        <button type="button" class="btn small ${u===unit?'primary':''}" data-su="${u}" ${ok===false?'disabled':''}>${u===unit ? T('✓ Chosen','✓ Выбрана', '✓ เลือกแล้ว') : mode==='agent' ? T('Price this villa','Рассчитать', 'คำนวณราคาวิลล่านี้') : T('Choose','Выбрать', 'เลือก')}</button>
      </div>
      <div class="strip">${strip(u)}</div>
    </div>`; }).join('');
  return `<div class="sh-top"><div><span class="eyebrow">${v.br} ${T('bedrooms','спальни', 'ห้องนอน')} · ${us.length} ${L==='ru'?plural(us.length,['вилла','виллы','вилл']):L==='th'?'วิลล่า':(us.length>1?'villas':'villa')}</span><h2>${esc(v.name)}${shown?` · ${shown}`:''}</h2></div><button type="button" class="sh-x" data-sx aria-label="${T('Close','Закрыть', 'ปิด')}">×</button></div>
    <div class="sh-gal">${carHTML({name: v.name + (shown?' '+shown:''), imgs})}${shown && photoNote(shown, L) ? `<span class="car-note">${photoNote(shown, L)}</span>`:''}</div>
    ${shown ? `<div class="sh-unit"><b>${T('Villa','Вилла', 'วิลล่า')} ${shown}</b><span>${PHASE[UNITS[shown].ph][L]}</span><div class="areas"><div><span>${T('Indoor','Внутри', 'ในร่ม')}</span><b class="num">${m2(UNITS[shown].in)} ${T('m²','м²', 'm²')}</b></div><div><span>${T('Outdoor','Снаружи', 'กลางแจ้ง')}</span><b class="num">${m2(UNITS[shown].ex)} ${T('m²','м²', 'm²')}</b></div><div><span>${T('Total','Всего', 'รวม')}</span><b class="num">${m2(UNITS[shown].tot)} ${T('m²','м²', 'm²')}</b></div></div></div>` : ''}
    ${cd.t ? `<div class="sh-doc"><h3>${cd.t[L]}</h3><span class="note">${cd.tag[L]}</span><p>${cd[L]}</p></div>` : ''}
    <div class="sh-av">
      <div class="sh-avh"><h3>${T('Villas and availability','Виллы и наличие', 'วิลล่าและห้องว่าง')}</h3>
        ${has ? `<span class="${sold?'sold':'okc'}">${fshort(ci,L)} → ${fshort(co,L)} · ${sold ? T('Sold out','Мест нет', 'เต็ม') : T(`${fr.length} of ${us.length} available`,`свободно ${fr.length} из ${us.length}`, `ว่าง ${fr.length} จาก ${us.length}`)}</span>` : `<span class="note">${T('Choose dates to see which villas are available','Укажите даты, чтобы увидеть свободные виллы', 'เลือกวันที่เพื่อดูว่าวิลล่าใดว่าง')}</span>`}
      </div>
      ${sold ? `<div class="alert warn sold-box"><div><b>${T('No villa of this category is available for all these nights.','На все эти ночи в этой категории нет свободной виллы.', 'ไม่มีวิลล่าในหมวดนี้ที่ว่างครบทุกคืนที่เลือก')}</b>
        ${near.length ? `<div class="note" style="margin-top:6px">${T(`Nearest available dates for ${nightsW(nights,'en')}:`,`Ближайшие свободные даты на ${nightsW(nights,'ru')}:`, `วันที่ว่างใกล้ที่สุดสำหรับ ${nightsW(nights,'th')}:`)}</div><div class="alts">${near.map(x => `<button type="button" class="btn small" data-sn="${x}">${fshort(x,L)} – ${fshort(x+nights*DAY,L)} · ${freeUnits(id,x,x+nights*DAY).length}</button>`).join('')}</div>` : ''}
        ${alts.length ? `<div class="note" style="margin-top:6px">${T('Other categories available for your dates:','Другие категории, свободные на ваши даты:', 'หมวดอื่นที่ว่างในวันที่คุณเลือก:')}</div><div class="alts">${alts.map(x => `<button type="button" class="btn small" data-sc="${x.id}">${esc(x.name)} · ${freeUnits(x.id,ci,co).length}</button>`).join('')}</div>` : ''}
      </div></div>` : `<button type="button" class="btn ${unit===''&&SHEET.picked?'primary':''}" data-su="">${mode==='agent' ? T('Price any available villa of this category','Рассчитать любую свободную виллу категории', 'คำนวณราคาวิลล่าใดก็ได้ที่ว่างในหมวดนี้') : T('Any available villa of this category','Любая свободная вилла категории', 'วิลล่าใดก็ได้ที่ว่างในหมวดนี้')}</button>`}
      <div class="ulist"><div class="strip-head">${head}</div>${rows}</div>
      <div class="sh-leg"><span><i class="lf"></i>${T('Available','Свободно', 'ว่าง')}</span><span><i class="lb"></i>${T('Booked','Занято', 'ไม่ว่าง')}</span>${has?`<span><i class="ls"></i>${T('Your dates','Ваши даты', 'วันที่ของคุณ')}</span>`:''}<span>${T('m²: total (indoor + outdoor)','м²: всего (внутри + снаружи)', 'm²: รวม (ในร่ม + กลางแจ้ง)')}</span></div>
    </div>
    <p class="note sh-disc">ⓘ ${DISCL[mode==='agent'?'agent':'client'][L]} ${SHEET.asOf ? `${T('Availability as of','Наличие на', 'สถานะว่าง ณ วันที่')} ${SHEET.asOf}.` : ''}</p>`;
}
function openSheet(o){
  SHEET = Object.assign({view: o.unit || ''}, o);
  let el = document.getElementById('sheet');
  if(!el){ el = document.createElement('div'); el.id = 'sheet'; el.className = 'sheet'; el.innerHTML = '<div class="sheet-panel" role="dialog" aria-modal="true"></div>'; document.body.appendChild(el);
    el.addEventListener('click', e => {
      if(e.target === el || e.target.closest('[data-sx]')) return closeSheet();
      const a = e.target.closest('[data-sv],[data-su],[data-sn],[data-sc]'); if(!a || a.disabled) return;
      if(a.dataset.sv !== undefined){ SHEET.view = SHEET.view===a.dataset.sv ? '' : a.dataset.sv; renderSheet(); el.querySelector('.sheet-panel').scrollTo({top:0, behavior:'smooth'}); return; }
      if(a.dataset.su !== undefined) return SHEET.onAct('unit', a.dataset.su);
      if(a.dataset.sn !== undefined) return SHEET.onAct('near', +a.dataset.sn);
      if(a.dataset.sc !== undefined) return SHEET.onAct('cat', a.dataset.sc);
    });
    document.addEventListener('keydown', e => { if(e.key==='Escape' && !el.hidden) closeSheet(); });
  }
  el.hidden = false; document.documentElement.style.overflow = 'hidden'; renderSheet(); el.querySelector('.sheet-panel').scrollTop = 0;
}
function renderSheet(){ const p = document.querySelector('#sheet .sheet-panel'); p.innerHTML = sheetHTML(); bindCarousels(p); }
function closeSheet(){ const el = document.getElementById('sheet'); if(el){ el.hidden = true; } document.documentElement.style.overflow = ''; }

// Price one stay. mode: 'stay' (daily < 30 nights, monthly from 30) or 'lease' (12 months from ci).
const EXTRA_BED = {night:1000};
// - Stays of 30+ nights: peak nights (22 Dec–10 Jan) are charged at the daily peak rate less 30% (never below the monthly rate per night). Decision 8 Oct 2026.
const PEAK_LONG_DISC = 0.30;
// - Daily stays, green + shoulder nights only: public -4% from 7 nights, -8% from 14 nights.
// - Stays of 30+ nights, monthly-rate part: public -4% from 90 nights, -8% from 180 nights.
// - A stay never costs more than a longer stay from the same check-in (no cliff at 7/14/21/30/90/180 nights).
const LADDER = [[14,0.08],[7,0.04]];
const LADDER_SEASONS = [0,1];
// Long stays (decision 13 Oct 2026): 3 months -5%, 4-5 months -7%, 6+ months -10% off the sum of the seasonal monthly rates,
// never below the 12-month rate per month; from 3 months peak/festive nights are billed at the monthly rate (no surcharge).
const LONG_DISC = [[180,0.10],[120,0.07],[90,0.05]];
const LONG_MIN = 90;
const K_L = 0.10;
const K_A = 0.10;
const K_Y = 1/12;
const TIERS = [7,14,21,30,90,180];
const tierPct = (tbl, n) => { for(const [t,p] of tbl) if(n>=t) return [t,p]; return [0,0]; };
function rentRaw(v, ci, nights, tot){
  const T = tot || nights, long = T>=30, co = ci + nights*DAY, segs = [];
  for(let x=ci; x<co; x+=DAY){
    const di = dailyIdx(x), daily = !long || ((di===3 || di===4) && T < LONG_MIN); // 30-89 nights: peak and festive nights at the daily rate -30% (decision 9 Oct 2026); 3+ months: monthly rate
    const idx = daily ? di : monthlyIdx(x), rate = daily ? (long ? Math.max(Math.round(v.d[di]*(1-PEAK_LONG_DISC)), v.m[monthlyIdx(x)]/30) : v.d[di]) : v.m[idx]/30, key = (daily?'d':'m')+idx;
    const last = segs[segs.length-1];
    if(last && last.key===key){ last.n++; last.sub+=rate; last.end=x+DAY; }
    else segs.push({key, idx, daily, n:1, sub:rate, start:x, end:x+DAY, rate, s: daily?DS[idx]:MS[idx]});
  }
  const gross = segs.reduce((a,s)=>a+s.sub,0);
  let base, t, pct;
  if(!long){ [t,pct] = tierPct(LADDER, T); base = segs.filter(s=>LADDER_SEASONS.includes(s.idx)).reduce((a,s)=>a+s.sub,0); }
  else { [t,pct] = tierPct(LONG_DISC, T); base = segs.filter(s=>!s.daily).reduce((a,s)=>a+s.sub,0); }
  let disc = Math.round(base*pct), floored = false;
  if(T >= LONG_MIN && !SPLIT_NOFLOOR){ const floor = Math.round(v.m[3] / 30 * nights); if(gross - disc < floor){ disc = Math.max(0, gross - floor); floored = true; } }
  return {segs, gross, disc, t, pct, rent: gross - disc, long, floored};
}
function priceStay(v0, ci, co, mode, share, beds, unit, tot){
  const v = rateVilla(v0, unit), r = {v:v0, ci, mode, segs:[], warn:[], adj:[], unitRate: v!==v0};
  if(isNaN(ci)) { r.err='errIn'; return r; }
  if(mode==='lease'){
    const rent = v.m[3], d0 = new Date(ci);
    r.kind='lease'; r.co = Date.UTC(d0.getUTCFullYear()+1, d0.getUTCMonth(), d0.getUTCDate());
    r.public = rent*12; r.listNet = r.public * LEASE_NET; r.net = Math.max(r.public * (1 - K_Y), r.listNet); r.monthly = rent; r.longStay = true;
    r.segs = [{lab:{en:'12 months',ru:'12 месяцев', th: '12 เดือน'}, rateTxt:{en:`THB ${fmt(rent)} / month`,ru:`THB ${fmt(rent)} / мес.`, th: `THB ${fmt(rent)} / เดือน`}, sub:rent*12}];
  } else {
    if(isNaN(co)) { r.err='errOut'; return r; }
    const nights = Math.round((co-ci)/DAY);
    if(nights<1){ r.err='errOrder'; return r; }
    r.co = co; r.nights = nights;
    const TT = tot || nights;
    const raw = rentRaw(v, ci, nights, tot), long = raw.long; r.kind = long?'monthly':'daily';
    r.segs = raw.segs;
    let gross = raw.gross, pubv = raw.rent, capT = 0;
    for(const t of (tot ? [] : TIERS)){ if(t<=nights) continue; const alt = rentRaw(v, ci, t);
      if(alt.gross < gross){ gross = alt.gross; capT = t; } if(alt.rent < pubv) pubv = alt.rent; }
    r.listNet = gross / PUBLIC_MULT;
    r.longStay = TT >= LONG_MIN;
    r.public = Math.max(Math.min(pubv, gross), r.listNet);
    r.net = Math.max(r.public * (1 - K_A), r.listNet);
    if(capT) r.adj.push({en:`Capped at the ${capT}-night price`, ru:`Не дороже проживания на ${capT} ночей`, th: `ไม่เกินราคา ${capT} คืน`, sub:-(raw.gross-gross)});
    const dsc = gross - r.public;
    const mo = t => t>=180 ? '6' : t>=120 ? '4' : '3';
    if(dsc > 0.5) r.adj.push(raw.long && raw.t >= LONG_MIN
      ? (raw.floored ? {en:'Long-stay discount (capped at the 12-month rate)', ru:'Скидка за длительный срок (до уровня годового тарифа)', th:'ส่วนลดพักระยะยาว (ไม่ต่ำกว่าราคาเช่า 12 เดือน)', sub:-dsc}
        : {en:`Long-stay discount ${Math.round(raw.pct*100)}% (${mo(raw.t)}+ months)`, ru:`Скидка за длительный срок ${Math.round(raw.pct*100)}% (от ${mo(raw.t)} мес.)`, th:`ส่วนลดพักระยะยาว ${Math.round(raw.pct*100)}% (${mo(raw.t)}+ เดือน)`, sub:-dsc})
      : {en:`${long?'Long-stay':'Length-of-stay'} discount${raw.pct?` ${Math.round(raw.pct*100)}% (${raw.t}+ nights)`:''}`, ru:`Скидка за ${long?'длительный срок':'длительность'}${raw.pct?` ${Math.round(raw.pct*100)}% (от ${raw.t} ночей)`:''}`, th: `ส่วนลด${long?'พักระยะยาว':'ตามจำนวนคืน'}${raw.pct?` ${Math.round(raw.pct*100)}% (${raw.t}+ คืน)`:''}`, sub:-dsc});
    const seen = new Set(r.segs.filter(s=>s.daily).map(s=>s.idx));
    if(!long){
      r.hasPeak = seen.has(3)||seen.has(4); r.hasHigh = seen.has(2); r.hasShoulder = seen.has(1);
      if(seen.has(3) && TT<5) r.warn.push('minP'); else if(seen.has(4) && TT<3) r.warn.push('minE'); else if(r.hasHigh && TT<5) r.warn.push('minH'); // high season: minimum 5 nights (decision 9 Oct 2026)
    } else {
      r.hasPeakNights = seen.has(3);
    }
  }
  r.share = share || 0;
  r.beds = Math.max(0, Math.round(+beds || 0));
  r.extra = !r.beds ? 0 : r.beds * EXTRA_BED.night * (r.kind==='lease' ? Math.round((r.co - r.ci)/DAY) : r.nights);
  r.rent = r.public; r.rentNet = r.net; r.rentList = r.listNet;
  r.public = r.rent + r.extra; r.net = r.rentNet + r.extra; r.list = r.rentList + r.extra;
  r.rec = r.rent;                                              // partner default: the public price
  r.floor = r.rentNet;
  if(r.share <= -5){ const d = Math.min(Math.max(-r.share - 5, 0), 1), pub = r.rent;
    r.own = true; r.ownPublic = pub;
    r.price = Math.round(Math.max(pub * (1 - d), r.rentList)) + r.extra; }
  else if(r.share <= -1){ const ov = r.share <= -3, d = ov ? -r.share - 3 : -r.share - 1;
    r.price = Math.round(Math.max(r.rent * (1 - d), ov ? r.rentNet : r.floor)) + r.extra; }
  else r.price = Math.round(r.rec - r.share*(r.rec - r.rentNet)) + r.extra;
  if(r.kind==='lease') r.monthly = Math.round((r.price - r.extra) / 12);
  r.margin = r.price - r.net;
  r.payment = payTerms(r);
  return r;
}
const adjLines = (r, L) => (r.adj||[]).map(a => ({when: a[L], sub: Math.round(a.sub)}));

// Custom payment / cancellation terms (Sales desk only; carried in offer links as o.pt). null = standard terms by season.
// P = {pp: prepayment %, bd: balance due N days before arrival (0 = at check-in), cx: 0 standard | 1 free cancellation | 2 non-refundable, cd: free-cancellation days, dep: deposit THB (0 = standard), note: extra line}
let PAYOVR = null;
function customPay(r, P){
  const p = r.price, pp = Math.max(0, Math.min(100, Math.round(+P.pp || 0))), a = Math.round(p * pp / 100), b = p - a, M = r.kind==='monthly';
  const bd = Math.max(0, Math.round(+P.bd || 0)), cd = Math.max(0, Math.round(+P.cd || 0)), cx = +P.cx || 0;
  const dep = +P.dep > 0 ? Math.round(+P.dep) : (M ? 35000 : 3000), depUsd = !(+P.dep > 0) ? (M ? 1000 : 100) : 0;
  const L = {en:[], ru:[], th:[]}, add = (en, ru, th) => { L.en.push(en); L.ru.push(ru); L.th.push(th); };
  if(pp >= 100) add(`Full payment to confirm: THB ${fmt(p)}`, `Полная оплата для подтверждения: THB ${fmt(p)}`, `ชำระเต็มจำนวนเพื่อยืนยัน: THB ${fmt(p)}`);
  else if(pp > 0) add(`${pp}% prepayment to confirm: THB ${fmt(a)}`, `Предоплата ${pp}% для подтверждения: THB ${fmt(a)}`, `ชำระล่วงหน้า ${pp}% เพื่อยืนยัน: THB ${fmt(a)}`);
  if(pp < 100) add(bd ? `Balance ${bd} days before arrival: THB ${fmt(b)}` : `Balance at check-in: THB ${fmt(b)}`,
                   bd ? `Остаток за ${bd} дн. до заезда: THB ${fmt(b)}` : `Остаток при заезде: THB ${fmt(b)}`,
                   bd ? `ยอดคงเหลือ ${bd} วันก่อนเข้าพัก: THB ${fmt(b)}` : `ยอดคงเหลือชำระเมื่อเช็กอิน: THB ${fmt(b)}`);
  if(cx===1) add(`Free cancellation up to ${cd} days before arrival; later or no-show: the prepayment is kept`,
                 `Бесплатная отмена не позднее чем за ${cd} дн. до заезда; позже или при неявке предоплата не возвращается`,
                 `ยกเลิกฟรีได้ถึง ${cd} วันก่อนเข้าพัก หลังจากนั้นหรือไม่มาเข้าพัก จะไม่คืนเงินมัดจำ`);
  else if(cx===2) add('Non-refundable, dates cannot be changed', 'Без возврата, даты изменить нельзя', 'ไม่สามารถคืนเงินและเปลี่ยนวันได้');
  else if(M) add('The prepayment is non-refundable', 'Предоплата не возвращается', 'เงินชำระล่วงหน้าไม่สามารถคืนได้');
  else if(r.hasPeak) add('Non-refundable, dates cannot be changed (festive period)', 'Без возврата, даты изменить нельзя (праздничный период)', 'ไม่สามารถคืนเงินและเปลี่ยนวันได้ (ช่วงเทศกาล)');
  else if(r.hasHigh || r.hasShoulder) add('The prepayment is non-refundable on cancellation or no-show', 'Предоплата не возвращается при отмене или неявке', 'เงินชำระล่วงหน้าไม่คืนในกรณียกเลิกหรือไม่มาเข้าพัก');
  else add('Free cancellation up to 14 days before arrival; later or no-show: the prepayment is kept', 'Бесплатная отмена не позднее чем за 14 дней до заезда; позже или при неявке предоплата не возвращается', 'ยกเลิกฟรีได้ถึง 14 วันก่อนเข้าพัก หลังจากนั้นหรือไม่มาเข้าพัก จะไม่คืนเงินมัดจำ');
  add(`Refundable security deposit${M ? '' : ' at check-in'}: THB ${fmt(dep)}${depUsd ? ` (or USD ${fmt(depUsd)})` : ''}`,
      `Возвратный залог${M ? '' : ' при заезде'}: THB ${fmt(dep)}${depUsd ? ` (или USD ${fmt(depUsd)})` : ''}`,
      `เงินประกันคืนได้${M ? '' : 'เมื่อเช็กอิน'}: THB ${fmt(dep)}${depUsd ? ` (หรือ USD ${fmt(depUsd)})` : ''}`);
  if(M) add('Utilities paid separately: electricity THB 8/unit, water THB 50/unit', 'Коммунальные отдельно: электричество 8 THB/ед., вода 50 THB/ед.', 'ค่าสาธารณูปโภคแยกต่างหาก: ไฟฟ้า 8 บาท/หน่วย น้ำ 50 บาท/หน่วย');
  add('Travelling with a pet: additional refundable deposit THB 10,000', 'С питомцем: дополнительный возвратный залог THB 10,000', 'เข้าพักพร้อมสัตว์เลี้ยง: เงินประกันเพิ่ม THB 10,000 (คืนได้)');
  const n = String(P.note || '').trim(); if(n){ L.en.push(n); L.ru.push(n); L.th.push(n); }
  return L;
}
function payTerms(r){
  if(PAYOVR && r.kind!=='lease') return customPay(r, PAYOVR);
  return payTerms.std(r);
}
payTerms.std = function(r){
  const p = r.price, half = Math.round(p/2), bal = p - half;
  if(r.kind==='lease') return {
    en:[`Advance on confirmation: THB ${fmt(r.monthly)} (one month)`, `Refundable security deposit: THB ${fmt(r.monthly*2)} (two months), before check-in`, 'Utilities paid separately: electricity THB 8/unit, water THB 50/unit', 'Travelling with a pet: additional refundable deposit THB 10,000'],
    ru:[`Предоплата при подтверждении: THB ${fmt(r.monthly)} (1 месяц)`, `Возвратный залог: THB ${fmt(r.monthly*2)} (2 месяца), до заезда`, 'Коммунальные отдельно: электричество 8 THB/ед., вода 50 THB/ед.', 'С питомцем: дополнительный возвратный залог THB 10,000'], th: [`ชำระล่วงหน้าเมื่อยืนยัน: THB ${fmt(r.monthly)} (1 เดือน)`, `เงินประกัน (คืนเงินได้): THB ${fmt(r.monthly*2)} (2 เดือน) ก่อนเช็กอิน`, 'ค่าสาธารณูปโภคชำระแยก: ไฟฟ้า THB 8/หน่วย น้ำ THB 50/หน่วย', 'เดินทางพร้อมสัตว์เลี้ยง: เงินประกันเพิ่มเติม THB 10,000 (คืนเงินได้)']};
  if(r.kind==='monthly' && r.nights >= LONG_MIN){
    const n = r.nights, pays = Math.max(1, Math.round(n / 30.44)), pm = Math.round(p / pays), rest = pays > 1 ? Math.round((p - pm) / (pays - 1)) : 0;
    const dep = n >= 180 ? pm : 35000, depTxt = n >= 180 ? {en:`THB ${fmt(dep)} (one month)`, ru:`THB ${fmt(dep)} (1 месяц)`, th:`THB ${fmt(dep)} (1 เดือน)`} : {en:'THB 35,000 (or USD 1,000)', ru:'THB 35,000 (или USD 1,000)', th:'THB 35,000 (หรือ USD 1,000)'};
    return {
    en:[`To reserve: first month THB ${fmt(pm)} (non-refundable) + refundable security deposit ${depTxt.en}`, pays > 1 ? `Then ${pays-1} monthly payment${pays>2?'s':''} of about THB ${fmt(rest)}, each 7 days before the month starts` : '', 'Months December–February are non-refundable once paid', 'Leaving early: 30 days notice, otherwise the deposit is kept', 'Utilities paid separately: electricity THB 8/unit, water THB 50/unit', 'Travelling with a pet: additional refundable deposit THB 10,000'].filter(Boolean),
    ru:[`Бронь: первый месяц THB ${fmt(pm)} (не возвращается) + возвратный залог ${depTxt.ru}`, pays > 1 ? `Далее ${pays-1} ${plural(pays-1,['платёж','платежа','платежей'])} примерно по THB ${fmt(rest)} — за 7 дней до начала каждого месяца` : '', 'Месяцы декабрь–февраль после оплаты не возвращаются', 'Досрочный выезд: уведомление за 30 дней, иначе залог удерживается', 'Коммунальные отдельно: электричество 8 THB/ед., вода 50 THB/ед.', 'С питомцем: дополнительный возвратный залог THB 10,000'].filter(Boolean),
    th:[`จอง: ชำระเดือนแรก THB ${fmt(pm)} (ไม่คืนเงิน) + เงินประกัน ${depTxt.th}`, pays > 1 ? `จากนั้นชำระรายเดือน ${pays-1} งวด งวดละประมาณ THB ${fmt(rest)} ก่อนเริ่มแต่ละเดือน 7 วัน` : '', 'เดือนธันวาคม–กุมภาพันธ์ที่ชำระแล้วไม่สามารถคืนเงินได้', 'ออกก่อนกำหนด: แจ้งล่วงหน้า 30 วัน มิฉะนั้นจะไม่คืนเงินประกัน', 'ค่าสาธารณูปโภคชำระแยก: ไฟฟ้า THB 8/หน่วย น้ำ THB 50/หน่วย', 'เดินทางพร้อมสัตว์เลี้ยง: เงินประกันเพิ่มเติม THB 10,000 (คืนเงินได้)'].filter(Boolean)}; }
  if(r.kind==='monthly') return {
    en:[`50% advance to reserve: THB ${fmt(half)} (non-refundable)`, `Balance before check-in: THB ${fmt(bal)}`, 'Refundable security deposit: THB 35,000 (or USD 1,000)', 'Utilities paid separately: electricity THB 8/unit, water THB 50/unit', 'Travelling with a pet: additional refundable deposit THB 10,000'],
    ru:[`Предоплата 50% для брони: THB ${fmt(half)} (не возвращается)`, `Остаток до заезда: THB ${fmt(bal)}`, 'Возвратный залог: THB 35,000 (или USD 1,000)', 'Коммунальные отдельно: электричество 8 THB/ед., вода 50 THB/ед.', 'С питомцем: дополнительный возвратный залог THB 10,000'], th: [`เงินมัดจำ 50% เพื่อจอง: THB ${fmt(half)} (ไม่คืนเงิน)`, `ยอดคงเหลือก่อนเช็กอิน: THB ${fmt(bal)}`, 'เงินประกัน (คืนเงินได้): THB 35,000 (หรือ USD 1,000)', 'ค่าสาธารณูปโภคชำระแยก: ไฟฟ้า THB 8/หน่วย น้ำ THB 50/หน่วย', 'เดินทางพร้อมสัตว์เลี้ยง: เงินประกันเพิ่มเติม THB 10,000 (คืนเงินได้)']};
  if(r.hasPeak) return {
    en:[`Full payment to confirm: THB ${fmt(p)}`, 'Non-refundable, dates cannot be changed (festive period)', 'Refundable security deposit at check-in: THB 3,000 (or USD 100)', 'Travelling with a pet: additional refundable deposit THB 10,000'],
    ru:[`Полная оплата для подтверждения: THB ${fmt(p)}`, 'Без возврата, даты изменить нельзя (праздничный период)', 'Возвратный залог при заезде: THB 3,000 (или USD 100)', 'С питомцем: дополнительный возвратный залог THB 10,000'], th: [`ชำระเต็มจำนวนเพื่อยืนยัน: THB ${fmt(p)}`, 'ไม่คืนเงิน ไม่สามารถเปลี่ยนวันได้ (ช่วงเทศกาล)', 'เงินประกัน (คืนเงินได้) ณ เช็กอิน: THB 3,000 (หรือ USD 100)', 'เดินทางพร้อมสัตว์เลี้ยง: เงินประกันเพิ่มเติม THB 10,000 (คืนเงินได้)']};
  if(r.hasHigh || r.hasShoulder) return {
    en:[`50% prepayment to confirm: THB ${fmt(half)} (non-refundable on cancellation or no-show)`, `Balance at check-in: THB ${fmt(bal)}`, 'Refundable security deposit at check-in: THB 3,000 (or USD 100)', 'Travelling with a pet: additional refundable deposit THB 10,000'],
    ru:[`Предоплата 50% для подтверждения: THB ${fmt(half)} (не возвращается при отмене или неявке)`, `Остаток при заезде: THB ${fmt(bal)}`, 'Возвратный залог при заезде: THB 3,000 (или USD 100)', 'С питомцем: дополнительный возвратный залог THB 10,000'], th: [`เงินมัดจำ 50% เพื่อยืนยัน: THB ${fmt(half)} (ไม่คืนเงินกรณียกเลิกหรือไม่เข้าพัก)`, `ยอดคงเหลือ ณ เช็กอิน: THB ${fmt(bal)}`, 'เงินประกัน (คืนเงินได้) ณ เช็กอิน: THB 3,000 (หรือ USD 100)', 'เดินทางพร้อมสัตว์เลี้ยง: เงินประกันเพิ่มเติม THB 10,000 (คืนเงินได้)']};
  return {
    en:[`50% prepayment to confirm: THB ${fmt(half)}`, `Balance at check-in: THB ${fmt(bal)}`, 'Free cancellation up to 14 days before arrival (green season); later or no-show: the prepayment is kept', 'Refundable security deposit at check-in: THB 3,000 (or USD 100)', 'Travelling with a pet: additional refundable deposit THB 10,000'],
    ru:[`Предоплата 50% для подтверждения: THB ${fmt(half)}`, `Остаток при заезде: THB ${fmt(bal)}`, 'Бесплатная отмена не позднее чем за 14 дней до заезда (зелёный сезон); позже или при неявке предоплата не возвращается', 'Возвратный залог при заезде: THB 3,000 (или USD 100)', 'С питомцем: дополнительный возвратный залог THB 10,000'], th: [`เงินมัดจำ 50% เพื่อยืนยัน: THB ${fmt(half)}`, `ยอดคงเหลือ ณ เช็กอิน: THB ${fmt(bal)}`, 'ยกเลิกฟรีได้ถึง 14 วันก่อนวันเข้าพัก (กรีนซีซั่น) หากยกเลิกหลังจากนั้นหรือไม่เข้าพัก จะไม่คืนเงินมัดจำ', 'เงินประกัน (คืนเงินได้) ณ เช็กอิน: THB 3,000 (หรือ USD 100)', 'เดินทางพร้อมสัตว์เลี้ยง: เงินประกันเพิ่มเติม THB 10,000 (คืนเงินได้)']};
}

const bedLine = (r, L) => { if(!r.extra) return null; const n = r.kind==='lease' ? Math.round((r.co - r.ci)/DAY) : r.nights;
  return {when: L==='ru' ? `Доп. кровать × ${r.beds}` : L==='th' ? `เตียงเสริม × ${r.beds}` : `Extra bed × ${r.beds}`, what: `${nightsW(n,L)} × ${fmt(EXTRA_BED.night)}`, sub: r.extra}; };
function segLine(s, r, L){
  if(r.kind==='lease') return {when:s.lab[L], what:s.rateTxt[L]};
  const end = new Date(s.end), start = new Date(s.start);
  const when = start.getUTCMonth()===end.getUTCMonth() ? `${start.getUTCDate()}–${fshort(s.end,L)}` : `${fshort(s.start,L)} – ${fshort(s.end,L)}`;
  const name = L==='ru' ? s.s.cru : L==='th' ? s.s.cth : s.s.cen;
  if(r.kind==='monthly' && !s.daily) return {when, name, what:`${nightsW(s.n,L)} · THB ${fmt(s.mr || r.v.m[s.idx])}${L==='ru'?'/мес.':L==='th'?'/เดือน':'/month'}`};
  return {when, name, what:`${nightsW(s.n,L)} × ${fmt(s.rate)}`};
}
// DESCOVR: villa descriptions written in the Sales desk for this offer ({categoryId: text}); carried in offer links as o.ds
let DESCOVR = {};
const descShort = (v, L) => { const o = DESCOVR && DESCOVR[v.id]; if(o && String(o).trim()) return String(o).trim();
  const d = (CATDOC[v.id]||{})[L]; if(!d) return v[L]; const p = d.split(/(?<=[.!?])\s+/); return p.slice(0,2).join(' '); };
// Villa service by stay type (decision 15 Oct 2026, Pavel): one source for the offer page, PDF and WhatsApp texts.
const SERVICE = {
  daily: [
    {en:'Housekeeping every day', ru:'Уборка каждый день', th:'ทำความสะอาดทุกวัน'},
    {en:'Bed linen changed every 3 days; fresh towels on request', ru:'Смена постельного белья раз в 3 дня; полотенца по запросу', th:'เปลี่ยนผ้าปูที่นอนทุก 3 วัน เปลี่ยนผ้าเช็ดตัวตามคำขอ'},
    {en:'Pool cleaned twice a week, checked daily', ru:'Чистка бассейна 2 раза в неделю, ежедневная проверка', th:'ทำความสะอาดสระสัปดาห์ละ 2 ครั้ง ตรวจทุกวัน'},
    {en:'Garden care twice a week', ru:'Уход за садом 2 раза в неделю', th:'ดูแลสวนสัปดาห์ละ 2 ครั้ง'},
    {en:'Pest control twice a month', ru:'Обработка от насекомых 2 раза в месяц', th:'กำจัดแมลงเดือนละ 2 ครั้ง'},
    {en:'Daily breakfast, taxes and service charge included', ru:'Ежедневный завтрак, налоги и сервисный сбор включены', th:'รวมอาหารเช้าทุกวัน ภาษีและค่าบริการ'},
    {en:'Electricity and water included', ru:'Электричество и вода включены', th:'รวมค่าไฟและค่าน้ำ'}
  ],
  monthly: [
    {en:'Cleaning once a week', ru:'Уборка раз в неделю', th:'ทำความสะอาดสัปดาห์ละครั้ง'},
    {en:'Bed linen and towels changed once a week, with the cleaning', ru:'Смена постельного белья и полотенец раз в неделю, вместе с уборкой', th:'เปลี่ยนผ้าปูที่นอนและผ้าเช็ดตัวสัปดาห์ละครั้งพร้อมการทำความสะอาด'},
    {en:'Pool cleaned twice a week, checked daily', ru:'Чистка бассейна 2 раза в неделю, ежедневная проверка', th:'ทำความสะอาดสระสัปดาห์ละ 2 ครั้ง ตรวจทุกวัน'},
    {en:'Garden care twice a week', ru:'Уход за садом 2 раза в неделю', th:'ดูแลสวนสัปดาห์ละ 2 ครั้ง'},
    {en:'Pest control twice a month', ru:'Обработка от насекомых 2 раза в месяц', th:'กำจัดแมลงเดือนละ 2 ครั้ง'},
    {en:'Utilities by meter: electricity THB 8/unit, water THB 50/unit; breakfast not included', ru:'Коммунальные по счётчику: электричество 8 THB/ед., вода 50 THB/ед.; завтрак не включён', th:'ค่าน้ำค่าไฟตามมิเตอร์: ไฟ THB 8/หน่วย น้ำ THB 50/หน่วย ไม่รวมอาหารเช้า'}
  ]
};
const svcKind = r => r && r.kind==='daily' ? 'daily' : 'monthly';
const svcList = (k, L) => SERVICE[k].map(x => x[L] || x.en);
const includesLine = (r, L) => (L==='ru' ? 'Обслуживание: ' : L==='th' ? 'บริการ: ' : 'Villa service: ') + svcList(svcKind(r), L).join(' · ') + '.';

// ---- offer token: the whole offer travels inside the link (#o1.<base64url JSON>.<check>) ----
function b64u(bytes){ let s=''; bytes.forEach(b => s += String.fromCharCode(b)); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
function unb64u(str){ const s = atob(str.replace(/-/g,'+').replace(/_/g,'/')); return Uint8Array.from(s, c => c.charCodeAt(0)); }
function check(str){ let h = 2166136261; for(let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h>>>0).toString(36).slice(0,5); }
// v2: positional arrays, compact dates (YYMMDD) and villa index, about 40% shorter than v1
const d6 = iso => iso ? iso.slice(2).replace(/-/g,'') : '';
const un6 = d => d ? `20${d.slice(0,2)}-${d.slice(2,4)}-${d.slice(4,6)}` : '';
function encodeOffer(o){
  const a = [o.n, o.L==='ru'?1:o.L==='th'?2:0, o.c||'', d6(o.d), d6(o.u), [o.a.n||'', o.a.co||'', o.a.p||'', o.a.tg||''], o.note||'', o.inc||'',
    (o.x||[]).map(x => [VILLAS.findIndex(v => v.id===x.v), d6(x.i), d6(x.o), x.l?1:0, +x.g||0, Math.round((x.s||0)*10000)/100, x.a?1:0, x.u||'', +x.b||0].concat(x.sp && x.sp.length > 1 ? [x.sp.map(([u,i,o]) => [u, d6(i), d6(o)])] : []))];
  const ds = o.ds && Object.fromEntries(Object.entries(o.ds).filter(([k,v]) => v && String(v).trim()));
  if(o.pt || (ds && Object.keys(ds).length)) a.push(o.pt ? [+o.pt.pp||0, +o.pt.bd||0, +o.pt.cx||0, +o.pt.cd||0, +o.pt.dep||0, o.pt.note||''] : 0);
  if(ds && Object.keys(ds).length) a.push(ds);
  const p = b64u(new TextEncoder().encode(JSON.stringify(a))); return 'o2.' + p + '.' + check(p);
}
function decodeOffer(tok){
  const m = /^o([12])\.([A-Za-z0-9_-]+)\.([a-z0-9]+)$/.exec(tok || ''); if(!m) return null;
  try {
    const raw = JSON.parse(new TextDecoder().decode(unb64u(m[2]))); let o;
    if(m[1]==='1') o = raw;
    else o = { n: raw[0], L: raw[1]===2 ? 'th' : raw[1] ? 'ru' : 'en', c: raw[2], d: un6(raw[3]), u: un6(raw[4]), a: {n:raw[5][0], co:raw[5][1], p:raw[5][2], tg:raw[5][3]}, note: raw[6], inc: raw[7],
      x: (raw[8]||[]).map(x => ({v: (VILLAS[x[0]]||{}).id, i: un6(x[1]), o: un6(x[2]), l: x[3], g: x[4], s: x[5]/100, a: x[6], u: x[7]||'', b: x[8]||0, sp: Array.isArray(x[9]) ? x[9].map(([u,i,o]) => [u, un6(i), un6(o)]) : null})),
      pt: Array.isArray(raw[9]) ? {pp: raw[9][0], bd: raw[9][1], cx: raw[9][2], cd: raw[9][3], dep: raw[9][4], note: raw[9][5]||''} : null,
      ds: raw[10] && typeof raw[10]==='object' ? raw[10] : null };
    o._ok = check(m[2])===m[3]; return o;
  } catch(e){ return null; }
}
// Rebuild priced options from a decoded offer.
function offerOptions(o){
  return (o.x || []).map(x => { const v = villaById(x.v); if(!v) return null;
    if(x.sp && x.sp.length > 1){ const legs = x.sp.map(([u, i, o]) => ({u, c: (UNITS[u] || {}).c, i: parse(i), o: parse(o)})); if(legs.some(l => !l.c)) return null;
      const r = priceSplit(legs, x.s || 0, x.b || 0, x.g); if(r){ r.avail = x.a; r.sp = x.sp; } return r; }
    const r = priceStay(v, parse(x.i), parse(x.o), x.l ? 'lease' : 'stay', x.s || 0, x.b || 0, x.u || '');
    r.guests = x.g; r.avail = x.a; r.unit = UNITS[x.u] && UNITS[x.u].c===v.id ? x.u : ''; return r; }).filter(r => r && !r.err);
}
