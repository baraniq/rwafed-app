// @ts-nocheck
/**
 * وضع المشرف في كاشف الحديث (كما في المنشورات): بمفتاح GitHub نفسه (rw_admin_tok) تُحفظ تعديلات التحقيقات في
 * baraniq/rawafed-feed ← admin/hadith-edits.json، وتُطبَّق فوق لقطة الموقع عند كل فتح على كل الأجهزة.
 */
export const REPO = 'baraniq/rawafed-feed', FILE = 'admin/hadith-edits.json', LS = 'rw_hc_edits', TK = 'rw_admin_tok';
const b64 = (s) => btoa(unescape(encodeURIComponent(s)));
const unb64 = (s) => decodeURIComponent(escape(atob(String(s).replace(/\s/g, ''))));
const H = (k) => ({ Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + k, 'Content-Type': 'application/json' });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export async function loadEdits() {
  let best = null; try { best = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) {}
  for (const u of ['https://cdn.jsdelivr.net/gh/' + REPO + '@main/' + FILE, 'https://raw.githubusercontent.com/' + REPO + '/main/' + FILE]) {
    try { const j = await fetch(u + '?_=' + Math.floor(Date.now() / 600000), { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)); if (j && j.edits && (!best || (+j.rev || 0) > (+best.rev || 0))) best = j; } catch (e) {}
  }
  if (best) localStorage.setItem(LS, JSON.stringify(best));
  return (best && best.edits) || {};
}

async function commit(k, mut) {
  for (let i = 0; i < 3; i++) {
    const g = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + FILE + '?ref=main&_=' + Date.now(), { headers: H(k) });
    if (g.status === 401 || g.status === 403) throw new Error('المفتاح غير صالح أو بلا صلاحية كتابة');
    let cur = { rev: 0, edits: {} }, sha;
    if (g.status === 200) { const j = await g.json(); sha = j.sha; cur = JSON.parse(unb64(j.content)); }
    const next = mut(cur); next.rev = (+cur.rev || 0) + 1;
    const body = { message: 'تعديل تحقيق حديث', content: b64(JSON.stringify(next, null, 1)), branch: 'main' }; if (sha) body.sha = sha;
    const p = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + FILE, { method: 'PUT', headers: H(k), body: JSON.stringify(body) });
    if (p.status === 200 || p.status === 201) { localStorage.setItem(LS, JSON.stringify(next)); fetch('https://purge.jsdelivr.net/gh/' + REPO + '@main/' + FILE).catch(() => {}); return next; }
    if (p.status === 401 || p.status === 403) throw new Error('المفتاح غير صالح أو بلا صلاحية كتابة');
    if (p.status !== 409 && p.status !== 422) throw new Error('فشل الحفظ (' + p.status + ')');
  }
  throw new Error('تعارض متكرر، أعد المحاولة');
}

/** يُستدعى عند فتح تحقيق: h = عنصر القائمة (فيه key الأصلي) */
export function mountHadithAdmin(h) {
  const card = document.getElementById('hadith-detail-card'); if (!card) return;
  const old = document.getElementById('hc-admin'); if (old) old.remove();
  const box = document.createElement('div'); box.id = 'hc-admin'; box.className = 'flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant';
  card.appendChild(box);
  const btn = 'px-gutter-md py-1.5 rounded-full font-label text-label-sm border border-light-outline-variant';
  const inp = 'w-full rounded-md border border-light-outline-variant bg-transparent p-gutter-sm font-body text-body-md';
  const say = (t, bad) => { const s = box.querySelector('.hc-say'); if (s) { s.textContent = t; s.style.color = bad ? '#B3261E' : ''; } };
  function login() {
    box.innerHTML = '<button type="button" class="' + btn + '" id="hc-login">🔐 دخول المشرف</button>';
    box.querySelector('#hc-login').onclick = () => {
      box.innerHTML = '<input id="hc-key" type="password" dir="ltr" placeholder="مفتاح GitHub (ghp_…)" class="' + inp + '"><div class="flex gap-gutter-sm"><button type="button" class="' + btn + '" id="hc-ok">تحقق وحفظ</button><button type="button" class="' + btn + '" id="hc-no">إلغاء</button></div><span class="hc-say font-label text-label-sm"></span>';
      box.querySelector('#hc-no').onclick = login;
      box.querySelector('#hc-ok').onclick = async () => {
        const k = box.querySelector('#hc-key').value.trim(); if (!k) return say('الصق المفتاح', 1);
        say('جارٍ التحقق…');
        try { const r = await fetch('https://api.github.com/repos/' + REPO, { headers: H(k) }); let pm = null; try { pm = (await r.json()).permissions; } catch (e) {}
          if (r.status !== 200) throw new Error(r.status === 401 ? 'المفتاح غير صحيح' : 'المفتاح لا يشمل المستودع');
          if (pm && pm.push === false) throw new Error('المفتاح بلا صلاحية كتابة');
          localStorage.setItem(TK, k); admin(); } catch (e) { say(e.message, 1); }
      };
    };
  }
  function admin() {
    const edited = (() => { try { return !!(JSON.parse(localStorage.getItem(LS) || '{}').edits || {})[h.key]; } catch (e) { return false; } })();
    box.innerHTML = '<div class="flex flex-wrap gap-gutter-sm"><button type="button" class="' + btn + '" id="hc-edit">✏️ تعديل التحقيق</button>' + (edited ? '<button type="button" class="' + btn + '" id="hc-revert">↩︎ إلغاء التعديل</button>' : '') + '<button type="button" class="' + btn + '" id="hc-out">خروج المشرف</button></div><span class="hc-say font-label text-label-sm"></span>';
    box.querySelector('#hc-out').onclick = () => { localStorage.removeItem(TK); login(); };
    const rv = box.querySelector('#hc-revert');
    if (rv) rv.onclick = async () => { say('جارٍ الحفظ…'); try { await commit(localStorage.getItem(TK), (c) => { delete c.edits[h.key]; return c; }); say('أُلغي التعديل، يظهر الأصل عند إعادة فتح الشاشة'); } catch (e) { say(e.message, 1); } };
    box.querySelector('#hc-edit').onclick = () => {
      box.innerHTML = '<input id="hc-v" class="' + inp + '" placeholder="الحكم (مكذوب، ضعيف…)" value="' + esc(h.verdict) + '"><input id="hc-a" class="' + inp + '" placeholder="المنسوب إليه" value="' + esc(h.attributed || '') + '"><textarea id="hc-q" rows="2" class="' + inp + '">' + esc(h.question) + '</textarea><textarea id="hc-f" rows="9" class="' + inp + '">' + esc(h.full) + '</textarea><div class="flex gap-gutter-sm"><button type="button" class="' + btn + '" id="hc-save">حفظ ونشر</button><button type="button" class="' + btn + '" id="hc-cancel">إلغاء</button></div><span class="hc-say font-label text-label-sm"></span>';
      box.querySelector('#hc-cancel').onclick = admin;
      box.querySelector('#hc-save').onclick = async () => {
        const e = { v: box.querySelector('#hc-v').value.trim() || 'غير محدد', a: box.querySelector('#hc-a').value.trim(), q: box.querySelector('#hc-q').value.trim(), f: box.querySelector('#hc-f').value.trim() };
        if (!e.q || !e.f) return say('السؤال والنص مطلوبان', 1);
        say('جارٍ النشر…');
        try {
          await commit(localStorage.getItem(TK), (c) => { c.edits = c.edits || {}; c.edits[h.key] = e; return c; });
          h.verdict = e.v; h.attributed = e.a; h.question = e.q; h.full = e.f;
          const set = (id, t) => { const n = document.getElementById(id); if (n) n.textContent = t; };
          set('detail-badge', e.v); set('detail-title', e.q); set('detail-body', e.f);
          const at = document.getElementById('detail-attributed'); if (at) { at.textContent = e.a ? 'المنسوب إلى: ' + e.a : ''; at.classList.toggle('hidden', !e.a); }
          admin(); say('نُشر التعديل ويصل كل الأجهزة عند فتح الشاشة ✓');
        } catch (er) { say(er.message, 1); }
      };
    };
  }
  localStorage.getItem(TK) ? admin() : login();
}
