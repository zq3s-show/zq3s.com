// The birth month card, drawn on one 2D canvas. Same input, same picture.
// drawBirthCard({name, month, lang, size}, {base, cfg}) -> {canvas, report}
// Uses only fill, stroke, gradients, shadowBlur, compositing and offscreen canvases (no ctx.filter, no letterSpacing).
const W = 1080, H = 1920, CHAT_Y = 285, CHAT_H = 1350, NAME_MAX = 18;
const AR = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
const LATIN = '"Space Grotesk"', ARABIC = '"ZQ3S Madani"';
// The letters pick the font, never the card's language, so a name in either script is right on either card.
const face = (s, px, w) => AR.test(s) ? `${w >= 700 ? Math.min(w, 900) : w} ${px}px ${ARABIC}, ${LATIN}, sans-serif`
                                      : `${Math.min(w, 700)} ${px}px ${LATIN}, ${ARABIC}, sans-serif`;
const pics = {};
const pic = src => pics[src] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete pics[src]; no(new Error('missing picture ' + src)); }; i.src = src; });
const sheet = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };

let fontsUp;
export function loadFonts(dir) {
  const F = [['ZQ3S Madani', '500', 'ma-500'], ['ZQ3S Madani', '700', 'ma-700'], ['ZQ3S Madani', '900', 'ma-900'], ['Space Grotesk', '500', 'sg-500'], ['Space Grotesk', '700', 'sg-700']];
  return fontsUp ||= Promise.all(F.map(async ([f, weight, file]) => { const x = new FontFace(f, `url(${dir}${file}.woff2)`, { weight }); document.fonts.add(await x.load()); }));
}

function ink(c, s, px, w) {
  c.font = face(s, px, w); c.direction = AR.test(s) ? 'rtl' : 'ltr'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  const m = c.measureText(s);
  return { l: -m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, up: m.actualBoundingBoxAscent, dn: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight };
}
// Every way to set a name on one row or two.
function splits(name) { const q = name.split(/\s+/).filter(Boolean), o = [[q.join(' ')]]; for (let i = 1; i < q.length; i++) o.push([q.slice(0, i).join(' '), q.slice(i).join(' ')]); return o; }
function fitName(c, name, w, h) {
  let best = null;
  for (const rows of splits(name)) {
    const R = rows.map(s => ink(c, s, 200, 900)), gap = rows.length > 1 ? 34 : 0;
    const px = Math.min(...R.map(r => w / r.w), h / (R.reduce((a, r) => a + r.up + r.dn, 0) + gap)) * 200;
    if (!best || px > best.px) best = { rows, px: Math.floor(px) };
  }
  best.gap = best.rows.length > 1 ? best.px * .17 : 0;
  best.ink = best.rows.map(s => ink(c, s, best.px, 900)); return best;
}
function line(c, s, x, y, px, { w = 500, color = '#fff', align = 'center', max = 940, min = 20 } = {}) {
  let m = ink(c, s, px, w); while (m.w > max && px > min) m = ink(c, s, --px, w);
  c.fillStyle = color; const at = align === 'center' ? x - m.w / 2 : align === 'right' ? x - m.w : x;
  c.fillText(s, at - m.l, y); return { ...m, px, x: at };
}

// Light creeping in over a letter's edge. Worked from the whole word's shape, so joined Arabic letters show no seams.
function edge(s, color, blur, times = 1) {
  const n = sheet(), k = n.getContext('2d'), c = s.getContext('2d'); k.fillRect(0, 0, W, H); k.globalCompositeOperation = 'destination-out'; k.drawImage(s, 0, 0);
  c.save(); c.globalCompositeOperation = 'source-atop'; c.shadowColor = color; c.shadowBlur = blur; c.shadowOffsetX = 3000; while (times--) c.drawImage(n, -3000, 0); c.restore();
}
// Lit letters: light on the wall behind, a metal return for depth, a glowing face, a bright tube edge.
function lit(g, rows, L) {
  const put = (c, dx = 0, dy = 0, stroke) => rows.forEach(r => { c.font = face(r.s, r.px, 900); c.direction = AR.test(r.s) ? 'rtl' : 'ltr'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c[stroke ? 'strokeText' : 'fillText'](r.s, r.x + dx, r.y + dy); });
  const px = Math.max(...rows.map(r => r.px)), d = Math.max(5, Math.min(16, Math.round(px * .05)));
  g.save(); g.lineJoin = 'round';
  // The wash on the wall. Letters are drawn off the sheet so only their light lands.
  g.globalCompositeOperation = 'screen'; g.fillStyle = '#000';
  for (const [blur, a] of [[150, .55], [70, .6], [30, .55]]) { g.shadowColor = rgba(L.glow, a); g.shadowBlur = blur; g.shadowOffsetX = 5000; put(g, -5000); }
  g.globalCompositeOperation = 'source-over'; g.shadowOffsetX = 0;
  g.shadowColor = 'rgba(0,0,0,.75)'; g.shadowBlur = 22; g.shadowOffsetY = 16; g.fillStyle = L.side; put(g, d * .5, d);
  g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0;
  for (let i = d; i > 0; i--) put(g, i * .5, i);
  const top = Math.min(...rows.map(r => r.y - r.up)), bot = Math.max(...rows.map(r => r.y + r.dn));
  const f = g.createLinearGradient(0, top, 0, bot); f.addColorStop(0, L.face); f.addColorStop(.45, L.hot); f.addColorStop(1, L.face);
  g.fillStyle = f; g.shadowColor = rgba(L.glow, .9); g.shadowBlur = 18; put(g); g.shadowBlur = 0; put(g);
  // The rim: a warm edge kept inside the letter, so its face looks lit from within.
  const s = sheet(), k = s.getContext('2d'); k.fillStyle = f; put(k); edge(s, rgba(L.glow, .8), px * .07); edge(s, rgba(L.glow, .95), Math.max(5, px * .02), 2);
  g.drawImage(s, 0, 0); g.restore();
}

// Dark letters standing on a glowing sign: the light behind them wraps their edges.
function backlit(g, rows, L) {
  const put = (c, dx = 0, dy = 0, stroke) => rows.forEach(r => { c.font = face(r.s, r.px, 900); c.direction = AR.test(r.s) ? 'rtl' : 'ltr'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c[stroke ? 'strokeText' : 'fillText'](r.s, r.x + dx, r.y + dy); });
  const px = Math.max(...rows.map(r => r.px)), d = Math.max(4, Math.min(13, Math.round(px * .04)));
  const top = Math.min(...rows.map(r => r.y - r.up)), bot = Math.max(...rows.map(r => r.y + r.dn));
  g.save(); g.lineJoin = 'round';
  g.fillStyle = L.side; g.shadowColor = rgba(L.glow, .85); g.shadowBlur = 26; put(g, d * .5, d); g.shadowBlur = 0; for (let i = d; i > 0; i--) put(g, i * .5, i);
  const s = sheet(), k = s.getContext('2d'), f = k.createLinearGradient(0, top, 0, bot); f.addColorStop(0, L.top); f.addColorStop(1, L.bottom); k.fillStyle = f; put(k);
  edge(s, rgba(L.glow, .75), px * .16); edge(s, rgba(L.glow, .9), Math.max(5, px * .025), 2);
  g.drawImage(s, 0, 0); g.restore();
}

export async function drawBirthCard({ name = '', month, lang, size = 'story' }, { base = '', cfg, words }) {
  await loadFonts(base + cfg.fonts);
  const M = cfg.months[month], T = words[month][lang], L = M.light, rtl = lang === 'ar';
  const original = month === 'may' || month === 'october';
  const [scene, mark, emblem] = await Promise.all([pic(base + (size === 'chat' && M.scene_chat || M.scene)), pic(base + M.mark.src), pic(base + cfg.emblem)]);
  const c = sheet(), g = c.getContext('2d'), report = { month, lang, size };
  const k = Math.max(W / scene.width, H / scene.height); if (size === 'chat' && M.scene_chat) g.drawImage(scene, 0, CHAT_Y, W, CHAT_H); else g.drawImage(scene, (W - scene.width * k) / 2, (H - scene.height * k) / 2, scene.width * k, scene.height * k);
  name = name.trim().replace(/\s+/g, ' ').slice(0, NAME_MAX);

  // 1. The sign.
  const [x0, y0, x1, y1] = M.sign, cx = (x0 + x1) / 2, pad = 44, sw = x1 - x0 - pad * 2, sh = y1 - y0 - pad * 2;
  const lead = name ? '' : T.none_top || T.born.replace(T.month, '').trim();   // no name: "Born in" over the month
  const head = lead ? 92 : 0, F = fitName(g, name || T.month, sw, sh - head);
  const tall = F.ink.reduce((a, r) => a + r.up + r.dn, 0) + F.gap; let y = (y0 + y1) / 2 - (tall + head) / 2 + head;
  const rows = F.rows.map((s, i) => { const r = F.ink[i]; const o = { s, px: F.px, x: cx - r.w / 2 - r.l, y: y + r.up, up: r.up, dn: r.dn, l: cx - r.w / 2, w: r.w }; y += r.up + r.dn + F.gap; return o; });
  const pool = g.createRadialGradient(cx, y1 + 60, 40, cx, y1 + 60, 620);           // the sign's light on the ground under it
  pool.addColorStop(0, rgba(L.glow, .20)); pool.addColorStop(1, rgba(L.glow, 0));
  // 2. A soft shade so words read on any scene.
  const sd = g.createLinearGradient(0, y1 + 10, 0, 1640); sd.addColorStop(0, rgba(L.shade, 0)); sd.addColorStop(.16, rgba(L.shade, M.shade ?? .62)); sd.addColorStop(.8, rgba(L.shade, .66)); sd.addColorStop(1, rgba(L.shade, 0));
  const sb = sheet(), sk = sb.getContext('2d'), sx0 = sk.createLinearGradient(0, 0, W, 0); sk.fillStyle = sd; sk.fillRect(0, y1 + 10, W, 1640 - y1);
  [[0, .2], [.12, 1], [.88, 1], [1, .2]].forEach(([p, a]) => sx0.addColorStop(p, `rgba(0,0,0,${a})`)); sk.globalCompositeOperation = 'destination-in'; sk.fillStyle = sx0; sk.fillRect(0, 0, W, H);
  g.save(); g.beginPath(); g.rect(0, (M.calm ?? y1 + 10), W, H); g.clip(); g.drawImage(sb, 0, 0); g.restore();
  g.save(); g.beginPath(); g.rect(0, 0, W, H); g.rect(x0 - 12, y0 - 12, x1 - x0 + 24, y1 - y0 + 24); g.clip('evenodd'); g.globalCompositeOperation = 'screen'; g.fillStyle = pool; g.fillRect(0, 0, W, H); g.restore();
  if (lead) { const top = rows[0].y - rows[0].up; g.save(); if (M.letters !== 'backlit') { g.shadowColor = rgba(L.glow, .8); g.shadowBlur = 16; } line(g, lead, cx, top - 36, 62, { w: 700, color: L.lead || L.hot }); g.restore(); }
  (M.letters === 'backlit' ? backlit : lit)(g, rows, L);

  // 3. Month and title.
  const top = M.calm ?? y1; let ty = top + 78;
  if (name) { line(g, T.born, W / 2, ty, 54, { color: '#fff' }); ty += 86; } else ty += 46;
  const title = line(g, name ? T.title : T.title_none || T.title, W / 2, ty, name ? 78 : 92, { w: 700, color: L.accent, max: 820 });

  // 4. The answer: the clear second, one centered group.
  const ms = 222, gap = 30, tw = 900 - ms - gap, ap = Math.min(100, Math.floor(F.px * .66));
  let a = ink(g, T.answer, ap, 700), apx = ap; while (a.w > tw) a = ink(g, T.answer, --apx, 700);
  const fit = (s, px, w) => { let m = ink(g, s, px, w); while (m.w > tw) m = ink(g, s, --px, w); return { px, w: m.w }; };
  // Keep the estimate in the same visual group as the answer, even at two lines.
  function wrap(text, start, floor) {
    for (let px = start; px >= floor; px--) {
      const width = q => ink(g, q, px, 500).w;
      const choices = splits(text).filter(r => !r[0].endsWith(' Saudi') && r.every(q => width(q) <= tw));
      const score = r => r.length === 1 ? -1 : Math.max(...r.map(width)) - (/[,?]$/.test(r[0]) ? 65 : 0);
      if (choices.length) {
        const lines = choices.sort((x,y) => score(x)-score(y))[0];
        return {lines, px, w: Math.max(...lines.map(width))};
      }
    }
    throw Error('Copy exceeds two lines: ' + text);
  }
  const kk = original ? {...fit(T.answer_kicker,36,500), lines:[T.answer_kicker]} : wrap(T.answer_kicker,36,30);
  const ff = wrap(T.fact,36,30), fr = ff.lines;
  
  if (fr.length > 1 && original) while (apx > 76) a = ink(g, T.answer, --apx, 700);
  const gw = Math.max(a.w, kk.w, ff.w), full = ms + gap + gw, gx = (W - full) / 2, my = top + 206;
  const mx = rtl ? gx + full - ms : gx, tx = rtl ? gx + gw : gx + ms + gap, al = rtl ? 'right' : 'left';
  g.save(); g.beginPath(); g.roundRect(mx, my, ms, ms, 30); g.fillStyle = M.mark.ground || '#111'; g.shadowColor = rgba(L.glow, .55); g.shadowBlur = 34; g.fill(); g.shadowBlur = 0; g.clip();
  if (M.mark.kind === 'photo') g.drawImage(mark, ...M.mark.crop, mx, my, ms, ms); else { const q = ms * (M.mark.scale || .6), h = q * mark.height / mark.width; g.drawImage(mark, mx + (ms - q) / 2, my + (ms - h) / 2, q, h); }
  g.restore(); g.save(); g.beginPath(); g.roundRect(mx, my, ms, ms, 30); g.strokeStyle = L.accent; g.lineWidth = 4; g.stroke(); g.restore();
  if (original) {
  line(g, T.answer_kicker, tx, my + 38, kk.px, { align: al }); line(g, T.answer, tx, my + (48 + ms - 36 - (fr.length - 1) * 42) / 2 + (a.up - a.dn) / 2, apx, { w: 700, align: al });
  fr.forEach((q, i) => line(g, q, tx, my + ms - 8 + (i - fr.length + 1) * 42, ff.px, { align: al }));

  } else {
    let baseline = my + 35;
    kk.lines.forEach(q => { line(g,q,tx,baseline,kk.px,{align:al}); baseline += 44; });
    const answerY = baseline - 44 + 30 + a.up;
    line(g,T.answer,tx,answerY,apx,{w:700,align:al});
    baseline = answerY + a.dn + 22;
    fr.forEach(q => { const h = ink(g,q,ff.px,500); baseline += h.up; line(g,q,tx,baseline,ff.px,{align:al}); baseline += h.dn + 10; });
    report.textBottom = Math.ceil(baseline - 10);
  }
  report.factRows = fr; report.kickerRows = kk.lines;
  report.title = name ? T.title : T.title_none || T.title;
  // 5. The gold 2026 as a plaque (all of its marks; only its blank border is trimmed), with the site and source beside it.
  const eh = 212, sx = 156, sy = 66, sW = 552, sH = 1000, ew = eh * sW / sH, ey = Math.max(1306, my + ms + 26, (report.textBottom || 0) + 18), fg = 30;
  const sourceRows = original ? [T.source] : T.source.split(' · ');
  if (month === 'july') {
    const credit = sourceRows.slice(1).join(' · ');
    sourceRows.splice(1,sourceRows.length,credit,(rtl ? 'قصّ ' : 'Crop · ') + '\u2066creativecommons.org/licenses/by-sa/4.0/\u2069');
  }
  const sm = {px:Math.min(...sourceRows.map(q=>fitLine(g,q,30,940-ew-fg).px))};
  sm.w = Math.max(...sourceRows.map(q=>ink(g,q,sm.px,500).w));
  const e = emblem.width / 864, st = ink(g, T.site, 50, 700), fw = ew + fg + Math.max(sm.w,st.w), fx = rtl ? Math.max((W - 940) / 2, gx + full - fw) : Math.min((W + 940) / 2 - fw, gx);   // shares the answer's starting edge
  const ex = rtl ? fx + fw - ew : fx, ux = rtl ? fx + fw - ew - fg : fx + ew + fg;
  g.save(); g.beginPath(); g.roundRect(ex, ey, ew, eh, 16); g.save(); g.clip(); g.drawImage(emblem, sx * e, sy * e, sW * e, sH * e, ex, ey, ew, eh); g.restore(); g.restore();
  const siteY = ey + eh / 2 + 2 - 21*(sourceRows.length-1);
  line(g,T.site,ux,siteY,50,{w:700,align:al});
  sourceRows.forEach((q,i)=>line(g,q,ux,siteY+54+42*i,sm.px,{align:al,color:'rgba(255,255,255,.86)'}));
  report.plaqueBottom = ey + eh;
  if (ey + eh > CHAT_Y + CHAT_H) throw Error('Footer outside chat crop');
  Object.assign(report, { rows: F.rows, namePx: F.px, nameInkW: Math.round(Math.max(...F.ink.map(r => r.w))), nameInkH: Math.round(tall), answerPx: apx, answerInkH: Math.round(a.up + a.dn), ratio: +(apx / F.px).toFixed(3), titlePx: title.px, sourcePx: sm.px, factPx: ff.px, kickerPx: kk.px });
  if (size !== 'chat') return { canvas: c, report };
  const t = sheet(W, CHAT_H); t.getContext('2d').drawImage(c, 0, -CHAT_Y); return { canvas: t, report };
}
function fitLine(g, s, px, max) { let m = ink(g, s, px, 500); while (m.w > max) m = ink(g, s, --px, 500); return { px, w: m.w }; }
