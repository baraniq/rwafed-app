// @ts-nocheck
/**
 * شاشة الستيتش 73 «المنشورات»: منشورات إدارة روافد من المستودع العام نفسه الذي تقرأ منه روافد ك
 * (baraniq/rawafed-feed ← admin/posts.json) بالمصادر الثلاثة نفسها، ويُعتمد أعلى rev. قراءة فقط.
 */
const REPO = 'baraniq/rawafed-feed', FILE = 'admin/posts.json', LS = 'rw_admin_posts';
const AR = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
const tm = (p, ms) => Promise.race([p, new Promise((_, n) => setTimeout(() => n(new Error('timeout')), ms))]);
const unb64 = (s) => decodeURIComponent(escape(atob(String(s).replace(/\s/g, ''))));
const get = (u) => fetch(u, { cache: 'no-store' }).then((r) => { if (!r.ok) throw 0; return r; });

export function runPublications() {
  let alive = true, ADM = { rev: 0, posts: [] };
  try { const j = JSON.parse(localStorage.getItem(LS) || 'null'); if (j && j.posts) ADM = j; } catch (e) {}
  const q = (s) => document.querySelector(s);
  const sec = q('section[aria-label="أحدث المنشورات"]'), search = document.getElementById('publications-search');
  const refresh = q('button[aria-label="تحديث قائمة المنشورات"]'), chips = q('[aria-label="تصنيف المنشورات"]');
  if (!sec) return () => {};
  const tpl = sec.querySelector('article').cloneNode(true);
  if (chips) { [...chips.children].slice(1).forEach((c) => c.remove()); }
  const fmt = (ts) => { try { return new Date(ts).toLocaleString('ar-IQ', { year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' }); } catch (e) { return ''; } };
  function draw() {
    const term = (search && search.value || '').trim();
    const L = (ADM.posts || []).slice().sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || (b.ts || 0) - (a.ts || 0)).filter((p) => !term || String(p.t).includes(term));
    sec.innerHTML = '';
    L.forEach((p) => {
      const a = tpl.cloneNode(true), sp = a.querySelectorAll('header span');
      sp[0].textContent = p.pin ? '📌 مثبّت' : 'إدارة روافد'; sp[1].textContent = fmt(p.ts);
      sp[1].classList.remove('tabular-nums');
      const h2 = a.querySelector('h2'); if (h2) h2.remove();
      const body = a.querySelector('p'); body.textContent = p.t; body.classList.add('whitespace-pre-line');
      if (p.img) { const im = document.createElement('img'); im.src = 'https://cdn.jsdelivr.net/gh/' + REPO + '@main/' + p.img; im.alt = ''; im.loading = 'lazy'; im.className = 'w-full rounded-md'; body.after(im); }
      const f = a.querySelector('footer'); if (f) { const sp = f.querySelectorAll('span'); sp[0].textContent = ''; const l = f.querySelector('a'); l.setAttribute('href', '#/s/PdfReader?post=' + p.id); l.firstElementChild.textContent = 'اقرأ والتعليقات'; }
      sec.appendChild(a);
    });
    if (!L.length) sec.innerHTML = '<div class="text-center font-body text-body-md text-dark-on-surface-variant py-gutter-lg">' + (term ? 'لا نتائج.' : 'لا منشورات بعد.') + '</div>';
  }
  async function fetchAll() {
    const t = Date.now();
    const src = [
      get('https://api.github.com/repos/' + REPO + '/contents/' + FILE + '?ref=main&_=' + t).then((r) => r.json()).then((j) => JSON.parse(unb64(j.content))),
      get('https://raw.githubusercontent.com/' + REPO + '/main/' + FILE + '?_=' + t).then((r) => r.json()),
      get('https://cdn.jsdelivr.net/gh/' + REPO + '@main/' + FILE).then((r) => r.json()),
    ].map((p) => tm(p, 12000).then((j) => {
      if (alive && j && Array.isArray(j.posts) && (+j.rev || 0) >= (+ADM.rev || 0)) { ADM = j; try { localStorage.setItem(LS, JSON.stringify(j)); } catch (e) {} draw(); }
      return j;
    }).catch(() => null));
    return (await Promise.all(src)).some((j) => j && Array.isArray(j.posts));
  }
  draw(); fetchAll();
  if (search) search.addEventListener('input', draw);
  if (refresh) refresh.addEventListener('click', fetchAll);
  return () => { alive = false; };
}
