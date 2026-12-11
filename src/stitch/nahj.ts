// @ts-nocheck
/** نهج البلاغة منقول حرفيًا من روافد ك (/data/nahj/nahj.json) بصيغة بيانات سكربت شاشة الستيتش 44 */
const AR = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
export const plain = (s) => String(s || '').replace(/[ً-ْٰـ‌]/g, '');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/** فقرة بطريقة روافد ك (nahj para): غير المشكول كلام الشريف الرضي بخط أخفّ، و(رقم) شرح يُفتح بالنقر */
const para = (s) => '<p' + (/[ً-ْ]/.test(s) ? '' : ' class="pl"') + '>' + esc(s).replace(/\s*\((\d+)\)/g, (_, n) => '<sup data-g="' + n + '">' + AR(n) + '</sup>') + '</p>';
let GL = null;
const gloss = (n) => (GL || (GL = fetch('/data/nahj/gloss.json').then((r) => r.json()).catch(() => ({}))) ).then((j) => j[n]);
/** يستبدل عنصر النص (p) بـ div بأصنافه نفسها ليحمل الفقرات، ويربط فتح الشرح */
export function nahjBody(p) {
  const d = document.createElement('div'); d.id = p.id; d.className = p.className; p.replaceWith(d);
  d.addEventListener('click', (e) => { const s = e.target.closest('sup[data-g]'); if (!s) return; const nx = s.nextElementSibling; if (nx && nx.classList.contains('gl')) { nx.remove(); return; }
    gloss(s.dataset.g).then((t) => { if (!t) return; const g = document.createElement('span'); g.className = 'gl'; g.textContent = t; s.after(g); }); });
  return d;
}
const KEY_SAVED = 'rawafed_nahj_saved', KEY_LAST = 'rawafed_nahj_last';
let P = null;

export function loadNahj() {
  return P || (P = fetch('/data/nahj/nahj.json').then((r) => r.json()).then((n) => {
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(KEY_SAVED) || '[]'); } catch (e) {}
    const mk = (arr, tab, word, unit) => ({
      countLabel: AR(arr.length) + ' ' + unit,
      items: arr.map((x) => {
        const full = [x.h, x.t].filter(Boolean).join(' — ') + (x.h || x.t ? '\n\n' : '') + x.p.join('\n\n');
        const key = tab + ':' + x.n;
        const html = (x.h || x.t ? '<p class="pl">' + esc([x.h, x.t].filter(Boolean).join(' — ')) + '</p>' : '') + x.p.map(para).join('');
        return { key, html, num: x.n, title: word + ' ' + AR(x.n), excerpt: x.t || x.p[0] || '', full, plain: plain(full), saved: saved.includes(key) };
      }),
    });
    return { khutab: mk(n.kh, 'khutab', 'الخطبة', 'خطبة'), kutub: mk(n.ku, 'kutub', 'الكتاب', 'كتاباً'), hikam: mk(n.hk, 'hikam', 'الحكمة', 'حكمة') };
  }));
}
const all = (D) => [].concat(D.khutab.items, D.kutub.items, D.hikam.items);
export function nahjSave(D) {
  try { localStorage.setItem(KEY_SAVED, JSON.stringify(all(D).filter((i) => i.saved).map((i) => i.key))); } catch (e) {}
}
export function nahjSetLast(item) { try { localStorage.setItem(KEY_LAST, item.key); } catch (e) {} }
export function nahjLast(D) {
  let k = null;
  try { k = localStorage.getItem(KEY_LAST); } catch (e) {}
  return all(D).find((i) => i.key === k) || null;
}
