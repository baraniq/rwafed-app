// @ts-nocheck
/**
 * شاشة الستيتش 3 «إرسال منشور جديد»: النشر إلى مستودع baraniq/rawafed-feed (admin/posts.json) بمفتاح GitHub
 * للمشرف وحده، بخطوات روافد ك نفسها (قراءة الملف، إضافة المنشور، PUT مع إعادة المحاولة عند التعارض).
 */
const REPO = 'baraniq/rawafed-feed', FILE = 'admin/posts.json', LS = 'rw_admin_posts', TK = 'rw_admin_tok', DRAFT = 'rw_admin_draft';
const b64 = (s) => btoa(unescape(encodeURIComponent(s)));
const unb64 = (s) => decodeURIComponent(escape(atob(String(s).replace(/\s/g, ''))));
const AR = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
const H = (k) => ({ Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + k, 'Content-Type': 'application/json' });

export function runAdminPublish() {
  const $ = (id) => document.getElementById(id);
  const key = $('admin-publish-key'), form = $('post-body') && $('post-body').closest('form');
  if (!key || !form) return () => {};
  key.defaultValue = ''; key.value = localStorage.getItem(TK) || '';
  const title = $('post-title'), body = $('post-body');
  title.value = ''; body.value = '';
  try { const d = JSON.parse(localStorage.getItem(DRAFT) || 'null'); if (d) { title.value = d.title || ''; body.value = d.body || ''; } } catch (e) {}
  // لا تصنيفات في منشورات روافد ك
  const grp = document.querySelector('[aria-label="اختر التصنيف"]'); if (grp) grp.parentElement.remove();
  const eye = document.querySelector('button[aria-label="إظهار أو إخفاء المفتاح"]');
  if (eye) eye.addEventListener('click', () => { key.type = key.type === 'password' ? 'text' : 'password'; });
  const badge = document.querySelector('header > span:last-child');
  const sub = form.querySelector('button[type="submit"]'), draftBtn = form.querySelector('button[type="button"]');
  const recent = document.querySelector('section[aria-label="سجل الإرسال الأخير"] > div');
  const tplRow = recent.children[0].cloneNode(true);
  // إرفاق صورة: تُصغَّر إلى ١٢٨٠ بكسل JPEG وتُرفع إلى admin/img كما في روافد ك
  let pic = null;
  const file = document.createElement('input'); file.type = 'file'; file.accept = 'image/*'; file.hidden = true;
  const pickBtn = document.createElement('button'); pickBtn.type = 'button'; pickBtn.textContent = '🖼️ إرفاق صورة'; pickBtn.className = 'font-label text-label-lg text-light-primary text-start';
  const pv = document.createElement('div');
  body.parentElement.after(pickBtn); pickBtn.after(pv); pickBtn.after(file);
  pickBtn.addEventListener('click', () => file.click());
  const shrink = (f) => new Promise((ok, no) => { const u = URL.createObjectURL(f), im = new Image(); im.onload = () => { const k = Math.min(1, 1280 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', 0.82)); }; im.onerror = () => no(new Error('تعذّر قراءة الصورة')); im.src = u; });
  file.addEventListener('change', async () => { const f = file.files[0]; if (!f) return; try { pic = await shrink(f); pv.innerHTML = '<img src="' + pic + '" class="w-full rounded-md" alt="">'; pickBtn.textContent = '🖼️ تغيير الصورة'; } catch (x) { say(x.message); } });
  const note = document.createElement('div'); note.className = 'font-label text-label-sm text-light-secondary'; note.setAttribute('role', 'status'); form.appendChild(note);
  const say = (t) => { note.textContent = t; };
  const setBadge = () => { if (badge) badge.style.display = localStorage.getItem(TK) ? '' : 'none'; };
  setBadge();
  function drawRecent() {
    let A = { posts: [] }; try { A = JSON.parse(localStorage.getItem(LS) || 'null') || A; } catch (e) {}
    recent.innerHTML = '';
    (A.posts || []).slice(0, 8).forEach((p) => {
      const r = tplRow.cloneNode(true), sp = r.querySelectorAll('span');
      sp[0].textContent = String(p.t).split('\n')[0].slice(0, 60); sp[1].textContent = new Date(p.ts).toLocaleDateString('ar-IQ'); sp[2].textContent = p.pin ? 'مثبّت' : 'منشور';
      recent.appendChild(r);
    });
    if (!recent.children.length) recent.innerHTML = '<div class="p-gutter-md font-body text-body-md text-light-on-surface-variant text-center">لا منشورات.</div>';
  }
  drawRecent();
  fetch('https://raw.githubusercontent.com/' + REPO + '/main/' + FILE + '?_=' + Date.now()).then((r) => r.json()).then((j) => { if (j && Array.isArray(j.posts)) { localStorage.setItem(LS, JSON.stringify(j)); drawRecent(); } }).catch(() => {});

  async function commit(k, mut) {
    for (let i = 0; i < 3; i++) {
      const g = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + FILE + '?ref=main&_=' + Date.now(), { headers: H(k) });
      if (g.status === 401 || g.status === 403) throw new Error('المفتاح غير صالح أو بلا صلاحية كتابة');
      let cur = { rev: 0, posts: [] }, sha;
      if (g.status === 200) { const j = await g.json(); sha = j.sha; cur = JSON.parse(unb64(j.content)); }
      const next = mut(cur); next.rev = (+cur.rev || 0) + 1;
      const bodyJ = { message: 'نشر منشور', content: b64(JSON.stringify(next, null, 1)), branch: 'main' }; if (sha) bodyJ.sha = sha;
      const p = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + FILE, { method: 'PUT', headers: H(k), body: JSON.stringify(bodyJ) });
      if (p.status === 200 || p.status === 201) { localStorage.setItem(LS, JSON.stringify(next)); fetch('https://purge.jsdelivr.net/gh/' + REPO + '@main/' + FILE).catch(() => {}); return next; }
      if (p.status === 401 || p.status === 403) throw new Error('المفتاح غير صالح أو بلا صلاحية كتابة');
      if (p.status !== 409 && p.status !== 422) throw new Error('فشل النشر (' + p.status + ')');
    }
    throw new Error('تعارض متكرر، أعد المحاولة');
  }
  if (draftBtn) draftBtn.addEventListener('click', () => { localStorage.setItem(DRAFT, JSON.stringify({ title: title.value, body: body.value })); say('حُفظت المسودة على هذا الجهاز'); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const k = key.value.trim(), t = ((title.value.trim() ? title.value.trim() + '\n\n' : '') + body.value.trim()).trim();
    if (!k) return say('الصق مفتاح GitHub الخاص بالنشر');
    if (t.length < 3 && !pic) return say('اكتب نص المنشور');
    sub.disabled = true; say('جارٍ التحقق من المفتاح…');
    try {
      const r = await fetch('https://api.github.com/repos/' + REPO, { headers: H(k) });
      let pm = null; try { pm = (await r.json()).permissions; } catch (x) {}
      if (r.status === 401) throw new Error('المفتاح غير صحيح أو منتهي — انسخه كاملًا');
      if (r.status === 404 || r.status === 403) throw new Error('المفتاح لا يشمل مستودع rawafed-feed');
      if (pm && pm.push === false) throw new Error('المفتاح بلا صلاحية كتابة على المستودع');
      localStorage.setItem(TK, k); setBadge(); say('جارٍ النشر…');
      const id = Date.now().toString(36);
      let img;
      if (pic) {
        img = 'admin/img/' + id + '-' + Date.now().toString(36) + '.jpg'; say('جارٍ رفع الصورة…');
        const up = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + img, { method: 'PUT', headers: H(k), body: JSON.stringify({ message: 'صورة منشور', content: pic.split(',')[1], branch: 'main' }) });
        if (up.status !== 200 && up.status !== 201) throw new Error('تعذّر رفع الصورة (' + up.status + ')');
        say('جارٍ النشر…');
      }
      await commit(k, (c) => { const rec = { id, ts: Date.now(), t }; if (img) rec.img = img; return { posts: [rec].concat(c.posts || []) }; });
      pic = null; pv.innerHTML = ''; pickBtn.textContent = '🖼️ إرفاق صورة';
      title.value = ''; body.value = ''; localStorage.removeItem(DRAFT); drawRecent();
      say('نُشر المنشور لجميع المستخدمين');
    } catch (x) { say(x.message || 'فشل النشر'); }
    sub.disabled = false;
  });
  return () => {};
}
