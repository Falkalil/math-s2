// أدواتُ القسمة (الصفّ الثالث – الجزء الثاني: الفصلان ٦ و٧)
import { AR, rnd } from './mathkit.js';
import { $, num, ch, fld } from './engine.js';
import { LT, T2 } from './kit4.js';
import { arr, groups } from './kitM.js';

export const DV = (a, b) => LT(`${a} ÷ ${b}`);
/** القسمةُ المطوّلة: المقسومُ تحتَ الإشارةِ والمقسومُ عليه على يمينِها كما في الكتاب */
export const LD = (a, b, q = '') => `<span class="mx" dir="ltr" style="display:inline-flex;flex-direction:column;align-items:flex-start;vertical-align:middle;margin:0 4px"><span style="padding:0 6px;min-height:1.1em">${q === '' ? '&nbsp;' : AR(q)}</span><span style="display:inline-flex"><span style="border-top:2px solid #333;border-right:2px solid #333;padding:0 6px">${AR(a)}</span><span style="padding:0 6px">${AR(b)}</span></span></span>`;
const fact = (a, b) => b === 0 ? [] : [`أفكّر: ${LT(`${b} × ${a / b} = ${a}`)} ، إذن ${LT(`${a} ÷ ${b} = ${a / b}`)}`];
/** أجدُ ناتجَ القسمة؛ x.ld لعرضِها بإشارةِ القسمةِ المطوّلة */
export const divQ = (tag, a, b, x = {}) => num(tag, x.text || `أجدُ ناتجَ القسمة: ${x.ld ? LD(a, b) : DV(a, b)}`, a / b, { skill: x.skill || 'div', sol: a === 0 ? ['قسمةُ الصفرِ على أيِّ عددٍ (عدا الصفر) تساوي صفرًا: ' + LT(`0 ÷ ${b} = 0`)] : b === 1 ? ['عندَ قسمةِ أيِّ عددٍ على ١ يكونُ الناتجُ هو العددَ نفسَه: ' + LT(`${a} ÷ 1 = ${a}`)] : a === b ? ['عندَ قسمةِ أيِّ عددٍ (عدا الصفر) على نفسِه يكونُ الناتجُ ١'] : fact(a, b), hints: [`ما العددُ الذي إذا ضربتُه في ${AR(b)} يكونُ الناتجُ ${AR(a)}؟`], ...x });
/** قسمةٌ مع كتابةِ حقيقةِ الضربِ المترابطة */
export const divFQ = (tag, a, b, x = {}) => fld(tag, x.text || `أجدُ ناتجَ القسمة، ثم أكتبُ حقيقةَ الضربِ المترابطةَ معها: ${x.ld ? LD(a, b) : DV(a, b)}`, [[LT(`${a} ÷ ${b} =`), a / b], [LT(`${b} × ■ = ${a}`), a / b]], { skill: x.skill || 'div', sol: [LT(`${a} ÷ ${b} = ${a / b}`), LT(`${b} × ${a / b} = ${a}`)], ...x });
/** الحقائقُ المترابطة */
export const famQ = (tag, a, b, x = {}) => { const c = a * b; const F = (a === b ? [[`${a} × ${a} =`, c], [`${c} ÷ ${a} =`, a]] : [[`${a} × ${b} =`, c], [`${b} × ${a} =`, c], [`${c} ÷ ${a} =`, b], [`${c} ÷ ${b} =`, a]]).map(([l, v]) => [LT(l), v]);
  return fld(tag, x.text || `أكتبُ الحقائقَ المترابطةَ للأعداد: ${AR(a === b ? `${a}، ${c}` : `${a}، ${b}، ${c}`)}`, F, { skill: x.skill || 'fam', sol: F.map(([l, v]) => `${l} ${AR(v)}`), ...x }); };
/** خطُّ الأعدادِ مع قفزاتِ الطرحِ المتكرّرِ من n إلى ٠ بطول b */
export const nlDiv = (n, b, jumps = true) => { const W = 330, x = v => 12 + v * (W - 24) / n; let s = `<svg viewBox="0 0 ${W} 74" style="width:100%;max-width:560px;direction:ltr;display:block;margin:6px auto"><defs><marker id="ahd" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#e8413a"/></marker></defs><line x1="4" y1="50" x2="${W - 4}" y2="50" stroke="#f08a00" stroke-width="2.5"/>`;
  for (let v = 0; v <= n; v++) s += `<line x1="${x(v)}" y1="44" x2="${x(v)}" y2="56" stroke="#2a6fd0" stroke-width="2"/>${n <= 24 || v % 5 === 0 ? `<text x="${x(v)}" y="70" font-size="${n > 16 ? 8 : 10}" text-anchor="middle" fill="#333">${AR(v)}</text>` : ''}`;
  if (jumps) for (let p = n; p - b >= 0; p -= b) s += `<path d="M${x(p)},44 Q${(x(p) + x(p - b)) / 2},${10} ${x(p - b)},44" fill="none" stroke="#e8413a" stroke-width="2" marker-end="url(#ahd)"/>`;
  return s + '</svg>'; };
/** القسمةُ بالطرحِ المتكرّر */
export const repQ = (tag, a, b, x = {}) => num(tag, x.text || `أستعملُ الطرحَ المتكرّرَ لأقسم: ${DV(a, b)}`, a / b, { skill: 'rep', html: x.noLine ? '' : nlDiv(a, b), sol: [Array.from({ length: a / b }, (_, i) => LT(`${a - i * b} − ${b} = ${a - (i + 1) * b}`)).join(' ، '), `طرحتُ ${AR(b)} عددَ ${AR(a / b)} من المرّات، إذن ${LT(`${a} ÷ ${b} = ${a / b}`)}`], ...x });
/** جدولُ القاعدة (المدخلات والمخرجات) */
export const ruleQ = (tag, rule, op, k, rows, x = {}) => { const f = v => op === '÷' ? v / k : v * k, g = v => op === '÷' ? v * k : v / k; const F = []; const R = rows.map(([i, o]) => { if (i === null) { F.push([`المدخلُ الذي مخرجُه ${AR(o)}`, g(o)]); return ['■', AR(o)]; } F.push([`مخرجُ ${AR(i)}`, f(i)]); return [AR(i), '■']; });
  return fld(tag, x.text || `الجبر: أكملُ الجدول (القاعدة: ${rule}):`, F, { skill: 'rule', html: T2(['المدخلات', 'المخرجات'], R), sol: rows.map(([i, o]) => i === null ? `${AR(g(o))} ${op} ${AR(k)} = ${AR(o)}` : `${AR(i)} ${op} ${AR(k)} = ${AR(f(i))}`), ...x }); };
/** أداة: أوزّعُ بالتساوي */
export function shareTool(n0 = 12, g0 = 3) {
  return el => { el.innerHTML = `<div class="row c">العدد: <input class="ans" data-kp="num" inputmode="none" style="width:70px" value="${AR(n0)}"> عددُ المجموعات: <input class="ans" data-kp="num" inputmode="none" style="width:70px" value="${AR(g0)}"> <button class="btn sm">وزّعْ</button></div><div class="dout"></div>`;
    const [ni, gi] = el.querySelectorAll('input'); const toN = s => parseInt(String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)), 10);
    const show = () => { const n = Math.min(100, Math.max(0, toN(ni.value) || 0)), g = Math.min(10, Math.max(1, toN(gi.value) || 1)); const q = Math.floor(n / g), r = n % g;
      $('.dout', el).innerHTML = groups(g, Math.min(q, 30), '🟡') + `<div class="keybox">${LT(`${n} ÷ ${g} = ${q}`)}${r ? ` ويبقى ${AR(r)} (لا يمكنُ التوزيعُ بالتساوي)` : ` ، لأنّ ${LT(`${g} × ${q} = ${n}`)}`}</div>`; };
    $('button', el).onclick = show; show(); }; }
export { arr, groups };
