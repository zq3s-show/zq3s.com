window.SWH = location.hash;
window.SWC = v => /^[a-z][a-z0-9_-]{0,31}$/.test(v) && v.replace(/[^0-9]/g, '').length < 5;
{ const q = new URLSearchParams(); new URLSearchParams(location.search).forEach((v, k) => { if (/^utm_(source|medium|campaign|content)$/.test(k) && window.SWC(v)) q.append(k, v); }); const h = /^#[a-z0-9-]{1,24}$/.test(location.hash) ? location.hash : ''; if (location.search || location.hash) history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + h); }
document.documentElement.classList.add('js');

(() => {
  'use strict';
  const E = {"race_guess":{"p":["lang","page"],"o":[],"t":[],"u":"guess"},"streak_run":{"p":["lang","page"],"o":[],"t":[],"u":"streak"},"duel_run":{"p":["lang","page"],"o":[],"t":[],"u":"duel"},"birth_month_card":{"p":["lang","page"],"o":[],"t":[],"u":"birth_month"},"race_play":{"p":["lang","page"],"o":[],"t":[],"u":"race"},"race_replay":{"p":["lang","page"],"o":[],"t":[],"u":"race"},"race_scrub":{"p":["lang","page"],"o":[],"t":[],"u":"race"},"race_complete":{"p":["lang","page"],"o":[],"t":[],"u":"race"},"pdf_open":{"p":["where","lang","page"],"o":[],"t":[],"u":"report"},"reader_page":{"p":["depth","lang","page"],"o":[],"t":[],"u":"report"},"pdf_download":{"p":["file","lang","page"],"o":[],"t":[],"u":"report"},"share_card":{"p":["part","lang","page"],"o":[],"t":[],"u":""},"share_click":{"p":["channel","part","lang","page"],"o":[],"t":["share_click_{channel}"],"u":""},"follow_click":{"p":["platform","after","lang","page"],"o":[],"t":["follow_click_{platform}","follow_after_{after}"],"u":""}};
  const P = {"lang":["ar","en"],"page":["hub","group","report","data"],"part":["race","guess","duel","birth_month","streak","report","data"],"after":["race","guess","duel","birth_month","streak","report","data","none"],"platform":["youtube","instagram","tiktok","x"],"channel":["whatsapp","x","copy","download","native"],"where":["link","reader"],"depth":[25,50,75,100],"file":["full","light"],"format":["csv","json"],"why":["error","timeout"]};
  const KEY = 'zq3s.analytics', doc = document, meta = doc.querySelector('meta[name="zq3s-ga"]'), id = meta ? meta.content : '';
  const all = (v) => ({ ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: v });
  const keep = (v) => { try { if (v === undefined) return localStorage.getItem(KEY); localStorage.setItem(KEY, v); } catch (_) { return null; } };
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  let on = false, loaded = false, last = 'none';
  const lang = doc.documentElement.lang === 'ar' ? 'ar' : 'en';
  const path = location.pathname;
  const page = /\/report\//.test(path) ? 'report' : /\/data\//.test(path) ? 'data' : 'hub';
  const address = () => {
    const q = new URLSearchParams();
    new URLSearchParams(location.search).forEach((v, k) => { if (/^utm_(source|medium|campaign|content)$/.test(k) && window.SWC(v)) q.append(k, v); });
    return location.origin + path + (q.toString() ? '?' + q : '');
  };
  function start() {
    on = true;
    if (loaded) { gtag('consent', 'update', all('granted')); window['ga-disable-' + id] = false; return; }
    if (!id) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', all('denied'));
    gtag('consent', 'update', all('granted'));
    gtag('js', new Date());
    gtag('config', id, { page_location: address(), page_referrer: doc.referrer.split(/[?#]/)[0], allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = doc.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    doc.head.appendChild(s);
  }
  function stop() {
    on = false; last = 'none';
    if (!loaded) return;
    gtag('consent', 'update', all('denied')); window['ga-disable-' + id] = true;
    doc.cookie.split(';').forEach((c) => { const n = c.split('=')[0].trim(); if (/^_ga(_|$)/.test(n)) ['', '; domain=' + location.hostname].forEach((d) => { doc.cookie = n + '=; Max-Age=0; path=/' + d; }); });
  }
  const sync = () => { if (on && keep() === 'denied') { stop(); show(false); } };
  function send(name, given) {
    sync();
    if (!on || !loaded || !has(E, name)) return false;
    const e = E[name], p = Object.assign({ lang, page, after: last }, given), out = {};
    for (const k of e.p) { if (!P[k].includes(p[k])) return false; out[k] = p[k]; }
    for (const k of e.o) if (P[k].includes(p[k])) out[k] = p[k];
    try { [name].concat(e.t.map((t) => t.replace(/\{(\w+)\}/, (_, k) => out[k]))).forEach((n) => gtag('event', n, out)); } catch (_) { return false; }
    if (e.u) last = e.u;
    return true;
  }
  window.ZQ3S_ANALYTICS = { send, get on() { return on; } };
  let want = false, away = false; const paint = () => { if (box) box.hidden = !want || away; };
  const box = doc.getElementById('consent'), show = (v) => { want = v; paint(); };
  window.ZQ3S_ANALYTICS.aside = (v) => { away = v; paint(); };
  const choose = (v) => { keep(v); show(false); v === 'granted' ? start() : stop(); };
  doc.querySelectorAll('[data-consent="accept"]').forEach((b) => b.addEventListener('click', () => choose('granted')));
  doc.querySelectorAll('[data-consent="decline"]').forEach((b) => b.addEventListener('click', () => choose('denied')));
  doc.querySelectorAll('[data-consent-open]').forEach((b) => b.addEventListener('click', () => { away = false; show(true); }));
  ['storage', 'visibilitychange', 'pageshow'].forEach((t) => addEventListener(t, sync, true));
  const saved = keep();
  if (saved === 'granted') { show(false); start(); } else show(saved !== 'denied');
})();

(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const AR = document.documentElement.lang === 'ar', CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, INK = '#171610', IVORY = '#FBF7E9', GOLD = '#E3AE45', NIGHT = '#22323F', NM = {}, letter = i => (NM[i].n || ' ')[0];
const near = (e, f, m = '500px') => { const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io.disconnect(); f(); } }, { rootMargin: m }); io.observe(e); };
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, rgb = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16)), shade = (h, f) => { const c = rgb(h), q = f < 1 ? [23, 22, 16] : [251, 247, 233], u = Math.abs(1 - f); return `rgb(${c.map((v, k) => Math.round(mix(v, q[k], u))).join()})`; };
const FF = AR ? '"ZQ3S Madani", "Space Grotesk", sans-serif' : '"Space Grotesk", "ZQ3S Madani", sans-serif';
const pic = (m => s => m[s] = m[s] || new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete m[s]; no(Error('picture')); }; i.src = s; }))({}), LOGO = {};
const sharp = (c, draw) => { const g = c.getContext('2d'); const fit = () => { const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (!w) return false; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } g.setTransform(d, 0, 0, d, 0, 0); return true; }; const go = () => { if (fit()) { g.clearRect(0, 0, c.clientWidth, c.clientHeight); draw(g, c.clientWidth, c.clientHeight); } }; new ResizeObserver(go).observe(c); return go; };
function medal(g, i, x, y, r, o = {}) {
  const c = NM[i].c, sq = o.sq ?? 1; g.save(); g.globalAlpha = o.a ?? 1; g.translate(x, y); g.rotate(o.rot || 0); g.scale(sq, 1);
  g.lineWidth = Math.max(2, r * .075); g.strokeStyle = INK; g.fillStyle = shade(c, .62); g.beginPath(); g.arc(0, r * .09, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = c; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.stroke();
  g.save(); g.beginPath(); g.arc(0, 0, r * .955, 0, 7); g.clip(); g.fillStyle = 'rgba(251,247,233,.3)'; g.beginPath(); g.moveTo(-r, r * .1); g.lineTo(r * .1, -r); g.lineTo(r * .5, -r); g.lineTo(-r, r * .5); g.fill(); g.restore();
  g.fillStyle = '#FFFDF6'; g.lineWidth = Math.max(1.5, r * .05); g.beginPath(); g.arc(0, 0, r * .74, 0, 7); g.fill(); g.stroke();
  const L = LOGO[i]; if (L) { g.save(); g.beginPath(); g.arc(0, 0, r * .72, 0, 7); g.clip(); const h = NM[i].f ? r * 1.48 : r * 1.42 * L.height / L.width, w = h * L.width / L.height; g.drawImage(L, -w / 2, -h / 2, w, h); g.restore(); } else { g.fillStyle = INK; let px = r * .9; g.font = `700 ${px}px ${FF}`; const tw = g.measureText(letter(i)).width; if (tw > r * 1.3) g.font = `700 ${px *= r * 1.3 / tw}px ${FF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(letter(i), 0, r * .05); }
  g.restore();
}
const Cloth = (() => {
  const N = 29, C0 = (N - 1) / 2, W = 4.7, D = W / (N - 1), idx = (i, j) => j * N + i, R = .98, CY = 1.62, links = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { if (i < N - 1) links.push([idx(i, j), idx(i + 1, j), D]); if (j < N - 1) links.push([idx(i, j), idx(i, j + 1), D]); if (i < N - 1 && j < N - 1) { links.push([idx(i, j), idx(i + 1, j + 1), D * Math.SQRT2]); links.push([idx(i + 1, j), idx(i, j + 1), D * Math.SQRT2]); } if (i < N - 2) links.push([idx(i, j), idx(i + 2, j), D * 2, .25]); if (j < N - 2) links.push([idx(i, j), idx(i, j + 2), D * 2, .25]); }
  const bump = (P, o) => { for (let k = 0; k < P.length; k += 3) { let x = P[k], y = P[k + 1] - CY, z = P[k + 2];
      const e = (x / (R + .06)) ** 2 + (y / (R + .06)) ** 2 + (z / .5) ** 2; if (e < 1) { const u = 1 / Math.sqrt(e || 1e-6); P[k] = x * u; P[k + 1] = CY + y * u; P[k + 2] = z * u; o[k] = mix(o[k], P[k], .5); o[k + 2] = mix(o[k + 2], P[k + 2], .5); }
      const bx = 1.02, bz = .62, by = .62; if (P[k + 1] < by && Math.abs(P[k]) < bx && Math.abs(P[k + 2]) < bz) { const dy = by - P[k + 1], dx = bx - Math.abs(P[k]), dz = bz - Math.abs(P[k + 2]); if (dy < dx && dy < dz) P[k + 1] = by; else if (dx < dz) P[k] = Math.sign(P[k]) * bx; else P[k + 2] = Math.sign(P[k + 2]) * bz; }
      if (P[k + 1] < .02) { P[k + 1] = .02; o[k] = mix(o[k], P[k], .7); o[k + 2] = mix(o[k + 2], P[k + 2], .7); } } };
  const step = (P, o, f, solid, it = 9) => { for (let k = 0; k < P.length; k += 3) for (let a = 0; a < 3; a++) { const v = (P[k + a] - o[k + a]) * .975; o[k + a] = P[k + a]; P[k + a] += v + (a === 1 ? -.0042 : 0); } if (f) f(P, o);
    for (let n = 0; n < it; n++) { for (const [p, q, d, s = 1] of links) { const a = p * 3, b = q * 3, x = P[b] - P[a], y = P[b + 1] - P[a + 1], z = P[b + 2] - P[a + 2], l = Math.sqrt(x * x + y * y + z * z) || 1e-6, m = (l - d) / l * .5 * s; P[a] += x * m; P[a + 1] += y * m; P[a + 2] += z * m; P[b] -= x * m; P[b + 1] -= y * m; P[b + 2] -= z * m; } if (solid && n % 3 === 2) bump(P, o); } };
  let rest = Float32Array.from([-1770,100,-6669,-1115,100,-6145,-460,101,-5612,196,100,-5088,848,125,-4545,1496,354,-4050,2132,705,-3605,2784,1232,-3472,3298,1829,-3790,3461,2401,-4400,3238,2891,-5053,2777,3314,-5620,2505,3796,-6263,2608,4321,-6921,3137,4778,-7405,3946,5017,-7520,4732,4939,-7199,5165,4559,-6574,5083,4022,-5920,4585,3510,-5469,3881,3100,-5255,3378,2578,-4804,3393,1961,-4212,3940,1425,-3828,4638,964,-3683,5148,435,-3234,5817,100,-2811,6567,100,-2409,7297,100,-1998,-2297,100,-6018,-1642,101,-5489,-989,100,-4966,-336,153,-4431,316,406,-3950,962,824,-3597,1603,1302,-3337,2246,1839,-3237,2851,2419,-3383,3222,3013,-3870,3189,3550,-4529,2810,3996,-5133,2455,4459,-5748,2508,4984,-6414,3012,5449,-6916,3819,5692,-7038,4595,5602,-6702,4994,5207,-6064,4878,4667,-5423,4354,4163,-4993,3668,3729,-4740,3346,3157,-4191,3628,2558,-3642,4278,2096,-3457,4915,1595,-3180,5100,1010,-2611,5485,444,-2099,6148,112,-1677,6893,100,-1264,-2824,101,-5360,-2169,100,-4840,-1516,174,-4307,-864,457,-3844,-217,890,-3508,424,1399,-3303,1064,1922,-3138,1701,2467,-3100,2335,3021,-3100,2862,3611,-3389,3053,4186,-3990,2831,4677,-4641,2422,5123,-5236,2414,5648,-5905,2888,6124,-6429,3693,6371,-6557,4460,6269,-6206,4824,5860,-5558,4647,5316,-4930,4085,4826,-4565,3500,4336,-4177,3430,3733,-3571,3908,3175,-3144,4642,2756,-3100,5135,2205,-2645,5359,1619,-2087,5436,1033,-1488,5815,465,-968,6456,115,-534,-3350,100,-4711,-2692,199,-4184,-2045,518,-3740,-1399,975,-3440,-755,1497,-3280,-113,2034,-3192,530,2572,-3100,1164,3100,-2912,1806,3639,-2845,2414,4210,-2988,2808,4798,-3463,2783,5333,-4123,2395,5790,-4726,2328,6312,-5396,2765,6800,-5942,3567,7054,-6078,4324,6940,-5711,4643,6511,-5051,4408,5961,-4445,3804,5480,-4112,3438,4926,-3574,3619,4330,-2994,4206,3819,-2684,4911,3373,-2542,5361,2812,-2103,5547,2226,-1536,5658,1643,-945,5774,1050,-368,6156,498,162,-3861,185,-4028,-3225,589,-3644,-2581,1073,-3391,-1933,1598,-3255,-1290,2143,-3244,-645,2683,-3175,-6,3217,-3056,628,3746,-2884,1262,4276,-2712,1906,4826,-2690,2460,5405,-2982,2670,5973,-3588,2403,6458,-4224,2250,6977,-4885,2643,7479,-5456,3440,7742,-5600,4183,7612,-5211,4450,7160,-4547,4168,6609,-3965,3606,6100,-3579,3485,5517,-2967,3892,4958,-2478,4539,4479,-2276,5191,3993,-2044,5571,3423,-1556,5770,2833,-992,5911,2245,-410,6022,1664,187,6018,1068,783,-4408,678,-3592,-3765,1182,-3378,-3116,1710,-3263,-2468,2234,-3137,-1821,2775,-3100,-1183,3327,-3114,-539,3868,-3048,98,4401,-2905,725,4930,-2707,1360,5464,-2541,2001,6023,-2610,2455,6600,-3060,2445,7132,-3721,2196,7636,-4366,2523,8156,-4965,3310,8437,-5124,4036,8287,-4709,4224,7804,-4035,3890,7253,-3518,3477,6704,-2998,3652,6129,-2393,4231,5618,-2056,4918,5150,-1920,5449,4618,-1534,5718,4035,-988,5823,3438,-403,5811,2834,190,5731,2218,758,5537,1568,1253,-4910,1359,-3649,-4301,1830,-3292,-3646,2335,-3100,-2999,2888,-3100,-2350,3404,-2929,-1713,3956,-2936,-1079,4510,-2967,-436,5053,-2907,198,5587,-2757,820,6121,-2544,1462,6658,-2413,2087,7223,-2606,2373,7779,-3194,2146,8295,-3848,2400,8832,-4476,3176,9137,-4641,3880,8958,-4202,3985,8439,-3527,3579,7884,-3043,3502,7314,-2405,3968,6783,-1928,4629,6311,-1768,5247,5806,-1485,5598,5234,-965,5666,4625,-379,5567,3999,179,5380,3355,681,5192,2714,1190,5100,2095,1753,-5150,2052,-4085,-4743,2525,-3509,-4176,2996,-3100,-3530,3493,-2823,-2875,4024,-2713,-2236,4578,-2720,-1612,5141,-2797,-977,5698,-2837,-335,6244,-2779,295,6779,-2621,919,7309,-2431,1592,7850,-2377,2147,8422,-2669,2169,8942,-3324,2267,9503,-3981,3030,9839,-4140,3700,9619,-3672,3755,9075,-3035,3435,8495,-2474,3733,7956,-1876,4335,7470,-1594,5010,6995,-1410,5442,6434,-933,5519,5817,-346,5375,5177,186,5122,4527,663,4988,3894,1206,4973,3281,1788,5106,2681,2369,-5026,2674,-4648,-4892,3206,-4001,-4556,3690,-3384,-4042,4164,-2889,-3413,4661,-2580,-2754,5197,-2477,-2122,5761,-2543,-1509,6332,-2670,-875,6894,-2720,-237,7441,-2658,388,7972,-2501,1036,8505,-2442,1694,9059,-2318,2084,9605,-2796,2109,10151,-3478,2862,10532,-3609,3497,10259,-3111,3397,9669,-2542,3518,9123,-1883,4100,8643,-1515,4739,8182,-1306,5247,7641,-886,5384,7018,-308,5234,6372,214,4969,5723,693,4888,5090,1255,4974,4473,1831,5215,3860,2364,5573,3237,2806,-4647,3223,-5167,-4689,3805,-4555,-4599,4348,-3920,-4353,4853,-3279,-3905,5336,-2731,-3297,5840,-2385,-2636,6383,-2295,-2014,6953,-2409,-1403,7527,-2561,-769,8095,-2594,-135,8644,-2526,493,9170,-2435,1168,9748,-2304,1730,10241,-2354,1897,10805,-2988,2658,11164,-3012,3293,10883,-2535,3336,10280,-1948,3837,9817,-1472,4421,9358,-1172,4975,8853,-802,5237,8235,-263,5143,7575,267,4879,6927,752,4855,6289,1322,5048,5665,1864,5379,5036,2326,5798,4391,2674,6242,3731,2939,-4495,3847,-5728,-4378,4383,-5092,-4290,4925,-4457,-4318,5493,-3829,-4146,6014,-3190,-3775,6515,-2598,-3186,7024,-2225,-2530,7570,-2169,-1909,8150,-2325,-1285,8731,-2439,-653,9300,-2413,-26,9857,-2353,604,10374,-2230,1253,10860,-2031,1634,11449,-2499,2406,11718,-2342,3051,11448,-1917,3384,10896,-1367,4053,10531,-1043,4614,10053,-669,5005,9463,-173,5104,8791,343,4893,8130,846,4882,7487,1408,5189,6846,1879,5583,6203,2247,6019,5541,2518,6492,4868,2684,6943,4204,2925,-4734,4497,-6218,-4471,5037,-5627,-4253,5573,-5014,-4104,6103,-4380,-3993,6636,-3742,-3972,7180,-3093,-3657,7695,-2485,-3082,8211,-2090,-2471,8769,-2176,-1802,9359,-2266,-1161,9951,-2269,-531,10533,-2195,101,11064,-2053,748,11513,-1852,1337,12045,-1940,2089,12159,-1639,2756,11904,-1219,3437,11601,-828,4078,11198,-434,4540,10635,-5,4761,9967,453,4804,9310,982,4986,8671,1500,5326,8010,1899,5824,7359,2078,6269,6701,2338,6703,6043,2615,7131,5385,2903,7552,4727,3200,-5310,5065,-6468,-4962,5641,-5963,-4633,6208,-5432,-4327,6765,-4875,-4074,7302,-4274,-3877,7825,-3648,-3800,8351,-2988,-3560,8879,-2369,-2965,9389,-1962,-2363,9995,-2032,-1670,10566,-2050,-1035,11169,-1956,-391,11729,-1781,276,12169,-1551,971,12475,-1296,1735,12584,-952,2520,12493,-568,3236,12158,-155,3793,11611,273,4304,11048,700,4802,10489,1120,5191,9857,1513,5556,9206,1877,5938,8550,2210,6332,7889,2526,6725,7223,2839,7121,6557,3152,7514,5890,3469,7911,5227,3786,-6056,5452,-6388,-5686,6079,-5967,-5316,6698,-5530,-4949,7309,-5076,-4588,7906,-4593,-4233,8488,-4086,-3919,9024,-3513,-3592,9541,-2943,-3374,10037,-2267,-2819,10562,-1889,-2192,11115,-1743,-1550,11719,-1633,-917,12309,-1400,-225,12778,-1087,533,13061,-704,1326,13096,-272,2089,12851,155,2752,12356,560,3374,11851,972,4000,11377,1423,4561,10837,1867,5042,10220,2272,5488,9581,2643,5906,8923,2983,6303,8251,3302,6693,7578,3615,7084,6908,3927,7476,6241,4243,7874,5579,4560,-6780,5613,-5987,-6427,6279,-5615,-6072,6943,-5241,-5712,7606,-4858,-5345,8267,-4467,-4970,8922,-4059,-4581,9557,-3626,-4173,10176,-3162,-3734,10726,-2676,-3248,11256,-2210,-2705,11764,-1767,-2299,12183,-1027,-1533,12709,-684,-766,13140,-342,0,13300,0,766,13152,342,1533,12745,684,2299,12164,1027,2780,11711,1561,3365,11181,1946,3886,10621,2356,4376,10048,2780,4844,9458,3191,5294,8842,3573,5733,8215,3936,6163,7581,4282,6588,6942,4617,7011,6302,4950,7434,5664,5282,-7317,5536,-5340,-6980,6213,-4979,-6643,6891,-4618,-6308,7572,-4257,-5965,8252,-3887,-5624,8939,-3515,-5262,9617,-3118,-4861,10276,-2691,-4418,10905,-2214,-3898,11452,-1719,-3311,11902,-1213,-2693,12286,-725,-2134,12809,-266,-1415,13081,227,-616,13052,703,171,12760,1107,904,12295,1412,1585,11738,1616,2225,11152,1718,2840,10561,1786,3443,10004,2067,3789,9467,2635,4186,8919,3134,4592,8364,3626,5009,7799,4095,5436,7218,4529,5869,6630,4942,6306,6035,5337,6744,5438,5724,-7530,5235,-4580,-7170,5897,-4217,-6808,6558,-3856,-6450,7220,-3494,-6085,7875,-3136,-5701,8529,-2769,-5350,9182,-2391,-5021,9847,-1988,-4675,10495,-1557,-4241,11087,-1060,-3711,11567,-564,-3276,12135,-71,-2653,12485,421,-1895,12593,868,-1105,12456,1258,-338,12112,1582,379,11638,1823,1051,11153,1960,1703,10598,2034,2339,10007,2036,2977,9402,1952,3502,8821,2162,3945,8285,2645,4186,7737,3242,4512,7185,3787,4861,6632,4319,5236,6078,4827,5636,5518,5305,6047,4957,5769,-7343,4764,-3901,-6934,5410,-3567,-6513,6058,-3242,-6077,6704,-2933,-5671,7353,-2613,-5216,8008,-2367,-4822,8653,-1995,-4638,9291,-1467,-4534,9919,-928,-4471,10595,-437,-4169,11203,87,-3624,11623,588,-2951,11841,1043,-2271,12039,1489,-1496,11740,1636,-763,11405,1895,-80,11092,2318,614,10598,2463,1137,9965,2271,1789,9410,2261,2383,8797,2197,2954,8185,2057,3544,7631,2259,4028,7107,2703,4396,6570,3236,4613,6004,3823,4907,5444,4374,5222,4889,4920,5560,4340,5453,-6811,4230,-3518,-6369,4880,-3227,-5935,5536,-2946,-5444,6196,-2756,-5022,6839,-2399,-4720,7469,-1913,-4665,8111,-1339,-4844,8777,-848,-4965,9457,-356,-4787,10087,201,-4330,10597,689,-3801,10999,1203,-3323,11396,1722,-2553,11432,2086,-1886,11049,1849,-1156,10722,2086,-531,10409,2584,168,10041,2952,832,9481,2911,1249,8813,2580,1790,8195,2361,2365,7585,2215,2977,6996,2187,3596,6446,2373,4150,5926,2738,4591,5406,3231,4939,4863,3774,5125,4279,4353,5384,3713,4914,-6127,3753,-3496,-5682,4401,-3198,-5251,5033,-2842,-4902,5651,-2378,-4724,6273,-1826,-4777,6914,-1257,-4973,7580,-785,-5193,8244,-298,-5110,8864,280,-4765,9437,767,-4251,9935,1250,-4101,10492,1831,-3600,10857,2386,-2772,10713,2532,-2240,10290,2019,-1539,9984,2210,-791,9610,2475,-318,9351,3146,400,8927,3404,1004,8332,3233,1379,7661,2867,1856,7018,2577,2412,6400,2395,3029,5816,2371,3658,5266,2518,4257,4751,2811,4802,4239,3215,5203,3709,3738,5492,3152,4298,-5466,3245,-3340,-5120,3853,-2870,-4879,4461,-2329,-4814,5080,-1750,-4936,5725,-1208,-5213,6394,-773,-5372,7042,-248,-5254,7648,335,-4915,8222,814,-4445,8779,1256,-4351,9350,1847,-4401,9954,2437,-3790,10213,2969,-2980,9964,2887,-2592,9548,2243,-1908,9219,2263,-1108,8836,2417,-677,8583,3090,-101,8274,3654,613,7796,3768,1157,7177,3523,1489,6500,3131,1926,5845,2808,2475,5225,2618,3092,4647,2595,3724,4099,2725,4355,3583,2923,4954,3062,3243,5412,2537,3722,-5100,2669,-2855,-4941,3270,-2277,-4975,3895,-1701,-5127,4542,-1183,-5419,5210,-748,-5531,5848,-200,-5381,6450,379,-5035,7026,862,-4550,7588,1280,-4455,8196,1889,-4743,8819,2361,-4649,9358,3010,-3935,9509,3463,-3168,9213,3224,-2896,8803,2519,-2231,8423,2253,-1465,8066,2399,-864,7776,2897,-531,7536,3641,116,7180,4088,800,6657,4088,1281,6017,3789,1574,5334,3380,1995,4674,3048,2541,4056,2857,3163,3492,2849,3795,2977,3100,4435,2428,3100,5028,1883,3345,-5100,2093,-2231,-5197,2720,-1679,-5373,3375,-1190,-5627,4034,-721,-5687,4661,-153,-5500,5257,420,-5145,5833,902,-4682,6397,1330,-4528,7006,1919,-4768,7629,2421,-5107,8265,2880,-4850,8725,3553,-4065,8781,3898,-3337,8469,3573,-3115,8063,2858,-2555,7661,2344,-1787,7294,2327,-1136,6987,2767,-812,6751,3498,-366,6485,4175,325,6077,4489,959,5511,4384,1376,4854,4042,1650,4166,3628,2069,3504,3298,2611,2885,3100,3249,2339,3100,3886,1796,3100,4525,1254,3100,-5507,1576,-1719,-5749,2244,-1256,-5848,2870,-698,-5838,3477,-110,-5612,4066,454,-5249,4642,935,-4817,5208,1384,-4624,5813,1956,-4828,6451,2492,-5268,7086,2824,-5429,7687,3405,-5014,8057,4055,-4193,8041,4301,-3489,7723,3936,-3259,7328,3233,-2876,6919,2581,-2149,6527,2360,-1421,6196,2648,-949,5940,3295,-726,5723,4081,-184,5424,4672,516,4963,4854,1086,4360,4659,1441,3689,4285,1734,3002,3885,2171,2340,3571,2734,1735,3384,3348,1172,3270,3951,616,3135,-6048,1089,-1271,-6044,1697,-676,-5943,2291,-87,-5709,2878,473,-5339,3451,955,-4959,4023,1440,-4753,4623,2003,-4879,5261,2556,-5281,5894,2922,-5710,6534,3283,-5703,7086,3933,-5159,7369,4527,-4323,7298,4683,-3634,6975,4300,-3343,6588,3620,-3149,6189,2889,-2518,5774,2486,-1753,5416,2591,-1166,5138,3136,-932,4924,3909,-620,4695,4664,3,4354,5139,686,3838,5191,1182,3207,4921,1477,2524,4524,1852,1850,4174,2368,1225,3942,2948,635,3777,3637,134,3759,-6210,528,-647,-5888,1101,-117,-5777,1693,475,-5443,2265,984,-5100,2838,1490,-4912,3439,2055,-4943,4072,2619,-5305,4717,3041,-5813,5346,3277,-6102,5972,3773,-5932,6461,4450,-5294,6668,4975,-4454,6556,5059,-3782,6227,4658,-3478,5841,3979,-3391,5463,3224,-2873,5040,2696,-2118,4650,2624,-1420,4340,3005,-1007,4108,3707,-897,3906,4518,-485,3663,5228,190,3275,5569,830,2706,5504,1242,2050,5175,1538,1366,4783,2057,742,4559,2772,277,4523,3591,100,4597,-6537,130,36,-5930,519,502,-5565,1083,1021,-5308,1665,1562,-5100,2262,2112,-5100,2890,2666,-5310,3539,3168,-5806,4162,3414,-6291,4796,3700,-6442,5395,4284,-6130,5818,4954,-5425,5960,5409,-4588,5816,5432,-3932,5480,5012,-3632,5094,4329,-3624,4734,3562,-3210,4315,2951,-2498,3906,2741,-1750,3563,2961,-1163,3298,3528,-943,3089,4312,-836,2892,5128,-327,2618,5753,367,2189,5967,931,1562,5786,1209,875,5377,1859,326,5270,2677,104,5342,3511,100,5434,-7003,100,748,-6287,166,1182,-5675,538,1650,-5326,1097,2184,-5184,1711,2742,-5333,2360,3270,-5766,2997,3625,-6334,3606,3758,-6722,4243,4164,-6735,4803,4803,-6307,5161,5444,-5555,5248,5831,-4724,5076,5803,-4085,4734,5364,-3800,4347,4672,-3848,4003,3903,-3541,3592,3226,-2879,3173,2903,-2133,2824,3100,-1422,2503,3403,-1041,2276,4129,-1009,2084,4952,-747,1874,5736,-153,1569,6271,533,1103,6329,955,389,6022,1752,100,6080,2584,100,6175,3418,100,6271,-7444,101,1459,-6731,100,1907,-5988,121,2315,-5438,548,2806,-5370,1181,3372,-5738,1825,3784,-6284,2434,3967,-6824,3057,4160,-7111,3685,4655,-6993,4198,5322,-6469,4493,5922,-5686,4533,6245,-4862,4340,6174,-4238,3990,5717,-3975,3601,5014,-4060,3268,4245,-3842,2873,3526,-3247,2439,3100,-2491,2069,3100,-1756,1733,3352,-1221,1471,3959,-1020,1268,4752,-969,1075,5578,-599,843,6320,65,506,6758,813,100,6802,1649,100,6915,2484,100,7008,3318,100,7104], v => v / 5000); const settled = () => { if (rest) return rest; const P = new Float32Array(N * N * 3); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = idx(i, j) * 3, a = .42, x = (i / (N - 1) - .5) * W, z = (j / (N - 1) - .5) * W; P[k] = x * Math.cos(a) - z * Math.sin(a); P[k + 1] = CY + R + .1 + .02 * Math.sin(i * 1.7) * Math.cos(j * 1.3); P[k + 2] = x * Math.sin(a) + z * Math.cos(a); } const o = P.slice(), hold = []; for (let i = C0 - 3; i <= C0 + 3; i++) hold.push(idx(i, C0) * 3); const X = hold.map(k => [P[k], P[k + 2]]); const pin = P => hold.forEach((k, n) => { P[k] = X[n][0]; P[k + 2] = X[n][1]; }); for (let n = 0; n < 300; n++) { step(P, o, pin, true, 9); pin(P); } return rest = P; };
  const L = (() => { const v = [-.48, .7, .62], l = Math.hypot(...v); return v.map(x => x / l); })(), TONES = [.56, .72, .88, 1, 1.16];
  const eye = (w, h) => { const u = Math.min(h / 3.55, w / 3.9); return (x, y, z) => { const s = 7.5 / (7.5 - z); return [w / 2 + x * s * u, h * .915 - (y - z * .16) * s * u, s * u]; }; };
  function sheet(g, P, look, col) {
    const n = N * N, V = new Array(n), Q = new Float32Array(n); for (let k = 0; k < n; k++) V[k] = look(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = idx(Math.max(0, i - 1), j) * 3, b = idx(Math.min(N - 1, i + 1), j) * 3, c = idx(i, Math.max(0, j - 1)) * 3, d = idx(i, Math.min(N - 1, j + 1)) * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[d] - P[c], vy = P[d + 1] - P[c + 1], vz = P[d + 2] - P[c + 2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = (Math.hypot(nx, ny, nz) || 1) * (nz < 0 ? -1 : 1); Q[idx(i, j)] = (nx * L[0] + ny * L[1] + nz * L[2]) / l; }
    const F = []; for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const a = idx(i, j), b = idx(i + 1, j), c = idx(i + 1, j + 1), d = idx(i, j + 1); F.push([P[a * 3 + 2] + P[b * 3 + 2] + P[c * 3 + 2] + P[d * 3 + 2], a, b, c, d]); }
    F.sort((p, q) => p[0] - q[0]); const path = f => { g.moveTo(V[f[1]][0], V[f[1]][1]); for (let k = 2; k < 5; k++) g.lineTo(V[f[k]][0], V[f[k]][1]); g.closePath(); }, T = TONES.map(f => shade(col, f)), tone = q => q < -.05 ? 0 : q < .28 ? 1 : q < .6 ? 2 : q < .9 ? 3 : 4, M = 3;
    g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); F.forEach(path); g.stroke();
    for (const [, a, b, c, d] of F) { const A = V[a], E = V[b], G = V[c], H = V[d], qs = [Q[a], Q[b], Q[c], Q[d]], ts = qs.map(tone), at = (x, y, z) => (A[z] * (1 - x) + E[z] * x) * (1 - y) + (H[z] * (1 - x) + G[z] * x) * y, one = ts.every(t => t === ts[0]), m = one ? 1 : M; for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) { const u = (x + .5) / m, v = (y + .5) / m; g.fillStyle = g.strokeStyle = T[one ? ts[0] : tone((qs[0] * (1 - u) + qs[1] * u) * (1 - v) + (qs[3] * (1 - u) + qs[2] * u) * v)]; g.lineWidth = 1; g.beginPath(); g.moveTo(at(x / m, y / m, 0), at(x / m, y / m, 1)); g.lineTo(at((x + 1) / m, y / m, 0), at((x + 1) / m, y / m, 1)); g.lineTo(at((x + 1) / m, (y + 1) / m, 0), at((x + 1) / m, (y + 1) / m, 1)); g.lineTo(at(x / m, (y + 1) / m, 0), at(x / m, (y + 1) / m, 1)); g.closePath(); g.fill(); g.stroke(); } }
    g.strokeStyle = shade(col, .5); g.lineWidth = 2; for (const e of [k => idx(k, 0), k => idx(k, N - 1), k => idx(0, k), k => idx(N - 1, k)]) for (let k = 0; k < N - 1; k++) { const a = e(k), b = e(k + 1); if (P[a * 3 + 2] + P[b * 3 + 2] > .5) { g.beginPath(); g.moveTo(V[a][0], V[a][1]); g.lineTo(V[b][0], V[b][1]); g.stroke(); } }
  }
  function set(g, w, h, look, col, win, u, time, im, away = 0) {
    g.fillStyle = NIGHT; g.fillRect(0, 0, w, h); const [cx, cy, s] = look(0, CY, 0); if (im && u > 0) { const k = Math.max(w / im.width, h / im.height), W = im.width * k, H = im.height * k; g.globalAlpha = u; g.drawImage(im, (w - W) / 2, (h - H) * .4, W, H); g.globalAlpha = 1; } else if (u > 0) { g.save(); g.translate(cx, cy); g.rotate(time * .00012); g.globalAlpha = u; const q = Math.hypot(w, h); for (let k = 0; k < 14; k++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, q * Math.min(1, u * 1.1), k * Math.PI / 7, (k + .5) * Math.PI / 7); g.fillStyle = k % 2 ? GOLD : '#C7684C'; g.fill(); } g.globalAlpha = 1; g.restore(); }
    if (away >= 1) return; g.save(); g.translate(0, away * h * .5); if (im) g.globalAlpha = 1 - u * .15; const y0 = look(0, 0, -.9)[1]; g.fillStyle = shade(u > 0 && NM[win[0]]?.ph ? '#5E4A30' : '#4A7391', .55); g.fillRect(0, y0, w, h - y0); g.fillStyle = INK; g.fillRect(0, y0 - 2, w, 4); g.fillStyle = 'rgba(23,22,16,.42)'; g.beginPath(); const f = look(0, 0, .1); g.ellipse(f[0], f[1] + s * .06, s * 1.9, s * .24, 0, 0, 7); g.fill();
    const a = look(-.95, .6, .5), b = look(.95, 0, .5), c = look(-.95, .6, -.5), d = look(.95, .6, -.5); g.lineWidth = 4; g.strokeStyle = INK; g.lineJoin = 'round'; g.fillStyle = '#E7DBC3'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(c[0], c[1]); g.lineTo(d[0], d[1]); g.lineTo(b[0], a[1]); g.closePath(); g.fill(); g.stroke(); g.fillStyle = IVORY; g.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.restore();
  }
  class View {
    constructor(c, col, win) { this.c = c; this.col = col; this.win = win; this.state = 'on'; this.u = 0; this.t0 = 0; this.raf = 0; this.awake = 0; this.draw = sharp(c, (g, w, h) => this.paint(g, w, h));
      if (NM[win[0]].ph) near(c, () => pic(NM[win[0]].ph).then(i => { this.im = i; this.draw(); }, () => {}), '700px'); near(c, () => { this.P = settled().slice(); this.o = this.P.slice(); this.ready = true; this.draw(); }, '700px');
      if (!CALM) c.addEventListener('pointermove', e => { if (this.state !== 'on' || !this.P) return; const r = c.getBoundingClientRect(), look = eye(r.width, r.height), x = e.clientX - r.left, y = e.clientY - r.top, dx = cl(e.movementX || 0, -14, 14), dy = cl(e.movementY || 0, -14, 14); for (let k = 0; k < this.P.length; k += 3) { const v = look(this.P[k], this.P[k + 1], this.P[k + 2]), q = Math.hypot(v[0] - x, v[1] - y) / 46; if (q < 1 && this.P[k + 2] > -.1) { this.P[k] += dx * .0011 * (1 - q); this.P[k + 1] -= dy * .0009 * (1 - q); this.P[k + 2] += .012 * (1 - q); } } this.awake = 90; this.wake(); }); }
    wake() { if (!this.raf) this.raf = requestAnimationFrame(x => this.tick(x)); }
    off() { if (this.state !== 'on') return Promise.resolve(); if (!this.P) { this.P = settled().slice(); this.o = this.P.slice(); } if (CALM) { this.state = 'done'; this.u = 1; this.draw(); return Promise.resolve(); } this.state = 'off'; this.n = 0; this.P0 = this.P.slice(); this.wake(); return new Promise(ok => { this.told = ok; }); }
    on() { this.state = 'on'; this.u = 0; this.P = settled().slice(); this.o = this.P.slice(); this.draw(); }
    tick(now) {
      this.raf = 0; const dt = this.last ? cl(now - this.last, 0, 50) : 16; this.last = now; this.acc = Math.min(50, (this.acc || 0) + dt); let go = false;
      while (this.acc >= 16) { this.acc -= 16;
        if (this.state === 'on' && this.awake > 0) { this.awake--; step(this.P, this.o, null, true, 5); go = true; }
        if (this.state === 'off') { const n = ++this.n, s = AR ? -1 : 1; step(this.P, this.o, (P, o) => { for (let j = C0 - 5; j <= C0 + 5; j++) for (let i = C0 - 5; i <= C0 + 5; i++) { const k = idx(i, j) * 3, f = 1 - Math.hypot(i - C0, j - C0) / 6; if (f <= 0) continue; const v = n < 9 ? -.004 : .011 + n * .0021; P[k + 1] += v * f; P[k] += s * (n < 9 ? 0 : .003 + n * .0011) * f; P[k + 2] += n < 9 ? 0 : .010 * f; } if (n > 13) for (let k = 0; k < P.length; k += 3) { P[k + 1] += .0009 * n; P[k] += s * .00042 * n; } }, n < 16, 6); if (n === 22) { this.told?.(); this.told = null; this.t0 = now; } this.u = cl((n - 16) / 16); if (n > 78) { this.state = 'done'; } } }
      this.spin = this.state !== 'on' ? now : 0; this.draw(); if (go || this.state === 'off' || this.awake > 0 || (this.state === 'done' && now - this.t0 < 5200)) this.wake(); else this.last = 0;
    }
    paint(g, w, h) {
      if (!this.ready) return; const look = eye(w, h), t = this.t0 ? Math.max(0, (this.last || this.t0) - this.t0) : 0; const z = this.im && this.state !== 'on' ? CALM ? 1 : cl((t - 1500) / 600) : 0, away = z * z * (3 - 2 * z); set(g, w, h, look, this.col, this.win, this.u, t, this.im, away);
      if (this.state !== 'on') { const v = look(0, CY, 0), q = CALM ? 1 : t / 1000, k = this.win.length, r = v[2] * R * (k > 1 ? .72 : 1), hop = CALM ? 0 : Math.max(0, Math.sin(Math.min(1, q / .42) * Math.PI)) * .16, sq = CALM || q > 1.05 ? 1 : Math.cos(q / 1.05 * Math.PI * 2 * (1 - .25 * q)) || .02; this.win.forEach((i, n) => medal(g, i, mix(v[0] + (n - (k - 1) / 2) * r * 1.75, AR ? w - r * .5 - 16 : r * .5 + 16, away), mix(v[1] - hop * v[2] + (k > 1 ? v[2] * R * .28 : 0), h - r * .5 - 18, away), r * (1 - .5 * away), { sq: Math.abs(sq) < .06 ? .06 : Math.abs(sq) })); }
      if (this.P && this.state !== 'done') sheet(g, this.P, look, this.col);
    }
  }
  return { View, still(g, w, h, col) { const look = eye(w, h); set(g, w, h, look, col, [], 0, 0); sheet(g, settled(), look, col); } };
})();


/* The page's own part. build.py puts the door, the cloth and the medal of the live app.js above it, word for word. */
const root = $('.nq'), stage = $('.nstage'), said = $('.said'), res = $('.res'), send = $('.nsend'), ways = $('.nways'), sent = $('.nsent'), more = $('#more'), buttons = $$('.two button'), door = window.ZQ3S_ANALYTICS;
const url = $('link[rel=canonical]').href, q = $('h1').textContent.trim();
door.aside(true);                                                   // the question about visits waits until this one is answered
NM[''] = { c: GOLD };                                               // the cloth is drawn before anyone, this script too, knows who is under it
const view = new Cloth.View($('canvas'), root.dataset.cloth, ['']);
let data = null, asking = null, state = '';
const load = () => asking = asking || fetch(root.dataset.after).then(r => { if (!r.ok) throw Error('answer ' + r.status); return r.json(); }).then(async d => {
  NM[d.i] = d.n; view.win = [d.i];
  await pic(d.n.logo).then(i => { LOGO[d.i] = i; }, () => {});
  return data = d;
}).catch(e => { asking = null; throw e; });
const early = () => load().catch(() => {});
document.readyState === 'complete' ? early() : addEventListener('load', early);

const track = (n, p) => door.send(n, p); let counted = false;
async function answer(k) {
  if (state) return; state = 'open'; root.dataset.state = 'open'; said.className = 'said'; said.textContent = '';
  buttons.forEach((b, n) => { b.setAttribute('aria-disabled', 'true'); b.setAttribute('aria-pressed', n === k); });
  if (!counted) { counted = true; track('duel_run'); }
  try { if (!data) { view.awake = 600; view.wake(); await load(); } } catch (_) {
    state = ''; root.dataset.state = ''; view.awake = 0; buttons.forEach(b => { b.removeAttribute('aria-disabled'); b.removeAttribute('aria-pressed'); }); said.className = 'said err'; said.textContent = root.dataset.fail; return;
  }
  if (innerWidth < 900) { stage.style.height = stage.offsetHeight + 'px'; stage.style.flex = 'none'; const r = stage.getBoundingClientRect(); if (r.top < 0) scrollTo({ top: 0, behavior: CALM ? 'auto' : 'smooth' }); }
  const photo = data.n.ph ? pic(data.n.ph).then(i => { view.im = i; }, () => {}) : null;       // only now: before the tap it would cost every visitor its weight
  await view.off();
  said.textContent = data.said[k]; res.textContent = data.line; photo && photo.then(() => { if (state && view.im) { view.draw(); $('.nstage .cred').textContent = data.credit; } });
  if (!more.firstChild) {
    more.innerHTML = data.html;
    const next = more.querySelector('[data-turn]');
    if (next) $('[data-again]').before(next);
    wall();
  }
  send.hidden = $('.how1').hidden = more.hidden = false; root.dataset.state = state = 'done'; said.focus({ preventScroll: true }); door.aside(false);
}
buttons.forEach((b, k) => b.addEventListener('click', () => answer(k)));
$('canvas').addEventListener('click', () => { if (!state) { view.awake = 60; view.wake(); } });
$('[data-again]').addEventListener('click', () => {
  state = root.dataset.state = ''; said.textContent = res.textContent = sent.textContent = $('.nstage .cred').textContent = ''; send.hidden = $('.how1').hidden = more.hidden = ways.hidden = true;
  stage.style.flex = stage.style.height = ''; buttons.forEach(b => { b.removeAttribute('aria-disabled'); b.removeAttribute('aria-pressed'); }); view.t0 = 0; view.on(); door.aside(true); scrollTo(0, 0); buttons[0].focus({ preventScroll: true });
});

/* sending: the page's own address, so the preview picture is the page's own too */
const text = q + ' ' + send.dataset.dare, open = u => window.open(u, '_blank', 'noopener'), click = c => track('share_click', { channel: c, part: 'duel' }), gone = () => track('share_card', { part: 'duel' });
$('[data-send]').addEventListener('click', async () => {
  if (navigator.share && matchMedia('(pointer: coarse)').matches) { click('native'); try { await navigator.share({ text, url }); gone(); return; } catch (e) { if (e.name === 'AbortError') return; } }
  ways.hidden = false; $('button', ways).focus();
});
$('[data-to=wa]').addEventListener('click', () => { click('whatsapp'); open('https://wa.me/?text=' + encodeURIComponent(text + '\n' + url)); gone(); });
$('[data-to=x]').addEventListener('click', () => { click('x'); open('https://x.com/intent/post?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url)); gone(); });
$('[data-to=copy]').addEventListener('click', async () => { click('copy'); try { await navigator.clipboard.writeText(url); gone(); sent.textContent = send.dataset.copied; } catch (_) { sent.textContent = send.dataset.nocopy.replace('{url}', url); } });

function wall() {
  const line = $('.nwall .line'), bs = $$('.nwall button');
  bs.forEach(b => b.addEventListener('click', () => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); line.textContent = b.dataset.line; }));
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-ev]'); if (a) a.dataset.ev === 'pdf' ? track('pdf_download', { file: 'full' }) : track('follow_click', { platform: a.dataset.v });
  if (e.target.closest('[data-consent-open]')) $('#consent').scrollIntoView({ block: 'center' });
});
document.documentElement.dataset.ready = '1';
})();
