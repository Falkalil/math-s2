// أدواتُ القياسِ والهندسة (الصفّ الثالث – الجزء الثاني: الفصلان ٨ و٩)
import { AR, parseNum } from './mathkit.js';
import { num, fnq, ch, mcq } from './engine.js';
import { LT } from './kit4.js';

/** مساحةُ مضلّعٍ بصيغةِ الإحداثيّات، ومحيطُه */
export const areaOf = P => Math.abs(P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - u * y; }, 0)) / 2;
export const periOf = P => P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + Math.hypot(u - x, v - y); }, 0);
/** شكلٌ على شبكةِ مربّعات: P رؤوسُ المضلّع بوحداتِ الشبكة */
export const gridPoly = (cols, rows, P, o = {}) => { const s = o.s || 26, W = cols * s + 2, H = rows * s + 2; let g = `<svg viewBox="-1 -1 ${W} ${H}" style="width:${Math.min(W, 300)}px;max-width:100%;display:block;margin:6px auto;direction:ltr">`;
  for (let i = 0; i <= cols; i++) g += `<line x1="${i * s}" y1="0" x2="${i * s}" y2="${rows * s}" stroke="#8fd0f0" stroke-width="1"/>`;
  for (let j = 0; j <= rows; j++) g += `<line x1="0" y1="${j * s}" x2="${cols * s}" y2="${j * s}" stroke="#8fd0f0" stroke-width="1"/>`;
  g += `<rect x="0" y="0" width="${cols * s}" height="${rows * s}" fill="none" stroke="#222" stroke-width="2"/>`;
  if (P) g += `<polygon points="${P.map(([x, y]) => `${x * s},${y * s}`).join(' ')}" fill="${o.fill || '#f8c98a'}" fill-opacity=".85" stroke="#222" stroke-width="2.5"/>`;
  if (o.hole) g += `<polygon points="${o.hole.map(([x, y]) => `${x * s},${y * s}`).join(' ')}" fill="#fff" stroke="#222" stroke-width="2.5"/>`;
  return g + '</svg>'; };
/** مستطيلٌ (أو مربّع) من خلايا */
export const R = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** اللوحةُ الهندسيّة */
export const geo = (cols, rows, P) => { const s = 38, W = (cols - 1) * s + 40, H = (rows - 1) * s + 40; let g = `<svg viewBox="0 0 ${W} ${H}" style="width:${Math.min(W, 260)}px;display:block;margin:6px auto;direction:ltr"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="#3d86d6" stroke="#1d5aa0" stroke-width="3"/>`;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) g += `<circle cx="${20 + i * s}" cy="${20 + j * s}" r="4.5" fill="#9cc8f5" stroke="#1d4f8a"/>`;
  return g + `<polygon points="${P.map(([x, y]) => `${20 + x * s},${20 + y * s}`).join(' ')}" fill="none" stroke="#f2b51c" stroke-width="4" stroke-linejoin="round"/></svg>`; };
/** مضلّعٌ بأطوالِ أضلاعٍ مكتوبة */
export const sides = (P, labels, o = {}) => { const xs = P.map(p => p[0]), ys = P.map(p => p[1]); const mx = Math.min(...xs), my = Math.min(...ys), W = Math.max(...xs) - mx, H = Math.max(...ys) - my, k = o.k || 30, pad = 34; const T = ([x, y]) => [(x - mx) * k + pad, (y - my) * k + pad];
  const cx = xs.reduce((a, b) => a + b) / xs.length, cy = ys.reduce((a, b) => a + b) / ys.length;
  let g = `<svg viewBox="0 0 ${W * k + 2 * pad} ${H * k + 2 * pad}" style="width:${Math.min(W * k + 2 * pad, 300)}px;max-width:100%;display:block;margin:6px auto;direction:ltr"><polygon points="${P.map(p => T(p).join(',')).join(' ')}" fill="${o.fill || '#fff'}" stroke="#7b3fb5" stroke-width="2.5"/>`;
  P.forEach((p, i) => { const q = P[(i + 1) % P.length]; if (!labels[i]) return; let mxp = (p[0] + q[0]) / 2, myp = (p[1] + q[1]) / 2; const dx = mxp - cx, dy = myp - cy, d = Math.hypot(dx, dy) || 1; const [X, Y] = T([mxp + dx / d * 0.55, myp + dy / d * 0.55]); g += `<text x="${X}" y="${Y + 4}" font-size="12" text-anchor="middle" fill="#222">${AR(labels[i])}</text>`; });
  return g + '</svg>'; };
/** مكعّباتٌ متراصّة: H[r][c] ارتفاعُ العمود؛ r = 0 الصفُّ الأماميّ */
export const iso = (H, o = {}) => { const s = o.s || 26, dx = s * 0.5, dy = -s * 0.4; const D = H.length, Wc = Math.max(...H.map(r => r.length)), Z = Math.max(...H.flat());
  const W = Wc * s + D * dx + 6, Ht = Z * s + D * -dy + 6; const X0 = 3, Y0 = Z * s + D * -dy + 3; let g = `<svg viewBox="0 0 ${W} ${Ht}" style="width:${Math.min(W * 1.2, 320)}px;display:block;margin:6px auto;direction:ltr">`;
  const cube = (c, r, z) => { const x = X0 + c * s + r * dx, y = Y0 - (z + 1) * s + r * dy; const f = `${x},${y} ${x + s},${y} ${x + s},${y + s} ${x},${y + s}`; const t = `${x},${y} ${x + dx},${y + dy} ${x + s + dx},${y + dy} ${x + s},${y}`; const rt = `${x + s},${y} ${x + s + dx},${y + dy} ${x + s + dx},${y + s + dy} ${x + s},${y + s}`;
    return `<polygon points="${t}" fill="#fbb36b" stroke="#7a3c00" stroke-width=".8"/><polygon points="${rt}" fill="#e07812" stroke="#7a3c00" stroke-width=".8"/><polygon points="${f}" fill="#f58a1f" stroke="#7a3c00" stroke-width=".8"/>`; };
  for (let r = D - 1; r >= 0; r--) for (let c = 0; c < Wc; c++) for (let z = 0; z < (H[r][c] || 0); z++) g += cube(c, r, z);
  if (o.box) { const [bw, bd, bh] = o.box; const x = X0, y = Y0; const P = (c, r, z) => `${X0 + c * s + r * dx},${Y0 - z * s + r * dy}`; g += `<g fill="none" stroke="#111" stroke-width="1.6"><polygon points="${P(0, 0, 0)} ${P(bw, 0, 0)} ${P(bw, 0, bh)} ${P(0, 0, bh)}"/><polygon points="${P(0, 0, bh)} ${P(0, bd, bh)} ${P(bw, bd, bh)} ${P(bw, 0, bh)}"/><polyline points="${P(bw, 0, 0)} ${P(bw, bd, 0)} ${P(bw, bd, bh)}"/><polyline points="${P(0, bd, bh)} ${P(0, bd, 0)} ${P(bw, bd, 0)}" stroke-dasharray="3 3"/></g>`; }
  return g + '</svg>'; };
export const vol = H => H.flat().reduce((a, b) => a + b, 0);
/** إجابةٌ تقريبيّةٌ مقبولةٌ ضمنَ مدى */
export const apx = (tag, text, v, tol, o = {}) => fnq(tag, text, raw => { const n = parseNum(raw); if (isNaN(n)) return { empty: true }; return { ok: Math.abs(n - v) <= tol }; }, `${AR(v)} تقريبًا`, { skill: o.skill, ...o });
/** الوحدةُ المناسبة */
export const unitQ = (tag, item, opts, v, o = {}) => ch(tag, o.text || `أختارُ الوحدةَ الأنسبَ لقياسِ ${item}:`, opts, v, { skill: o.skill || 'unit', ...o });
export const L4 = ['المِلّمتر', 'السنتمتر', 'المتر', 'الكيلومتر'];
/** رسومُ المجسّمات */
const SV = (w, h, b) => `<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;max-width:100%;display:inline-block;vertical-align:middle;margin:4px">${b}</svg>`;
const ST = 'stroke="#1d5aa0" stroke-width="2" fill="#7fb8ee"';
export const SOL = {
  cube: SV(90, 90, `<polygon points="10,30 30,10 80,10 60,30" ${ST} fill="#a9d0f5"/><polygon points="60,30 80,10 80,60 60,80" ${ST} fill="#5a9be0"/><rect x="10" y="30" width="50" height="50" ${ST}/>`),
  prism: SV(120, 80, `<polygon points="10,30 30,10 110,10 90,30" ${ST} fill="#a9d0f5"/><polygon points="90,30 110,10 110,50 90,70" ${ST} fill="#5a9be0"/><rect x="10" y="30" width="80" height="40" ${ST}/>`),
  cone: SV(80, 90, `<path d="M40,8 L72,72 A32,10 0 0 1 8,72 Z" ${ST}/><ellipse cx="40" cy="72" rx="32" ry="10" fill="none" stroke="#1d5aa0" stroke-width="1.5" stroke-dasharray="4 3"/>`),
  cylinder: SV(80, 100, `<path d="M10,18 L10,82 A30,10 0 0 0 70,82 L70,18" ${ST}/><ellipse cx="40" cy="18" rx="30" ry="10" ${ST} fill="#a9d0f5"/>`),
  sphere: SV(84, 84, `<circle cx="42" cy="42" r="36" ${ST}/><ellipse cx="42" cy="42" rx="36" ry="10" fill="none" stroke="#1d5aa0" stroke-width="1.5" stroke-dasharray="4 3"/>`),
  pyramid: SV(100, 90, `<polygon points="50,6 10,70 60,84" ${ST}/><polygon points="50,6 60,84 92,62" ${ST} fill="#5a9be0"/><polyline points="10,70 42,52 92,62" fill="none" stroke="#1d5aa0" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="50" y1="6" x2="42" y2="52" stroke="#1d5aa0" stroke-width="1.5" stroke-dasharray="4 3"/>`),
};
export const SOLN = { cube: 'مكعّب', prism: 'متوازي مستطيلات', cone: 'مخروط', cylinder: 'أسطوانة', sphere: 'كرة', pyramid: 'هرم رباعيّ' };
/** مضلّعٌ منتظم */
export const REG = (n, o = {}) => { const r = o.r || 38, c = r + 4; const pts = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (o.rot || (n % 2 ? 0 : Math.PI / n)) + i * 2 * Math.PI / n; return `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`; }).join(' '); return SV(2 * c, 2 * c, `<polygon points="${pts}" fill="${o.fill || '#fff'}" stroke="${o.stroke || '#7b3fb5'}" stroke-width="2.5"/>`); };
