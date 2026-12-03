// أدواتُ عرضِ البيانات: لوحةُ الإشارات، التمثيلُ بالرموز، التمثيلُ بالأعمدة (الصفّ الثالث – الفصل ١٠)
import { AR } from './mathkit.js';
import { T2 } from './kit4.js';

/** إشاراتُ العدّ: حزمٌ خماسيّة */
export const tally = n => { const b = Math.floor(n / 5), r = n % 5; return `<span style="font-family:monospace;letter-spacing:1px;direction:ltr;unicode-bidi:isolate;font-weight:700">${'<s>||||</s> '.repeat(b)}${'|'.repeat(r)}</span>`; };
export const tallyT = (title, head, rows, withNum = false) => T2([head, 'الإشارات', ...(withNum ? ['العدد'] : [])], rows.map(([l, n]) => [l, tally(n), ...(withNum ? [AR(n)] : [])])).replace('<table', `<table title="${title}"`);
/** التمثيلُ بالرموز: rows = [[الاسم، عددُ الرموز (يقبلُ النصف)]] */
export const picto = (title, rows, icon, key) => { const one = i => `<span style="display:inline-block;width:26px;text-align:center">${icon}</span>`, half = `<span style="display:inline-block;width:13px;overflow:hidden;vertical-align:bottom">${icon}</span>`;
  return `<div class="picto" style="max-width:420px;margin:6px auto;border:2px solid #e08a1e;border-radius:10px;overflow:hidden;background:#fff"><div style="background:#f39a2b;color:#fff;font-weight:800;text-align:center;padding:4px">${title}</div>${rows.map(([l, n]) => `<div style="display:flex;border-top:1px solid #f1c48a;align-items:center"><b style="min-width:110px;padding:4px 8px;border-inline-end:1px solid #f1c48a">${l}</b><span style="padding:3px 6px;font-size:20px;line-height:1.3">${one().repeat(Math.floor(n))}${n % 1 ? half : ''}</span></div>`).join('')}<div style="border-top:1px solid #f1c48a;padding:4px 8px;font-size:.9em">المفتاح: ${icon} = ${key}</div></div>`; };
/** التمثيلُ بالأعمدة: data = [[الاسم، القيمة]] */
export const barChart = (title, data, o = {}) => { const max = o.max || Math.max(...data.map(d => d[1])), step = o.step || (max <= 12 ? 2 : 5), top = Math.ceil(max / step) * step, H = o.h ? 0 : 1;
  const W = 320, Ht = 220, L = 46, B = 52, T = 30, pw = W - L - 10, ph = Ht - B - T; let s = `<svg viewBox="0 0 ${W} ${Ht}" style="width:100%;max-width:${W + 40}px;display:block;margin:6px auto;direction:ltr;background:#eef6ff;border-radius:10px"><text x="${W / 2}" y="18" text-anchor="middle" font-size="13" font-weight="700">${title}</text>`;
  if (!o.horiz) { for (let v = 0; v <= top; v += step) { const y = T + ph - v / top * ph; s += `<line x1="${L}" y1="${y}" x2="${L + pw}" y2="${y}" stroke="#bcd" stroke-width="1"/>${o.noScale ? '' : `<text x="${L - 6}" y="${y + 4}" text-anchor="end" font-size="10">${AR(v)}</text>`}`; }
    const bw = pw / data.length; data.forEach(([l, v], i) => { const h = v / top * ph, x = L + i * bw + bw * .2; s += `<rect x="${x}" y="${T + ph - h}" width="${bw * .6}" height="${h}" fill="${o.colors ? o.colors[i] : '#4a9be0'}" stroke="#235" stroke-width=".8"/><text x="${x + bw * .3}" y="${T + ph + 14}" text-anchor="middle" font-size="10">${l}</text>`; });
    s += `<line x1="${L}" y1="${T}" x2="${L}" y2="${T + ph}" stroke="#222" stroke-width="1.5"/><line x1="${L}" y1="${T + ph}" x2="${L + pw}" y2="${T + ph}" stroke="#222" stroke-width="1.5"/>`;
    if (o.xl) s += `<text x="${L + pw / 2}" y="${Ht - 12}" text-anchor="middle" font-size="11" font-weight="700">${o.xl}</text>`; if (o.yl) s += `<text x="12" y="${T + ph / 2}" font-size="11" font-weight="700" transform="rotate(-90 12 ${T + ph / 2})" text-anchor="middle">${o.yl}</text>`; }
  else { const L2 = 80, pw2 = W - L2 - 14; for (let v = 0; v <= top; v += step) { const x = L2 + v / top * pw2; s += `<line x1="${x}" y1="${T}" x2="${x}" y2="${T + ph}" stroke="#bcd"/><text x="${x}" y="${T + ph + 14}" text-anchor="middle" font-size="10">${AR(v)}</text>`; }
    const bh = ph / data.length; data.forEach(([l, v], i) => { const y = T + i * bh + bh * .2; s += `<rect x="${L2}" y="${y}" width="${v / top * pw2}" height="${bh * .6}" fill="${o.colors ? o.colors[i] : '#8e5cc8'}" stroke="#235" stroke-width=".8"/><text x="${L2 - 6}" y="${y + bh * .4}" text-anchor="end" font-size="10">${l}</text>`; });
    s += `<line x1="${L2}" y1="${T}" x2="${L2}" y2="${T + ph}" stroke="#222" stroke-width="1.5"/><line x1="${L2}" y1="${T + ph}" x2="${L2 + pw2}" y2="${T + ph}" stroke="#222" stroke-width="1.5"/>`; if (o.xl) s += `<text x="${L2 + pw2 / 2}" y="${Ht - 14}" text-anchor="middle" font-size="11" font-weight="700">${o.xl}</text>`; }
  return s + '</svg>'; };
/** القرصُ ذو المؤشّر: parts = [[اللون، عددُ القطاعات]] */
export const spinner = (parts, o = {}) => { const n = parts.reduce((a, p) => a + p[1], 0), r = 60, c = 66; let a0 = -Math.PI / 2, s = `<svg viewBox="0 0 132 132" width="${o.size || 130}" style="display:block;margin:6px auto">`;
  const C = { 'أحمر': '#e23b3b', 'أزرق': '#5b8fd8', 'أخضر': '#2eaa55', 'أصفر': '#f2cc2b', 'برتقاليّ': '#f08a2b' };
  parts.forEach(([col, k]) => { for (let i = 0; i < k; i++) { const a1 = a0 + 2 * Math.PI / n; s += `<path d="M${c},${c} L${c + r * Math.cos(a0)},${c + r * Math.sin(a0)} A${r},${r} 0 0 1 ${c + r * Math.cos(a1)},${c + r * Math.sin(a1)} Z" fill="${C[col] || col}" stroke="#222" stroke-width="1.2"/>`; a0 = a1; } });
  return s + `<line x1="${c}" y1="${c}" x2="${c - 30}" y2="${c + 10}" stroke="#e7a000" stroke-width="3"/><circle cx="${c}" cy="${c}" r="4" fill="#333"/></svg>`; };
export const PROB = ['أكيد', 'أكثرُ احتمالًا', 'أقلُّ احتمالًا', 'مستحيل'];
