// ===================== ДВИЖОК =====================
'use strict';
const $ = s => document.querySelector(s);
const stage = $('#stage'), cv = $('#cv'), ctx = cv.getContext('2d');
const sleep = ms => new Promise(r => setTimeout(r, ms));
let K = 1, ROT = false, SW = 960, SH = 540;

const SC = {
  menu: { w: 960, bg: bgMenu }, room: { w: 960, img: 'bg/room.jpg', bg: () => {}, ch: 400 }, street: { w: 2700, bg: bgStreet },
  park: { w: 2000, bg: bgPark }, bench: { w: 960, bg: bgParkEvening },
  flat: { w: 1100, bg: (c, w) => bgFlat(c, w, false) }, flatW: { w: 1100, bg: (c, w) => bgFlat(c, w, true) },
  rostov: { w: 2200, bg: bgRostov }, home: { w: 1000, bg: (c, w) => bgHome(c, w, false) }, homeEve: { w: 1000, bg: (c, w) => bgHome(c, w, true) },
  sochi: { w: 2400, bg: bgSochi }, finale: { w: 960, img: 'bg/finale.jpg', bg: () => {}, ch: 330 },
  parkRev: { w: 960, img: 'bg/park_rev.jpg', bg: bgParkRevOver, ch: 300 },
  park2: { w: 960, img: 'bg/park2.jpg', bg: () => {}, ch: 380 }, center: { w: 960, img: 'bg/center.jpg', bg: () => {}, ch: 360 }, park3: { w: 960, img: 'bg/park3.jpg', bg: () => {}, ch: 300 }, ekbRoom: { w: 1448, img: 'bg/ekb_room.jpg', bg: () => {}, ch: 330 }, ekbKitchen: { w: 1448, img: 'bg/ekb_kitchen.jpg', bg: () => {}, ch: 330 }, ekbCity: { w: 2200, bg: bgEkb }, foodmall: { w: 960, img: 'bg/foodmall.jpg', bg: () => {}, ch: 330 }, ski: { w: 960, img: 'bg/ski.jpg', bg: () => {}, ch: 380 }, alpacaW: { w: 960, img: 'bg/alpaca_winter.jpg', bg: () => {}, ch: 330 }, station: { w: 960, img: 'bg/station.jpg', bg: () => {}, ch: 300 }, living: { w: 1806, img: 'bg/living.jpg', bg: () => {}, ch: 330 }, bedroom: { w: 960, img: 'bg/bedroom.jpg', bg: () => {}, ch: 330 }, bed: { w: 960, img: 'bg/bed.jpg', bg: () => {}, ch: 330 }, pkOut: { w: 960, img: 'bg/pk_out.jpg', bg: () => {}, ch: 330 }, pkIn: { w: 960, img: 'bg/pk_in.jpg', bg: () => {}, ch: 360 }, cinema: { w: 960, img: 'bg/cinema.jpg', bg: () => {}, ch: 330 }, rozaquay: { w: 960, img: 'bg/rozaquay.jpg', bg: () => {}, ch: 330 }, gondola: { w: 960, img: 'bg/gondola.jpg', bg: () => {} }, rodel: { w: 960, img: 'bg/rodel.jpg', bg: () => {}, ch: 330 }, summit: { w: 960, img: 'bg/summit.jpg', bg: () => {} }, olymp: { w: 960, img: 'bg/olymp.jpg', bg: () => {}, ch: 330 }, quay: { w: 960, img: 'bg/quay.jpg', bg: () => {}, ch: 330 }, beach: { w: 960, img: 'bg/beach.jpg', bg: () => {}, ch: 330 }, barn: { w: 960, img: 'bg/barn.jpg', bg: () => {}, ch: 330 }, cabin: { w: 960, img: 'bg/cabin.jpg', bg: () => {}, ch: 330 }, momhome: { w: 960, img: 'bg/momhome.jpg', bg: () => {}, ch: 330 }, micraSt: { w: 1080, img: 'bg/micra_street.jpg', bg: () => {}, ch: 300 }, ekbRiver: { w: 960, img: 'bg/ekb_river.jpg', bg: () => {}, ch: 290 }, museumOut: { w: 960, img: 'bg/museum_out.jpg', bg: () => {}, ch: 250 }, museumIn: { w: 1997, img: 'bg/museum_in.jpg', bg: () => {}, ch: 290 }, vysStreet: { w: 960, img: 'bg/vys_street.jpg', bg: () => {}, ch: 250 }, vysDeck: { w: 960, img: 'bg/vys_deck.jpg', bg: () => {}, ch: 320 }, river: { w: 960, img: 'bg/river.jpg', bg: () => {}, ch: 330 }, summerPark: { w: 960, img: 'bg/summer_park.jpg', bg: () => {}, ch: 300 }, alpaca: { w: 960, img: 'bg/alpaca.jpg', bg: () => {}, ch: 330 }, lighthouse: { w: 960, img: 'bg/lighthouse.jpg', bg: () => {}, ch: 280 }, parkNight: { w: 960, img: 'bg/park_night.jpg', bg: () => {}, ch: 380 }, keksOut: { w: 960, img: 'bg/keks_out.jpg', bg: () => {}, ch: 330 }, keksIn: { w: 960, img: 'bg/keks_in.jpg', bg: () => {}, ch: 400 },
  cafe: { w: 960, bg: bgCafe }, embank: { w: 960, bg: (c, w) => { c.save(); c.translate(-1740, 0); bgStreet(c, 2700); c.restore(); } },
};
// ---------- предзагрузка картинок ----------
const IMG = {};
let LOADED = 0, TOTAL = 1;
// загрузка картинок: не больше 6 одновременно и с повтором при ошибке (на телефоне сеть иногда обрывает запросы)
const IMG_FAIL = new Set(); let IMG_ACTIVE = 0; const IMG_Q = [];
function imgPump() { while (IMG_ACTIVE < 6 && IMG_Q.length) { const job = IMG_Q.shift(); IMG_ACTIVE++; job(); } }
function loadOnce(src, bust) { return new Promise(r => { IMG_Q.push(() => { const i = new Image(); i.decoding = 'async'; const end = v => { IMG_ACTIVE--; imgPump(); r(v); }; i.onload = () => end(i); i.onerror = () => end(null); i.src = bust ? src + (src.includes('?') ? '&' : '?') + 'r=' + bust : src; }); imgPump(); }); }
async function loadImg(src) {
  if (IMG[src]) return IMG[src];
  for (let k = 0; k < 4; k++) { const im = await loadOnce(src, k ? Date.now() : 0); if (im) { IMG[src] = im; IMG_FAIL.delete(src); LOADED++; return im; } await new Promise(z => setTimeout(z, 600 * (k + 1))); }
  IMG_FAIL.add(src); LOADED++; return null;
}
// то, что не загрузилось, пробуем ещё раз в фоне каждые 5 секунд
setInterval(() => { [...IMG_FAIL].slice(0, 6).forEach(s => { IMG_FAIL.delete(s); loadOnce(s, Date.now()).then(im => { if (im) IMG[s] = im; else IMG_FAIL.add(s); }); }); }, 5000);
const SPRITES = ['kira_front', 'kira_34', 'kira_walk', 'polat_front', 'polat_34', 'polat_walk', 'kira2_front', 'kira2_34', 'kira2_walk', 'polat2_front', 'polat2_34', 'polat2_walk', 'kira3_front', 'kira3_34', 'kira3_walk', 'polat3_front', 'polat3_34', 'polat3_walk', 'feed_kira_only', 'feed_alpaca', 'feed_polat', 'train_side', 'kira5_front', 'kira5_34', 'kira5_walk', 'polat5_front', 'polat5_34', 'polat5_walk', 'bench2_a', 'bench2_b', 'bench2_c', 'kira6_front', 'kira6_34', 'kira6_walk', 'polat6_front', 'polat6_34', 'polat6_walk', 'sit_pair', 'kira9_front', 'kira9_34', 'kira9_walk', 'polat9_front', 'polat9_34', 'polat9_walk', 'ski_k_front', 'ski_k_34', 'ski_k_walk', 'ski_p_front', 'ski_p_34', 'ski_p_walk', 'ski_p_fall', 'ski_k_walk2', 'ski_k_walk3', 'ski_k_fall', 'ski_p_walk2', 'ski_p_walk3', 'kira10_front', 'kira10_34', 'kira10_walk', 'polat10_front', 'polat10_34', 'polat10_walk', 'feed10_k', 'feed10_p', 'mom_front', 'mom_34', 'mom_back', 'mom_joy', 'mom_open', 'mom_face', 'hug3', 'willy_1', 'willy_2', 'willy_3', 'willy_4', 'willy_5', 'willy_6', 'willy_7', 'willy_8', 'reels_bed', 'table13a', 'kira12_front', 'kira12_34', 'kira12_walk', 'polat12_front', 'polat12_34', 'polat12_walk', 'polat12_walk2', 'reels_bed12', 'kira14_front', 'kira14_34', 'kira14_walk', 'polat14_front', 'polat14_34', 'polat14_walk', 'seats14', 'hug10', 'manhole', 'kira25_front', 'kira25_34', 'kira25_walk', 'polat25_front', 'polat25_34', 'polat25_walk', 'sit18_a', 'sit18_b', 'kira24_front', 'kira24_34', 'kira24_walk', 'polat24_front', 'polat24_34', 'polat24_walk', 'kira23_front', 'kira23_34', 'kira23_walk', 'kira23_walk2', 'kira23_walk3', 'polat23_front', 'polat23_34', 'polat23_walk', 'polat23_walk2', 'polat23_walk3', 'kira22_front', 'kira22_34', 'kira22_walk', 'polat22_front', 'polat22_34', 'polat22_walk', 'kira21_front', 'kira21_34', 'kira21_walk', 'polat21_front', 'polat21_34', 'polat21_walk', 'pet_1', 'pet_2', 'pet_3', 'pet_4', 'pet_5', 'pet_6', 'pet_7', 'lora_sit', 'lora_stand', 'lora_walk', 'lora_lie', 'bonya_sit', 'bonya_stand', 'bonya_walk', 'bonya_lie', 'kira20_front', 'kira20_34', 'kira20_walk', 'polat20_front', 'polat20_34', 'polat20_walk', 'fin_1', 'fin_2', 'fin_3', 'fin_4', 'gond_1', 'gond_2', 'gond_3', 'gond_4', 'kira19_34', 'kira19_front', 'kira19_walk', 'kiss19_1', 'kiss19_2', 'kiss19_3', 'kiss19_4', 'kiss19_5', 'kiss19_6', 'polat19_34', 'polat19_front', 'polat19_side', 'polat19_walk', 'rodel_1', 'rodel_2', 'rodel_3', 'rodel_4', 'rodel_5', 'kira18_front', 'kira18_34', 'kira18_back', 'kira18_walk', 'polat18_front', 'polat18_34', 'polat18_side', 'polat18_walk', 'c18_walk', 'c18_look', 'c18_kiss', 'dav16_34', 'dav16_front', 'dav16_walk', 'dav17_34', 'dav17_front', 'dav17_walk', 'kira17_34', 'kira17_back', 'kira17_front', 'kira17_ring', 'kira17_ringback', 'kira17_walk', 'polat17_34', 'polat17_front', 'polat17_walk', 'polat17s_34', 'polat17s_front', 'polat17s_walk', 'ring', 'ring_cross', 'ring_lie', 'ring_sit', 'kira16_front', 'kira16_34', 'kira16_walk', 'polat16_front', 'polat16_34', 'polat16_walk', 'bro16_front', 'bro16_34', 'bro16_walk', 'mom16_front', 'mom16_34', 'mom16_walk', 'gma16_front', 'gma16_34', 'gma16_walk', 'gpa16_front', 'gpa16_34', 'gpa16_walk', 'step16_front', 'step16_34', 'step16_walk', 'dog_sit', 'dog_stand', 'dog_walk', 'dog_walk2', 'dog_beg', 'dog_sleep', 'dog_play', 'car_side', 'car_back', 'car_front', 'car_34f', 'car_34b', 'card14', 'table13b', 'kira13_front', 'kira13_34', 'kira13_walk', 'polat13_front', 'polat13_34', 'polat13_walk', 'pose9_pcam', 'pose9_kira', 'pose9_kcam', 'pose9_polat', 'kira7_front', 'kira7_34', 'kira7_walk', 'polat7_front', 'polat7_34', 'polat7_walk', 'kira8_front', 'kira8_34', 'kira8_walk', 'polat8_front', 'polat8_34', 'polat8_walk', 'photo_kira', 'photo_polat', 'bk_ready', 'bk_over', 'bp_ready', 'bp_over', 'bp_lunge', 'kira4_front', 'kira4_34', 'kira4_walk', 'polat4_front', 'polat4_34', 'polat4_walk', 'kira_face', 'polat_face', 'vio_play', 'gui_play', 'p_stand', 'p_amp', 'p_case', 'p_hat'];
const ASSET_LIST = ['cg/title.jpg', ...SPRITES.map(s => 'spr/' + s + '.png'), 'bg/room.jpg', 'bg/alpaca_winter.jpg', 'cg/route_map.jpg', 'cg/plane.png', 'bg/station.jpg', 'bg/living.jpg', 'bg/bedroom.jpg', 'bg/bed.jpg', 'bg/aquarium.jpg', 'bg/pk_out.jpg', 'bg/pk_in.jpg', 'ph/photo2_kira.jpg', 'ph/photo9_kira.jpg', 'ph/photo9_polat.jpg', 'ph/photo5_kira.jpg', 'ph/photo5_polat.jpg', 'bg/cinema.jpg', 'bg/beach.jpg', 'bg/olymp.jpg', 'bg/barn.jpg', 'bg/finale.jpg', 'bg/rail1.jpg', 'bg/rail2.jpg', 'bg/rozaquay.jpg', 'bg/gondola.jpg', 'bg/rodel.jpg', 'bg/summit.jpg', 'bg/quay.jpg', 'bg/cabin.jpg', 'bg/momhome.jpg', 'bg/micra_street.jpg', 'bg/drive_strip.jpg', 'bg/road_persp.jpg', 'bg/carwash.jpg', 'bg/micra_street.jpg', 'bg/drive_strip.jpg', 'bg/road_persp.jpg', 'bg/carwash.jpg', 'cg/card_mice.jpg', 'cg/reel_0.png', 'cg/reel_1.png', 'cg/reel_2.png', 'cg/reel_3.png', 'cg/reel_4.png', 'cg/reel_5.png', 'bg/foodmall.jpg', 'bg/ski.jpg', 'bg/ekb_river.jpg', 'bg/museum_out.jpg', 'bg/museum_in.jpg', 'bg/vys_street.jpg', 'bg/vys_deck.jpg', 'bg/ekb_room.jpg', 'bg/ekb_kitchen.jpg', 'bg/park3.jpg', 'bg/field1.jpg', 'bg/field2.jpg', 'bg/summer_park.jpg', 'bg/alpaca.jpg', 'bg/lighthouse.jpg', 'bg/center.jpg', 'bg/river.jpg', 'bg/park_night.jpg', 'stk/hello.jpg', 'stk/bye.jpg', 'bg/park2.jpg', 'bg/keks_out.jpg', 'bg/keks_in.jpg', 'bg/park_rev.jpg', 'cg/menu.jpg', 'cg/girl.jpg', 'cg/polat.jpg', 'cg/micra.jpg', 'cg/willy.jpg', 'cg/sochi.jpg', 'cg/bday.jpg'];
TOTAL = ASSET_LIST.length;
const ASSETS = Promise.all(ASSET_LIST.map(loadImg));

const G = {
  t: 0, scene: null, sceneId: '', bg: null, bgK: 1, cam: 0, busy: false, hot: [], fx: null, front: null,
  player: { x: 200, tx: 200, dir: 1, phase: 0, moving: false, hidden: false, outfit: 'he_city', emote: 'normal', pose: null, sit: false, glasses: false },
  comp: { on: false, follow: true, x: 120, tx: 120, dir: 1, phase: 0, moving: false, outfit: 'she_summer', emote: 'normal', pose: null, sit: false, glasses: false },
  pending: null, keys: {}, tasks: [], taskWait: null, chapter: -1, inGame: false, hintShown: {},
};

// ---------- сохранение ----------
const SAVE_KEY = 'love_adventure_save_v1';
let SAVE = { unlocked: 0, items: [], done: [] };
let SETTINGS = { music: true, sfx: true, fast: false };
try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s) { SAVE = Object.assign(SAVE, s.save || {}); SETTINGS = Object.assign(SETTINGS, s.settings || {}); } } catch (e) {}
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify({ save: SAVE, settings: SETTINGS })); } catch (e) {} }

// ---------- размеры ----------
function fit() {
  const vw = innerWidth, vh = innerHeight;
  ROT = vh > vw * 1.15;
  const aw = ROT ? vh : vw, ah = ROT ? vw : vh;
  let w = aw, h = aw * 9 / 16; if (h > ah) { h = ah; w = ah * 16 / 9; }
  SW = w; SH = h;
  stage.style.width = w + 'px'; stage.style.height = h + 'px'; stage.style.fontSize = (w / 960 * 16) + 'px';
  stage.classList.toggle('rot', ROT);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  K = Math.min(2.5, w * dpr / 960);
  cv.width = Math.round(960 * K); cv.height = Math.round(540 * K);
  if (G.scene) buildBg();
}
addEventListener('resize', fit);

// ---------- фоны (кэшируются) ----------
let GRAIN = null;
function makeGrain() { const g = document.createElement('canvas'); g.width = g.height = 200; const c = g.getContext('2d'); const d = c.createImageData(200, 200); const R = rng(42); for (let i = 0; i < d.data.length; i += 4) { const v = 120 + R() * 135; d.data[i] = v; d.data[i + 1] = v * .95; d.data[i + 2] = v * .9; d.data[i + 3] = R() * 40; } c.putImageData(d, 0, 0); GRAIN = ctx.createPattern(g, 'repeat'); }
function buildBg() {
  const s = G.scene; G.bgK = Math.min(K, 2, 6000 / s.w);
  const b = document.createElement('canvas'); b.width = Math.ceil(s.w * G.bgK); b.height = Math.ceil(540 * G.bgK);
  const c = b.getContext('2d'); c.scale(G.bgK, G.bgK);
  if (s.img) {
    const im = IMG[s.img]; if (im) c.drawImage(im, 0, 0, s.w, 540);
    s.bg(c, s.w);
  } else {
    // рисованный фон в мягкой «акварельной» манере: светлые контуры, тёплый закатный тон
    const tmp = document.createElement('canvas'); tmp.width = b.width; tmp.height = b.height; const tc = tmp.getContext('2d'); tc.scale(G.bgK, G.bgK);
    const oi = INK; INK = '#8a6d72'; s.bg(tc, s.w); INK = oi;
    c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'saturate(0.88) contrast(0.94) blur(' + (0.5 * G.bgK).toFixed(2) + 'px)'; c.drawImage(tmp, 0, 0); c.filter = 'none'; c.scale(G.bgK, G.bgK);
  }
  const g = c.createLinearGradient(0, 0, 0, 540); g.addColorStop(0, 'rgba(190,160,220,.35)'); g.addColorStop(.55, 'rgba(255,190,160,.28)'); g.addColorStop(1, 'rgba(255,215,180,.22)');
  c.globalCompositeOperation = 'soft-light'; c.fillStyle = g; c.fillRect(0, 0, s.w, 540); c.globalCompositeOperation = 'source-over';
  G.bg = b;
}
function setScene(id, o = {}) {
  G.sceneId = id; G.scene = SC[id]; buildBg();
  const p = G.player, cp = G.comp;
  Object.assign(p, { x: o.px ?? 160, tx: o.px ?? 160, dir: o.pdir ?? 1, hidden: !!o.noPlayer, outfit: o.he || p.outfit, emote: 'normal', pose: null, sit: false, moving: false });
  Object.assign(cp, { on: !!o.she, follow: o.follow !== false, x: o.sx ?? (p.x - 70), tx: o.sx ?? (p.x - 70), dir: o.sdir ?? 1, outfit: o.she || cp.outfit, emote: 'normal', pose: null, sit: false, glasses: !!o.glasses, moving: false });
  p.dy = o.heDy || 0; cp.dy = 0;
  G.sprSet = o.spr || null; G.couple = o.couple || null; G.coupleStill = o.coupleStill || null;
  G.hot = o.hot || []; G.fx = o.fx || null; G.front = o.front || null; G.pending = null;
  G.minX = o.minX ?? 50; G.maxX = o.maxX ?? (G.scene.w - 50);
  G.cam = Math.max(0, Math.min(G.scene.w - 960, p.x - 480));
}

// ---------- ввод ----------
function toLocal(e) {
  const r = stage.getBoundingClientRect();
  let lx, ly;
  if (ROT) { const cx = r.left + r.width / 2, cy = r.top + r.height / 2; lx = (e.clientY - cy) + SW / 2; ly = -(e.clientX - cx) + SH / 2; }
  else { lx = e.clientX - r.left; ly = e.clientY - r.top; }
  return [lx / SW * 960, ly / SH * 540];
}
cv.addEventListener('pointerdown', e => {
  AU.unlock();
  if (!G.inGame || G.busy || !G.scene) return;
  const [sx, sy] = toLocal(e); const wx = sx + G.cam, wy = sy;
  const h = hotAt(wx, wy);
  if (h) { G.pending = h; walkTo(h.ix ?? (h.x + h.w / 2)); if (Math.abs(G.player.x - (h.ix ?? (h.x + h.w / 2))) < 6) G.player.moving = false; }
  else if (!G.player.hidden) { G.pending = null; walkTo(wx); }
});
function hotAt(x, y) { for (let i = G.hot.length - 1; i >= 0; i--) { const h = G.hot[i]; if (h.when && !h.when()) continue; const pad = 18; if (x > h.x - pad && x < h.x + h.w + pad && y > h.y - pad && y < h.y + h.h + pad) return h; } return null; }
function walkTo(x) { G.player.tx = Math.max(G.minX, Math.min(G.maxX, x)); }
addEventListener('keydown', e => {
  G.keys[e.key] = true; AU.unlock();
  if (e.key === ' ' || e.key === 'Enter' || e.key === 'e' || e.key === 'у') {
    if (DLG.on) { DLG.advance(); e.preventDefault(); return; }
    if (G.inGame && !G.busy) { const h = nearestHot(); if (h) { G.pending = h; walkTo(h.ix ?? (h.x + h.w / 2)); } }
  }
});
addEventListener('keyup', e => { G.keys[e.key] = false; });
function nearestHot() { let best = null, bd = 140; for (const h of G.hot) { if (h.when && !h.when()) continue; const d = Math.abs((h.ix ?? h.x + h.w / 2) - G.player.x); if (d < bd) { bd = d; best = h; } } return best; }

// ---------- цикл ----------
let last = 0;
// ---------- запоминаем, где нарисованы персонажи (чтобы диалог их не закрывал) ----------
let FIGS = [], FIGS_CUR = [];
{ const _di = ctx.drawImage.bind(ctx);
  ctx.drawImage = function (im, ...a) {
    try {
      if (im && im.src && im.src.indexOf('/spr/') >= 0) {
        let x, y, w, h; if (a.length >= 8) [, , , , x, y, w, h] = a; else if (a.length >= 4) [x, y, w, h] = a; else { [x, y] = a; w = im.width; h = im.height; }
        const T = ctx.getTransform(), W = cv.width, H = cv.height;
        const pts = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([px, py]) => [(T.a * px + T.c * py + T.e) / W, (T.b * px + T.d * py + T.f) / H]);
        const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
        const r = { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
        if (r.x1 - r.x0 < 0.9 && r.x1 > 0 && r.x0 < 1 && ctx.globalAlpha > 0.3) FIGS_CUR.push(r);
      }
    } catch (e) {}
    return _di(im, ...a);
  };
}
function placeDialog() {
  const el = $('#dialog'); const figs = FIGS;
  const C = [
    { cls: [], r: { x0: .04, x1: .96, y0: .70, y1: .97 }, pen: 0 },
    { cls: ['top'], r: { x0: .04, x1: .96, y0: .03, y1: .30 }, pen: .004 },
    { cls: ['half'], r: { x0: .03, x1: .53, y0: .66, y1: .97 }, pen: .002 },
    { cls: ['half', 'rt'], r: { x0: .47, x1: .97, y0: .66, y1: .97 }, pen: .002 },
    { cls: ['half', 'top'], r: { x0: .03, x1: .53, y0: .03, y1: .34 }, pen: .005 },
    { cls: ['half', 'top', 'rt'], r: { x0: .47, x1: .97, y0: .03, y1: .34 }, pen: .005 },
  ];
  const ov = (a, b) => Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
  let best = C[0], bs = 1e9;
  for (const c of C) {
    let s = c.pen;
    for (const f of figs) { const h = f.y1 - f.y0;
      s += 8 * ov(c.r, { x0: f.x0, x1: f.x1, y0: f.y0, y1: f.y0 + h * .22 }) + 2 * ov(c.r, { x0: f.x0, x1: f.x1, y0: f.y0 + h * .22, y1: f.y0 + h * .55 }) + .4 * ov(c.r, { x0: f.x0, x1: f.x1, y0: f.y0 + h * .55, y1: f.y1 }); }
    if (s < bs - 1e-6) { bs = s; best = c; }
  }
  el.classList.remove('top', 'half', 'rt'); best.cls.forEach(k => el.classList.add(k));
}
function frame(ts) {
  const dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts; G.t += dt;
  FIGS_CUR = []; update(dt); draw(); FIGS = FIGS_CUR; if (DLG.on) DLG.drawPortrait();
  requestAnimationFrame(frame);
}
function update(dt) {
  if (!G.scene) return;
  const p = G.player, cp = G.comp;
  if (G.inGame && !G.busy && !p.hidden) {
    const L = G.keys.ArrowLeft || G.keys.a || G.keys.ф, Rr = G.keys.ArrowRight || G.keys.d || G.keys.в;
    if (L) { p.tx = Math.max(G.minX, p.x - 30); G.pending = null; } else if (Rr) { p.tx = Math.min(G.maxX, p.x + 30); G.pending = null; }
  }
  moveActor(p, dt, 210);
  if (cp.on && cp.follow) {
    const target = p.x - (G.scene.ch ? G.scene.ch * 0.32 : 85) * p.dir;
    if (Math.abs(target - cp.x) > 40 || (!p.moving && Math.abs(target - cp.x) > 10 && cp.moving)) cp.tx = target;
    if (!cp.moving && !p.moving) cp.dir = p.x > cp.x ? 1 : -1;
  }
  moveActor(cp, dt, 215);
  if (G.pending && !p.moving && !G.busy) { const h = G.pending; G.pending = null; runHot(h); }
  const tc = Math.max(0, Math.min(G.scene.w - 960, p.x - 480));
  G.cam += (tc - G.cam) * Math.min(1, dt * 4);
}
function moveActor(a, dt, sp) {
  const d = a.tx - a.x;
  if (Math.abs(d) > 2) { a.moving = true; a.dir = d > 0 ? 1 : -1; a.x += Math.sign(d) * Math.min(Math.abs(d), sp * dt); a.phase += dt * 10; }
  else { if (a.moving) { a.moving = false; a.phase = 0; } }
}
async function runHot(h) {
  G.busy = true; G.player.moving = false; G.player.tx = G.player.x;
  const hx = h.x + h.w / 2; if (Math.abs(hx - G.player.x) > 8) G.player.dir = hx > G.player.x ? 1 : -1;
  try { await h.use(); } catch (e) { console.error(e); }
  G.busy = false; checkTasks();
}
function draw() {
  const c = ctx; c.setTransform(1, 0, 0, 1, 0, 0);
  if (!G.scene) { c.fillStyle = '#1d2036'; c.fillRect(0, 0, cv.width, cv.height); return; }
  const cam = Math.round(G.cam * K) / K;
  c.drawImage(G.bg, cam * G.bgK, 0, 960 * G.bgK, 540 * G.bgK, 0, 0, cv.width, cv.height);
  c.setTransform(K, 0, 0, K, -cam * K, 0);
  const t = G.t;
  if (G.fx) G.fx(c, t);
  for (const h of G.hot) if (h.draw && (!h.when || h.when() || h.always)) h.draw(c, t);
  const p = G.player, cp = G.comp;
  const actors = [];
  if (cp.on && !G.couple) actors.push(['she', cp]);
  if (!p.hidden) actors.push(['he', p]);
  if (G.drawFirst === 'he') actors.reverse();
  for (const [who, a] of actors) if (!drawSprite(c, who, a, t)) drawPerson(c, who, a.x, GY + (a.dy || 0), { dir: a.dir, phase: a.phase, moving: a.moving, outfit: a.outfit, emote: a.emote, t, pose: a.pose, sit: a.sit, glasses: who === 'she' && a.glasses, s: a.s || 1 });
  if (G.front) G.front(c, t);
  // маркеры интерактивных объектов
  if (G.inGame && !G.busy) for (const h of G.hot) {
    if (h.when && !h.when()) continue; if (h.mark === false) continue;
    let mx = h.x + h.w / 2, my = h.y - 14 + Math.sin(t * 3 + h.x) * 4;
    { const sx = mx - G.cam; const tb = $('#tasks'); const tw = tb.style.display === 'none' ? 0 : (tb.offsetWidth + 30) / SW * 960, th = (tb.offsetHeight + 30) / SH * 540;
      if (sx < tw && my < th + 40) my = Math.max(my, th + 50);
      if (sx > 780 && my < 100) my = 110;
      mx = Math.max(G.cam + 24, Math.min(G.cam + 936, mx)); }
    c.save(); c.globalAlpha = 0.95; ell(c, mx, my, 11, 11); fs(c, h.task ? '#fff3c4' : '#ffffff', INK, 2);
    c.fillStyle = INK; c.font = '800 14px Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(h.task ? '!' : '•', mx, my + 1); c.restore();
    const near = Math.abs((h.ix ?? mx) - p.x) < 90;
    if (near && h.label) { c.save(); c.font = '700 13px Nunito'; const tw = c.measureText(h.label).width + 16; rr(c, mx - tw / 2, my - 38, tw, 22, 11); fs(c, 'rgba(255,250,242,.95)', INK, 1.5); c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(h.label, mx, my - 27); c.restore(); }
  }
  // частицы
  PART.draw(c, t);
  // бумажная фактура и виньетка
  c.setTransform(K, 0, 0, K, 0, 0);
  if (!GRAIN) makeGrain();
  c.fillStyle = GRAIN; c.globalAlpha = 0.5; c.fillRect(0, 0, 960, 540); c.globalAlpha = 1;
  const v = c.createRadialGradient(480, 270, 300, 480, 270, 620); v.addColorStop(0, 'rgba(40,30,50,0)'); v.addColorStop(1, 'rgba(40,30,50,.28)'); c.fillStyle = v; c.fillRect(0, 0, 960, 540);
}

// ---------- спрайты Киры и Полата ----------
function drawSprite(c, who, a, t) {
  const set = (G.sprSet && G.sprSet[who]) || (who === 'he' ? 'polat' : 'kira');
  const pick = k => IMG['spr/' + set + k + '.png'];
  let img;
  if (G.couple) { img = IMG['spr/' + G.couple + (a.moving ? '_34' : (G.coupleStill || '_front')) + '.png']; }
  else if (a.moving) { const fr = (pick('_walk4') ? ['_walk', '_walk2', '_walk3', '_walk4'] : pick('_walk2') ? ['_walk', '_walk2', '_walk3', '_walk2'] : ['_34', '_walk']).map(pick).filter(Boolean); img = fr[Math.floor(a.phase / 2.6) % fr.length]; }
  else img = (a.front ? pick('_front') : null) || pick('_34');
  if (!img) return false;
  const H = (G.scene.ch || 235) * (G.couple ? 1.0 : who === 'she' ? 0.88 : 1) * (a.s || 1);
  const w = img.width * H / img.height;
  const bob = a.moving ? -Math.abs(Math.sin(a.phase)) * 3 : Math.sin(t * 2 + (who === 'she' ? 1 : 0)) * 0.7;
  c.save(); c.fillStyle = 'rgba(50,30,40,.22)'; ell(c, a.x, GY + (a.dy || 0), H * (G.couple ? 0.3 : 0.16), H * 0.022); c.fill();
  c.translate(a.x, GY + bob + (a.dy || 0)); if (a.dir < 0) c.scale(-1, 1);
  c.drawImage(img, -w / 2, -H, w, H); c.restore();
  return true;
}

// ---------- частицы (сердечки, конфетти) ----------
const PART = {
  list: [],
  rise(x, y, n = 2) { for (let i = 0; i < n; i++) this.list.push({ x: x + (i - (n - 1) / 2) * 26, y: y + i * 14, vx: 0, vy: -38, life: 3.2, age: -i * 0.35, kind: 'rise', col: '#e0364a', r: 0, ph: Math.random() * 6 }); },
  burst(x, y, n = 14, kind = 'heart') { for (let i = 0; i < n; i++) this.list.push({ x, y, vx: (Math.random() - .5) * 160, vy: -60 - Math.random() * 140, life: 1.6 + Math.random(), age: 0, kind, col: ['#e8737f', '#f6c3a8', '#8fb3df', '#f6d36b', '#b9a5d8'][i % 5], r: Math.random() * TAU }); },
  draw(c, t) {
    const dt = 1 / 60;
    this.list = this.list.filter(p => (p.age += dt) < p.life);
    for (const p of this.list) {
      if (p.age < 0) continue;
      if (p.kind === 'rise') { p.y += p.vy * dt; p.x += Math.sin(p.age * 2 + p.ph) * 0.3; c.save(); c.globalAlpha = Math.min(1, p.age * 2) * Math.max(0, 1 - p.age / p.life); heart(c, p.x, p.y, 1.6, p.col, false); c.restore(); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.kind === 'heart' ? 30 : 160) * dt; p.r += dt * 4;
      c.save(); c.globalAlpha = Math.max(0, 1 - p.age / p.life);
      if (p.kind === 'heart') heart(c, p.x, p.y, 1.2, p.col);
      else { c.translate(p.x, p.y); c.rotate(p.r); c.fillStyle = p.col; c.fillRect(-4, -2, 8, 4); }
      c.restore();
    }
  }
};

// ---------- звук ----------
const AU = {
  ac: null, master: null, musicGain: null, timer: null, step: 0, next: 0,
  unlock() { if (this.ac) { if (this.ac.state === 'suspended') this.ac.resume(); return; } try { this.ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; } const a = this.ac; this.master = a.createGain(); this.master.gain.value = 0.9; this.master.connect(a.destination); this.musicGain = a.createGain(); this.musicGain.gain.value = SETTINGS.music ? 0.06 : 0; const delay = a.createDelay(); delay.delayTime.value = 0.33; const fb = a.createGain(); fb.gain.value = 0.32; const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500; this.musicGain.connect(lp); lp.connect(this.master); lp.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(this.master); this.startMusic(); },
  note(f, when, dur, type = 'triangle', vol = 1, dest, att = 0.02) { const a = this.ac; const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(vol, when + att); g.gain.exponentialRampToValueAtTime(0.0001, when + dur); o.connect(g); g.connect(dest || this.master); o.start(when); o.stop(when + dur + 0.05); },
  // спокойная фоновая музыка: мягкие пэды, редкие арпеджио и тихая мелодия; настроение меняется по главам
  MOODS: {
    warm:   { b: 0.62, ch: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]], mel: [76, 74, 72, 71, 72, 69, 67, 69] },
    summer: { b: 0.56, ch: [[55, 59, 62, 66], [52, 55, 59, 62], [48, 52, 55, 59], [50, 54, 57, 60]], mel: [74, 71, 69, 71, 74, 76, 74, 71] },
    dreamy: { b: 0.7,  ch: [[62, 66, 69, 73], [59, 62, 66, 69], [55, 59, 62, 66], [57, 61, 64, 67]], mel: [78, 76, 73, 74, 73, 69, 71, 69] },
    cozy:   { b: 0.66, ch: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]], mel: [72, 69, 67, 69, 72, 74, 72, 67] },
  },
  mood: 'warm',
  setMood(m) { if (this.MOODS[m]) this.mood = m; },
  startMusic() {
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    this.next = this.ac.currentTime + 0.1;
    this.timer = setInterval(() => {
      const a = this.ac; if (!a) return;
      while (this.next < a.currentTime + 0.6) {
        const M = this.MOODS[this.mood], st = this.step, bar = Math.floor(st / 8), ch = M.ch[bar % 4], b = M.b;
        if (st % 8 === 0) { // мягкий пэд на весь такт
          ch.forEach((n, k) => this.note(hz(n - 12), this.next, b * 8.6, 'sine', k ? 0.16 : 0.22, this.musicGain, 1.4));
          this.note(hz(ch[0] - 24), this.next, b * 7, 'sine', 0.5, this.musicGain, 0.6);
        }
        if ([0, 3, 5].includes(st % 8)) this.note(hz(ch[[0, 2, 1, 3, 2][st % 5]]), this.next, b * 2.6, 'triangle', 0.18, this.musicGain, 0.05);
        if (st % 4 === 2 && bar % 4 >= 2) this.note(hz(M.mel[(st >> 2) % M.mel.length]), this.next, b * 3.2, 'sine', 0.26, this.musicGain, 0.12);
        this.next += b; this.step++;
      }
    }, 120);
  },
  // уличные музыканты: гитара (перебор) + скрипка с вибрато, ~14 секунд
  tune() {
    if (!this.ac || !SETTINGS.sfx) return; const a = this.ac, hz = m => 440 * Math.pow(2, (m - 69) / 12), t0 = a.currentTime + 0.05;
    const out = a.createGain(); out.gain.value = 0.11; const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600; out.connect(lp); lp.connect(this.master);
    if (this.musicGain) { this.musicGain.gain.setTargetAtTime(0.025, t0, 0.4); this.musicGain.gain.setTargetAtTime(SETTINGS.music ? 0.06 : 0, t0 + 14, 1); }
    const pluck = (m, t, v = 0.16) => { const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain(); o.type = 'sawtooth'; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.setValueAtTime(3200, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.5); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6); o.connect(f); f.connect(g); g.connect(out); o.start(t); o.stop(t + 1.7); };
    const bow = (m, t, d, v = 0.09) => { const o = a.createOscillator(), vib = a.createOscillator(), vg = a.createGain(), f = a.createBiquadFilter(), g = a.createGain(); o.type = 'sawtooth'; o.frequency.value = hz(m); vib.frequency.value = 5.5; vg.gain.value = hz(m) * 0.006; vib.connect(vg); vg.connect(o.frequency); f.type = 'bandpass'; f.frequency.value = hz(m) * 2.2; f.Q.value = 0.8; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.12); g.gain.setValueAtTime(v * 0.85, t + d - 0.08); g.gain.linearRampToValueAtTime(0.0001, t + d + 0.15); o.connect(f); f.connect(g); g.connect(out); o.start(t); vib.start(t); o.stop(t + d + 0.2); vib.stop(t + d + 0.2); };
    const B = 0.42; // доля
    const chords = [[48, 55, 60, 64, 67], [45, 52, 57, 60, 64], [41, 48, 53, 57, 60], [43, 50, 55, 59, 62]];
    const pat = [0, 2, 3, 4, 3, 2, 1, 2];
    for (let bar = 0; bar < 8; bar++) { const ch = chords[bar % 4]; pat.forEach((k, s) => pluck(ch[k], t0 + (bar * 8 + s) * B / 2, s === 0 ? 0.2 : 0.12)); }
    const mel = [[76, 2], [79, 1], [77, 1], [76, 2], [74, 2], [72, 2], [74, 1], [76, 1], [72, 4], [77, 2], [76, 1], [74, 1], [72, 2], [71, 2], [72, 3], [74, 1], [76, 4]];
    let tt = t0 + B * 4; for (const [m, d] of mel) { bow(m, tt, d * B * 0.95); tt += d * B; }
  },
  setMusic(on) { SETTINGS.music = on; persist(); if (this.musicGain) this.musicGain.gain.linearRampToValueAtTime(on ? 0.06 : 0, this.ac.currentTime + 0.3); },
  sfx(kind) {
    if (!this.ac || !SETTINGS.sfx) return; const t = this.ac.currentTime, hz = m => 440 * Math.pow(2, (m - 69) / 12);
    if (kind === 'tap') this.note(hz(84), t, 0.08, 'sine', 0.12);
    if (kind === 'type') this.note(hz(88 + Math.random() * 4), t, 0.03, 'square', 0.015);
    if (kind === 'ok') [72, 76, 79].forEach((m, i) => this.note(hz(m), t + i * 0.07, 0.3, 'sine', 0.18));
    if (kind === 'item') [72, 76, 79, 84, 88].forEach((m, i) => this.note(hz(m), t + i * 0.08, 0.5, 'triangle', 0.2));
    if (kind === 'no') [60, 56].forEach((m, i) => this.note(hz(m), t + i * 0.1, 0.18, 'triangle', 0.15));
    if (kind === 'msg') [83, 88].forEach((m, i) => this.note(hz(m), t + i * 0.06, 0.15, 'sine', 0.15));
    if (kind === 'pop') this.note(hz(79 + Math.random() * 8), t, 0.12, 'sine', 0.15);
  }
};

// ---------- диалоги ----------
const NAMES = { he: 'Полат', she: 'Кира', willy: 'Вилли', mom: 'Мама Киры' };
const DLG = {
  on: false, el: $('#dialog'), resolve: null, full: '', i: 0, timer: null, who: null, emote: 'normal', token: 0,
  show(who, text, emote = 'normal') {
    return new Promise(res => {
      this.token++; clearInterval(this.timer); this.on = true; this.resolve = res; this.who = who; this.emote = emote; this.full = text; this.i = 0;
      document.body.classList.add('talking');
      const el = this.el; placeDialog(); el.classList.add('on'); el.classList.toggle('noport', who === 'narr');
      const nm = el.querySelector('.name'); nm.textContent = who === 'narr' ? '' : (NAMES[who] || who); nm.className = 'name ' + who;
      const tx = el.querySelector('.text'); tx.textContent = '';
      el.querySelector('.next').style.visibility = 'hidden';
      const speed = SETTINGS.fast ? 12 : 26;
      this.timer = setInterval(() => { this.i += 1; tx.textContent = this.full.slice(0, this.i); if (this.i % 3 === 0) AU.sfx('type'); if (this.i >= this.full.length) this.finish(); }, speed);
      if (who === 'he') G.player.emote = emote; if (who === 'she') G.comp.emote = emote;
    });
  },
  finish() { clearInterval(this.timer); this.i = this.full.length; this.el.querySelector('.text').textContent = this.full; this.el.querySelector('.next').style.visibility = 'visible'; },
  advance() {
    if (!this.on) return;
    if (this.i < this.full.length) { this.finish(); return; }
    AU.sfx('tap'); const r = this.resolve; this.resolve = null; const tk = this.token;
    setTimeout(() => { if (this.token === tk) { this.on = false; this.el.classList.remove('on'); document.body.classList.remove('talking'); } }, 30);
    r && r();
  },
  drawPortrait() {
    const pc = $('#portrait'), c = pc.getContext('2d'), w = pc.width, h = pc.height;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h);
    c.save(); c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 4, 0, TAU); c.clip();
    const bgc = { he: '#dce6f4', she: '#f8dfe0', willy: '#dfecd2', mom: '#e3e6f2' }[this.who] || '#f6e3d3'; c.fillStyle = bgc; c.fillRect(0, 0, w, h);
    const face = IMG['spr/' + (this.who === 'he' ? 'polat' : 'kira') + '_face.png'];
    if ((this.who === 'he' || this.who === 'she') && face) { const sc = Math.max(w / face.width, h / face.height) * 1.05; c.drawImage(face, (w - face.width * sc) / 2, h * 0.02, face.width * sc, face.height * sc); }
    else if (this.who === 'he' || this.who === 'she') {
      const a = this.who === 'he' ? G.player : G.comp, fit = OUTFITS[a.outfit] || OUTFITS.he_city;
      const sc = h / 108; c.translate(w * 0.43, 170 * sc); c.scale(sc, sc);
      if (this.who === 'she') hairBack(c);
      c.beginPath(); c.moveTo(-26, -84); c.quadraticCurveTo(0, -94, 30, -84); c.lineTo(36, -40); c.lineTo(-32, -40); c.closePath(); fs(c, fit.top);
      drawHead(c, this.who, { t: G.t, emote: this.emote, glasses: this.who === 'she' && G.comp.glasses, noBack: true });
    } else if (this.who === 'mom' && IMG['spr/mom_face.png']) { const f = IMG['spr/mom_face.png'], sc = Math.max(w / f.width, h / f.height) * 1.05; c.drawImage(f, (w - f.width * sc) / 2, h * 0.02, f.width * sc, f.height * sc);
    } else if (this.who === 'willy' && IMG['spr/willy_1.png']) { const f = IMG['spr/willy_1.png'], sc = w * 1.5 / f.width; c.drawImage(f, w * 0.5 - f.width * sc * 0.72, h * 0.62 - f.height * sc * 0.5, f.width * sc, f.height * sc);
    } else if (this.who === 'willy') { c.translate(w * 0.22, h * 0.72); c.scale(2.6, 2.6); drawWilly(c, 0, 0, 1, { t: G.t }); }
    c.restore();
  }
};
$('#dialog').addEventListener('pointerdown', e => { e.stopPropagation(); DLG.advance(); });
const say = (who, text, emote) => DLG.show(who, text, emote);
const narr = text => DLG.show('narr', text);

function choose(opts) {
  return new Promise(res => {
    DLG.token++; DLG.on = false; // вопрос остаётся на экране, пока выбираешь
    const box = $('#choices'); box.innerHTML = '';
    opts.forEach((o, i) => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = o; b.style.animationDelay = (i * 0.07) + 's'; b.onclick = e => { e.stopPropagation(); AU.sfx('tap'); box.innerHTML = ''; const tk = ++DLG.token; setTimeout(() => { if (DLG.token === tk) DLG.el.classList.remove('on'); }, 30); res(i); }; box.appendChild(b); });
  });
}

// ---------- оверлеи ----------
const OV = $('#overlay');
function openPanel(html, cls = '', clear = false) { OV.innerHTML = ''; OV.className = 'on' + (clear ? ' clear' : ''); const d = document.createElement('div'); d.className = cls; d.innerHTML = html; OV.appendChild(d); return d; }
function closePanel() { OV.className = ''; OV.innerHTML = ''; OV.style.background = ''; }
let toastT = null;
function toast(text) { const t = $('#toast'); t.textContent = text; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2300); }
async function fade(on) { $('#fade').classList.toggle('on', on); await sleep(650); }
function hint(text, ms = 4000) { const h = $('#hint'); h.textContent = text; h.classList.add('on'); setTimeout(() => h.classList.remove('on'), ms); }
async function chapterCard(date, title, quote) {
  await new Promise(res => {
    const d = openPanel(`<div class="d">${date}</div><div class="t">${title}</div>${quote ? `<div class="q">${quote}</div>` : ''}<div style="margin-top:1em"><button class="btn main" style="margin:auto">Начать ♡</button></div>`, 'paper chcard');
    d.querySelector('button').onclick = () => { AU.sfx('tap'); res(); };
  });
  closePanel();
}

// ---------- иллюстрации-кадры ----------
function showCG(name, caption) {
  return new Promise(res => {
    AU.sfx('item');
    const d = openPanel(`<div class="cg"><img class="cgbg" src="cg/${name}.jpg" alt=""><img class="cgimg" src="cg/${name}.jpg" alt="">${caption ? `<div class="cgcap paper">${caption}</div>` : ''}<div class="cgtap">нажми, чтобы продолжить ♡</div></div>`, 'fullmg');
    OV.style.background = '#1d2036';
    setTimeout(() => d.addEventListener('pointerdown', () => { AU.sfx('tap'); closePanel(); res(); }), 500);
  });
}

// ---------- задания ----------
function setTasks(title, date, list) {
  G.tasks = list.map(([id, text]) => ({ id, text, done: false }));
  G.taskTitle = title; G.taskDate = date; renderTasks();
  $('#tasks').style.display = list.length ? 'block' : 'none';
  clearTimeout(_tmin); $('#tasks').classList.add('min');
}
let _tmin = null;
function tasksAutoMin() { clearTimeout(_tmin); _tmin = setTimeout(() => $('#tasks').classList.add('min'), 4000); }
function renderTasks() {
  $('#tasks').innerHTML = `<div class="date">${G.taskDate || ''}</div><h3>${G.taskTitle || ''}</h3><div class="cnt"><b>✓</b>${G.tasks.filter(t => t.done).length}/${G.tasks.length}</div><ul>${G.tasks.map(t => `<li class="${t.done ? 'done' : ''}"><span class="box">${t.done ? '✓' : ''}</span><span>${t.text}</span></li>`).join('')}</ul>`;
}
$('#tasks').addEventListener('pointerdown', e => { e.stopPropagation(); $('#tasks').classList.toggle('min'); if (!$('#tasks').classList.contains('min')) tasksAutoMin(); });
function done(id) { const t = G.tasks.find(t => t.id === id); if (t && !t.done) { t.done = true; renderTasks(); AU.sfx('ok'); toast('✓ ' + t.text); } }
const isDone = id => (G.tasks.find(t => t.id === id) || {}).done;
function checkTasks() { if (G.taskWait && G.tasks.length && G.tasks.every(t => t.done)) { const r = G.taskWait; G.taskWait = null; r(); } }
const allTasks = () => new Promise(r => { G.taskWait = r; checkTasks(); });

// ---------- воспоминания ----------
function memArt(m, w) { return m.img ? `<img src="${m.img}" alt="" loading="eager" onerror="if(!this.dataset.r){this.dataset.r=1;this.src='${m.img}?r='+Date.now()}" style="width:${w};aspect-ratio:1.6;object-fit:cover;display:block;margin:0 auto;border-radius:.5em;background:#efe4d6">` : null; }
async function giveItem(id) {
  const m = MEMORIES.find(m => m.id === id); if (!m) return;
  if (!SAVE.items.includes(id)) { SAVE.items.push(id); persist(); }
  AU.sfx('item');
  await new Promise(res => {
    const d = openPanel(`<div style="text-align:center;width:22em"><div style="font-weight:800;font-size:.8em;color:var(--blue-d);text-transform:uppercase;letter-spacing:.05em">Новое воспоминание</div><h2>${m.title}</h2>${memArt(m, "16em") || `<canvas width="300" height="300" style="width:10em;height:10em;background:#f6eee2;border-radius:.5em"></canvas>`}<p class="hand" style="font-size:1.35em;line-height:1.1">${m.note}</p><button class="btn main" style="margin:.6em auto 0">♡ В альбом</button></div>`, 'paper panel');
    const cvs = d.querySelector('canvas'); let alive = true;
    (function loop() { if (!alive || !cvs) return; const c = cvs.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 300, 300); drawIcon(c, m.icon, 300, 300, G.t); requestAnimationFrame(loop); })();
    d.querySelector('button').onclick = () => { alive = false; AU.sfx('tap'); res(); };
  });
  closePanel();
}

// прокрутка с учётом поворота экрана (на телефоне игра повёрнута на 90°)
function dragScroll(el) {
  let sy = null, st = 0, moved = 0;
  const pos = ev => { const p = ev.touches ? ev.touches[0] : ev; return $('#stage').classList.contains('rot') ? -p.clientX : p.clientY; };
  const down = ev => { sy = pos(ev); st = el.scrollTop; moved = 0; };
  const move = ev => { if (sy === null) return; const d = sy - pos(ev); if (Math.abs(d) > 4) { moved = 1; el.scrollTop = st + d / (el.getBoundingClientRect().height / el.clientHeight || 1); ev.preventDefault(); } };
  const up = () => { sy = null; };
  el.addEventListener('touchstart', down, { passive: true }); el.addEventListener('touchmove', move, { passive: false }); el.addEventListener('touchend', up);
  el.addEventListener('mousedown', down); addEventListener('mousemove', e => sy !== null && e.buttons && move(e)); addEventListener('mouseup', up);
  el.addEventListener('click', ev => { if (moved) { ev.stopPropagation(); ev.preventDefault(); moved = 0; } }, true);
  el.addEventListener('wheel', ev => { el.scrollTop += ev.deltaY; ev.preventDefault(); }, { passive: false });
  const wrap = document.createElement('div'); wrap.style.cssText = 'display:flex;gap:.5em;justify-content:center;margin-top:.4em';
  wrap.innerHTML = '<button class="btn">▲</button><button class="btn">▼</button>';
  const [u, dn] = wrap.querySelectorAll('button'); u.onclick = () => el.scrollBy({ top: -el.clientHeight * .8, behavior: 'smooth' }); dn.onclick = () => el.scrollBy({ top: el.clientHeight * .8, behavior: 'smooth' });
  el.after(wrap);
}
// ---------- альбом ----------
function openAlbum(onClose) {
  const d = openPanel(`<button class="close">×</button><h2>Альбом воспоминаний ♡</h2><div class="hand" style="font-size:1.2em;opacity:.7">Собрано: ${SAVE.items.length} из ${MEMORIES.length}</div><div class="grid"></div>`, 'paper panel');
  const grid = d.querySelector('.grid'); dragScroll(grid);
  MEMORIES.forEach((m, i) => {
    const got = SAVE.items.includes(m.id);
    const b = document.createElement('button'); b.className = 'mem' + (got ? '' : ' locked');
    b.innerHTML = `${got && m.img ? memArt(m, '100%') : '<canvas width="256" height="160"></canvas>'}<div class="n">${got ? m.title : '???'}</div>`;
    const cv0 = b.querySelector('canvas'); if (cv0) drawIcon(cv0.getContext('2d'), m.icon, 256, 160, 0);
    b.onclick = () => { AU.sfx('tap'); if (got) openMemory(m, onClose); else toast('Откроется в главе «' + CHAPTERS[m.ch].title + '»'); };
    grid.appendChild(b);
  });
  d.querySelector('.close').onclick = () => { AU.sfx('tap'); closePanel(); onClose && onClose(); };
}
function openMemory(m, onClose) {
  const d = openPanel(`<button class="close">×</button><div class="detail"><div class="left">${memArt(m, "100%") || '<canvas width="300" height="300"></canvas>'}</div><div><h2>${m.title}</h2><div class="note">${m.note}</div><div class="photos">${(m.photos || []).map(p => `<img src="photos/${p}.jpg" alt="">`).join('')}</div>${m.photos && m.photos.length ? '' : '<p class="hand" style="opacity:.6;font-size:1.2em">Здесь можно будет добавить фото ♡</p>'}<div style="margin-top:.8em"><button class="btn small back">← Назад к альбому</button></div></div></div><div id="bigphoto"><img alt=""></div>`, 'paper panel');
  const cv1 = d.querySelector('.left canvas'); if (cv1) drawIcon(cv1.getContext('2d'), m.icon, 300, 300, 0);
  const big = d.querySelector('#bigphoto');
  d.querySelectorAll('.photos img').forEach(img => img.onclick = () => { big.querySelector('img').src = img.src; big.classList.add('on'); });
  big.onclick = () => big.classList.remove('on');
  d.querySelector('.close').onclick = () => { closePanel(); onClose && onClose(); };
  d.querySelector('.back').onclick = () => openAlbum(onClose);
}

// ---------- карта глав ----------
function openChapters(onClose) {
  const d = openPanel(`<button class="close">×</button><h2>Карта глав</h2><div class="grid"></div>`, 'paper panel');
  const grid = d.querySelector('.grid'); dragScroll(grid);
  CHAPTERS.forEach((ch, i) => {
    const st = SAVE.done.includes(i) ? 'done' : '';
    const b = document.createElement('button'); b.className = 'chap ' + st;
    b.innerHTML = `<div class="num">${ch.num}${st === 'done' ? ' ✓' : ''}</div><div class="nm">${ch.title}</div><div class="dt">${ch.date}</div>`;
    b.onclick = () => { AU.sfx('tap'); closePanel(); startFrom(i); };
    grid.appendChild(b);
  });
  d.querySelector('.close').onclick = () => { closePanel(); onClose && onClose(); };
}

// ---------- настройки ----------
function openSettings(onClose) {
  const d = openPanel(`<button class="close">×</button><h2>Настройки</h2>
   <div style="display:flex;flex-direction:column;gap:.55em;margin-top:.6em;min-width:20em">
   <button class="btn" data-k="music"></button><button class="btn" data-k="sfx"></button><button class="btn" data-k="fast"></button>
   <button class="btn" data-k="full">⛶ Во весь экран</button>
   <button class="btn" data-k="reset" style="color:#b5475a">↺ Сбросить прогресс</button><div class="say"></div></div>`, 'paper panel');
  const upd = () => { d.querySelector('[data-k=music]').textContent = (SETTINGS.music ? '🔊' : '🔈') + ' Музыка: ' + (SETTINGS.music ? 'вкл' : 'выкл'); d.querySelector('[data-k=sfx]').textContent = (SETTINGS.sfx ? '🔔' : '🔕') + ' Звуки: ' + (SETTINGS.sfx ? 'вкл' : 'выкл'); d.querySelector('[data-k=fast]').textContent = '💬 Текст: ' + (SETTINGS.fast ? 'быстрый' : 'обычный'); };
  upd(); let resetArm = false;
  d.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
    AU.unlock(); AU.sfx('tap'); const k = b.dataset.k;
    if (k === 'music') AU.setMusic(!SETTINGS.music);
    if (k === 'sfx') { SETTINGS.sfx = !SETTINGS.sfx; persist(); }
    if (k === 'fast') { SETTINGS.fast = !SETTINGS.fast; persist(); }
    if (k === 'full') { try { const el = document.documentElement; (el.requestFullscreen || el.webkitRequestFullscreen).call(el).catch(() => d.querySelector('.say').textContent = 'Здесь полноэкранный режим недоступен'); } catch (e) { d.querySelector('.say').textContent = 'Здесь полноэкранный режим недоступен'; } }
    if (k === 'reset') { if (!resetArm) { resetArm = true; b.textContent = 'Точно сбросить? Нажми ещё раз'; return; } SAVE = { unlocked: 0, items: [], done: [] }; persist(); b.textContent = 'Прогресс сброшен'; resetArm = false; }
    upd();
  });
  d.querySelector('.close').onclick = () => { closePanel(); onClose && onClose(); };
}

// ---------- меню ----------
function showMenu() {
  G.inGame = false; G.busy = true; G.runId = (G.runId || 0) + 1;
  DLG.on = false; DLG.el.classList.remove('on'); $('#choices').innerHTML = ''; closePanel();
  $('#tasks').style.display = 'none'; $('#topbtns').style.display = 'none';
  G.scene = null;
  $('#menu').classList.add('on');
  $('#mCont').style.display = SAVE.unlocked > 0 || SAVE.items.length ? '' : 'none';
}
$('#mExit').onclick = () => { AU.unlock(); AU.sfx('tap'); toast('Из этой истории не выходят ♡'); };
$('#mStart').onclick = () => { AU.unlock(); AU.sfx('tap'); startFrom(0); };
$('#mCont').onclick = () => { AU.unlock(); AU.sfx('tap'); startFrom(Math.min(SAVE.unlocked, CHAPTERS.length - 1)); };
$('#mChap').onclick = () => { AU.unlock(); AU.sfx('tap'); openChapters(); };
$('#mAlbum').onclick = () => { AU.unlock(); AU.sfx('tap'); openAlbum(); };
$('#mSet').onclick = () => { AU.unlock(); AU.sfx('tap'); openSettings(); };
$('#bAlbum').onclick = e => { AU.sfx('tap'); const was = G.busy; G.busy = true; openAlbum(() => G.busy = was); };
$('#bMenu').onclick = e => { AU.sfx('tap'); showMenu(); };
$('#bSound').onclick = e => { AU.unlock(); AU.setMusic(!SETTINGS.music); toast(SETTINGS.music ? '🔊 Музыка включена' : '🔈 Музыка выключена'); };
['#hud', '#topbtns'].forEach(s => $(s).addEventListener('pointerdown', e => { if (e.target.closest('button')) e.stopPropagation(); }));

// ---------- запуск глав ----------
async function startFrom(i) {
  const run = G.runId = (G.runId || 0) + 1;
  $('#menu').classList.remove('on');
  await fade(true);
  if (LOADED < TOTAL) { const fd = $('#fade'); const tick = setInterval(() => { fd.innerHTML = `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:Caveat;font-size:2.2em">Воспоминания загружаются…<div style="font-size:.55em;opacity:.7;text-align:center;margin-top:.3em">${Math.round(LOADED / TOTAL * 100)}%</div></div>`; }, 150); await ASSETS; clearInterval(tick); fd.innerHTML = ''; }
  $('#topbtns').style.display = 'flex';
  for (let k = i; k < CHAPTERS.length; k++) {
    if (G.runId !== run) return;
    G.chapter = k; G.inGame = true; G.busy = true; AU.setMood(['warm','warm','summer','summer','warm','dreamy','cozy','cozy','dreamy','dreamy','warm','cozy','cozy','warm','dreamy','summer','cozy','summer','summer','dreamy','warm'][k] || 'warm');
    SAVE.unlocked = Math.max(SAVE.unlocked, k); persist();
    try { await CHAPTERS[k].run(run); } catch (e) { if (e === 'abort') return; console.error(e); }
    if (G.runId !== run) return;
    if (!SAVE.done.includes(k)) SAVE.done.push(k);
    SAVE.unlocked = Math.max(SAVE.unlocked, Math.min(k + 1, CHAPTERS.length - 1)); persist();
    if (k < CHAPTERS.length - 1) {
      const go = await new Promise(res => { const d = openPanel(`<div style="text-align:center"><div class="hand" style="font-size:1.5em;opacity:.7">${CHAPTERS[k].num}</div><h2>Глава пройдена ♡</h2><div class="row" style="justify-content:center;margin-top:.8em"><button class="btn" data-r="0">В меню</button><button class="btn main" data-r="1">Дальше →</button></div></div>`, 'paper panel'); d.querySelectorAll('button').forEach(b => b.onclick = () => { AU.sfx('tap'); res(b.dataset.r === '1'); }); });
      closePanel(); if (!go) { showMenu(); return; }
      await fade(true);
    }
  }
}
// проверка, не ушли ли мы в меню посреди главы
function alive(run) { if (G.runId !== run) throw 'abort'; }

// ---------- старт ----------
fit();
document.fonts && document.fonts.ready.then(() => { if (G.scene) buildBg(); });
requestAnimationFrame(frame);
