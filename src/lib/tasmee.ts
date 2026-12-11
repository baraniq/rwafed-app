// محرّك التسميع: يلتقط صوتك، ويحوّله بمفتاح Gemini الذي يدرجه المستخدم إلى كلمات، ثم يطابقها بكلمات الصفحة بالترتيب.
// لا يُرسَل إلا مقاطع صوتية قصيرة (٤ ثوانٍ) وبعد تجاوز عتبة الصمت، والمفتاح يبقى على جهاز المستخدم فقط.
export const KEY = 'rw_gemini_key';
export const getKey = () => { try { return (localStorage.getItem(KEY) || '').trim(); } catch { return ''; } };
export const setKey = (k: string) => { try { localStorage.setItem(KEY, k.trim()); } catch { /* */ } };

const norm = (t: string) => t.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^\u0621-\u064A]/g, '');
function lev(a: string, b: string) { const p: number[] = Array.from({ length: b.length + 1 }, (_, j) => j); for (let i = 1; i <= a.length; i++) { let prev = p[0]; p[0] = i; for (let j = 1; j <= b.length; j++) { const t = p[j]; p[j] = Math.min(p[j] + 1, p[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; } } return p[b.length]; }
function sim(a: string, b: string) { if (!a || !b) return 0; const A = a.replace(/^و/, ''), B = b.replace(/^و/, ''); return Math.max(1 - lev(a, b) / Math.max(a.length, b.length), 1 - lev(A, B) / Math.max(A.length, B.length, 1)); }
const MODELS = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-3.5-flash-lite'];

export type TasmeeEvents = {
  onWord: (i: number, ok: boolean) => void;        // كلمة صحيحة أو خاطئة
  onStatus: (t: string, kind?: 'info' | 'error') => void;
  onDone: () => void;                              // وصلتَ إلى آخر كلمة
  onState: (listening: boolean) => void;
  onNeedKey: () => void;
};

export function createTasmee(words: string[], startAt: number, surah: string, ev: TasmeeEvents) {
  const W = words.map(norm);
  let pos = startAt, listening = false, busy = false, mi = 0, queue: string[] = [], lastOk: string[] = [];
  const bads = W.map(() => 0);
  let M: { stream: MediaStream; ctx: AudioContext; pr: ScriptProcessorNode; src: MediaStreamAudioSourceNode } | null = null;

  function feed(text: string) {
    const R = String(text).split(/\s+/).map(norm).filter(Boolean);
    for (let r = 0; r < R.length && pos < W.length; r++) {
      const h = R[r]; let best = -1, pair = false;
      for (let k = 0; k < 6 && pos + k < W.length; k++) {
        if (sim(W[pos + k], h) >= 0.72) { best = k; break; }
        if (pos + k + 1 < W.length && sim(W[pos + k] + W[pos + k + 1], h) >= 0.8) { best = k; pair = true; break; }
      }
      if (best !== 0 && lastOk.some((x) => sim(x, h) >= 0.8)) continue; // تكرار لما قيل للتوّ
      if (best < 0) { bads[pos]++; if (bads[pos] >= 3) { ev.onWord(pos, false); pos++; } continue; }
      for (let j = 0; j < best; j++) ev.onWord(pos + j, false); // كلمات متروكة
      ev.onWord(pos + best, true); pos += best + 1;
      if (pair && pos < W.length) { ev.onWord(pos, true); pos++; }
      lastOk.push(h); if (lastOk.length > 4) lastOk.shift();
    }
    if (pos >= W.length) { stop(); ev.onDone(); }
  }
  function wav(f: Float32Array, rate: number) {
    const R = 16000, ratio = rate / R, len = Math.floor(f.length / ratio), pcm = new Int16Array(len);
    for (let i = 0; i < len; i++) { let s = 0, c = 0; const a = Math.floor(i * ratio), b = Math.min(f.length, Math.floor((i + 1) * ratio)); for (let j = a; j < b; j++) { s += f[j]; c++; } const v = c ? s / c : 0; pcm[i] = Math.max(-1, Math.min(1, v)) * 0x7fff; }
    const buf = new ArrayBuffer(44 + len * 2), dv = new DataView(buf), w = (o: number, s: string) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
    w(0, 'RIFF'); dv.setUint32(4, 36 + len * 2, true); w(8, 'WAVE'); w(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, R, true); dv.setUint32(28, R * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, len * 2, true);
    new Int16Array(buf, 44).set(pcm); const u = new Uint8Array(buf); let bin = ''; for (let k = 0; k < u.length; k += 0x8000) bin += String.fromCharCode.apply(null, Array.from(u.subarray(k, k + 0x8000))); return btoa(bin);
  }
  function send(f: Float32Array, rate: number) {
    let s = 0; for (let i = 0; i < f.length; i += 8) s += f[i] * f[i];
    if (Math.sqrt(s / (f.length / 8)) < 0.012) return; // صمت
    if (queue.length > 2) queue.shift(); queue.push(wav(f, rate)); pump();
  }
  function pump() {
    if (busy || !queue.length || !listening) return; busy = true; const b64 = queue.shift()!;
    const prompt = 'هذا مقطع صوتي قصير من شخص يتلو القرآن الكريم من حفظه (سورة ' + surah + '). اكتب الكلمات العربية التي نطقها فعلًا بالترتيب، كما سُمعت حتى لو أخطأ أو خالفت نص المصحف، بلا تشكيل ولا علامات ولا شرح. إن لم يكن هناك كلام فأعد سطرًا فارغًا.';
    const body = { contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: 'audio/wav', data: b64 } }] }], generationConfig: { temperature: 0, maxOutputTokens: 200 } };
    fetch('https://generativelanguage.googleapis.com/v1beta/models/' + MODELS[mi] + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': getKey() }, body: JSON.stringify(body) })
      .then((r) => r.json().then((j) => ({ s: r.status, j })))
      .then((x) => {
        if (!listening) return;
        if (x.s === 404 && mi < MODELS.length - 1) { mi++; queue.unshift(b64); return; }
        if (x.s === 400 || x.s === 401 || x.s === 403) { ev.onStatus('مفتاح Gemini مرفوض — راجعه', 'error'); stop(); return; }
        if (x.s === 429) { ev.onStatus('تجاوزت الحد المجاني مؤقتًا — انتظر دقيقة', 'error'); return; }
        if (x.s !== 200) { ev.onStatus('تعذّر التحويل إلى نص (' + x.s + ')', 'error'); return; }
        let t = ''; try { t = x.j.candidates[0].content.parts.map((p: { text?: string }) => p.text || '').join(' '); } catch { /* */ }
        feed(t);
      })
      .catch(() => ev.onStatus('لا اتصال بالإنترنت — التسميع بالصوت يحتاج الشبكة', 'error'))
      .then(() => { busy = false; setTimeout(pump, 0); });
  }
  function join(b: Float32Array[], n: number) { const o = new Float32Array(n); let p = 0; b.forEach((x) => { o.set(x, p); p += x.length; }); return o; }
  function start() {
    if (listening) return;
    if (!getKey()) { ev.onNeedKey(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { ev.onStatus('الميكروفون غير متاح هنا (يحتاج اتصالًا آمنًا https أو التطبيق المثبّت)', 'error'); return; }
    navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then((stream) => {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext, ctx = new AC(), src = ctx.createMediaStreamSource(stream), pr = ctx.createScriptProcessor(4096, 1, 1);
      let buf: Float32Array[] = [], n = 0;
      pr.onaudioprocess = (e) => { const d = e.inputBuffer.getChannelData(0); buf.push(new Float32Array(d)); n += d.length; if (n >= ctx.sampleRate * 4.2) { const all = join(buf, n), keep = Math.floor(ctx.sampleRate * 0.6); buf = [all.slice(all.length - keep)]; n = keep; send(all, ctx.sampleRate); } };
      src.connect(pr); pr.connect(ctx.destination); M = { stream, ctx, pr, src }; listening = true; ev.onState(true); ev.onStatus('أستمع إلى تلاوتك… اقرأ من حفظك');
    }).catch((e) => ev.onStatus(e && e.name === 'NotAllowedError' ? 'لم يُسمح باستخدام الميكروفون — اسمح به من إعدادات المتصفح' : 'تعذّر تشغيل الميكروفون', 'error'));
  }
  function stop() {
    if (M) { try { M.pr.disconnect(); M.src.disconnect(); M.ctx.close(); } catch { /* */ } M.stream.getTracks().forEach((t) => t.stop()); M = null; }
    queue = []; listening = false; ev.onState(false);
  }
  return { start, stop, isListening: () => listening, position: () => pos };
}
