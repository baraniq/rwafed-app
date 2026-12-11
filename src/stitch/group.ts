// @ts-nocheck
/**
 * الختمات والدعاء الجماعي: قاعدة Firebase Realtime نفسها التي يستخدمها روافد ك (khatmahs و duas و notifications)
 * عبر واجهة REST. القراءة والكتابة بالمسارات والحقول نفسها كما في روافد ك (Md=PUT، Rd=PATCH، lS=DELETE).
 */
const DB = 'https://nsem-320eb-default-rtdb.asia-southeast1.firebasedatabase.app';
const ds = (iso) => { const d = new Date(iso); return isNaN(+d) ? { date: '', time: '' } : { date: d.toLocaleDateString('ar-IQ', { year: 'numeric', month: 'numeric', day: 'numeric' }), time: d.toLocaleTimeString('ar-IQ') }; };
const call = (m, p, body) => fetch(DB + '/' + p + '.json', { method: m, headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
// هوية الجهاز بالمفتاح نفسه الذي يستخدمه روافد ك
function me() {
  let id = localStorage.getItem('naseem_device_id');
  if (!id) { id = 'dev_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10); localStorage.setItem('naseem_device_id', id); }
  return { id, name: 'مستخدم_' + id.slice(-4) };
}
const notify = (o) => { const id = 'notif_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6); return call('PUT', 'notifications/' + id, { ...o, id, timestamp: new Date().toISOString(), read: false }).catch(() => {}); };
const PRAYED = 'rw_prayed_duas';
const prayedSet = () => { try { return new Set(JSON.parse(localStorage.getItem(PRAYED) || '[]')); } catch (e) { return new Set(); } };

export async function loadGroup() {
  const j = (p) => call('GET', p).catch(() => null);
  const [k, d] = await Promise.all([j('khatmahs'), j('duas')]);
  const khatmat = Object.values(k || {}).map((x) => {
    const parts = Array.isArray(x.parts) ? x.parts : Object.values(x.parts || {});
    const states = {};
    parts.forEach((p) => { if (p) states[p.partNumber] = p.status === 'completed' ? 'read' : p.status === 'reserved' ? 'reserved' : 'available'; });
    return { id: x.id, title: x.name || 'ختمة جماعية', total: x.totalParts || parts.filter(Boolean).length || 30, hidden: false, states, createdAt: x.createdAt || '', owner: x.ownerFingerprint || '', ownerName: x.ownerName || '', name: x.name };
  }).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const pr = prayedSet();
  const feed = Object.values(d || {}).map((x) => {
    const t = ds(x.timestamp || '');
    return { id: x.id, date: t.date, time: t.time, cat: x.category || 'عام', text: (x.anonymous || !x.name ? '' : x.name + '\n\n') + (x.duaText || ''), count: x.prayCount || 0, prayed: pr.has(x.id), ts: x.timestamp || '', device: x.deviceFingerprint || '', rawName: x.name, rawText: x.duaText };
  }).sort((a, b) => String(b.ts).localeCompare(String(a.ts)));
  return { khatmat, feed };
}

/** يُستدعى بدل writeKhatmat: يقارن القائمة الجديدة بالمخزّنة ويكتب الفروق في Firebase، ويحدّث المخزّن فوراً */
export function commitKhatmat(list) {
  const G = window.__rwGrp, cur = G.khatmat, u = me(), out = [];
  list.forEach((k) => {
    const old = cur.find((c) => c.id === k.id);
    if (!old) { // ختمة جديدة
      const id = 'khatma_' + Date.now(), total = Math.max(1, Math.min(30, k.total || 30)), parts = {};
      for (let g = 1; g <= total; g++) parts[g] = { partNumber: g, status: 'available' };
      const f = { id, name: k.title || 'ختمة جماعية', createdAt: new Date().toISOString(), totalParts: total, ownerFingerprint: u.id, ownerName: u.name, parts };
      call('PUT', 'khatmahs/' + id, f).then(() => notify({ type: 'new_khatmah', message: '🕌 ختمة جديدة "' + f.name + '" انشأها ' + u.name + '. شارك بقراءة جزء!', broadcast: true, authorFingerprint: u.id, khatmaId: id })).catch(() => {});
      out.push({ id, title: f.name, total, hidden: false, states: {}, createdAt: f.createdAt, owner: u.id, ownerName: u.name, name: f.name });
      return;
    }
    const states = { ...old.states };
    for (let j = 1; j <= old.total; j++) {
      const was = old.states[j] || 'available', now = k.states[j] === 'completion' ? 'read' : (k.states[j] || 'available');
      if (now === was) continue;
      if (now === 'reserved' && was === 'available') {
        states[j] = 'reserved';
        call('PATCH', 'khatmahs/' + old.id + '/parts/' + j, { status: 'reserved', reservedBy: u.name, reservedAt: new Date().toISOString() })
          .then(() => { if (old.owner && old.owner !== u.id) notify({ type: 'part_reserved', message: '📖 اختار ' + u.name + ' الجزء ' + j + ' من ختمتك "' + old.name + '".', targetDevice: old.owner, khatmaId: old.id }); }).catch(() => {});
      } else if (now === 'read' && was !== 'read') {
        states[j] = 'read';
        call('PATCH', 'khatmahs/' + old.id + '/parts/' + j, { status: 'completed', completedAt: new Date().toISOString() }).catch(() => {});
      } // غير ذلك (تراجع) لا يدعمه روافد ك فيُتجاهل
    }
    out.push({ ...old, states, hidden: !!k.hidden });
  });
  cur.forEach((c) => { // الحذف لصاحب الختمة وحده
    if (list.some((k) => k.id === c.id)) return;
    if (c.owner && c.owner !== u.id) { out.push(c); return; }
    call('DELETE', 'khatmahs/' + c.id).catch(() => {});
  });
  G.khatmat = out;
}

/** بدل writeFeed: دعاء جديد، أو «أدعو لك» على دعاء، أو حذف دعاء صاحبه */
export function commitFeed(items) {
  const G = window.__rwGrp, cur = G.feed, u = me(), out = [], pr = prayedSet();
  items.forEach((it) => {
    const old = cur.find((c) => c.id === it.id);
    if (!old) {
      const id = 'dua_' + Date.now();
      const anon = !!(document.getElementById('dua-anon-check') || { checked: true }).checked;
      const nm = ((document.getElementById('dua-author-input') || {}).value || '').trim();
      const rec = { id, name: anon ? 'مجهول' : nm || 'مجهول', duaText: it.text, category: it.cat || 'عام', timestamp: new Date().toISOString(), anonymous: anon, deviceFingerprint: u.id, prayCount: 0 };
      call('PUT', 'duas/' + id, rec).then(() => notify({ type: 'new_dua', message: '💚 دعاء جديد من ' + rec.name + ': "' + (it.text.length > 40 ? it.text.slice(0, 40) + '...' : it.text) + '". أدعُ له!', broadcast: true, authorFingerprint: u.id, duaId: id })).catch(() => {});
      const t = ds(rec.timestamp);
      out.push({ id, date: t.date, time: t.time, cat: rec.category, text: it.text, count: 0, prayed: false, ts: rec.timestamp, device: u.id });
      return;
    }
    if (it.prayed && !old.prayed) {
      pr.add(old.id); localStorage.setItem(PRAYED, JSON.stringify([...pr]));
      call('GET', 'duas/' + old.id).then((a) => { if (!a) return; const n = (a.prayCount || 0) + 1; return call('PATCH', 'duas/' + old.id, { prayCount: n }).then(() => { if (a.deviceFingerprint && a.deviceFingerprint !== u.id) notify({ type: 'dua_prayed', message: '🤲 ' + u.name + ' صلى/دعا من أجل دعائك! (إجمالي ' + n + ')', targetDevice: a.deviceFingerprint, duaId: old.id }); }); }).catch(() => {});
      out.push({ ...old, prayed: true, count: old.count + 1 });
    } else out.push(old); // سحب الدعاء لا يدعمه روافد ك
  });
  G.feed = out;
}
