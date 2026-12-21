// ===================== ФОНЫ ЛОКАЦИЙ =====================
'use strict';
const W = 960, H = 540, GY = 470;

function city(c, w, baseY, col, R, minH = 60, maxH = 160) { c.fillStyle = col; let x = 0; c.beginPath(); c.moveTo(0, baseY); while (x < w) { const bw = 30 + R() * 60, bh = minH + R() * (maxH - minH); c.lineTo(x, baseY - bh); c.lineTo(x + bw, baseY - bh); x += bw; } c.lineTo(w, baseY); c.closePath(); c.fill(); }
function water(c, x, y, w, h, top, bot) { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(x, y, w, h); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; const R = rng(x + 3); for (let i = 0; i < w / 18; i++) { const xx = x + R() * w, yy = y + 6 + R() * (h - 10); c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 10 + R() * 20, yy); c.stroke(); } }
function railing(c, x0, x1, y) { c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, y - 46); c.lineTo(x1, y - 46); c.stroke(); c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y - 22); c.lineTo(x1, y - 22); c.stroke(); for (let x = x0; x <= x1; x += 40) { c.beginPath(); c.rect(x - 3, y - 50, 6, 50); fs(c, '#5a5560', INK, 1.6); } }
function bridge(c, x, y, w) { c.fillStyle = '#b7a7b8'; c.fillRect(x, y - 40, w, 14); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(x, y - 40, w, 14); for (let i = 0; i < 4; i++) { const ax = x + 30 + i * (w - 60) / 3; c.beginPath(); c.moveTo(ax - 8, y - 26); c.lineTo(ax - 6, y + 6); c.lineTo(ax + 6, y + 6); c.lineTo(ax + 8, y - 26); fs(c, '#a796a8', INK, 1.6); } c.beginPath(); for (let i = 0; i < 3; i++) { const a = x + 30 + i * (w - 60) / 3, b = a + (w - 60) / 3; c.moveTo(a, y - 26); c.quadraticCurveTo((a + b) / 2, y - 6, b, y - 26); } c.stroke(); }
function cathedral(c, x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.fillRect(-14, -120, 28, 120); c.fillRect(-10, -150, 20, 30); c.beginPath(); c.moveTo(-8, -150); c.lineTo(0, -200); c.lineTo(8, -150); c.fill(); c.fillRect(-1, -215, 2, 15); c.fillRect(30, -60, 70, 60); c.beginPath(); c.arc(65, -60, 22, Math.PI, 0); c.fill(); c.fillRect(63, -100, 4, 18); c.restore(); }

// ---------- Ночная комната (пролог) ----------
function bgRoom(c, w) {
  sky(c, w, H, [[0, '#273152'], [1, '#384066']]);
  c.strokeStyle = 'rgba(255,255,255,.04)'; c.lineWidth = 14; for (let x = 0; x < w; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, GY - 90); c.stroke(); }
  // окно
  windowFrame(c, 390, 80, 200, 190, c => { sky(c, w, 300, [[0, '#6f78b0'], [.5, '#e9a3a8'], [1, '#f8c79c']]); ell(c, 520, 220, 22, 22); c.fillStyle = '#ffe2a8'; c.fill(); city(c, 1000, 280, '#5a5580', rng(9), 30, 110); const R2 = rng(5); c.fillStyle = '#ffd98a'; for (let i = 0; i < 30; i++) c.fillRect(390 + R2() * 200, 200 + R2() * 70, 3, 4); });
  // шторы
  c.fillStyle = '#5b5f8f'; c.beginPath(); c.moveTo(370, 60); c.quadraticCurveTo(392, 180, 370, 300); c.lineTo(352, 300); c.lineTo(352, 60); c.fill(); c.beginPath(); c.moveTo(610, 60); c.quadraticCurveTo(588, 180, 610, 300); c.lineTo(628, 300); c.lineTo(628, 60); c.fill();
  rr(c, 340, 54, 300, 8, 4); fs(c, '#8a7a6a');
  // пол
  c.fillStyle = '#4a3f55'; c.fillRect(0, GY - 90, w, H); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2; for (let y = GY - 70; y < H; y += 22) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, GY - 90); c.lineTo(w, GY - 90); c.stroke();
  ell(c, 480, GY + 18, 210, 26); fs(c, '#6b5f86', INK, 2);
  // постер и полка
  c.save(); c.translate(180, 110); c.rotate(-0.04); rr(c, 0, 0, 110, 140, 4); fs(c, '#e9d8c8'); c.fillStyle = '#7f9ac6'; ell(c, 55, 60, 34, 34); c.fill(); c.font = '20px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('dream big', 55, 122); c.restore();
  rr(c, 700, 150, 180, 10, 3); fs(c, '#8a6a52'); ['#d77a6a', '#7aa0c8', '#e6c46a', '#8fb08a', '#b98bc6'].forEach((col, i) => { rr(c, 712 + i * 18, 108 + (i % 2) * 6, 15, 42 - (i % 2) * 6, 2); fs(c, col, INK, 1.6); });
  // кровать
  rr(c, 40, 330, 24, 140, 6); fs(c, '#7d6150');
  rr(c, 50, 380, 300, 60, 10); fs(c, '#7d6150');
  rr(c, 56, 352, 290, 40, 14); fs(c, '#f1ebe2');
  rr(c, 64, 336, 80, 30, 12); fs(c, '#ffffff');
  c.beginPath(); c.moveTo(120, 356); c.quadraticCurveTo(240, 340, 346, 360); c.lineTo(346, 410); c.quadraticCurveTo(230, 420, 120, 410); c.closePath(); fs(c, '#5d6b9a');
  rr(c, 344, 360, 14, 110, 5); fs(c, '#7d6150');
  // стол
  rr(c, 640, 360, 260, 14, 4); fs(c, '#9c7a5e'); c.beginPath(); c.rect(652, 374, 12, 96); fs(c, '#9c7a5e'); c.beginPath(); c.rect(876, 374, 12, 96); fs(c, '#9c7a5e');
  // ноутбук
  c.beginPath(); c.moveTo(690, 360); c.lineTo(700, 290); c.lineTo(800, 290); c.lineTo(810, 360); fs(c, '#3b3f4f'); c.beginPath(); c.moveTo(704, 296); c.lineTo(796, 296); c.lineTo(803, 352); c.lineTo(697, 352); c.closePath(); fs(c, '#cfe2f6', INK, 1.6);
  c.fillStyle = INK; c.font = '700 9px Nunito'; c.textAlign = 'center'; c.fillText('Сериал на паузе', 750, 314); c.font = '9px Nunito'; c.fillText('эпизод 5 · 20:15', 750, 328); c.fillText('⏸', 750, 344);
  rr(c, 672, 356, 156, 8, 3); fs(c, '#5a5f70');
  // лампа
  c.beginPath(); c.moveTo(860, 360); c.lineTo(860, 300); c.lineTo(836, 280); fs(c, null, INK, 3); c.beginPath(); c.moveTo(818, 270); c.lineTo(852, 270); c.lineTo(844, 290); c.lineTo(826, 290); c.closePath(); fs(c, '#f2c66a');
  const g = c.createRadialGradient(835, 300, 5, 835, 330, 140); g.addColorStop(0, 'rgba(255,214,140,.45)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(680, 200, 320, 280);
  // кружка
  rr(c, 820, 340, 16, 20, 3); fs(c, '#f4f0ea');
}

// ---------- Центр Ростова → кафе «Кекс» → набережная ----------
function bgStreet(c, w) {
  sky(c, w, H, [[0, '#a9d3ea'], [0.6, '#f9e2cf'], [1, '#fbe6d4']]);
  const sun = c.createLinearGradient(0, 0, w, 0); sun.addColorStop(0, 'rgba(255,190,150,0)'); sun.addColorStop(0.7, 'rgba(255,190,150,.15)'); sun.addColorStop(1, 'rgba(255,150,120,.45)'); c.fillStyle = sun; c.fillRect(0, 0, w, H);
  const R = rng(21);
  for (let i = 0; i < 9; i++) cloud(c, R() * w, 40 + R() * 80, 0.8 + R() * 0.6);
  city(c, 1800, 300, 'rgba(160,150,180,.5)', rng(3), 60, 160);
  // классические дома
  const cols = ['#f2d6b3', '#e9c4b8', '#d8e0c8', '#f0e2c0', '#e7d0de', '#cfdbe6'];
  let x = -20; let i = 0;
  while (x < 1300) { const bw = 170 + R() * 80, bh = 210 + R() * 90; building(c, x, GY - 40, bw, bh, cols[i % cols.length], R, { arch: i % 2 === 0 }); x += bw + 6; i++; }
  // кафе «Кекс»
  building(c, 1300, GY - 40, 340, 260, '#f6e1d3', R, { arch: true });
  c.fillStyle = '#f6e1d3'; c.fillRect(1310, GY - 150, 320, 112);
  rr(c, 1330, GY - 180, 280, 40, 10); fs(c, '#fffaf2');
  c.font = '700 30px Caveat'; c.fillStyle = '#c0546a'; c.textAlign = 'center'; c.fillText('Кафе «Кекс» ♡', 1470, GY - 151);
  for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(1316 + k * 44, GY - 136); c.lineTo(1360 + k * 44, GY - 136); c.lineTo(1360 + k * 44, GY - 116); c.quadraticCurveTo(1338 + k * 44, GY - 104, 1316 + k * 44, GY - 116); c.closePath(); fs(c, k % 2 ? '#f4a7b4' : '#fff4f0', INK, 2); }
  rr(c, 1330, GY - 108, 150, 66, 6); fs(c, '#cfe4ef'); [[1356, '#f4b6c2'], [1400, '#f6d7a0'], [1444, '#c9a07a']].forEach(([cx, cc]) => { ell(c, cx, GY - 60, 14, 9); fs(c, cc, INK, 1.6); ell(c, cx, GY - 72, 8, 8); fs(c, '#fff', INK, 1.4); ell(c, cx, GY - 80, 3, 3); fs(c, '#d24a5b', INK, 1); });
  rr(c, 1510, GY - 110, 70, 70, 4); fs(c, '#a07858'); ell(c, 1568, GY - 76, 3, 3); fs(c, '#e8c66a', INK, 1);
  // тротуар + деревья + фонари
  paperGround(c, w, GY - 40, '#e3d3c1', 200); tiles(c, w, GY - 40, 'rgba(120,100,90,.18)');
  [120, 560, 980, 1250, 1720].forEach((tx, k) => tree(c, tx, GY - 30, 1.05, k % 2 ? '#88a873' : '#7c9e6a'));
  [330, 760, 1160, 1690, 2100, 2500].forEach(lx => lamp(c, lx, GY - 36, false));
  // набережная
  const ex = 1800;
  water(c, ex, 250, w - ex, GY - 290, '#9cc0d6', '#7aa2c2');
  c.fillStyle = '#a9c79a'; c.beginPath(); c.moveTo(ex, 252); for (let xx = ex; xx <= w; xx += 40) c.lineTo(xx, 236 + Math.sin(xx * 0.02) * 6); c.lineTo(w, 252); c.fill();
  bridge(c, 2050, 262, 560);
  cathedral(c, 1950, 240, 0.55, 'rgba(150,130,160,.8)');
  c.fillStyle = '#d9c6b0'; c.fillRect(ex, GY - 52, w - ex, 14);
  railing(c, ex + 10, w - 10, GY - 40);
  c.fillStyle = 'rgba(255,200,160,.25)'; c.fillRect(ex, 250, w - ex, 200);
}

// ---------- Летний парк ----------
function bgPark(c, w) {
  sky(c, w, H, [[0, '#9ed0ec'], [1, '#f6efd8']]);
  const R = rng(33); for (let i = 0; i < 10; i++) cloud(c, R() * w, 30 + R() * 90, .7 + R() * .6, 'rgba(255,255,255,.9)');
  c.fillStyle = '#a8c98e'; c.beginPath(); c.moveTo(0, 330); for (let x = 0; x <= w; x += 30) c.lineTo(x, 300 + Math.sin(x * 0.006) * 30); c.lineTo(w, 540); c.lineTo(0, 540); c.fill();
  for (let i = 0; i < 16; i++) tree(c, R() * w, 330 + R() * 20, 0.55 + R() * 0.2, R() < .5 ? '#8fb47a' : '#7ea86e');
  paperGround(c, w, GY - 40, '#b9d39c', 200);
  c.fillStyle = '#efe0c8'; c.beginPath(); c.moveTo(0, GY - 28); c.lineTo(w, GY - 28); c.lineTo(w, GY + 20); c.lineTo(0, GY + 20); c.fill(); c.strokeStyle = 'rgba(75,59,63,.3)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, GY - 28); c.lineTo(w, GY - 28); c.moveTo(0, GY + 20); c.lineTo(w, GY + 20); c.stroke();
  for (let i = 0; i < 60; i++) { const fx = R() * w, fy = GY + 28 + R() * 40; ell(c, fx, fy, 3, 3); fs(c, ['#f3a6b5', '#fff', '#f6d36b'][i % 3], null); }
  [90, 860, 1500].forEach(tx => tree(c, tx, GY - 34, 1.15));
  bench(c, 380, GY - 34);
  // фонтан
  ell(c, 700, GY - 40, 110, 22); fs(c, '#cfc6d8'); ell(c, 700, GY - 46, 96, 16); fs(c, '#a5cbe0', INK, 1.6); rr(c, 692, GY - 120, 16, 76, 4); fs(c, '#cfc6d8'); ell(c, 700, GY - 120, 34, 9); fs(c, '#cfc6d8');
  // тележка с мороженым
  rr(c, 1100, GY - 120, 120, 70, 8); fs(c, '#fbf3ea'); c.fillStyle = '#9cc7e6'; c.fillRect(1100, GY - 96, 120, 14); c.strokeRect(1100, GY - 96, 120, 14);
  c.beginPath(); c.moveTo(1094, GY - 120); c.lineTo(1160, GY - 180); c.lineTo(1226, GY - 120); fs(c, '#f4a7b4');
  c.font = '700 20px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('Мороженое', 1160, GY - 128);
  ell(c, 1120, GY - 40, 12, 12); fs(c, '#5a5560'); ell(c, 1200, GY - 40, 12, 12); fs(c, '#5a5560');
  [1300, 1720].forEach(l => lamp(c, l, GY - 34));
  // смотровая
  water(c, 1600, 300, 400, 100, '#f2c6a8', '#a5b8d6');
  c.fillStyle = '#ffd9a0'; ell(c, 1830, 320, 30, 30); c.fill();
  railing(c, 1600, w - 10, GY - 40);
}

// ---------- Лавочка в вечернем парке (глава 3) ----------
function bgParkEvening(c, w) {
  sky(c, w, H, [[0, '#4c5a8c'], [0.45, '#d99aa5'], [0.7, '#f7c49a'], [1, '#f7d8b5']]);
  c.fillStyle = '#ffe2a8'; ell(c, 700, 300, 40, 40); c.fill();
  city(c, w, 330, 'rgba(90,80,120,.55)', rng(77), 30, 90);
  c.fillStyle = '#5f7a5a'; c.beginPath(); c.moveTo(0, 340); for (let x = 0; x <= w; x += 30) c.lineTo(x, 330 + Math.sin(x * 0.01) * 10); c.lineTo(w, 540); c.lineTo(0, 540); c.fill();
  [60, 230, 760, 900].forEach((tx, i) => tree(c, tx, GY - 30, 1.2, i % 2 ? '#5e7f5a' : '#6d8f66', '#5b4636'));
  paperGround(c, w, GY - 40, '#7e9a6f', 200);
  c.fillStyle = '#d9c0a3'; c.fillRect(0, GY - 30, w, 44); c.strokeStyle = 'rgba(75,59,63,.35)'; c.strokeRect(-2, GY - 30, w + 4, 44);
  lamp(c, 330, GY - 26, true); lamp(c, 640, GY - 26, true);
  bench(c, 480, GY - 26, 150);
}

// ---------- Квартира в Екатеринбурге ----------
function bgFlat(c, w, winter) {
  sky(c, w, H, [[0, '#f3e6d4'], [1, '#ecdcc6']]);
  c.strokeStyle = 'rgba(200,170,140,.25)'; c.lineWidth = 2; for (let x = 0; x < w; x += 28) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, GY - 60); c.stroke(); }
  windowFrame(c, 430, 70, 230, 220, c => {
    sky(c, w, 300, winter ? [[0, '#b9c7d8'], [1, '#e8eef3']] : [[0, '#9ccbe8'], [1, '#e9f2f2']]);
    city(c, 1100, 290, winter ? '#9aa6b8' : '#a3b0c4', rng(15), 40, 120);
    c.fillStyle = winter ? '#8994a8' : '#8e9ab0'; c.fillRect(560, 100, 26, 190); c.beginPath(); c.moveTo(560, 100); c.lineTo(573, 84); c.lineTo(586, 100); c.fill();
    c.fillStyle = 'rgba(255,255,255,.6)'; for (let y = 110; y < 280; y += 12) c.fillRect(564, y, 18, 3);
    if (winter) { c.fillStyle = '#fff'; c.fillRect(430, 270, 230, 20); }
  });
  c.fillStyle = '#d7b28c'; c.fillRect(0, GY - 60, w, H); c.strokeStyle = 'rgba(120,80,50,.25)'; c.lineWidth = 2; for (let y = GY - 40; y < H; y += 20) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, GY - 60); c.lineTo(w, GY - 60); c.stroke();
  rr(c, 0, GY - 66, w, 8, 2); fs(c, '#fff8ee', INK, 1.6);
  // дверь
  rr(c, 30, 160, 110, 250, 4); fs(c, '#b58d6b'); ell(c, 124, 290, 5, 5); fs(c, '#e2c06a', INK, 1.4);
  // диван
  rr(c, 180, 330, 230, 70, 18); fs(c, '#9db0c9'); rr(c, 170, 360, 250, 60, 16); fs(c, '#a9bcd4'); rr(c, 186, 410, 12, 24, 3); fs(c, '#7d6150'); rr(c, 392, 410, 12, 24, 3); fs(c, '#7d6150');
  // кухня
  rr(c, 790, 290, 280, 140, 6); fs(c, '#f8f2e8'); rr(c, 780, 282, 300, 14, 4); fs(c, '#c9a882');
  for (let k = 0; k < 3; k++) { rr(c, 800 + k * 90, 306, 80, 112, 4); fs(c, '#f2e8da', INK, 1.6); ell(c, 870 + k * 90, 360, 3, 3); fs(c, '#a08870', null); }
  rr(c, 800, 140, 140, 70, 6); fs(c, '#f8f2e8'); rr(c, 960, 150, 90, 120, 6); fs(c, '#eef3f6');
  rr(c, 700, 230, 60, 200, 4); fs(c, '#c6a27e'); // стеллаж
  [250, 300, 350].forEach(y => { c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(700, y); c.lineTo(760, y); c.stroke(); });
}

// ---------- Ростов: улица с кафе, кино, домом и Micra ----------
function bgRostov(c, w) {
  sky(c, w, H, [[0, '#9fc8e6'], [0.6, '#fbd9c2'], [1, '#fde6d1']]);
  const R = rng(55); for (let i = 0; i < 8; i++) cloud(c, R() * w, 40 + R() * 70, 0.7 + R() * .5);
  city(c, w, 300, 'rgba(165,150,180,.45)', rng(8), 60, 150);
  const cols = ['#efd2b0', '#dbe3cc', '#ecc9bd', '#d5dfe8', '#f2e3c4'];
  let x = -10, i = 0; while (x < w) { const bw = 190 + R() * 70, bh = 200 + R() * 80; building(c, x, GY - 40, bw, bh, cols[i % 5], R, { arch: i % 2 }); x += bw + 8; i++; }
  paperGround(c, w, GY - 40, '#e0d0be', 200); tiles(c, w, GY - 40, 'rgba(120,100,90,.18)');
  // кофейня
  rr(c, 260, GY - 170, 220, 34, 8); fs(c, '#fffaf2'); c.font = '700 24px Caveat'; c.fillStyle = '#7a5b46'; c.textAlign = 'center'; c.fillText('Кофейня «Ваниль»', 370, GY - 146);
  rr(c, 280, GY - 128, 100, 88, 4); fs(c, '#cfe4ef'); rr(c, 400, GY - 128, 60, 88, 4); fs(c, '#8f6d52');
  // кино
  rr(c, 820, GY - 210, 260, 60, 8); fs(c, '#3d3550'); c.fillStyle = '#ffd98a'; for (let k = 0; k < 16; k++) { ell(c, 832 + k * 15.5, GY - 204, 2.5, 2.5); c.fill(); ell(c, 832 + k * 15.5, GY - 156, 2.5, 2.5); c.fill(); }
  c.font = '700 30px Caveat'; c.fillStyle = '#ffe9b0'; c.fillText('КИНО', 950, GY - 170);
  rr(c, 850, GY - 140, 200, 100, 4); fs(c, '#6a5878'); rr(c, 870, GY - 128, 60, 80, 3); fs(c, '#f2d6b3'); rr(c, 970, GY - 128, 60, 80, 3); fs(c, '#cfdbe6');
  // подъезд
  rr(c, 1380, GY - 160, 120, 120, 4); fs(c, '#9c7a5e'); rr(c, 1370, GY - 172, 140, 16, 4); fs(c, '#c9b49e');
  c.font = '700 22px Caveat'; c.fillStyle = INK; c.fillText('Дом ♡', 1440, GY - 178);
  rr(c, 1520, GY - 110, 34, 44, 4); fs(c, '#8fb3df'); c.font = '10px Nunito'; c.fillStyle = INK; c.fillText('почта', 1537, GY - 116);
  [180, 620, 1240, 1700].forEach((tx, k) => tree(c, tx, GY - 30, 1.05, k % 2 ? '#88a873' : '#7c9e6a'));
  [560, 1150, 1620].forEach(l => lamp(c, l, GY - 36));
  // парковка
  c.strokeStyle = '#fff'; c.lineWidth = 3; [1760, 2080].forEach(px => { c.beginPath(); c.moveTo(px, GY - 30); c.lineTo(px - 20, GY + 40); c.stroke(); });
}

// ---------- Дом в Ростове с аквариумом Вилли ----------
function bgHome(c, w, evening) {
  sky(c, w, H, [[0, evening ? '#e9d2c6' : '#f5e8da'], [1, '#efdccb']]);
  c.fillStyle = 'rgba(255,255,255,.25)'; for (let x = 20; x < w; x += 60) for (let y = 30; y < GY - 80; y += 60) { heart(c, x, y, .5, 'rgba(232,170,170,.25)', false); }
  windowFrame(c, 80, 80, 200, 200, c => { sky(c, 400, 300, evening ? [[0, '#5a6aa0'], [1, '#f2b49a']] : [[0, '#a9d3ea'], [1, '#fbe3cf']]); city(c, 400, 280, evening ? '#55507a' : '#b1b8cc', rng(12), 30, 100); });
  c.fillStyle = '#c99d78'; c.fillRect(0, GY - 60, w, H); c.strokeStyle = 'rgba(120,80,50,.25)'; c.lineWidth = 2; for (let y = GY - 40; y < H; y += 20) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, GY - 60); c.lineTo(w, GY - 60); c.stroke();
  // диван и ТВ-тумба
  rr(c, 320, 340, 210, 64, 18); fs(c, '#e6b7a6'); rr(c, 310, 370, 230, 50, 16); fs(c, '#efc4b4'); rr(c, 330, 344, 50, 34, 10); fs(c, '#fffaf0');
  // картины (её рисунки)
  c.save(); c.translate(360, 150); c.rotate(-0.05); rr(c, 0, 0, 70, 90, 3); fs(c, '#fffaf2'); c.fillStyle = '#9cc3a0'; c.fillRect(8, 8, 54, 60); heart(c, 35, 38, 1.4); c.restore();
  c.save(); c.translate(450, 170); c.rotate(0.06); rr(c, 0, 0, 60, 60, 3); fs(c, '#fffaf2'); c.fillStyle = '#8fb3df'; c.fillRect(7, 7, 46, 46); ell(c, 30, 30, 10, 10); fs(c, '#f6d36b', INK, 1.2); c.restore();
  // тумба под аквариум
  rr(c, 600, 340, 300, 100, 6); fs(c, '#f2e8da'); rr(c, 612, 352, 134, 76, 4); fs(c, '#eadfce', INK, 1.4); rr(c, 754, 352, 134, 76, 4); fs(c, '#eadfce', INK, 1.4);
  // аквариум
  rr(c, 610, 190, 280, 150, 6); const g = c.createLinearGradient(0, 190, 0, 340); g.addColorStop(0, 'rgba(190,225,235,.8)'); g.addColorStop(1, 'rgba(120,180,200,.9)'); fs(c, g, INK, 3);
  c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(616, 196, 268, 50);
  c.fillStyle = '#7fb069'; c.fillRect(612, 310, 276, 28); // «травка»-островок
  c.beginPath(); c.moveTo(780, 310); c.lineTo(800, 270); c.lineTo(880, 270); c.lineTo(880, 310); fs(c, '#6fa35c', INK, 1.8); // берег
  rr(c, 650, 160, 50, 30, 6); fs(c, '#5a5560'); c.font = '9px Nunito'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText('UV', 675, 180);
  c.font = '700 22px Caveat'; c.fillStyle = INK; c.fillText('Дом Вилли', 810, 176);
  plant(c, 940, GY - 40, 1.3);
}

// ---------- Сочи ----------
function bgSochi(c, w) {
  sky(c, w, H, [[0, '#6fb3ea'], [0.55, '#bfe2f2'], [1, '#f5ecd8']]);
  const R = rng(91); for (let i = 0; i < 9; i++) cloud(c, R() * w, 40 + R() * 70, .8 + R() * .6, 'rgba(255,255,255,.95)');
  // горы
  c.fillStyle = '#93b3b8'; c.beginPath(); c.moveTo(0, 270); for (let x = 0; x <= w; x += 60) c.lineTo(x, 190 + Math.sin(x * 0.004) * 50 + Math.sin(x * 0.013) * 20); c.lineTo(w, 300); c.lineTo(0, 300); c.fill();
  c.fillStyle = '#7fa59c'; c.beginPath(); c.moveTo(0, 290); for (let x = 0; x <= w; x += 50) c.lineTo(x, 240 + Math.sin(x * 0.007 + 1) * 30); c.lineTo(w, 300); c.lineTo(0, 300); c.fill();
  water(c, 0, 280, w, 150, '#3f8fd0', '#5fb0d8');
  c.fillStyle = 'rgba(255,255,255,.5)'; for (let x = 0; x < w; x += 90) { c.fillRect(x + 20, 296, 30, 2); }
  // пляж справа
  c.fillStyle = '#efdcb4'; c.beginPath(); c.moveTo(1700, 430); c.quadraticCurveTo(1800, 400, w, 400); c.lineTo(w, 540); c.lineTo(1700, 540); c.fill();
  paperGround(c, w, GY - 40, '#d6c7b5', 200); tiles(c, w, GY - 40, 'rgba(110,90,80,.2)');
  c.fillStyle = '#d6c7b5'; c.fillRect(1700, GY - 40, w - 1700, 200);
  c.fillStyle = '#efdcb4'; c.fillRect(1840, GY - 40, w - 1840, 200);
  // зелень и пальмы
  for (let i = 0; i < 26; i++) { const bx = R() * 1700; ell(c, bx, GY - 50, 30 + R() * 20, 22); fs(c, R() < .5 ? '#5f9a5a' : '#4f8a4c', INK, 1.6); }
  [150, 520, 980, 1420, 1720, 2150].forEach((px, i) => palm(c, px, GY - 40, 1 + (i % 2) * .2));
  // дом семьи
  rr(c, 240, GY - 200, 200, 160, 4); fs(c, '#f4e6d2'); c.beginPath(); c.moveTo(226, GY - 200); c.lineTo(340, GY - 270); c.lineTo(454, GY - 200); fs(c, '#c9786a');
  rr(c, 320, GY - 120, 44, 80, 3); fs(c, '#9c7a5e'); rr(c, 262, GY - 170, 40, 40, 3); fs(c, '#cfe4ef'); rr(c, 380, GY - 170, 40, 40, 3); fs(c, '#cfe4ef');
  // киоск сувениров
  rr(c, 640, GY - 150, 150, 110, 6); fs(c, '#fffaf2'); for (let k = 0; k < 5; k++) { c.beginPath(); c.rect(634 + k * 32, GY - 170, 32, 22); fs(c, k % 2 ? '#7fc4e8' : '#fff', INK, 1.6); }
  c.font = '700 22px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('Сувениры', 715, GY - 116);
  ['#e8737f', '#7fc4e8', '#f6d36b', '#8fb08a'].forEach((cc, k) => { rr(c, 652 + k * 34, GY - 98, 26, 22, 4); fs(c, cc, INK, 1.4); });
  // лавочка у моря
  c.fillStyle = '#a07c66'; c.fillRect(1160, GY - 70, 300, 30); c.strokeRect(1160, GY - 70, 300, 30);
  for (let k = 0; k < 15; k++) { rr(c, 1162 + k * 20, GY - 78, 18, 10, 2); fs(c, '#c69b84', INK, 1.2); }
}

// ---------- Финальная локация ----------
function bgFinale(c, w) {
  sky(c, w, H, [[0, '#2f3466'], [0.4, '#8a6ea8'], [0.7, '#f0a7a0'], [1, '#fcd5b0']]);
  const R = rng(101); c.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { ell(c, R() * w, R() * 220, R() * 1.5 + .3, R() * 1.5 + .3); c.fill(); }
  c.fillStyle = '#ffe6b8'; ell(c, 820, 320, 46, 46); c.fill();
  c.fillStyle = '#6b6a9a'; c.beginPath(); c.moveTo(0, 360); for (let x = 0; x <= w; x += 40) c.lineTo(x, 330 + Math.sin(x * 0.008) * 30); c.lineTo(w, 540); c.lineTo(0, 540); c.fill();
  c.fillStyle = '#7b8f78'; c.beginPath(); c.moveTo(0, GY - 30); c.quadraticCurveTo(w / 2, GY - 90, w, GY - 30); c.lineTo(w, 540); c.lineTo(0, 540); c.fill();
  paperGround(c, w, GY - 40, '#8aa082', 200);
  for (let i = 0; i < 80; i++) { ell(c, R() * w, GY - 30 + R() * 80, 2.5, 2.5); fs(c, ['#f3a6b5', '#fff', '#f6d36b', '#bcd6f2'][i % 4], null); }
  tree(c, 120, GY - 30, 1.4, '#6d8f66', '#5b4636'); tree(c, 1000, GY - 30, 1.3, '#6d8f66', '#5b4636');
  // плед и подарок
  c.beginPath(); c.moveTo(620, GY - 4); c.lineTo(840, GY - 4); c.lineTo(880, GY + 40); c.lineTo(580, GY + 40); c.closePath(); fs(c, '#f4c8c8');
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(630 + k * 50, GY - 4); c.lineTo(600 + k * 58, GY + 40); c.stroke(); }
}

// ---------- Главное меню: закат на набережной ----------
function bgMenu(c, w) {
  sky(c, w, H, [[0, '#7d84b8'], [0.35, '#e4a4b0'], [0.6, '#f8c6a0'], [1, '#f6d5b8']]);
  c.fillStyle = '#ffe2a8'; ell(c, 640, 285, 36, 36); c.fill();
  const R = rng(5); for (let i = 0; i < 6; i++) cloud(c, R() * w, 40 + R() * 90, .8 + R() * .5, 'rgba(255,220,220,.6)');
  city(c, w, 300, 'rgba(110,95,140,.75)', rng(2), 30, 90); cathedral(c, 780, 300, .7, 'rgba(110,95,140,.95)');
  water(c, 0, 300, w, 140, '#e6a8a2', '#8f9cc4');
  c.fillStyle = 'rgba(255,230,180,.6)'; for (let y = 306; y < 430; y += 9) c.fillRect(640 - (y - 300) * .35, y, 2 + (y - 300) * .7, 2);
  bridge(c, 120, 300, 420);
  c.fillStyle = '#c9b2a3'; c.fillRect(0, GY - 52, w, 14);
  paperGround(c, w, GY - 40, '#d8c3b0', 200); tiles(c, w, GY - 40, 'rgba(110,90,80,.18)');
  railing(c, 0, w, GY - 40);
  tree(c, 40, GY - 30, 1.3, '#6f8f6a'); tree(c, 920, GY - 30, 1.2, '#6f8f6a');
}

// ---------- Парк Революции: передний план поверх фото ----------
function bgParkRevOver(c, w) {
  const g = c.createLinearGradient(0, 380, 0, 450); g.addColorStop(0, 'rgba(120,150,100,0)'); g.addColorStop(1, 'rgba(120,150,100,.85)');
  c.fillStyle = g; c.fillRect(0, 380, w, 70);
  c.fillStyle = '#93b07c'; c.beginPath(); c.moveTo(0, 432); for (let x = 0; x <= w; x += 40) c.lineTo(x, 428 + Math.sin(x * .03) * 3); c.lineTo(w, 452); c.lineTo(0, 452); c.fill();
  c.fillStyle = '#d8d2cf'; c.fillRect(0, 446, w, 10); c.fillStyle = 'rgba(120,100,100,.25)'; c.fillRect(0, 455, w, 2);
  const p = c.createLinearGradient(0, 456, 0, 540); p.addColorStop(0, '#d9bfb2'); p.addColorStop(1, '#c9a99c'); c.fillStyle = p; c.fillRect(0, 456, w, 90);
  c.strokeStyle = 'rgba(140,100,95,.22)'; c.lineWidth = 1.2;
  for (let y = 466, r = 0; y < 540; y += 13, r++) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); for (let x = (r % 2) * 18; x < w; x += 36) { c.beginPath(); c.moveTo(x, y - 13); c.lineTo(x, y); c.stroke(); } }
  lamp(c, 120, 452, true); lamp(c, 860, 452, true);
}

// ---------- Кафе «Кекс» внутри ----------
function bgCafe(c, w) {
  sky(c, w, H, [[0, '#f6dcd6'], [1, '#f1d1c8']]);
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 10; for (let x = 0; x < w; x += 46) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 330); c.stroke(); }
  c.fillStyle = '#e8c1b5'; c.fillRect(0, 300, w, 30);
  // вывеска
  rr(c, 330, 50, 300, 70, 35); fs(c, '#fffaf2'); c.font = '700 46px Caveat'; c.fillStyle = '#c0546a'; c.textAlign = 'center'; c.fillText('Кекс ♡', 480, 100);
  // окно
  windowFrame(c, 50, 70, 220, 200, c => { sky(c, 400, 300, [[0, '#a9d3ea'], [1, '#fbe3cf']]); tree(c, 160, 300, .9, '#8fb47a'); });
  // полки с чашками
  [[700, 140], [700, 210]].forEach(([x, y]) => { rr(c, x, y, 220, 8, 3); fs(c, '#b98a62'); for (let k = 0; k < 5; k++) { rr(c, x + 14 + k * 42, y - 26, 26, 26, 6); fs(c, ['#fff', '#f4b6c2', '#bcd6f2'][k % 3]); } });
  // лампы
  [180, 480, 780].forEach(x => { c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 30); c.stroke(); c.beginPath(); c.moveTo(x - 20, 46); c.quadraticCurveTo(x, 18, x + 20, 46); c.closePath(); fs(c, '#f2c66a'); const gg = c.createRadialGradient(x, 50, 2, x, 70, 120); gg.addColorStop(0, 'rgba(255,220,150,.4)'); gg.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = gg; c.fillRect(x - 120, 30, 240, 200); });
  // витрина с десертами
  rr(c, 560, 290, 360, 120, 8); fs(c, '#fff4ee'); rr(c, 572, 300, 336, 60, 6); fs(c, 'rgba(200,230,240,.7)');
  [[600, '#f4b6c2'], [660, '#f6d7a0'], [720, '#c9a07a'], [780, '#fbe3e8'], [840, '#e8737f']].forEach(([x, col]) => { ell(c, x, 346, 18, 9); fs(c, col, INK, 1.6); ell(c, x, 334, 10, 9); fs(c, '#fff', INK, 1.4); ell(c, x, 324, 3.5, 3.5); fs(c, '#d24a5b', INK, 1); });
  // пол
  c.fillStyle = '#d9b49a'; c.fillRect(0, 410, w, 140); c.strokeStyle = 'rgba(120,80,60,.2)'; c.lineWidth = 2; for (let y = 425; y < 540; y += 18) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  // столик у окна
  ell(c, 230, 380, 70, 14); fs(c, '#fffaf2'); c.beginPath(); c.rect(226, 380, 8, 66); fs(c, '#8a6a52'); ell(c, 230, 446, 30, 6); fs(c, '#8a6a52');
  rr(c, 120, 360, 40, 80, 10); fs(c, '#f4b6c2'); rr(c, 300, 360, 40, 80, 10); fs(c, '#f4b6c2');
  plant(c, 40, 410, 1.3); plant(c, 930, 410, 1.2);
}

// ---------- Екатеринбург: набережная Исети, музей, «Высоцкий» ----------
function bgEkb(c, w) {
  sky(c, w, H, [[0, '#8fa6d6'], [0.45, '#e9b3b0'], [0.75, '#f8d2b0'], [1, '#f6dcc4']]);
  const R = rng(61); for (let i = 0; i < 10; i++) cloud(c, R() * w, 40 + R() * 90, .8 + R() * .6, 'rgba(255,235,230,.75)');
  city(c, w, 330, 'rgba(120,110,150,.45)', rng(4), 50, 150);
  // река Исеть и набережная (слева)
  water(c, 0, 300, 760, 120, '#9fbbd8', '#7f9fc4');
  c.fillStyle = '#a9c79a'; c.beginPath(); c.moveTo(0, 300); for (let x = 0; x <= 760; x += 40) c.lineTo(x, 292 + Math.sin(x * .02) * 5); c.lineTo(760, 300); c.fill();
  // плотина-мостик
  c.fillStyle = '#c9b8a8'; c.fillRect(120, 318, 420, 16); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(120, 318, 420, 16);
  for (let i = 0; i < 6; i++) { rr(c, 140 + i * 70, 334, 30, 40, 4); fs(c, 'rgba(255,255,255,.55)', null); }
  c.fillStyle = '#d9c6b0'; c.fillRect(0, GY - 52, 780, 14); railing(c, 10, 770, GY - 40);
  // музей (центр)
  const mx = 1000;
  c.fillStyle = '#efe2cf'; c.fillRect(mx, 200, 360, 230); c.strokeStyle = INK; c.lineWidth = 2.2; c.strokeRect(mx, 200, 360, 230);
  c.beginPath(); c.moveTo(mx - 20, 200); c.lineTo(mx + 180, 130); c.lineTo(mx + 380, 200); c.closePath(); fs(c, '#e6d4bc');
  for (let i = 0; i < 6; i++) { rr(c, mx + 24 + i * 56, 220, 22, 190, 6); fs(c, '#fbf4e8'); }
  rr(c, mx - 10, 410, 380, 20, 3); fs(c, '#d8c6ae');
  rr(c, mx + 140, 330, 80, 80, 3); fs(c, '#8f6d52');
  c.font = '700 26px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('МУЗЕЙ', mx + 180, 186);
  // «Высоцкий» (справа) — высокая стеклянная башня
  const tx = 1700;
  const g = c.createLinearGradient(tx, 0, tx + 200, 0); g.addColorStop(0, '#6f86a8'); g.addColorStop(.5, '#a9c1dc'); g.addColorStop(1, '#5d7396');
  c.beginPath(); c.moveTo(tx, 430); c.lineTo(tx, 60); c.lineTo(tx + 110, 20); c.lineTo(tx + 200, 60); c.lineTo(tx + 200, 430); c.closePath(); fs(c, g, INK, 2.4);
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.2; for (let y = 70; y < 430; y += 12) { c.beginPath(); c.moveTo(tx, y); c.lineTo(tx + 200, y); c.stroke(); }
  c.strokeStyle = 'rgba(40,50,70,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(tx + 110, 20); c.lineTo(tx + 110, 430); c.stroke();
  c.fillStyle = 'rgba(255,220,170,.35)'; c.fillRect(tx + 10, 60, 60, 370);
  c.font = '700 22px Caveat'; c.fillStyle = '#fff'; c.save(); c.translate(tx + 160, 260); c.rotate(-Math.PI / 2); c.fillText('ВЫСОЦКИЙ', 0, 0); c.restore();
  // тротуар, деревья, фонари
  paperGround(c, w, GY - 40, '#dccbb8', 200); tiles(c, w, GY - 40, 'rgba(120,100,90,.18)');
  [850, 1450, 1600, 2000].forEach((x, i) => tree(c, x, GY - 30, 1.05, i % 2 ? '#88a873' : '#7c9e6a'));
  [300, 650, 940, 1400, 1950].forEach(x => lamp(c, x, GY - 36));
}
