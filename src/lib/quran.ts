// @ts-nocheck
/** المصحف: النص من مجلد quran-colored (رسم QPC + بيانات الصفحات)، ومحرّك التجويد منه بلا تغيير؛ والوسوم والأصناف حرفيًا من الستيتش _69 */
const base = import.meta.env.BASE_URL + 'data/quran/';
export type Ayah = [surah: number, ayah: number, page: number, juz: number, quarter: number, text: string, plain: string];
export type Surah = [n: number, name: string, count: number, kind: string];
let ayatP: Promise<Ayah[]> | null = null, surahP: Promise<Surah[]> | null = null;
export const getAyat = (): Promise<Ayah[]> => (ayatP ||= fetch(base + 'ayat.json').then((r) => r.json()));
export const getSurahs = (): Promise<Surah[]> => (surahP ||= fetch(base + 'surahs.json').then((r) => r.json()));
export const arDigits = (n: number | string) => String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

// تصحيح: ضمّ علامة المد ٓ والواو/الياء الصغيرتين إلى حروفها، وإلا لم تعمل أحكام المدود
function clusters(t){const r=[];for(const ch of t){if(r.length&&/[ً-ٕۖ-ٰۜ۟-۪ۨ-ۭ]/.test(ch))r[r.length-1]+=ch;else r.push(ch)}return r}
function tajweed(t,atStart){const cs=clusters(t),N=cs.length,cls=new Array(N).fill('');
  const isL=c=>/[ء-يٱ]/.test(c[0]),SUK=c=>c.includes('ْ'),SHD=c=>c.includes('ّ'),SIL=c=>c.includes('۟');
  const VOW=c=>/[َ-ُۥ]/.test(c),bare=c=>!/[ً-ْۖ-ٰۜۢ۟]/.test(c);
  const FATH=c=>/[ًَٰۜ]/.test(c),KASR=c=>/[ٍِ]/.test(c);
  const nxt=i=>{let sp=false;for(let j=i+1;j<N;j++){if(cs[j]===' '){sp=true;continue}if(isL(cs[j]))return{j,sp};}return null};
  const prv=i=>{for(let j=i-1;j>=0;j--){if(cs[j]===' ')continue;if(isL(cs[j]))return j}return -1};
  let last=-1;for(let i=N-1;i>=0;i--)if(isL(cs[i])&&!SIL(cs[i])){last=i;break}
  const HAMZ='ءأإؤئ',ISTI='خصضطظغق',IKH='تثجدذزسشصضطظفقك';
  for(let i=0;i<N;i++){const c=cs[i],b=c[0];if(!isL(c))continue;
    if(SIL(c)){cls[i]='sil';continue}
    if(b==='ٱ'){if(!(atStart&&prv(i)<0))cls[i]='sil';continue}
    if(c.includes('ٓ')||c.includes('ۤ')){const n=nxt(i);
      if(!n)cls[i]='m6';else if(n.sp)cls[i]=HAMZ.includes(cs[n.j][0])?'mJ':'m6';
      else if(SHD(cs[n.j])||SUK(cs[n.j]))cls[i]='m6';else if(HAMZ.includes(cs[n.j][0])||cs[n.j].includes('ٔ'))cls[i]='mW';else cls[i]='m6';continue}
    if(/[ۥۦ]/.test(c)){const n=nxt(i);cls[i]=(n&&n.sp&&HAMZ.includes(cs[n.j][0]))?'mJ':'m2';continue}
    if(/[ۭۢ]/.test(c)){cls[i]='ghn';continue}
    if((b==='م'||b==='ن')&&SHD(c)){cls[i]='ghn';continue}
    const tanO=/[ًٌٍ]/.test(c),nonS=b==='ن'&&bare(c)&&i<last;
    if(tanO||nonS){const n=nxt(i);if(n){const nb=cs[n.j][0];
        if('يرملون'.includes(nb)){if(nonS)cls[i]='sil';cls[n.j]=cls[n.j]||'ghn'}
        else if('لب'.includes(nb)){if(nonS)cls[i]='sil'}
        else if(IKH.includes(nb))cls[i]='ghn'}continue}
    if(b==='ن'&&bare(c)&&i<last){const n=nxt(i);if(n&&cs[n.j][0]==='م'){cls[i]='ghn';continue}if(n&&cs[n.j][0]==='ب'){cls[i]='sil';continue}}
    if(bare(c)&&i<last&&!'يرملون'.includes(b)){const n=nxt(i);if(n&&SHD(cs[n.j])){cls[i]='sil';continue}}
    if('قطبجد'.includes(b)&&(SUK(c)||i===last)){cls[i]='qlq';continue}
    if(b==='ر'){
      if(FATH(c)){cls[i]='raa';continue}
      if(KASR(c))continue;
      if(SUK(c)||i===last){let p=prv(i);if(p>=0&&(cs[p][0]==='و'||cs[p][0]==='ي')&&!VOW(cs[p])&&i===last)continue;
        if(p>=0&&!VOW(cs[p])&&!cs[p].includes('ۥ')&&cs[p][0]!=='ا')p=prv(p);
        if(p>=0&&cs[p][0]==='ط'&&!VOW(cs[p])){cls[i]='raa';continue}
        if(p<0||cs[p][0]==='ا'||FATH(cs[p])||cs[p].includes('ۥ')){cls[i]='raa';continue}
        const n=nxt(i);if(KASR(cs[p])&&n&&!n.sp&&ISTI.includes(cs[n.j][0])){cls[i]='raa';continue}}
      continue}
  }
  const out=[];for(let i=0;i<N;i++){let c=cs[i],k=cls[i];
    if(k&&cs[i-1]&&cs[i-1][0]==='ٱ'&&(c[0]==='ل'||c[0]==='ل')&&out.length&&!cls[i-1]){out.pop();c=cs[i-1]+c}
    out.push(k?`<span class="t-${k}">${c}</span>`:c)}
  return out.join('')}

// أصناف المحرّك ← أحكام الستيتش وألوانه
// ألوان الأحكام ودليلها حرفيًا من روافد ك (work-qpc/src/rw-qpc-inline.js: PAL، وhadi-4.js: LGI)
// مداخل لوحة خط QPC: 3 لازم، 4 جائز، 9 واجب، 5 حركتان، 6 غنة، 1/2/15 ما لا يلفظ، 7 تفخيم الراء، 8 قلقلة، 10-12 علامة الآية
export const PAL = {
  L: { 0: '#1B1C1A', 1: '#9A9A9A', 2: '#9A9A9A', 15: '#9A9A9A', 3: '#9E1B1B', 4: '#F2852A', 9: '#FF3B30', 5: '#CFA021', 6: '#1E9E52', 7: '#1A3D8F', 8: '#27A6F2', 13: '#1B1C1A', 14: '#1B1C1A', 10: '#3A3A3A', 11: '#3A3A3A', 12: '#FBF6E4' },
  D: { 0: '#ECE6D8', 1: '#8C8C8C', 2: '#8C8C8C', 15: '#8C8C8C', 3: '#E2605A', 4: '#FF9F55', 9: '#FF6B5E', 5: '#E8C04A', 6: '#3CC777', 7: '#8FA8FF', 8: '#5CC8FF', 13: '#ECE6D8', 14: '#ECE6D8', 10: '#CFC8B8', 11: '#CFC8B8', 12: '#15171C' },
};
// ترتيب دليل روافد ك (LGI) ← مداخل اللوحة، وأسماء الأحكام كما فيه
export const LGI: [rule: string, pal: number[], label: string][] = [
  ['lazim', [3], 'مدّ ٦ حركات لزومًا'], ['jaiz', [4], 'مدّ ٢ أو٤ أو٦ جوازًا'], ['wajib', [9], 'مدّ واجب ٤ أو٥ حركات'], ['tabii', [5], 'مدّ حركتان'],
  ['ghunna', [6], 'إخفاء ومواقع الغنّة (حركتان)'], ['idgham', [1, 2, 15], 'إدغام وما لا يُلفظ'], ['tafkhim', [7], 'تفخيم الراء'], ['qalqala', [8], 'قلقلة'],
];
export const ruleColor = (rule: string, dark: boolean) => { const r = LGI.find((x) => x[0] === rule); return r ? PAL[dark ? 'D' : 'L'][r[1][0]] : ''; };
// أصناف محرّك التجويد ← الأحكام (اللون يُضبط بـ CSS من PAL حسب الوضع)
const RULE = { m6: 'lazim', mW: 'wajib', mJ: 'jaiz', m2: 'tabii', ghn: 'ghunna', sil: 'idgham', raa: 'tafkhim', qlq: 'qalqala' };
export const tj = (t) => tajweed(t, true).replace(/<span class="t-(\w+)">/g, (_, k) => RULE[k] ? '<span class="tj rw" data-tajweed="' + RULE[k] + '">' : '<span>');
const MARKER = "<span class=\"relative inline-flex items-center justify-center w-8 h-8 align-middle\" style=\"color: #E5E2DD;\" aria-label=\"الآية ٢٣\"><svg viewBox=\"0 0 36 36\" class=\"w-8 h-8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M13.2 7.4 C15.2 5.4 16.8 3.6 18 1.8 C19.2 3.6 20.8 5.4 22.8 7.4\"></path><circle cx=\"13\" cy=\"5.2\" r=\"0.9\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"23\" cy=\"5.2\" r=\"0.9\" fill=\"currentColor\" stroke=\"none\"></circle><path d=\"M29.2 16.4 C31.5 17.4 31.5 20.6 29.2 21.6\"></path><path d=\"M6.8 16.4 C4.5 17.4 4.5 20.6 6.8 21.6\"></path><path d=\"M16.2 30.1 Q18 33.6 19.8 30.1\"></path><circle cx=\"18\" cy=\"19\" r=\"11.2\" class=\"fill-dark-surface-container-low\" stroke-width=\"1.15\"></circle><circle cx=\"18\" cy=\"19\" r=\"9.2\" class=\"fill-dark-surface-container-low\" stroke-width=\"0.7\"></circle></svg>";
const BLOCK = '<div class="font-quran font-normal text-headline-md leading-loose text-justify text-pretty min-w-0" style="color: #E5E2DD;" data-design-text-token="headline-md">';
const BISM = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';

/** يبني محتوى #mushaf-page-text لمجموعة آيات بنفس وسوم الستيتش */
export function pageHtml(slice: Ayah[], surahs: Surah[]) {
  let html = '', open = false;
  const close = () => { if (open) { html += '</div>'; open = false; } };
  for (const a of slice) {
    const name = (surahs[a[0] - 1] || [])[1] || '';
    if (a[1] === 1) {
      close();
      html += '<div class="relative w-full flex items-center justify-center my-1"><img src="frames/banner-light.png" alt="" aria-hidden="true" class="rw-ban-l w-full h-auto block select-none pointer-events-none"><img src="frames/banner-dark.png" alt="" aria-hidden="true" class="rw-ban-d w-full h-auto select-none pointer-events-none"><span class="rw-ban-t absolute inset-0 flex items-center justify-center font-quran text-headline-md leading-none" style="color: #E5E2DD;">سورة ' + name + '</span></div>';
      if (a[0] !== 1 && a[0] !== 9) html += '<div class="text-center font-quran text-headline-md leading-relaxed" style="color: #E5E2DD;">' + BISM + '</div>';
    }
    if (!open) { html += BLOCK; open = true; }
    const label = 'سورة ' + name + ' • آية ' + arDigits(a[1]);
    html += '<span class="ayah-item cursor-pointer rounded-sm transition-colors duration-state-change hover:bg-dark-surface-container/75" data-ayah-id="' + a[0] + '-' + a[1] + '" data-ayah-label="' + label + '">' + tj(a[5]) + ' ' + MARKER.replace(/aria-label="[^"]*"/, 'aria-label="الآية ' + arDigits(a[1]) + '"') + '<span class="absolute font-label text-[10px] leading-none tabular-nums" style="color: #E5E2DD;">' + arDigits(a[1]) + '</span></span></span> ';
  }
  close();
  return html;
}

/* ===== خط مجمع الملك فهد QPC V4 الملوّن (خط لكل صفحة) كما في روافد ك ===== */
const qb = import.meta.env.BASE_URL + 'qpc/';
export type QWord = [glyph: string, key: string, text: string];
export type QPage = { p: number; juz: number; hizb: number; s: number; starts: number[]; lines: [line: number, words: QWord[]][] };
const QL: Record<number, Promise<QPage>> = {};
export const pp = (p: number) => ('00' + p).slice(-3);
export function qpcPage(p: number): Promise<QPage> {
  return (QL[p] ||= fetch(qb + 'l/' + pp(p) + '.json').then((r) => { if (!r.ok) throw new Error('qpc ' + p); return r.json(); }));
}
const faces: Record<number, boolean> = {};
let faceStyle: HTMLStyleElement | null = null;
const ov = (P, keep?: number[]) => Object.keys(P).map((k) => { let c = P[k]; if (keep && keep.indexOf(+k) < 0 && !(+k >= 10 && +k <= 12)) c = c + '38'; return k + ' ' + c; }).join(',');
/** يسجّل خط الصفحة ولوحاته: --L/--D العادية، و--Lkx/--Dkx لإبراز حكم واحد (كما في روافد ك) */
export function qpcFace(p: number) {
  const f = 'qcfhafs' + pp(p);
  if (!faces[p]) {
    faces[p] = true;
    if (!faceStyle) { faceStyle = document.createElement('style'); faceStyle.id = 'rw-qpc-faces'; document.head.appendChild(faceStyle); }
    let t = '@font-face{font-family:' + f + ';src:url(' + qb + 'f/p' + pp(p) + '.woff2) format("woff2");font-display:block}.q' + pp(p) + ',.q' + pp(p) + ' span{font-family:' + f + '!important}';
    (['L', 'D'] as const).forEach((m) => {
      const b = m === 'L' ? 0 : 1;
      t += '@font-palette-values --' + m + pp(p) + '{font-family:' + f + ';base-palette:' + b + ';override-colors:' + ov(PAL[m]) + '}';
      LGI.forEach((r, k) => { t += '@font-palette-values --' + m + k + 'x' + pp(p) + '{font-family:' + f + ';base-palette:' + b + ';override-colors:' + ov(PAL[m], r[1]) + '}'; });
    });
    faceStyle.appendChild(document.createTextNode(t));
  }
  return f;
}
export const qpcReady = (p: number) => (document.fonts && document.fonts.load ? document.fonts.load('20px qcfhafs' + pp(p)).catch(() => {}) : Promise.resolve());

/** صفحة المصحف بسطورها الخمسة عشر (ثمانية في الصفحتين الأوليين) بخط الصفحة، ووسوم الستيتش للآيات وترويسة السورة */
export function qpcPageHtml(m: QPage, surahs: Surah[], bsm: string[]) {
  const p = m.p, small = p < 3, nL = small ? 8 : 15;
  const have: Record<number, QWord[]> = {};
  m.lines.forEach((l) => { have[l[0]] = l[1]; });
  const startLine: Record<number, number> = {};
  m.lines.forEach((l) => l[1].forEach((w) => { const k = w[1].split(':'); if (k[1] === '1' && !startLine[+k[0]]) startLine[+k[0]] = l[0]; }));
  const starts = Object.keys(startLine).map(Number).sort((a, b) => startLine[a] - startLine[b]);
  const name = (s: number) => (surahs[s - 1] || [])[1] || '';
  let html = '', bannerAt = -9;
  for (let n = 1; n <= nL; n++) {
    if (have[n]) {
      html += '<div class="rw-ln q' + pp(p) + (small ? ' c' : '') + '">';
      for (const w of have[n]) {
        const [s, a] = w[1].split(':');
        html += '<span class="ayah-item cursor-pointer rounded-sm transition-colors duration-state-change hover:bg-dark-surface-container/75" data-ayah-id="' + s + '-' + a + '" data-ayah-label="سورة ' + name(+s) + ' • آية ' + arDigits(a) + '"' + (w[2] ? ' data-t="' + w[2] + '"' : '') + '>' + w[0] + '</span>';
      }
      html += '</div>';
    } else {
      // سطر فارغ: لا يُرسم فيه شيء إلا إذا كانت سورة تبدأ بعده في هذه الصفحة (اسم السورة ثم البسملة).
      // السطور الفارغة في آخر الصفحة (قبل سورة تبدأ في الصفحة التالية) تبقى فارغة — لا نخترع اسم سورة.
      const nxt = starts.filter((s) => startLine[s] > n)[0];
      if (!nxt) continue;
      const sNo = nxt, gap = startLine[nxt] - n, needB = sNo !== 1 && sNo !== 9;
      // اسم السورة في السطر الذي يسبق البسملة مباشرة (أو الذي يسبق الآية الأولى لسورتي الفاتحة والتوبة)،
      // وكل سطر فارغ آخر قبلها يبقى فارغًا حتى لا يتكرر الاسم.
      if (gap > (needB ? 2 : 1)) continue;
      if (needB && gap === 1 && bannerAt === n - 1 && bsm.length) html += '<div class="rw-bs q001">' + bsm.map((c) => '<span>' + c + '</span>').join('') + '</div>';
      else if (sNo <= 114) { bannerAt = n; html += '<div class="rw-hd relative w-full flex items-center justify-center"><img src="frames/banner-light.png" alt="" aria-hidden="true" class="rw-ban-l w-full h-auto block select-none pointer-events-none"><img src="frames/banner-dark.png" alt="" aria-hidden="true" class="rw-ban-d w-full h-auto select-none pointer-events-none"><span class="rw-ban-t absolute inset-0 flex items-center justify-center font-quran text-headline-md leading-none" style="color: #E5E2DD;">سورة ' + name(sNo) + '</span></div>'; if (needB && gap === 1 && bsm.length) html += '<div class="rw-bs q001">' + bsm.map((c) => '<span>' + c + '</span>').join('') + '</div>'; }
    }
  }
  return html;
}
