// ===================== ART: персонажи, Вилли, Micra, фоны =====================
'use strict';
const TAU = Math.PI * 2;
let INK = '#4e3a40';
let LWK = 0.75; // толщина контуров
const HS = 0.82; // масштаб головы (взрослее пропорции)
const SKIN_SHE = '#f7dccb', SKIN_HE = '#efcfb8';
const HAIR_SHE = '#c89a5f', HAIR_SHE_L = '#e6c48c', HAIR_SHE_D = '#a3743f';
const HAIR_HE = '#2f2420', HAIR_HE_L = '#4a3a33';

function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function rr(c, x, y, w, h, r) { c.beginPath(); w = Math.max(0, w); h = Math.max(0, h); r = Math.max(0, Math.min(r, w / 2, h / 2)); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function fs(c, fill, stroke = INK, lw = 2.5) { if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw * LWK; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); } }
function ell(c, x, y, rx, ry, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); }
function limb(c, x1, y1, x2, y2, col, w = 10) { c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = w + 3 * LWK; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
function limb2(c, x1, y1, x2, y2, col1, col2, split, w = 10) { const mx = x1 + (x2 - x1) * split, my = y1 + (y2 - y1) * split; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = w + 3 * LWK; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.lineWidth = w; c.strokeStyle = col2; c.beginPath(); c.moveTo(mx, my); c.lineTo(x2, y2); c.stroke(); c.strokeStyle = col1; c.beginPath(); c.moveTo(x1, y1); c.lineTo(mx, my); c.stroke(); }
function heart(c, x, y, s, col = '#e8737f', stroke = true) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, 4); c.bezierCurveTo(-10, -4, -6, -12, 0, -6); c.bezierCurveTo(6, -12, 10, -4, 0, 4); c.closePath(); c.fillStyle = col; c.fill(); if (stroke) { c.strokeStyle = INK; c.lineWidth = 1.4 / s; c.stroke(); } c.restore(); }
function shade(hex, k) { // k<0 темнее, k>0 светлее
  let n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255;
  const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
  return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
}

function hairBack(c) {
    c.beginPath();
    c.moveTo(-6, -150);
    c.bezierCurveTo(-40, -150, -40, -110, -36, -88);
    c.bezierCurveTo(-34, -72, -40, -62, -32, -48);
    c.quadraticCurveTo(-24, -40, -16, -50);
    c.quadraticCurveTo(-8, -40, 0, -52);
    c.quadraticCurveTo(6, -60, 4, -80);
    c.lineTo(20, -100);
    c.bezierCurveTo(34, -120, 26, -150, -6, -150);
    fs(c, HAIR_SHE);
    c.strokeStyle = HAIR_SHE_D; c.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-30 + i * 6, -100); c.quadraticCurveTo(-34 + i * 7, -75, -26 + i * 6, -56); c.stroke(); }
  }
// ---------- Голова (используется и в сцене, и в портретах) ----------
function drawHead(c, who, o) {
  const t = o.t || 0, em = o.emote || 'normal';
  const she = who === 'she';
  const skin = she ? SKIN_SHE : SKIN_HE;
  const blink = (Math.sin(t * 0.9 + (she ? 1.7 : 0)) > 0.985) && em !== 'happy';
  if (she && !o.noBack) hairBack(c);
  // --- шея
  c.fillStyle = skin; c.beginPath(); c.rect(-5, -92, 11, 10); c.fill();
  c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(-5, -92); c.lineTo(-5, -84); c.moveTo(6, -92); c.lineTo(6, -84); c.stroke();
  // --- ухо
  ell(c, -9, -113, 5, 7); fs(c, skin, INK, 2);
  // --- лицо
  c.beginPath();
  c.moveTo(-26, -122);
  c.bezierCurveTo(-28, -152, 24, -156, 29, -124);
  c.bezierCurveTo(31, -108, 26, -96, 14, -91);
  c.quadraticCurveTo(4, -88, -6, -93);
  c.bezierCurveTo(-20, -98, -25, -108, -26, -122);
  fs(c, skin);
  // --- румянец
  c.fillStyle = em === 'blush' || em === 'love' ? 'rgba(238,120,130,.55)' : 'rgba(238,140,140,.3)';
  ell(c, 3, -104, 6, 3.5); c.fill(); ell(c, 24, -104, 4, 3); c.fill();
  if (em === 'blush') { c.strokeStyle = 'rgba(210,90,100,.7)'; c.lineWidth = 1.2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-1 + i * 3, -101); c.lineTo(1 + i * 3, -106); c.stroke(); } }
  // --- нос (у неё — небольшая горбинка)
  c.strokeStyle = INK; c.lineWidth = 1.8; c.beginPath();
  if (she) { c.moveTo(25, -116); c.quadraticCurveTo(28.5, -114, 28, -111); c.lineTo(31, -105.5); c.quadraticCurveTo(29.5, -103, 26, -103.5); }
  else { c.moveTo(26, -114); c.lineTo(30, -105); c.quadraticCurveTo(28.5, -103, 25.5, -103.5); }
  c.stroke();
  // --- глаза
  const ex = [8, 22], ey = -113;
  const eyeCol = she ? '#6b7d86' : '#3d2b22';
  for (let i = 0; i < 2; i++) {
    const x = ex[i], w = i === 1 ? 0.8 : 1;
    if (blink || em === 'happy' || em === 'love' || (em === 'wink' && i === 1)) {
      c.strokeStyle = INK; c.lineWidth = 2.2; c.beginPath(); c.arc(x, ey + 1, 4.5 * w, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    } else {
      const big = em === 'surprised' ? 1.25 : 1;
      ell(c, x, ey, 3.9 * w * big, 5.4 * big); c.fillStyle = '#2b2020'; c.fill();
      ell(c, x + 0.4, ey + 1, 2.6 * w * big, 3.4 * big); c.fillStyle = eyeCol; c.fill();
      let px = 0, py = 0; if (em === 'think') { px = 1; py = -2; }
      ell(c, x + px, ey + py + 0.8, 1.5 * w, 2); c.fillStyle = '#1a1414'; c.fill();
      ell(c, x - 1 + px, ey - 2 + py, 1.2, 1.4); c.fillStyle = '#fff'; c.fill();
      if (she) { c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x + 3.5 * w, ey - 4); c.lineTo(x + 6 * w, ey - 6.5); c.stroke(); }
    }
  }
  // --- брови
  c.strokeStyle = she ? HAIR_SHE_D : HAIR_HE; c.lineWidth = she ? 2 : 3;
  const bUp = em === 'surprised' ? -3 : 0, sad = em === 'sad' ? 2 : 0;
  c.beginPath(); c.moveTo(3, -121 + bUp - sad); c.quadraticCurveTo(8, -124 + bUp, 13, -122 + bUp + sad); c.stroke();
  c.beginPath(); c.moveTo(19, -122 + bUp + sad); c.quadraticCurveTo(23, -124 + bUp - (em === 'think' ? 3 : 0), 26, -121 + bUp - sad); c.stroke();
  // --- рот
  c.strokeStyle = INK; c.lineWidth = 1.9;
  const mx = 19, my = -97;
  if (em === 'happy' || em === 'love') { c.beginPath(); c.moveTo(mx - 6, my - 1); c.quadraticCurveTo(mx, my + 7, mx + 5, my - 1); c.closePath(); fs(c, '#c45d63', INK, 1.6); }
  else if (em === 'surprised') { ell(c, mx, my + 1, 2.5, 3.2); fs(c, '#c45d63', INK, 1.6); }
  else if (em === 'sad') { c.beginPath(); c.moveTo(mx - 4, my + 2); c.quadraticCurveTo(mx, my - 1.5, mx + 4, my + 2); c.stroke(); }
  else if (em === 'think') { c.beginPath(); c.moveTo(mx - 3, my + 1); c.lineTo(mx + 4, my); c.stroke(); }
  else { c.beginPath(); c.moveTo(mx - 4.5, my); c.quadraticCurveTo(mx, my + 4, mx + 4.5, my - 0.5); c.stroke(); if (she) { c.fillStyle = 'rgba(200,110,110,.35)'; ell(c, mx, my + 1.5, 3.5, 1.6); c.fill(); } }
  // --- волосы спереди
  if (she) {
    c.beginPath();
    c.moveTo(-28, -112);
    c.bezierCurveTo(-34, -150, 6, -164, 26, -140);
    c.quadraticCurveTo(32, -130, 30, -120);
    c.quadraticCurveTo(22, -136, 6, -140); // пробор
    c.quadraticCurveTo(-8, -136, -14, -118);
    c.quadraticCurveTo(-20, -108, -22, -96);
    c.quadraticCurveTo(-28, -100, -28, -112);
    fs(c, HAIR_SHE);
    c.strokeStyle = HAIR_SHE_L; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-14, -145); c.quadraticCurveTo(-24, -130, -22, -110); c.stroke();
    c.beginPath(); c.moveTo(8, -150); c.quadraticCurveTo(20, -146, 26, -134); c.stroke();
    // прядь у щеки
    c.beginPath(); c.moveTo(28, -128); c.quadraticCurveTo(36, -110, 30, -90); c.quadraticCurveTo(34, -78, 28, -70); c.quadraticCurveTo(24, -86, 26, -100); c.quadraticCurveTo(26, -116, 28, -128); fs(c, HAIR_SHE, INK, 2);
  } else {
    // короткая тёмная стрижка, виски короче (фейд)
    c.beginPath();
    c.moveTo(-27, -118);
    c.bezierCurveTo(-34, -146, -14, -162, 10, -158);
    c.quadraticCurveTo(26, -156, 33, -140);
    c.lineTo(28, -138); c.lineTo(31, -131); c.lineTo(24, -133); c.lineTo(22, -126); c.lineTo(16, -132); c.lineTo(10, -127); c.lineTo(6, -134);
    c.quadraticCurveTo(-6, -132, -12, -126);
    c.quadraticCurveTo(-18, -118, -20, -110);
    c.quadraticCurveTo(-26, -112, -27, -118);
    fs(c, HAIR_HE);
    c.strokeStyle = HAIR_HE_L; c.lineWidth = 2; c.beginPath(); c.moveTo(-12, -150); c.quadraticCurveTo(4, -156, 18, -148); c.stroke();
    c.beginPath(); c.moveTo(-20, -140); c.quadraticCurveTo(-14, -146, -6, -146); c.stroke();
  }
  // --- очки (только у неё и только когда указано)
  if (o.glasses) {
    c.strokeStyle = 'rgba(205,205,215,.95)'; c.lineWidth = 1.8; c.fillStyle = 'rgba(255,255,255,.18)';
    ell(c, 8, -113, 8, 7.5); c.fill(); c.stroke(); ell(c, 23, -113, 6.5, 7.5); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(16, -114); c.quadraticCurveTo(16.5, -116, 17, -114); c.stroke();
    c.beginPath(); c.moveTo(0, -115); c.lineTo(-8, -117); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(4, -117); c.lineTo(7, -119); c.stroke();
  }
  if (em === 'love') { heart(c, 34, -150 - (t * 20 % 20), 1.1); }
}

// ---------- Одежда ----------
const OUTFITS = {
  he_home: { top: '#33405f', topType: 'tee', bottom: '#8c8c94', bottomType: 'shorts', shoes: '#e8e4dc' },
  he_city: { top: '#2c3b63', topType: 'polo', bottom: '#d6c09c', bottomType: 'pants', shoes: '#3a3030' },
  he_dark: { top: '#3b2a2c', topType: 'polo', bottom: '#d9c4a0', bottomType: 'pants', shoes: '#2b2525' },
  he_summer: { top: '#2a2f3d', topType: 'tee', bottom: '#2a2a2e', bottomType: 'shorts', shoes: '#f2f0ea' },
  he_sochi: { top: '#f3ecdc', topType: 'polo', bottom: '#f5f3ee', bottomType: 'shorts', stripes: true, shoes: '#2b2b2b', socks: true },
  he_winter: { top: '#3a4458', topType: 'puffer', bottom: '#30323a', bottomType: 'pants', shoes: '#2a2626' },
  he_meet: { top: '#f7f4ee', topType: 'tee', bottom: '#d7bf98', bottomType: 'pants', shoes: '#f6f4ef' },
  she_meet2: { top: '#1d1a1f', topType: 'cropjacket', inner: '#2a262c', bottom: '#1d1a1f', bottomType: 'dress', shoes: '#f6f4ef' },
  she_meet: { top: '#2a2426', topType: 'top', bottom: '#f1ece3', bottomType: 'longskirt', shoes: '#2a2426' },
  she_summer: { top: '#fbf8f2', topType: 'tee', bottom: '#fbf8f2', bottomType: 'skirt', shoes: '#f3e6e0' },
  she_home: { top: '#f1e6d6', topType: 'sweater', bottom: '#d9c8b6', bottomType: 'pants', shoes: '#f0e4da' },
  she_jacket: { top: '#c8a578', topType: 'jacket', inner: '#4a2f28', bottom: '#4a2f28', bottomType: 'pants', shoes: '#2e2222' },
  she_sochi: { top: '#1f1c1f', topType: 'dress', bottom: '#1f1c1f', bottomType: 'dress', shoes: '#ec6fa8' },
  she_winter: { top: '#c8a578', topType: 'puffer', bottom: '#4a2f28', bottomType: 'pants', shoes: '#2e2222' },
};

// ---------- Персонаж целиком ----------
function drawPerson(c, who, x, y, o = {}) {
  const she = who === 'she';
  const fit = OUTFITS[o.outfit || (she ? 'she_summer' : 'he_city')];
  const s = (o.s || 1) * (she ? 0.94 : 1);
  const t = o.t || 0, ph = o.phase || 0, mv = o.moving ? 1 : 0;
  const skin = she ? SKIN_SHE : SKIN_HE;
  c.save();
  c.translate(x, y);
  // тень
  c.fillStyle = 'rgba(60,40,50,.18)'; ell(c, 0, 0, 26 * s, 5 * s); c.fill();
  c.scale(s * (o.dir || 1), s);
  const bob = mv ? -Math.abs(Math.sin(ph)) * 3 : Math.sin(t * 2.2) * 0.8;
  const sw = mv ? Math.sin(ph) * 0.55 : 0;
  const EXT = o.sit ? 0 : 12, L = 38 + EXT, hipY = -42;
  const longSkirt = fit.bottomType === 'longskirt' || fit.bottomType === 'dress';
  const legCol = fit.bottomType === 'pants' ? fit.bottom : skin;
  const sit = o.sit;
  // ноги
  const drawLeg = (hx, a, back) => {
    let fx, fy, kx, ky;
    if (sit) { kx = hx + 24; ky = hipY + 2; fx = kx + 2; fy = 0; }
    else { fx = hx + Math.sin(a) * L; fy = hipY + Math.cos(a) * L; kx = (hx + fx) / 2; ky = (hipY + fy) / 2; }
    const col = back ? shade(legCol, -0.12) : legCol;
    if (fit.bottomType === 'shorts') {
      limb2(c, hx, hipY, kx, ky, back ? shade(fit.bottom, -.12) : fit.bottom, skin, 0.75, 11); limb(c, kx, ky, fx, fy, skin, 9);
      if (fit.socks) { limb(c, fx - (fx - kx) * 0.25, fy - (fy - ky) * 0.25, fx, fy, '#fff', 9); }
    } else { limb(c, hx, hipY, kx, ky, col, 11); limb(c, kx, ky, fx, fy, col, fit.bottomType === 'pants' ? 11 : 9); }
    ell(c, fx + 4, fy - 2, 8, 4.5); fs(c, back ? shade(fit.shoes, -.12) : fit.shoes, INK, 2);
  };
  c.translate(0, bob - EXT);
  if (!longSkirt || sit) drawLeg(-4, -sw, true);
  // дальняя рука
  const arm = (shx, a, back) => {
    const ex = shx + Math.sin(a) * 18, ey = -82 + Math.cos(a) * 18;
    const hx = ex + Math.sin(a * 1.2) * 16 + 2, hy = ey + 16;
    const long = ['sweater', 'jacket', 'puffer', 'cropjacket'].includes(fit.topType);
    const sl = back ? shade(fit.top, -.15) : fit.top;
    if (long) { limb(c, shx, -82, ex, ey, sl, 10); limb(c, ex, ey, hx, hy, sl, 9); }
    else { limb2(c, shx, -82, ex, ey, sl, skin, 0.55, 9); limb(c, ex, ey, hx, hy, skin, 8); }
    ell(c, hx, hy + 2, 5, 5); fs(c, skin, INK, 2);
    return [hx, hy];
  };
  if (!o.hideBackArm) arm(-8, sw, true);
  if (she) { c.save(); c.translate(0, -88); c.scale(HS, HS); c.translate(0, 88); hairBack(c); c.restore(); }
  // тело
  const tw = she ? 15 : 17;
  if (fit.bottomType === 'dress' || fit.bottomType === 'longskirt') {
    // длинная юбка/платье
    const bw = fit.topType === 'cropjacket' ? 15 : 21, by = EXT - 6;
    c.beginPath(); c.moveTo(-tw + 1, -60); c.quadraticCurveTo(-20, -30, sit ? -16 : -bw, sit ? -36 : by); c.lineTo(sit ? 30 : bw, sit ? -34 : by); c.quadraticCurveTo(18, -30, tw - 1, -60); c.closePath();
    fs(c, fit.bottom);
    if (fit.bottomType === 'longskirt') { c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(6, -50); c.quadraticCurveTo(10, -30, 8, -10); c.stroke(); }
  }
  c.beginPath();
  c.moveTo(-tw, -84); c.quadraticCurveTo(-tw - 2, -60, -tw + 1, hipY - 2); c.lineTo(tw - 1, hipY - 2); c.quadraticCurveTo(tw + 2, -60, tw, -84);
  c.quadraticCurveTo(0, -90, -tw, -84); c.closePath();
  fs(c, fit.top);
  if (fit.topType === 'polo') { c.beginPath(); c.moveTo(-6, -87); c.lineTo(2, -74); c.lineTo(9, -87); fs(c, shade(fit.top, -0.15), INK, 1.8); c.beginPath(); c.moveTo(-9, -88); c.lineTo(-3, -80); c.lineTo(0, -88); c.moveTo(12, -88); c.lineTo(6, -80); c.lineTo(3, -88); fs(c, fit.top, INK, 1.6);
    if (fit.stripes) { c.strokeStyle = 'rgba(180,170,150,.6)'; c.lineWidth = 1; for (let i = -12; i < 14; i += 4) { c.beginPath(); c.moveTo(i, -72); c.lineTo(i, hipY); c.stroke(); } } }
  if (fit.topType === 'cropjacket') { c.beginPath(); c.moveTo(-tw - 1, -62); c.lineTo(tw + 1, -62); c.lineTo(tw, -56); c.lineTo(-tw, -56); c.closePath(); fs(c, '#141216', INK, 1.4); c.strokeStyle = '#4a454d'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-6, -87); c.lineTo(1, -70); c.lineTo(9, -87); c.moveTo(1, -70); c.lineTo(1, -60); c.stroke(); ell(c, 3, -64, 1.6, 1.6); fs(c, '#4a454d', null); }
  if (fit.topType === 'jacket') { c.beginPath(); c.moveTo(-3, -86); c.lineTo(-1, hipY - 2); c.lineTo(9, hipY - 2); c.lineTo(8, -86); fs(c, fit.inner, INK, 1.6); }
  if (fit.topType === 'puffer') { c.strokeStyle = shade(fit.top, -0.2); c.lineWidth = 1.6; for (let yy = -76; yy > hipY; yy -= 9) { c.beginPath(); c.moveTo(-tw + 2, yy); c.lineTo(tw - 2, yy); c.stroke(); } }
  if (fit.topType === 'dress') { c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-8, -86); c.lineTo(-8, -92); c.moveTo(8, -86); c.lineTo(8, -92); c.stroke(); }
  if (fit.topType === 'sweater') { c.strokeStyle = shade(fit.top, -0.12); c.lineWidth = 1.4; for (let i = -10; i <= 10; i += 5) { c.beginPath(); c.moveTo(i, -80); c.lineTo(i, hipY); c.stroke(); } }
  // пояс/шорты/юбка
  if (fit.bottomType === 'skirt') { c.beginPath(); c.moveTo(-tw + 1, hipY - 4); c.lineTo(-tw - 6, hipY + 14); c.quadraticCurveTo(0, hipY + 20, tw + 6, hipY + 14); c.lineTo(tw - 1, hipY - 4); c.closePath(); fs(c, fit.bottom); }
  if (fit.bottomType === 'shorts' || fit.bottomType === 'pants') { rr(c, -tw + 1, hipY - 5, tw * 2 - 2, 9, 3); fs(c, fit.bottom); if (fit.stripes) { c.strokeStyle = '#e07b3a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-6, hipY); c.lineTo(-6, hipY + 4); c.stroke(); } }
  if (!longSkirt) drawLeg(5, sw, false);
  else if (!sit) { /* ноги под длинной юбкой: только обувь */ ell(c, 10 + sw * 8, EXT - 2, 8, 4.5); fs(c, fit.shoes, INK, 2); ell(c, -6 - sw * 8, EXT - 2, 8, 4.5); fs(c, shade(fit.shoes, -.15), INK, 2); }
  else { limb(c, 28, -34, 30, 0, SKIN_SHE, 8); ell(c, 34, -2, 8, 4.5); fs(c, fit.shoes, INK, 2); }
  // голова
  c.save(); c.translate(0, -88); c.scale(HS, HS); c.translate(0, 88); drawHead(c, who, { t, emote: o.emote, glasses: o.glasses, noBack: true }); c.restore();
  // ближняя рука
  let hand;
  if (o.pose === 'phone') { limb(c, 10, -82, 18, -66, fit.topType === 'sweater' ? fit.top : skin, 9); limb(c, 18, -66, 26, -84, skin, 8); rr(c, 22, -98, 10, 17, 2); fs(c, '#2a2a33', INK, 1.6); c.fillStyle = '#9fd0ff'; c.fillRect(24, -96, 6, 12); }
  else if (o.pose === 'wave') { limb(c, 10, -82, 24, -96, fit.top, 9); limb(c, 24, -96, 30, -118 + Math.sin(t * 8) * 3, skin, 8); ell(c, 30, -121 + Math.sin(t * 8) * 3, 5, 5); fs(c, skin, INK, 2); }
  else if (o.pose === 'reach') { limb(c, 10, -82, 28, -80, fit.top, 9); limb(c, 28, -80, 44, -78, skin, 8); ell(c, 46, -78, 5, 5); fs(c, skin, INK, 2); }
  else hand = arm(10, -sw, false);
  c.restore();
}

// ---------- Вилли: красноухая черепаха ----------
function drawWilly(c, x, y, s = 1, o = {}) {
  const t = o.t || 0, mv = o.moving ? 1 : 0;
  c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s);
  c.fillStyle = 'rgba(40,50,30,.2)'; ell(c, 4, 0, 44, 6); c.fill();
  const pad = mv ? Math.sin(t * 9) * 4 : 0;
  // лапы
  const leg = (lx, ly, d) => { ell(c, lx + d, ly, 9, 6, 0.3); fs(c, '#6f7b3c', INK, 2); c.strokeStyle = '#e6d06a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(lx + d - 5, ly - 1); c.lineTo(lx + d + 5, ly + 1); c.stroke(); };
  leg(-26, -4, -pad); leg(20, -4, pad);
  // хвост
  c.beginPath(); c.moveTo(-36, -9); c.lineTo(-46, -6); c.lineTo(-36, -4); fs(c, '#6f7b3c', INK, 2);
  // шея и голова
  const hb = o.peek ? -4 : Math.sin(t * 1.5) * 1.5;
  c.beginPath(); c.moveTo(26, -14); c.quadraticCurveTo(38, -18 + hb, 42, -20 + hb); c.lineTo(44, -10 + hb); c.quadraticCurveTo(34, -6, 26, -6); c.closePath(); fs(c, '#77843f', INK, 2);
  ell(c, 49, -18 + hb, 13, 9.5, -0.1); fs(c, '#7b8a42', INK, 2.2);
  c.strokeStyle = '#e8d567'; c.lineWidth = 1.5;
  [[38, -14, 58, -12], [36, -10, 54, -8], [40, -24, 58, -22], [30, -12, 42, -9]].forEach(([a, b, cc, d]) => { c.beginPath(); c.moveTo(a, b + hb); c.quadraticCurveTo((a + cc) / 2, b + hb - 2, cc, d + hb); c.stroke(); });
  // красное «ушко»
  ell(c, 44, -20 + hb, 5, 3, -0.2); fs(c, '#d5432f', INK, 1.4);
  // глаз
  ell(c, 53, -22 + hb, 3.2, 3.2); fs(c, '#e8c64a', INK, 1.4); ell(c, 53.5, -22 + hb, 1.6, 2); c.fillStyle = '#111'; c.fill(); ell(c, 52.6, -23 + hb, .7, .7); c.fillStyle = '#fff'; c.fill();
  c.strokeStyle = INK; c.lineWidth = 1.4; c.beginPath(); c.moveTo(56, -14 + hb); c.quadraticCurveTo(59, -12 + hb, 61, -15 + hb); c.stroke();
  // панцирь
  c.beginPath(); c.moveTo(-40, -6); c.bezierCurveTo(-40, -44, 34, -46, 36, -6); c.closePath();
  const g = c.createLinearGradient(0, -40, 0, -6); g.addColorStop(0, '#8a6b3a'); g.addColorStop(1, '#5e4a26'); fs(c, g, INK, 2.5);
  // узор щитков
  c.save(); c.clip();
  const R = rng(7); c.strokeStyle = 'rgba(232,170,70,.75)'; c.lineWidth = 1.6;
  for (let i = 0; i < 14; i++) { const sx = -36 + R() * 70, sy = -34 + R() * 26; c.beginPath(); c.moveTo(sx, sy); c.bezierCurveTo(sx + 4, sy + 3, sx - 2, sy + 6, sx + 3, sy + 10); c.stroke(); }
  c.strokeStyle = 'rgba(50,35,20,.7)'; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(-28, -20); c.lineTo(28, -20); c.stroke();
  [-16, 0, 16].forEach(v => { c.beginPath(); c.moveTo(v, -36); c.lineTo(v + 2, -20); c.lineTo(v, -7); c.stroke(); });
  c.restore();
  c.beginPath(); c.moveTo(-41, -6); c.quadraticCurveTo(-2, 0, 37, -6); c.lineTo(36, -9); c.quadraticCurveTo(-2, -4, -40, -9); c.closePath(); fs(c, '#d6b04c', INK, 1.8);
  c.restore();
}

// ---------- Голубая Nissan Micra (без бантика) ----------
function drawMicra(c, x, y, s = 1, o = {}) {
  const t = o.t || 0;
  c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s);
  c.fillStyle = 'rgba(40,40,60,.22)'; ell(c, 0, 0, 108, 8); c.fill();
  const body = '#7e9fd3', dark = '#5f7fb6', light = '#a9c2e8';
  // кузов
  c.beginPath();
  c.moveTo(-102, -18); c.lineTo(-104, -50); c.quadraticCurveTo(-104, -66, -92, -70);
  c.bezierCurveTo(-84, -96, -40, -100, 0, -98);
  c.bezierCurveTo(26, -97, 36, -90, 50, -66);
  c.bezierCurveTo(78, -62, 98, -58, 104, -44);
  c.quadraticCurveTo(108, -30, 104, -18); c.closePath();
  const g = c.createLinearGradient(0, -100, 0, -14); g.addColorStop(0, light); g.addColorStop(.45, body); g.addColorStop(1, dark);
  fs(c, g, INK, 2.6);
  // окна
  c.save();
  c.beginPath(); c.moveTo(-90, -66); c.bezierCurveTo(-80, -88, -44, -91, -6, -90); c.bezierCurveTo(16, -89, 26, -84, 40, -66); c.closePath();
  c.fillStyle = '#3d4a66'; c.fill(); c.clip();
  if (o.people) {
    c.save(); c.translate(-28, 6); c.scale(.62, .62); drawHead(c, 'he', { t, emote: o.heEmote || 'happy' }); c.restore();
    c.save(); c.translate(6, 8); c.scale(.6, .6); drawHead(c, 'she', { t, emote: o.sheEmote || 'normal', glasses: true }); c.restore();
  }
  c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(-60, -92); c.lineTo(-40, -92); c.lineTo(-64, -60); c.lineTo(-84, -60); c.fill();
  c.restore();
  c.strokeStyle = INK; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(-90, -66); c.bezierCurveTo(-80, -88, -44, -91, -6, -90); c.bezierCurveTo(16, -89, 26, -84, 40, -66); c.closePath(); c.stroke();
  // стойки
  c.lineWidth = 4; c.strokeStyle = '#2f3a52'; c.beginPath(); c.moveTo(-34, -90); c.lineTo(-30, -66); c.stroke();
  // двери
  c.strokeStyle = 'rgba(60,70,100,.6)'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-32, -64); c.lineTo(-34, -24); c.moveTo(40, -64); c.quadraticCurveTo(44, -40, 38, -24); c.stroke();
  rr(c, -24, -58, 10, 3, 1.5); fs(c, '#c9d3e2', INK, 1.2); rr(c, 22, -58, 10, 3, 1.5); fs(c, '#c9d3e2', INK, 1.2);
  // блик
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-90, -48); c.quadraticCurveTo(0, -54, 90, -46); c.stroke();
  // зеркало
  c.beginPath(); c.moveTo(38, -66); c.quadraticCurveTo(50, -74, 52, -64); c.lineTo(44, -60); c.closePath(); fs(c, body, INK, 2);
  // большая круглая фара
  ell(c, 88, -52, 11, 13, -0.3); fs(c, '#f4f2e8', INK, 2.2); ell(c, 89, -52, 5, 6, -0.3); fs(c, '#fffbe0', INK, 1.2);
  if (o.lights) { c.fillStyle = 'rgba(255,240,170,.25)'; c.beginPath(); c.moveTo(96, -56); c.lineTo(200, -80); c.lineTo(200, -10); c.lineTo(96, -46); c.fill(); }
  // решётка и бампер
  c.strokeStyle = '#c8ced8'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(98, -36); c.lineTo(105, -36); c.stroke();
  c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(-102, -30); c.lineTo(104, -30); c.stroke();
  // задний фонарь
  rr(c, -106, -66, 7, 16, 3); fs(c, '#e2584f', INK, 1.6);
  // колёса
  [[-62, -18], [64, -18]].forEach(([wx, wy]) => {
    c.beginPath(); c.arc(wx, wy, 25, Math.PI, 0); c.fillStyle = '#3b4766'; c.fill();
    ell(c, wx, wy, 19, 19); fs(c, '#2b2b30', INK, 2.4);
    ell(c, wx, wy, 12, 12); fs(c, '#d8dde4', INK, 1.6);
    c.save(); c.translate(wx, wy); c.rotate(o.wheel || 0); c.strokeStyle = '#8b939e'; c.lineWidth = 2;
    for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); c.beginPath(); c.moveTo(3, 0); c.lineTo(11, 0); c.stroke(); }
    c.restore(); ell(c, wx, wy, 3, 3); fs(c, '#9aa2ad', INK, 1);
  });
  c.restore();
}

// ---------- Элементы фонов ----------
function sky(c, w, h, stops) { const g = c.createLinearGradient(0, 0, 0, h); stops.forEach(([p, col]) => g.addColorStop(p, col)); c.fillStyle = g; c.fillRect(0, 0, w, h); }
function cloud(c, x, y, s, col = 'rgba(255,240,235,.85)') { c.fillStyle = col; [[0, 0, 30], [26, -10, 26], [52, 0, 28], [24, 8, 30]].forEach(([a, b, r]) => { ell(c, x + a * s, y + b * s, r * s, r * s * .7); c.fill(); }); }
function tree(c, x, y, s = 1, col = '#7f9a6a', trunk = '#7a5b46') {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.moveTo(-6, 0); c.lineTo(-4, -60); c.lineTo(4, -60); c.lineTo(6, 0); fs(c, trunk, INK, 2.2);
  const R = rng(Math.floor(x * 7 + y));
  for (let i = 0; i < 7; i++) { const a = R() * TAU, r = 18 + R() * 14; ell(c, Math.cos(a) * 22, -86 + Math.sin(a) * 18, r, r * 0.85); fs(c, i % 2 ? col : shade(col, -0.08), INK, 2); }
  c.restore();
}
function palm(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(-10, -60, 2, -130); c.lineTo(8, -130); c.quadraticCurveTo(0, -60, 6, 0); fs(c, '#8d6f53', INK, 2.2);
  c.strokeStyle = 'rgba(60,40,30,.5)'; c.lineWidth = 1.4; for (let i = 10; i < 125; i += 10) { c.beginPath(); c.moveTo(-6 + i * .05, -i); c.lineTo(6 + i * .02, -i - 3); c.stroke(); }
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.36; c.save(); c.translate(5, -130); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(30, -12, 62, 6); c.quadraticCurveTo(30, 4, 0, 0); fs(c, i % 2 ? '#5f8f5a' : '#4f7d4c', INK, 1.8); c.restore(); }
  c.restore();
}
function lamp(c, x, y, glow) { c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x - 2, y - 130); c.lineTo(x + 2, y - 130); c.lineTo(x + 3, y); fs(c, '#4b4650', INK, 1.8); rr(c, x - 9, y - 148, 18, 18, 5); fs(c, glow ? '#ffe9a8' : '#f2e6c8', INK, 2); if (glow) { const g = c.createRadialGradient(x, y - 140, 2, x, y - 140, 70); g.addColorStop(0, 'rgba(255,230,160,.5)'); g.addColorStop(1, 'rgba(255,230,160,0)'); c.fillStyle = g; c.fillRect(x - 70, y - 210, 140, 140); } }
function bench(c, x, y, w = 130) { c.save(); c.translate(x, y); rr(c, -w / 2, -40, w, 8, 3); fs(c, '#b98a62'); rr(c, -w / 2, -64, w, 7, 3); fs(c, '#b98a62'); rr(c, -w / 2, -52, w, 7, 3); fs(c, '#b98a62'); [-w / 2 + 10, w / 2 - 14].forEach(lx => { c.beginPath(); c.rect(lx, -34, 5, 34); fs(c, '#4b4650', INK, 1.6); }); c.restore(); }
function building(c, x, y, w, h, col, R, opts = {}) {
  c.beginPath(); c.rect(x, y - h, w, h); fs(c, col, INK, 2.2);
  rr(c, x - 4, y - h - 10, w + 8, 12, 2); fs(c, shade(col, -0.12), INK, 2);
  const cols = Math.max(2, Math.floor(w / 34)), rows = Math.max(2, Math.floor((h - 30) / 46));
  const ww = 16, wh = 24, gx = (w - cols * ww) / (cols + 1);
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const wx = x + gx + i * (ww + gx), wy = y - h + 20 + j * 46;
    if (wy + wh > y - 20) continue;
    rr(c, wx, wy, ww, wh, opts.arch ? 8 : 2);
    const lit = opts.night ? R() < 0.5 : R() < 0.15;
    fs(c, lit ? (opts.night ? '#ffd98a' : '#f8e7c4') : opts.winCol || '#9fb6c9', INK, 1.6);
    c.strokeStyle = 'rgba(75,59,63,.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.stroke();
    rr(c, wx - 3, wy + wh, ww + 6, 4, 1); fs(c, shade(col, -0.1), INK, 1.2);
  }
}
function paperGround(c, w, y, col, h = 80) { c.fillStyle = col; c.fillRect(0, y, w, h); c.strokeStyle = 'rgba(75,59,63,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
function tiles(c, w, y, col) { c.strokeStyle = col; c.lineWidth = 1.2; for (let yy = y + 10; yy < 540; yy += 14) { const off = ((yy / 14) | 0) % 2 ? 0 : 20; for (let xx = -40 + off; xx < w; xx += 40) { c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 36, yy); c.stroke(); } } }
function windowFrame(c, x, y, w, h, drawOutside) { c.save(); rr(c, x, y, w, h, 6); c.clip(); drawOutside(c); c.restore(); rr(c, x, y, w, h, 6); fs(c, null, INK, 4); c.strokeStyle = '#efe6d8'; c.lineWidth = 5; c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.moveTo(x, y + h * .45); c.lineTo(x + w, y + h * .45); c.stroke(); rr(c, x - 10, y + h, w + 20, 10, 3); fs(c, '#efe6d8'); }
function plant(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); for (let i = -3; i <= 3; i++) { c.save(); c.rotate(i * 0.32); ell(c, 0, -34, 7, 20); fs(c, i % 2 ? '#6f9b6a' : '#5e8a5b', INK, 1.6); c.restore(); } c.beginPath(); c.moveTo(-14, -16); c.lineTo(14, -16); c.lineTo(10, 0); c.lineTo(-10, 0); c.closePath(); fs(c, '#d9a27f'); c.restore(); }
function sparkle(c, x, y, t, col = '#fff6c9', s = 1) { const k = (Math.sin(t * 4) + 1) / 2; c.save(); c.translate(x, y); c.rotate(t); c.scale(s * (0.6 + k * 0.5), s * (0.6 + k * 0.5)); c.fillStyle = col; c.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 3 : 10; const a = i * Math.PI / 4; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.strokeStyle = 'rgba(200,150,60,.8)'; c.lineWidth = 1; c.stroke(); c.restore(); }

// ---------- Иконки воспоминаний ----------
function drawIcon(c, id, w, h, t = 0) {
  c.save(); c.translate(w / 2, h / 2); const k = Math.min(w, h) / 100; c.scale(k, k);
  switch (id) {
    case 'msg': rr(c, -44, -26, 88, 44, 14); fs(c, '#fff'); c.beginPath(); c.moveTo(-20, 16); c.lineTo(-28, 30); c.lineTo(-6, 18); fs(c, '#fff'); c.font = '600 14px Nunito'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('Привет! 👋', 0, 2); break;
    case 'ticket': rr(c, -42, -22, 84, 44, 6); fs(c, '#f6d7b8'); c.setLineDash([4, 4]); c.beginPath(); c.moveTo(16, -22); c.lineTo(16, 22); c.stroke(); c.setLineDash([]); c.font = '700 13px Nunito'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('21.06', -12, -2); c.font = '12px Caveat'; c.fillText('первая встреча', -12, 13); heart(c, 29, 0, 1.2); break;
    case 'polaroid': rr(c, -32, -38, 64, 76, 3); fs(c, '#fffdf8'); c.fillStyle = '#9cc3a0'; c.fillRect(-26, -32, 52, 46); c.fillStyle = '#f2c38b'; ell(c, 10, -20, 8, 8); c.fill(); tree(c, -10, 14, .3); c.font = '12px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('лето ♡', 0, 30); break;
    case 'route': rr(c, -42, -30, 84, 60, 6); fs(c, '#eef3e8'); c.setLineDash([5, 4]); c.strokeStyle = '#d0606a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-30, 20); c.quadraticCurveTo(0, 10, 28, -18); c.stroke(); c.setLineDash([]); ell(c, -30, 20, 4, 4); fs(c, '#4b6aa8'); ell(c, 28, -18, 4, 4); fs(c, '#4b6aa8'); c.save(); c.translate(2, 4); c.rotate(-0.55); c.beginPath(); c.moveTo(8, 0); c.lineTo(-6, -2); c.lineTo(-10, -9); c.lineTo(-12, -9); c.lineTo(-10, -2); c.lineTo(-15, -1.5); c.lineTo(-17, -5); c.lineTo(-18, -5); c.lineTo(-17, 0); c.lineTo(-18, 5); c.lineTo(-17, 5); c.lineTo(-15, 1.5); c.lineTo(-10, 2); c.lineTo(-12, 9); c.lineTo(-10, 9); c.lineTo(-6, 2); c.closePath(); fs(c, '#fff', '#3a4a6b', 1.2); c.restore(); c.font = '11px Nunito'; c.fillStyle = INK; c.fillText('Ростов', -40, 12); c.fillText('Екб', 14, -6); break;
    case 'card': rr(c, -40, -28, 80, 56, 6); fs(c, '#fffaf0'); c.font = '700 14px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('Анатомия', 0, -10); c.font = '700 17px Caveat'; c.fillStyle = '#b5475a'; c.fillText('Полатикус ♡', 0, 12); break;
    case 'key': c.rotate(-0.6); ell(c, -20, 0, 14, 14); fs(c, '#e2c06a'); ell(c, -20, 0, 5, 5); fs(c, '#fffaf0'); rr(c, -6, -4, 46, 8, 3); fs(c, '#e2c06a'); rr(c, 28, 4, 5, 9, 1); fs(c, '#e2c06a'); rr(c, 18, 4, 5, 7, 1); fs(c, '#e2c06a'); heart(c, -20, -24, 1); break;
    case 'postcard': rr(c, -42, -30, 84, 60, 4); fs(c, '#fde9e4'); c.fillStyle = '#8fb3df'; ell(c, -14, 2, 16, 12); c.fill(); heart(c, 18, -6, 1.8); c.font = '13px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('сделано руками', 0, 24); break;
    case 'badge': ell(c, 0, 0, 40, 40); fs(c, '#cfe3c8'); drawWilly(c, -8, 18, .62, { t }); break;
    case 'shell': c.beginPath(); c.moveTo(0, 26); for (let i = 0; i <= 8; i++) { const a = Math.PI + i * Math.PI / 8; c.lineTo(Math.cos(a) * 34, Math.sin(a) * 30 + 4); } c.closePath(); fs(c, '#f6d6c4'); c.strokeStyle = '#d29a85'; c.lineWidth = 1.6; for (let i = 1; i < 8; i++) { const a = Math.PI + i * Math.PI / 8; c.beginPath(); c.moveTo(0, 24); c.lineTo(Math.cos(a) * 30, Math.sin(a) * 26 + 4); c.stroke(); } heart(c, 26, -24, 1.2); break;
    case 'tower': { const g = c.createLinearGradient(-20, 0, 20, 0); g.addColorStop(0, '#6f86a8'); g.addColorStop(1, '#a9c1dc'); c.beginPath(); c.moveTo(-16, 40); c.lineTo(-16, -30); c.lineTo(0, -42); c.lineTo(16, -30); c.lineTo(16, 40); c.closePath(); fs(c, g); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1; for (let y = -26; y < 40; y += 7) { c.beginPath(); c.moveTo(-16, y); c.lineTo(16, y); c.stroke(); } rr(c, -40, 34, 80, 8, 3); fs(c, '#9fbbd8'); heart(c, 28, -30, 1.2); break; }
    case 'home': c.beginPath(); c.moveTo(-34, -2); c.lineTo(0, -32); c.lineTo(34, -2); c.closePath(); fs(c, '#e8a5a5'); rr(c, -26, -4, 52, 40, 3); fs(c, '#fffaf0'); heart(c, 0, 14, 1.6); c.font = '12px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('Екб → Ростов', 0, 50); break;
    case 'bowl': ell(c, 0, 6, 38, 20); fs(c, '#fffaf0'); ell(c, 0, 0, 34, 10); fs(c, '#e8822c'); c.fillStyle = '#7fb069'; ell(c, -10, -2, 6, 3); c.fill(); ell(c, 12, 1, 5, 3); c.fill(); rr(c, 24, -40, 22, 34, 6); fs(c, '#d9b08c'); c.fillStyle = '#3a2a2a'; for (let i = 0; i < 5; i++) { ell(c, 29 + (i % 3) * 6, -12 - Math.floor(i / 3) * 6, 2.5, 2.5); c.fill(); } c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(38, -40); c.lineTo(44, -52); c.stroke(); break;
    case 'ski': c.fillStyle = '#e8f0fb'; c.beginPath(); c.moveTo(-46, 36); c.lineTo(46, -6); c.lineTo(46, 40); c.closePath(); c.fill(); c.save(); c.rotate(-0.42); rr(c, -36, 10, 72, 6, 3); fs(c, '#e2584f'); rr(c, -36, 22, 72, 6, 3); fs(c, '#5f7fb6'); c.restore(); heart(c, 26, -30, 1.3); c.font = '12px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('25.01.2026', -14, -24); break;
    case 'snowalpaca': ell(c, 0, 10, 26, 20); fs(c, '#f2e6d4'); ell(c, 14, -18, 10, 16); fs(c, '#f2e6d4'); ell(c, 18, -32, 9, 8); fs(c, '#f2e6d4'); c.fillStyle = INK; ell(c, 21, -33, 1.6, 1.6); c.fill(); for (let i = 0; i < 9; i++) { c.fillStyle = '#fff'; ell(c, -40 + (i * 23) % 80, -40 + (i * 37) % 80, 2.5, 2.5); c.fill(); } c.font = '12px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('−10°', -24, -26); break;
    case 'box': rr(c, -30, -14, 60, 40, 3); fs(c, '#d8b07e'); c.fillStyle = 'rgba(120,80,40,.35)'; c.fillRect(-30, -6, 60, 5); c.beginPath(); c.moveTo(-30, -14); c.lineTo(-22, -26); c.lineTo(22, -26); c.lineTo(30, -14); c.closePath(); fs(c, '#e7c495'); heart(c, 0, 10, 1.1, '#e8737f'); break;
    case 'cup': rr(c, -22, -16, 36, 40, 6); fs(c, '#fffaf4'); c.beginPath(); c.arc(16, 2, 9, -1.4, 1.4); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); c.fillStyle = '#f08a3c'; c.fillRect(-22, -4, 36, 8); c.font = '700 10px Nunito, sans-serif'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText('кофе', -4, 3); c.strokeStyle = 'rgba(150,120,100,.6)'; for (let i = 0; i < 2; i++) { c.beginPath(); c.moveTo(-10 + i * 12, -22); c.quadraticCurveTo(-4 + i * 12, -30, -10 + i * 12, -38); c.stroke(); } break;
    case 'micra': drawMicra(c, 0, 22, 0.42, {}); break;
    case 'family': for (let i = 0; i < 5; i++) heart(c, -44 + i * 22, -6 + (i % 2) * 14, 1.4 - Math.abs(i - 2) * .15, ['#e8737f', '#f4a7b4', '#c0546a', '#f4a7b4', '#e8737f'][i]); c.font = '13px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('семья ♡', 0, 34); break;
    case 'ring': c.lineWidth = 16; c.strokeStyle = '#e04a7a'; c.beginPath(); c.arc(0, 0, 30, 0, Math.PI * 2); c.stroke(); c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(0, 0, 30, 3.6, 4.6); c.stroke(); break;
    case 'mountain': c.fillStyle = '#7d9a7a'; c.beginPath(); c.moveTo(-44, 28); c.lineTo(-8, -26); c.lineTo(10, 0); c.lineTo(22, -14); c.lineTo(46, 28); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-8, -26); c.lineTo(-16, -14); c.lineTo(0, -14); c.closePath(); c.fill(); c.font = '12px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('2320 м', 0, 40); break;
    case 'gift': rr(c, -30, -16, 60, 46, 4); fs(c, '#fffaf0'); rr(c, -34, -28, 68, 14, 3); fs(c, '#fffaf0'); c.fillStyle = '#8fb3df'; c.fillRect(-5, -28, 10, 58); c.beginPath(); ell(c, -10, -34, 10, 6, -0.4); fs(c, '#8fb3df'); ell(c, 10, -34, 10, 6, 0.4); fs(c, '#8fb3df'); break;
  }
  c.restore();
}
