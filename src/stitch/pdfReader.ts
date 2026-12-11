// @ts-nocheck
/**
 * شاشة الستيتش 4 «قراءة المنشور»: المنشور من admin/posts.json (المخزَّن محلياً أو من المستودع)،
 * والتعليقات (أونلاين) في قاعدة Firebase نفسها تحت comments/<معرّف المنشور>.
 */
const DB = 'https://nsem-320eb-default-rtdb.asia-southeast1.firebasedatabase.app';
const REPO = 'baraniq/rawafed-feed', FILE = 'admin/posts.json', LS = 'rw_admin_posts';
const AR = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
const dev = () => { let id = localStorage.getItem('naseem_device_id'); if (!id) { id = 'dev_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10); localStorage.setItem('naseem_device_id', id); } return id; };
const ago = (ts) => { const m = Math.floor((Date.now() - ts) / 60000); if (m < 1) return 'الآن'; if (m < 60) return 'منذ ' + AR(m) + ' دقيقة'; const h = Math.floor(m / 60); if (h < 24) return 'منذ ' + AR(h) + ' ساعة'; return new Date(ts).toLocaleDateString('ar-IQ'); };

export function runPdfReader() {
  let alive = true;
  const q = (s, r = document) => r.querySelector(s);
  const id = new URLSearchParams(location.hash.split('?')[1] || '').get('post') || '';
  const art = q('main article'), sec = q('section[aria-label="التعليقات"]');
  if (!art || !sec) return () => {};
  const [head, quote, bodyBox, actions] = art.children;
  const tplP = bodyBox.querySelector('p').cloneNode(true);
  const get = async () => {
    let A = null; try { A = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) {}
    let p = A && (A.posts || []).find((x) => x.id === id);
    if (!p) { try { const j = await (await fetch('https://raw.githubusercontent.com/' + REPO + '/main/' + FILE + '?_=' + Date.now())).json(); p = (j.posts || []).find((x) => x.id === id); } catch (e) {} }
    return p;
  };
  get().then((p) => {
    if (!alive) return;
    if (!p) { head.innerHTML = '<h1 class="font-headline text-headline-md">المنشور غير موجود</h1>'; quote.remove(); bodyBox.innerHTML = ''; sec.remove(); return; }
    const lines = String(p.t).split('\n'), first = lines.shift().trim(), rest = lines.join('\n').trim();
    head.querySelectorAll('span')[0].textContent = new Date(p.ts).toLocaleString('ar-IQ', { year: 'numeric', month: 'long', day: 'numeric' });
    head.querySelectorAll('span')[1].remove();
    q('h1', head).textContent = first;
    const by = head.lastElementChild; if (by && by.tagName === 'SPAN') by.textContent = 'إدارة روافد';
    quote.remove();
    bodyBox.innerHTML = '';
    if (p.img) { const im = document.createElement('img'); im.src = 'https://cdn.jsdelivr.net/gh/' + REPO + '@main/' + p.img; im.alt = ''; im.className = 'w-full rounded-md'; bodyBox.appendChild(im); }
    const para = tplP.cloneNode(true); para.textContent = rest || first; if (!rest) { q('h1', head).textContent = 'منشور'; } para.classList.add('whitespace-pre-line'); bodyBox.appendChild(para);
    const copy = () => navigator.clipboard && navigator.clipboard.writeText(p.t);
    const share = () => (navigator.share ? navigator.share({ text: p.t }).catch(() => {}) : copy());
    const bs = [...document.querySelectorAll('button[aria-label="نسخ نص المنشور"], button[aria-label="مشاركة المنشور"], main article button')];
    bs.forEach((b) => { const t = (b.getAttribute('aria-label') || '') + b.textContent; if (/نسخ/.test(t)) b.addEventListener('click', copy); else if (/مشاركة/.test(t)) b.addEventListener('click', share); });
  });

  // ===== التعليقات =====
  const list = sec.lastElementChild, title = q('h2', sec), form = q('form', sec), input = document.getElementById('comment-input');
  const tplC = list.children[0].cloneNode(true);
  const status = document.createElement('div'); status.className = 'font-label text-label-sm text-light-secondary'; form.appendChild(status);
  let C = [];
  const draw = () => {
    title.textContent = 'التعليقات (' + AR(C.length) + ')'; list.innerHTML = '';
    C.forEach((c) => { const a = tplC.cloneNode(true), sp = a.querySelectorAll('header span'); sp[0].textContent = c.name; sp[1].textContent = ago(c.ts); a.querySelector('p').textContent = c.text; list.appendChild(a); });
    if (!C.length) list.innerHTML = '<div class="text-center font-body text-body-md text-light-on-surface-variant py-gutter-md">لا تعليقات بعد.</div>';
  };
  const load = () => fetch(DB + '/comments/' + id + '.json').then((r) => (r.ok ? r.json() : null)).then((j) => { if (!alive) return; C = Object.values(j || {}).sort((a, b) => a.ts - b.ts); draw(); }).catch(() => { status.textContent = 'تعذّر الاتصال، التعليقات تحتاج إنترنت'; });
  draw(); load();
  form.addEventListener('submit', (e) => {
    e.preventDefault(); const text = input.value.trim(); if (!text) return;
    const d = dev(), rec = { name: 'مستخدم_' + d.slice(-4), text, ts: Date.now(), device: d };
    status.textContent = 'جارٍ الإرسال…';
    fetch(DB + '/comments/' + id + '.json', { method: 'POST', body: JSON.stringify(rec) }).then((r) => { if (!r.ok) throw 0; input.value = ''; status.textContent = ''; C.push(rec); draw(); }).catch(() => { status.textContent = 'تعذّر إرسال التعليق، تحتاج إنترنت'; });
  });
  return () => { alive = false; };
}
