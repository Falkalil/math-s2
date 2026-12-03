// أدواتُ الجزء الثاني للصفوف ٤–٦: القسمةُ مع باقٍ، والكسور، والكسورُ العشريّة، والهندسة، والقياس
import { AR, fmt, rnd, pick, shuf, parseNum } from './mathkit.js';
import { fr, mixed, gcd, lcm, parseFrac } from './algebra.js';
import { num, ch, mcq, fld, frq, fnq, open, tbl } from './engine.js';
import { LT, T2, KB, tf, FOUR } from './kit4.js';
export { LT, T2, KB, tf, FOUR, gcd, lcm };

/* ═════ الكسور ═════ */
/** عرضُ «٣/٤» أو «٢ ١/٣» أو عددٍ أو عبارةٍ فيها كسور: «3/4 + 1/4 = 1» */
export const F = s => { s = String(s).trim(); let m = s.match(/^(\d+)\s+(\d+)\/(\d+)$/); if (m) return mixed(+m[1], +m[2], +m[3]); m = s.match(/^(\d+)\/(\d+)$/); if (m) return fr(+m[1], +m[2]); return AR(s); };
export const FX = s => `<span class="mx" dir="ltr" style="direction:ltr;display:inline-flex;align-items:center;gap:.25em;flex-wrap:wrap;vertical-align:middle">${String(s).split(/\s+(?=[-+×÷=<>−]|\S)/).join(' ').replace(/(\d+ \d+\/\d+|\d+\/\d+|[^\s]+)/g, t => /\//.test(t) || /^\d+ \d+\/\d+$/.test(t) ? F(t) : AR(t.replace(/</g, '&lt;').replace(/>/g, '&gt;')))}</span>`;
/** عنوانٌ نصّيٌّ مختصر (للقائمة المطويّة): الكسورُ a/b والأعدادُ الكسريّة «w و a/b» */
export const TT = s => AR(String(s).replace(/(\d+) (\d+)\/(\d+)/g, '$1 و$2/$3'));
/** قيمةُ كسرٍ نصّيّ */
export const fv = s => parseFrac(String(s)).v;
/** أبسطُ صورة: n/d ← نصّ */
export const simp = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; };
/** عددٌ كسريٌّ من كسرٍ غيرِ فعليّ (بأبسطِ صورة) */
export const mix = (n, d) => { const g = gcd(n, d); n /= g; d /= g; const w = Math.floor(n / d), r = n % d; return r ? (w ? `${w} ${r}/${d}` : `${r}/${d}`) : String(w); };
/** سؤالُ كسر: الإجابةُ نصٌّ مثل '3/4' أو '1 1/2' */
export const fq = (tag, text, v, o = {}) => frq(tag, text, v, { simplest: o.simplest ?? true, ...o });
/** شريطُ كسور: d أجزاء، n مظلّلة */
export const bar = (n, d, o = {}) => { const W = o.w || 240, h = o.h || 34, c = o.c || '#5aa0e0'; let g = ''; for (let i = 0; i < d; i++) g += `<rect x="${W - (i + 1) * W / d}" y="1" width="${W / d}" height="${h}" fill="${i < n ? c : '#fff'}" stroke="#333" stroke-width="1.5"/>`; return `<svg viewBox="-1 0 ${W + 2} ${h + 2}" style="width:${W}px;max-width:100%;display:block;margin:6px auto">${g}</svg>`; };
/** دائرةٌ مقسّمة: d أجزاء، n مظلّلة */
export const pie = (n, d, o = {}) => { const r = 44, c = 48, col = o.c || '#f0a030'; let g = ''; for (let i = 0; i < d; i++) { const a0 = -Math.PI / 2 + i * 2 * Math.PI / d, a1 = a0 + 2 * Math.PI / d; const p = (a) => `${(c + r * Math.cos(a)).toFixed(2)},${(c + r * Math.sin(a)).toFixed(2)}`; g += d === 1 ? `<circle cx="${c}" cy="${c}" r="${r}" fill="${n ? col : '#fff'}" stroke="#333" stroke-width="1.5"/>` : `<path d="M${c},${c} L${p(a0)} A${r},${r} 0 ${d === 2 ? 0 : 0},1 ${p(a1)} Z" fill="${i < n ? col : '#fff'}" stroke="#333" stroke-width="1.5"/>`; } return `<svg viewBox="0 0 96 96" style="width:${o.w || 110}px;display:inline-block;margin:4px">${g}</svg>`; };
/** عدّةُ دوائر لعددٍ كسريّ: w كاملة + n/d */
export const pies = (w, n, d) => `<div style="text-align:center">${Array.from({ length: w }, () => pie(d, d, { w: 80 })).join('')}${n ? pie(n, d, { w: 80 }) : ''}</div>`;
/** مجموعةُ أشياء: n من t ملوّنة */
export const set = (n, t, a = '🔴', b = '⚪') => `<div style="text-align:center;font-size:26px;letter-spacing:4px">${a.repeat(n)}${b.repeat(t - n)}</div>`;
/** خطُّ أعدادٍ للكسور من lo إلى hi بأجزاءٍ مقامُها d، ونقاط [[قيمةٌ نصّيّة، تسمية]] */
export const nlF = (lo, hi, d, pts = [], o = {}) => { const W = 560, N = (hi - lo) * d, x = k => 24 + k * (W - 48) / N; let g = `<line x1="8" y1="40" x2="${W - 8}" y2="40" stroke="#333" stroke-width="2"/><path d="M8 40 l8 -5 v10z M${W - 8} 40 l-8 -5 v10z" fill="#333"/>`;
  for (let k = 0; k <= N; k++) { const v = lo + k / d, whole = k % d === 0; g += `<line x1="${x(k)}" y1="${whole ? 31 : 34}" x2="${x(k)}" y2="${whole ? 49 : 46}" stroke="#333" stroke-width="${whole ? 2 : 1}"/>`; if (whole) g += `<text x="${x(k)}" y="68" text-anchor="middle" font-size="14" font-weight="700">${AR(v)}</text>`; else if (o.labels) g += `<text x="${x(k)}" y="64" text-anchor="middle" font-size="10">${AR(o.mixed ? mixLbl(lo * d + k, d) : `${lo * d + k}/${d}`)}</text>`; }
  pts.forEach(([v, t, c = '#c8102e']) => { const k = (fv(v) - lo) * d; g += `<circle cx="${x(k)}" cy="40" r="6" fill="${c}"/><text x="${x(k)}" y="20" text-anchor="middle" font-size="14" font-weight="800" fill="${c}">${t}</text>`; });
  return `<svg viewBox="0 0 ${W} 76" style="width:100%;max-width:${W}px;display:block;margin:6px auto;direction:ltr">${g}</svg>`; };
const mixLbl = (n, d) => { const w = Math.floor(n / d), r = n % d; return w ? `${w} ${r}/${d}` : `${r}/${d}`; };

/* ═════ القسمةُ مع باقٍ ═════ */
/** القسمةُ المطوّلةُ كما في الكتاب: الناتجُ فوق، والمقسومُ تحتَ الإشارةِ، والمقسومُ عليه على يسارها */
export const LD = (a, b, q = '') => `<span class="mx" dir="ltr" style="direction:ltr;display:inline-flex;flex-direction:column;align-items:flex-end;vertical-align:middle;margin:0 4px"><span style="padding:0 6px;min-height:1.1em">${q === '' ? '&nbsp;' : AR(q)}</span><span style="display:inline-flex;direction:ltr"><span style="padding:0 6px">${AR(b)}</span><span style="border-top:2px solid #333;border-left:2px solid #333;padding:0 6px">${AR(a)}</span></span></span>`;
/** خطواتُ القسمةِ المطوّلة (أقسم، أضرب، أطرح، أقارن، أُنزل) */
export function ldSteps(a, b) { const D = String(a); let r = 0, q = '', out = []; for (let i = 0; i < D.length; i++) { const cur = r * 10 + +D[i]; const k = Math.floor(cur / b); if (q !== '' || k > 0 || i === D.length - 1) q += k; if (q !== '' || k > 0) out.push(`${AR(cur)} ÷ ${AR(b)} ← ${AR(k)} ؛ ${AR(k)} × ${AR(b)} = ${AR(k * b)} ؛ ${AR(cur)} − ${AR(k * b)} = ${AR(cur - k * b)}`); r = cur - k * b; } return out.map(s => `<span class="mx" dir="ltr">${s}</span>`); }
/** أقسم (مع باقٍ أو دونه) */
export const divR = (tag, a, b, o = {}) => { const q = Math.floor(a / b), r = a % b; const sol = [...(o.noSteps ? [] : ldSteps(a, b)), r ? `${LT(`${a} ÷ ${b} = ${q}`)} والباقي ${AR(r)}` : LT(`${a} ÷ ${b} = ${q}`), `التحقّق: ${LT(`${q} × ${b}${r ? ` + ${r}` : ''} = ${a}`)}`];
  const text = o.text || `أقسم: ${o.ld === false ? LT(`${a} ÷ ${b}`) : LD(a, b)}`;
  return r || o.withR ? fld(tag, text, [['ناتجُ القسمة', q], ['الباقي', r]], { skill: o.skill || 'divr', sol, title: o.text ? undefined : `أقسم: ${AR(a)} ÷ ${AR(b)}`, ...o }) : num(tag, text, q, { skill: o.skill || 'divr', sol, title: o.text ? undefined : `أقسم: ${AR(a)} ÷ ${AR(b)}`, ...o }); };

/* ═════ الكسورُ العشريّة ═════ */
/** عددٌ عشريٌّ بفاصلةٍ عربيّة */
export const D = x => AR(String(x));
export const r6 = x => Math.round(x * 1e6) / 1e6;

/* ═════ الهندسة ═════ */
/** زاويةٌ قياسُها deg (بالدرجات) */
export const ang = (deg, o = {}) => { const L = 70, a = -deg * Math.PI / 180, c = [16, 84]; const p = [c[0] + L * Math.cos(a), c[1] + L * Math.sin(a)]; const r = 18, q = [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
  return `<svg viewBox="0 0 ${o.w || 100} 96" style="width:${o.px || 120}px;display:inline-block;margin:4px;direction:ltr"><line x1="${c[0]}" y1="${c[1]}" x2="${c[0] + L}" y2="${c[1]}" stroke="#333" stroke-width="2.5"/><line x1="${c[0]}" y1="${c[1]}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="#333" stroke-width="2.5"/>${deg === 90 ? `<path d="M${c[0] + 12},${c[1]} V${c[1] - 12} H${c[0]}" fill="none" stroke="#c8102e" stroke-width="2"/>` : `<path d="M${c[0] + r},${c[1]} A${r},${r} 0 ${deg > 180 ? 1 : 0},0 ${q[0].toFixed(1)},${q[1].toFixed(1)}" fill="none" stroke="#c8102e" stroke-width="2"/>`}${o.label ? `<text x="${c[0] + 26}" y="${c[1] - 6}" font-size="12" fill="#c8102e">${o.label}</text>` : ''}</svg>`; };
/** مضلّعٌ بنقاط ورؤوسٍ وأطوالٍ اختياريّة */
export const poly = (P, o = {}) => { const xs = P.map(p => p[0]), ys = P.map(p => p[1]); const mx = Math.min(...xs), my = Math.min(...ys), k = o.k || 24, pad = 30; const W = (Math.max(...xs) - mx) * k + 2 * pad, H = (Math.max(...ys) - my) * k + 2 * pad; const T = ([x, y]) => [pad + (x - mx) * k, pad + (y - my) * k];
  let g = `<polygon points="${P.map(p => T(p).join(',')).join(' ')}" fill="${o.fill || '#dff0ff'}" stroke="#1a5fa0" stroke-width="2.5"/>`;
  (o.labels || []).forEach((t, i) => { if (!t) return; const [x1, y1] = T(P[i]), [x2, y2] = T(P[(i + 1) % P.length]); const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2; const gx = P.reduce((s, p) => s + T(p)[0], 0) / P.length, gy = P.reduce((s, p) => s + T(p)[1], 0) / P.length; const dx = cx - gx, dy = cy - gy, n = Math.hypot(dx, dy) || 1; g += `<text x="${(cx + dx / n * 16).toFixed(1)}" y="${(cy + dy / n * 16 + 5).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700">${AR(t)}</text>`; });
  return `<svg viewBox="0 0 ${W} ${H}" style="width:${Math.min(W, o.max || 280)}px;max-width:100%;display:block;margin:6px auto;direction:ltr">${g}</svg>`; };
/** مستوى إحداثيٌّ (الربعُ الأوّل) ونقاط [[x,y,تسمية]] وقطعٌ اختياريّة */
export const cgrid = (n, pts = [], o = {}) => { const s = o.s || 26, W = n * s + 50, x = v => 30 + v * s, y = v => n * s + 10 - v * s; let g = '';
  for (let i = 0; i <= n; i++) g += `<line x1="${x(i)}" y1="${y(0)}" x2="${x(i)}" y2="${y(n)}" stroke="#cfd8e3"/><line x1="${x(0)}" y1="${y(i)}" x2="${x(n)}" y2="${y(i)}" stroke="#cfd8e3"/><text x="${x(i)}" y="${y(0) + 16}" font-size="11" text-anchor="middle">${AR(i)}</text>${i ? `<text x="${x(0) - 8}" y="${y(i) + 4}" font-size="11" text-anchor="end">${AR(i)}</text>` : ''}`;
  g += `<line x1="${x(0)}" y1="${y(0)}" x2="${x(n) + 8}" y2="${y(0)}" stroke="#333" stroke-width="2"/><line x1="${x(0)}" y1="${y(0)}" x2="${x(0)}" y2="${y(n) - 8}" stroke="#333" stroke-width="2"/>`;
  (o.polys || []).forEach(([P, c = '#1a7ac0']) => g += `<polygon points="${P.map(([a, b]) => `${x(a)},${y(b)}`).join(' ')}" fill="${c}33" stroke="${c}" stroke-width="2"/>`);
  (o.lines || []).forEach(([P, c = '#1a7ac0']) => g += `<polyline points="${P.map(([a, b]) => `${x(a)},${y(b)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2"/>`);
  pts.forEach(([a, b, t, c = '#c8102e']) => g += `<circle cx="${x(a)}" cy="${y(b)}" r="4.5" fill="${c}"/>${t ? `<text x="${x(a) + 7}" y="${y(b) - 7}" font-size="13" font-weight="800" fill="${c}">${t}</text>` : ''}`);
  return `<svg viewBox="0 0 ${W} ${n * s + 34}" style="width:${Math.min(W, 320)}px;max-width:100%;display:block;margin:6px auto;direction:ltr">${g}</svg>`; };
/** صحٌّ/خطأ مرتّبٌ من قائمة: اختيارٌ من متعدّد حيث الإجابةُ نصّ */
export const pickQ = (tag, text, opts, right, o = {}) => { const sh = o.keep ? opts : shuf(opts); return ch(tag, text, sh, sh.indexOf(opts[right]), o); };
export { num, ch, mcq, fld, frq, fnq, open, tbl, AR, fmt, rnd, pick, shuf, fr, mixed, parseNum };
