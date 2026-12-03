// أدواتُ الكسورِ المشتركةُ لفصولِ الصفِّ السادس (تُنسخُ إلى lessons/js/fr6.js)
import { AR, num, fq, F, FX, TT, LT, gcd } from './kitF.js';
export const D = x => AR(String(x));
/** تحليلُ نصٍّ: '٣' أو '2/3' أو '2 1/3' → {n,d} */
export const P = s => { s = String(s).trim(); let m = s.match(/^(\d+) (\d+)\/(\d+)$/); if (m) return { n: +m[1] * +m[3] + +m[2], d: +m[3] }; m = s.match(/^(\d+)\/(\d+)$/); if (m) return { n: +m[1], d: +m[2] }; return { n: +s, d: 1 }; };
export const S = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(Math.abs(n), d) || 1; n /= g; d /= g; const w = Math.floor(n / d), r = n - w * d; return r === 0 ? String(w) : w ? `${w} ${r}/${d}` : `${r}/${d}`; };
export const imp = s => { const p = P(s); return p.d === 1 ? String(p.n) : `${p.n}/${p.d}`; };
const lcm = (a, b) => a / gcd(a, b) * b;
export const calc = (a, op, b) => { const A = P(a), B = P(b); if (op === '+' || op === '-') { const m = lcm(A.d, B.d); return { n: op === '+' ? A.n * m / A.d + B.n * m / B.d : A.n * m / A.d - B.n * m / B.d, d: m }; } if (op === '×') return { n: A.n * B.n, d: A.d * B.d }; return { n: A.n * B.d, d: A.d * B.n }; };
const OPN = { '+': 'الجمع', '-': 'الطرح', '×': 'الضرب', '÷': 'القسمة' };
/** مسألةُ عمليّةٍ على كسرينِ أو عددينِ كسريّين؛ الناتجُ في أبسطِ صورة */
export const opQ = (t, a, op, b, o = {}) => { const r = calc(a, op, b), ans = S(r.n, r.d), A = P(a), B = P(b), so = op === '-' ? '−' : op;
  const sol = [];
  if (op === '+' || op === '-') { const m = lcm(A.d, B.d); if (/ /.test(a) || / /.test(b)) sol.push(`أكتبُ العددينِ على صورةِ كسرينِ غيرِ فعليّين: ${FX(`${imp(a)} ${so} ${imp(b)}`)}`); if (A.d !== B.d) sol.push(`المقامُ المشتركُ الأصغر ${D(m)}: ${FX(`${A.n * m / A.d}/${m} ${so} ${B.n * m / B.d}/${m} = ${r.n}/${m}`)}`); else sol.push(FX(`${A.n}/${m} ${so} ${B.n}/${m} = ${r.n}/${m}`)); }
  else if (op === '×') { if (/ /.test(a) || / /.test(b) || A.d === 1 || B.d === 1) sol.push(`أكتبُ كلًّا منهما على صورةِ كسر: ${FX(`${imp(a)} × ${imp(b)}`)}`); sol.push(`أضربُ البسطينِ وأضربُ المقامين: ${FX(`${A.n * B.n}/${A.d * B.d}`)}`); }
  else { sol.push(`أضربُ في مقلوبِ المقسومِ عليه: ${FX(`${imp(a)} × ${B.d}/${B.n}`)} = ${FX(`${r.n}/${r.d}`)}`); }
  if (ans !== `${r.n}/${r.d}`) sol.push(`في أبسطِ صورة: ${F(ans)}`);
  return fq(AR(t), o.text || `أوجدُ ناتجَ ${OPN[op]}، وأكتبُه في أبسطِ صورة: ${FX(`${a} ${so} ${b}`)}`, ans, { title: o.text ? undefined : TT(`${a} ${so} ${b}`), sol, ...o }); };
export const nh = s => Math.round(2 * (P(s).n / P(s).d)) / 2;
export const halfS = x => { const w = Math.floor(x); return x === w ? String(w) : w ? `${w} 1/2` : '1/2'; };
