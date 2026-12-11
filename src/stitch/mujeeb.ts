// @ts-nocheck
/**
 * شاشة الستيتش 72 «مجيب»: منطق مجيب في روافد ك. أسئلة التفسير: يحدد Gemini الآيات ثم يُجاب من نصوص التفاسير الخمسة وحدها،
 * بمفتاح Gemini الذي يدخله المستخدم (rw_gemini_key). المصطلحات والأحاديث تُبحث محلياً على الجهاز.
 */
import { tafsirNames } from './mujeebNames';
const AR = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LS = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
const jf = (u) => fetch(u).then((r) => (r.ok ? r.json() : null)).catch(() => null);
const nmap = (t) => String(t).replace(/[ً-ٰٟۖ-ۭـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
const TAFS = [['mizan', 'الميزان'], ['ahl', 'أهل البيت (ع)'], ['amthal', 'الأمثل'], ['noor', 'النور'], ['shubbar', 'شُبّر']];
const fmt = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^#+\s*/gm, '');
function clip(t, kw, n) { if (t.length <= n) return t; const N = nmap(t); let at = -1; for (const k of kw || []) { const i = N.indexOf(nmap(k)); if (i >= 0) { at = i; break; } } const s = at < 0 ? 0 : Math.max(0, at - n / 3); return (s > 0 ? '… ' : '') + t.slice(s, s + n) + ' …'; }

async function gem(prompt, json) {
  const key = LS('rw_gemini_key'); if (!key) throw new Error('key:');
  const models = [...new Set([LS('rw_gemini_model'), 'gemini-2.5-flash-lite', 'gemini-2.5-flash', 'gemini-2.0-flash'].filter(Boolean))];
  let last = '';
  for (const m of models) for (const useJson of (json ? [true, false] : [false])) {
    const body = { contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: Object.assign({ temperature: 0.3, maxOutputTokens: 2048 }, useJson ? { responseMimeType: 'application/json' } : {}) };
    let r, j = null;
    try { r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body) }); try { j = await r.json(); } catch (e) {} }
    catch (e) { throw new Error('net:' + (e && e.message || e)); }
    const msg = String(((j && j.error) || {}).message || ''); last = r.status + ' ' + msg;
    if (r.status === 200) { const t = (((j.candidates || [])[0] || {}).content || { parts: [] }).parts.map((p) => p.text || '').join(''); if (t.trim()) { LS('rw_gemini_model', m); return t; } last = '200 empty'; continue; }
    if (r.status === 401 || r.status === 403 || /API key|API_KEY|permission|referer|blocked/i.test(msg)) throw new Error('key:' + r.status + ' ' + msg);
    if (r.status === 429) throw new Error('quota:' + msg);
    if (r.status === 404 || /not found|not supported|model/i.test(msg)) break;
  }
  throw new Error('http:' + last);
}
export { gem };

export function runMujeeb() {
  const $ = (id) => document.getElementById(id);
  const keyInput = $('gemini-api-key'), saveBtn = $('save-key-btn'), saveLabel = $('save-key-label'), statusText = $('gemini-status-text'), toggle = $('toggle-key-btn'), icon = $('toggle-key-icon');
  const thread = $('mujeeb-thread'), form = $('mujeeb-form'), input = $('mujeeb-input');
  const NAMES = tafsirNames;
  keyInput.defaultValue = ''; keyInput.value = LS('rw_gemini_key') || '';
  const paint = () => { statusText.textContent = LS('rw_gemini_key') ? 'مفتاح فعّال' : 'بانتظار المفتاح'; };
  paint();
  toggle.addEventListener('click', () => { const p = keyInput.type === 'password'; keyInput.type = p ? 'text' : 'password'; icon.textContent = p ? 'visibility_off' : 'visibility'; });
  saveBtn.addEventListener('click', () => { const v = keyInput.value.trim(); LS('rw_gemini_key', v || null); LS('rw_gemini_model', null); paint(); saveLabel.textContent = v ? 'تم الحفظ' : 'أدخل المفتاح'; setTimeout(() => { saveLabel.textContent = 'حفظ'; }, 1800); });
  // نطاق البحث
  let scope = 'الكل';
  const group = document.querySelector('[aria-label="نطاق البحث"]'), chips = group.querySelectorAll('button');
  chips.forEach((c) => c.addEventListener('click', () => { scope = c.textContent.trim(); chips.forEach((x) => { const a = x === c; x.setAttribute('aria-pressed', String(a)); x.classList.toggle('bg-dark-primary', a); x.classList.toggle('text-dark-on-primary', a); x.classList.toggle('border-dark-primary', a); x.classList.toggle('bg-dark-surface-container', !a); x.classList.toggle('text-dark-on-surface', !a); x.classList.toggle('border-dark-outline-variant', !a); }); }));
  // أول رد من الستيتش (مثال) يُفرَّغ: المحادثة تبدأ فارغة
  thread.innerHTML = '';
  const qBox = (q) => { const d = document.createElement('div'); d.className = 'self-start max-w-[85%] rounded-md bg-dark-primary text-dark-on-primary px-gutter-md py-gutter-sm'; d.innerHTML = '<p class="font-body text-body-md">' + esc(q) + '</p>'; thread.appendChild(d); };
  function aBox(source, bodyHtml, footer) {
    const a = document.createElement('article'); a.className = 'rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm';
    a.innerHTML = '<header class="flex items-center justify-between gap-gutter-sm"><span class="font-title text-title-md text-dark-primary">مجيب</span><span class="font-label text-label-sm text-dark-secondary bg-dark-surface-container px-gutter-sm py-gutter-xs rounded-full border border-dark-outline-variant">' + esc(source) + '</span></header><div class="font-body text-body-md text-dark-on-surface text-pretty whitespace-pre-line">' + bodyHtml + '</div>' + (footer ? '<footer class="pt-gutter-sm border-t border-dark-outline-variant font-label text-label-sm text-dark-on-surface-variant">' + footer + '</footer>' : '');
    thread.appendChild(a); a.scrollIntoView({ block: 'end', behavior: 'smooth' }); return a;
  }
  async function askTafsir(q) {
    const wait = aBox('التفاسير', 'أحدد الآيات المتعلقة بسؤالك…');
    const body = wait.querySelector('div');
    try {
      const plan = ((t) => { const m = t.match(/\{[\s\S]*\}/); try { return JSON.parse(m ? m[0] : t); } catch (e) { return {}; } })(await gem('أنت مساعد بحث في تفسير القرآن الكريم على مذهب أهل البيت (عليهم السلام). السؤال: «' + q + '».\nأعد JSON فقط بالشكل: {"ayahs":[[رقم_السورة,رقم_الآية],...],"keywords":["كلمة",...]}\nاختر من ٢ إلى ٦ آيات هي الأكثر صلة بالسؤال (بترقيم مصحف المدينة)، وكلمات مفتاحية عربية للبحث داخل نص التفسير.', true));
      if (!(plan.ayahs || []).length) throw new Error('plan:');
      const ay = plan.ayahs.filter((x) => Array.isArray(x) && x[0] >= 1 && x[0] <= 114).slice(0, 6), kw = plan.keywords || [];
      body.textContent = 'أقرأ ما قالته التفاسير الخمسة عن هذه الآيات…';
      const ex = [];
      for (const [s, a] of ay) for (const [t, n] of TAFS) { const j = await jf('/data/tafsir/' + t + '/' + s + '.json'); if (!j) continue; const ix = j.ayahs[a]; if (ix == null) continue; ex.push({ t, n, s, a, txt: clip(j.texts[ix].replace(/\s+/g, ' '), kw, 1300) }); }
      if (!ex.length) { body.textContent = 'لم أجد في التفاسير المتوفرة نصًّا يتعلق بهذا السؤال. جرّب صياغة أخرى أو اذكر الآية.'; return; }
      body.textContent = 'أكتب الجواب من نصوص التفاسير…';
      const ctx = ex.map((e, i) => '[' + (i + 1) + '] تفسير ' + e.n + ' — سورة ' + (NAMES[e.s - 1] || e.s) + ' الآية ' + e.a + ':\n' + e.txt).join('\n\n');
      const ans = await gem('أنت «مجيب»، باحث في التفاسير الشيعية. أجب عن السؤال بالعربية الفصحى، معتمدًا فقط على المقتطفات التالية من التفاسير، ولا تضف معلومات من خارجها.\nاذكر المصدر بعد كل فكرة بهذا الشكل: (الميزان، البقرة ٢٥٥). إن اختلفت التفاسير فاعرض أقوالها، وإن لم تكفِ المقتطفات فقل ذلك بوضوح.\nاجعل الجواب منظّمًا ومختصرًا (لا يزيد على ٢٥٠ كلمة)، ويمكنك استعمال **الخط العريض** للعناوين.\n\nالسؤال: ' + q + '\n\nالمقتطفات:\n' + ctx, false);
      body.innerHTML = fmt(ans.trim());
      const seen = new Set(), SX = ex.filter((e) => { const k = e.t + e.s + ':' + e.a; if (seen.has(k)) return false; seen.add(k); return true; });
      wait.insertAdjacentHTML('beforeend', '<footer class="pt-gutter-sm border-t border-dark-outline-variant font-label text-label-sm text-dark-on-surface-variant">المصادر (' + AR(SX.length) + '): ' + SX.map((e) => esc(e.n) + ' — ' + esc(NAMES[e.s - 1] || '') + ' ' + AR(e.a)).join(' • ') + '</footer>');
    } catch (e) {
      const m = String(e && e.message || e), k = m.split(':')[0], d = m.slice(k.length + 1);
      body.textContent = k === 'key' ? 'مجيب يحتاج مفتاح Gemini صالحاً: ألصقه في الحقل أعلاه ثم اضغط «حفظ». ' + (d ? '(ردّ الخادم: ' + d.slice(0, 120) + ')' : '')
        : k === 'quota' ? 'تجاوز مفتاح الاتصال حدّه المسموح الآن. انتظر دقيقة ثم أعد المحاولة.'
        : k === 'plan' ? 'لم أستطع تحديد الآيات المتعلقة بسؤالك. اذكر اسم السورة أو نص الآية وأعد المحاولة.'
        : k === 'net' ? 'لا يوجد اتصال بالإنترنت أو الخادم لا يستجيب.' : 'تعذّر الحصول على جواب. ' + m.slice(0, 160);
    }
  }
  const terms = (q) => nmap(q).replace(/[؟?!.,،:؛"«»()]/g, ' ').split(/\s+/).filter((w) => w.length > 1);
  const snip = (t, T) => { const N = nmap(t); let at = -1; for (const w of T) { const i = N.indexOf(w); if (i >= 0) { at = i; break; } } const s = Math.max(0, at - 60); return (s > 0 ? '… ' : '') + t.slice(s, s + 220) + (t.length > s + 220 ? ' …' : ''); };
  const rank = (items, T) => items.map((it) => { let sc = 0; T.forEach((w) => { if (it.N.includes(w)) sc++; }); return [sc, it]; }).filter((x) => x[0] >= Math.max(1, Math.ceil(T.length * 0.6))).sort((a, b) => b[0] - a[0]).slice(0, 6);
  async function askTerms(q) {
    const T = terms(q), L = (await jf('/data/terms.json')) || [];
    const R = rank(L.map((x) => ({ h: x.t, t: x.d || '', N: nmap(x.t + ' ' + (x.d || '')) })), T);
    aBox('المصطلحات الفقهية', R.length ? R.map((r) => '<b>' + esc(r[1].h) + '</b>\n' + esc(snip(r[1].t, T))).join('\n\n') : 'لم أجد مصطلحاً مطابقاً.', 'من قاموس روافد ك — بحث على جهازك');
  }
  let JMD = null;
  async function askHadith(q) {
    const T = terms(q), w = aBox('جامع أحاديث الشيعة', 'أحمّل أحاديث جامع أحاديث الشيعة للبحث، وقد يستغرق ذلك وقتاً…');
    if (!JMD) { const idx = await jf('/data/jamea/index.json'); JMD = []; for (const v of (idx && idx.vols) || []) { const j = await jf('/data/jamea/v' + v.v + '.json'); if (!j || !j.h) continue; for (const h of j.h) { const t = String(h[3] || ''); if (t.length >= 20) JMD.push({ h: 'المجلد ' + AR(v.v), t, N: nmap(t) }); } } }
    const R = rank(JMD, T); w.remove();
    aBox('جامع أحاديث الشيعة', R.length ? R.map((r) => '<b>' + esc(r[1].h) + '</b>\n' + esc(snip(r[1].t, T))).join('\n\n') : 'لم أجد حديثاً مطابقاً.', 'بحث على جهازك');
  }
  let busy = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); const q = input.value.trim(); if (!q || busy) return; busy = true; input.value = ''; qBox(q);
    try {
      if (scope === 'الرسائل الفقهية') aBox('الرسائل الفقهية', 'ابحث في الرسائل العملية من شاشة «الرسائل العملية» في قائمة المزيد، فهي تفتح الكتاب الذي تختاره وتبحث في أبوابه ونصوصه.');
      else if (scope === 'المصطلحات') await askTerms(q);
      else if (scope === 'الأحاديث') await askHadith(q);
      else { await askTafsir(q); if (scope === 'الكل') { await askTerms(q); } }
    } finally { busy = false; }
  });
  return () => {};
}
