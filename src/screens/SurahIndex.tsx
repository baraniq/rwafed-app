// فهرس المصحف بتصميم ستيتش (الفهارس): خمسة تبويبات، تقسيم سورة/جزء/حزب، شرائط الأجزاء بأرقام صفحاتها، نجمة المفضلة. كل البيانات حقيقية من نص المصحف.
import { useMemo, useState } from 'react';
import { useAsync } from '../lib/hooks';
import { getAyat, getSurahs, arDigits } from '../lib/quran';
import { settings, useStore } from '../lib/store';
import { KAABA, MOSQUE, JUZ_STAR } from '../lib/indexIcons';

type Top = 'idx' | 'marks' | 'favs' | 'notes' | 'other';
type Seg = 'surah' | 'juz' | 'hizb';
const FAV = 'rawafed_fav_surahs', MARKS = 'rawafed_mushaf_marks', NOTES = 'rw_ayah_notes';
const HTML = (h: string, cls = '') => <span className={cls} aria-hidden={'true'} dangerouslySetInnerHTML={{ __html: h }} />;
const PETALS = ['<path d="M13.2 12c2.1-2.1 4.1-2.1 5.6 0-1.5 2.1-3.5 2.1-5.6 0z"/>', '<path d="M10.8 12c-2.1-2.1-4.1-2.1-5.6 0 1.5 2.1 3.5 2.1 5.6 0z"/>', '<path d="M12 10.8c-2.1-2.1-2.1-4.1 0-5.6 2.1 1.5 2.1 3.5 0 5.6z"/>', '<path d="M12 13.2c-2.1 2.1-2.1 4.1 0 5.6 2.1-1.5 2.1-3.5 0-5.6z"/>'];
// الحزب بكامله = ٤ بتلات، ثم بتلة واحدة (١/٤)، اثنتان (١/٢)، ثلاث (٣/٤)
const petalSvg = (qIdx: number) => JUZ_STAR.replace(/<g fill="currentColor"[\s\S]*<\/g>/, '<g fill="currentColor" transform="translate(0 0)">' + (qIdx === 0 ? PETALS.join('') : qIdx === 1 ? PETALS[0] : qIdx === 2 ? PETALS[0] + PETALS[1] : PETALS[0] + PETALS[1] + PETALS[2]) + '</g>');
const QPRE = ['', '١/٤ ', '١/٢ ', '٣/٤ '];
const readJson = <T,>(k: string, d: T): T => { try { return JSON.parse(localStorage.getItem(k) || '') as T; } catch { return d; } };

export default function SurahIndex() {
  const { data: ayat } = useAsync(getAyat, []);
  const { data: surahs } = useAsync(getSurahs, []);
  const dark = useStore(settings).mode === 'black';
  const [top, setTop] = useState<Top>('idx');
  const [seg, setSeg] = useState<Seg>(() => (/seg=(juz|hizb)/.exec(location.hash)?.[1] as Seg) || 'surah');
  const [q, setQ] = useState('');
  const [favs, setFavs] = useState<number[]>(() => readJson<number[]>(FAV, []));
  const marks = readJson<number[]>(MARKS, []);
  const notes = readJson<Record<string, string[]>>(NOTES, {});
  const toggleFav = (n: number) => { const next = favs.includes(n) ? favs.filter((x) => x !== n) : [...favs, n]; setFavs(next); localStorage.setItem(FAV, JSON.stringify(next)); };
  const bar = dark ? '#4A5F73' : '#B59F8A';
  const barText = dark ? '#F2EFE9' : '#1D1C14';
  const segOn = dark ? { background: '#B8CCE0', color: '#0F0E0D' } : { background: '#3F2D1B', color: '#FFFFFF' };
  const segLine = dark ? '#B8CCE0' : '#3F2D1B';
  const searchBg = dark ? '#2C2D30' : '#E5E0D8';
  const headBg = dark ? '#1E2022' : '#EFE8D8';
  const info = useMemo(() => {
    if (!ayat || !surahs) return null;
    const firstPage: number[] = [], firstJuz: number[] = [];
    const juz: { page: number; ayahs: number; names: number[] }[] = [];
    const quarters: { s: number; a: number; p: number }[] = [];
    ayat.forEach((a) => {
      if (!firstPage[a[0]]) { firstPage[a[0]] = a[2]; firstJuz[a[0]] = a[3]; }
      const J = juz[a[3]] || (juz[a[3]] = { page: a[2], ayahs: 0, names: [] });
      J.ayahs++; if (!J.names.includes(a[0])) J.names.push(a[0]);
      if (!quarters[a[4]]) quarters[a[4]] = { s: a[0], a: a[1], p: a[2] };
    });
    return { firstPage, firstJuz, juz, quarters };
  }, [ayat, surahs]);
  const term = q.trim();
  const match = (s: [number, string, number, string]) => !term || (s[1] + ' ' + s[0] + ' ' + arDigits(s[0])).includes(term);
  const ROW = 'w-full px-gutter-md py-gutter-md border-b border-dark-outline/25 flex items-center justify-between gap-gutter-sm';

  const surahRow = (s: [number, string, number, string]) => (
    <div key={s[0]} className={ROW}>
      <a href={'#/mushaf?page=' + info!.firstPage[s[0]]} className="flex items-center gap-gutter-sm min-w-0 flex-1">
        <span className="text-dark-primary shrink-0">{HTML(s[3] === 'مكية' ? KAABA : MOSQUE)}</span>
        <span className="font-title text-title-md text-dark-on-surface truncate">{arDigits(s[0])}. <span className="font-surah">{s[1]}</span></span>
      </a>
      <div className="flex items-center gap-gutter-md shrink-0">
        <button type={'button'} onClick={() => toggleFav(s[0])} aria-label={'تفضيل سورة ' + s[1]} aria-pressed={favs.includes(s[0])} className="p-gutter-xs text-dark-primary">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill={favs.includes(s[0]) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.9l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z" /></svg>
        </button>
        <span className="inline-flex items-center justify-between gap-1 min-w-[74px] px-gutter-sm py-gutter-xs rounded-sm border border-dark-outline/60 text-dark-on-surface font-label text-label-sm"><span>{arDigits(s[2])}</span><span>{s[2] >= 3 && s[2] <= 10 ? 'آيات' : 'آية'}</span></span>
        <span className="font-title text-title-md text-dark-on-surface min-w-[28px] text-left tabular-nums">{arDigits(info!.firstPage[s[0]])}</span>
      </div>
    </div>
  );
  const juzBar = (j: number, page: number) => (
    <div key={'j' + j} className="w-full px-gutter-md py-gutter-xs flex items-center justify-between font-title text-title-md" style={{ background: bar, color: barText }}>
      <span>الجزء {arDigits(j)}</span><span>{arDigits(page)}</span>
    </div>
  );
  const empty = (t: string) => <p className="p-gutter-xl text-center font-title text-title-md text-dark-on-surface-variant">{t}</p>;

  let body: React.ReactNode = null;
  if (info && surahs && ayat) {
    if (top === 'idx' && seg === 'surah') {
      const out: React.ReactNode[] = []; let lastJ = 0;
      const list = surahs.filter(match);
      list.forEach((s) => { const j = info.firstJuz[s[0]]; if (!term) { for (let x = lastJ + 1; x <= j; x++) { out.push(juzBar(x, info.juz[x].page)); lastJ = x; } } out.push(surahRow(s)); });
      if (!term) for (let x = lastJ + 1; x <= 30; x++) out.push(juzBar(x, info.juz[x].page));
      body = out;
    } else if (top === 'idx' && seg === 'juz') {
      body = Array.from({ length: 30 }, (_, i) => i + 1).filter((j) => !term || ('الجزء ' + j + ' ' + arDigits(j) + ' ' + info.juz[j].names.map((n) => surahs[n - 1][1]).join(' ')).includes(term)).map((j) => {
        const J = info.juz[j]; return (
          <a key={j} href={'#/mushaf?page=' + J.page} className={ROW}>
            <span className="flex items-center gap-gutter-sm min-w-0 flex-1">
              <span className="text-[#BFA98B] shrink-0">{HTML(JUZ_STAR)}</span>
              <span className="font-title text-title-md text-dark-on-surface shrink-0">الجزء {arDigits(j)}</span>
              <span className="font-title text-title-md text-dark-on-surface truncate">{J.names.map((n) => surahs[n - 1][1]).join('، ')}</span>
            </span>
            <span className="flex items-center gap-gutter-md shrink-0">
              <span className="font-label text-label-md text-dark-on-surface">{arDigits(J.ayahs)} آية</span>
              <span className="font-title text-title-md text-dark-on-surface min-w-[28px] text-left tabular-nums">{arDigits(J.page)}</span>
            </span>
          </a>);
      });
    } else if (top === 'idx') {
      const out: React.ReactNode[] = [];
      for (let j = 1; j <= 30; j++) {
        const rows: React.ReactNode[] = [];
        for (let k = 0; k < 8; k++) {
          const qn = (j - 1) * 8 + k + 1, Q = info.quarters[qn]; if (!Q) continue;
          const hizb = Math.ceil(qn / 4), qi = (qn - 1) % 4, title = QPRE[qi] + 'الحزب ' + arDigits(hizb);
          if (term && !(title + ' ' + surahs[Q.s - 1][1] + ' ' + hizb).includes(term)) continue;
          rows.push(
            <a key={qn} href={'#/mushaf?page=' + Q.p} className={ROW}>
              <span className="flex items-center gap-gutter-sm min-w-0 flex-1">
                <span className="text-[#BFA98B] shrink-0">{HTML(petalSvg(qi))}</span>
                <span className="font-title text-title-md text-dark-on-surface">{title}</span>
              </span>
              <span className="font-title text-title-md text-dark-on-surface shrink-0"><span className="font-surah">{surahs[Q.s - 1][1]}</span>: {arDigits(Q.a)}</span>
              <span className="font-title text-title-md text-dark-on-surface shrink-0 min-w-[78px] text-left">الصفحة {arDigits(Q.p)}</span>
            </a>);
        }
        if (rows.length) out.push(juzBar(j, info.juz[j].page), ...rows);
      }
      body = out;
    } else if (top === 'favs') {
      const l = surahs.filter((s) => favs.includes(s[0]) && match(s));
      body = l.length ? l.map(surahRow) : empty('لا توجد سور في المفضلة بعد. اضغط على النجمة لإضافة سورة.');
    } else if (top === 'notes') {
      const ids = Object.keys(notes).filter((id) => (notes[id] || [])[0]);
      body = ids.length ? ids.map((id) => {
        const [sn, an] = id.split('-').map(Number), a = ayat.find((x) => x[0] === sn && x[1] === an);
        return (
          <a key={id} href={'#/mushaf?page=' + (a ? a[2] : 1)} className={ROW + ' flex-col !items-stretch !gap-1'}>
            <span className="flex items-center justify-between"><span className="font-title text-title-md text-dark-on-surface">{arDigits(sn)}. <span className="font-surah">{surahs[sn - 1][1]}</span> • آية {arDigits(an)}</span><span className="font-label text-label-sm text-dark-primary">{a ? 'ص ' + arDigits(a[2]) : ''}</span></span>
            <span className="font-label text-label-md text-dark-on-surface-variant line-clamp-2">{notes[id][0]}</span>
          </a>);
      }) : empty('لا توجد ملاحظات مسجلة حاليًا. المس آية في المصحف ثم «ملاحظة».');
    } else if (top === 'other') {
      body = ([['#/mushaf/format', 'خيارات عرض المصحف', 'الخط والعرض والتنسيق'], ['#/s/GroupKhatma', 'الختمات الجماعية', 'شارك في ختم القرآن مع المؤمنين'], ['#/s/ListenOptions', 'خيارات الاستماع', 'القارئ ونطاق التشغيل']] as const).map(([h, t, d]) => (
        <a key={h} href={h} className={ROW}>
          <span className="flex flex-col"><span className="font-title text-title-md text-dark-on-surface">{t}</span><span className="font-label text-label-sm text-dark-on-surface-variant">{d}</span></span>
          <span className="material-symbols-outlined text-dark-primary" aria-hidden={'true'}>chevron_left</span>
        </a>));
    } else {
      body = marks.length ? [...marks].sort((a, b) => a - b).map((p) => {
        const a = ayat.find((x) => x[2] === p); return (
          <a key={p} href={'#/mushaf?page=' + p} className={ROW}>
            <span className="font-title text-title-md text-dark-on-surface">{a ? arDigits(a[0]) + '. ' : ''}<span className="font-surah">{a ? surahs[a[0] - 1][1] : ''}</span> — صفحة {arDigits(p)}</span>
            <span className="font-label text-label-sm text-dark-primary">{a ? 'الجزء ' + arDigits(a[3]) : ''}</span>
          </a>);
      }) : empty('لا علامات بعد. المس أيقونة العلامة في أعلى أي صفحة.');
    }
  }
  const TOPS: [Top, string][] = [['idx', 'الفهرس'], ['marks', 'العلامة'], ['favs', 'المفضلة'], ['notes', 'الملاحظات'], ['other', 'أخرى']];
  const SEGS: [Seg, string][] = [['surah', 'سورة'], ['juz', 'جزء'], ['hizb', 'حزب']];
  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-dark-surface text-dark-on-surface flex flex-col pb-24">
      <header className="sticky top-0 z-20" style={{ background: headBg }}>
        <div className="px-gutter-lg pt-gutter-md pb-gutter-sm flex items-center gap-gutter-md">
          <a href={'#/mushaf'} aria-label={'رجوع إلى المصحف'} className="p-gutter-xs" style={{ color: '#1E88E5' }}>
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
          </a>
          <h1 className="font-title text-title-md">الفهرس</h1>
        </div>
        <nav aria-label={'تبويبات الفهرس'} className="grid grid-cols-5 border-b border-dark-outline/20">
          {TOPS.map(([k, l]) => (
            <button key={k} type={'button'} onClick={() => setTop(k)} aria-current={top === k} className={'py-gutter-sm text-center font-title text-title-md border-b-2 ' + (top === k ? 'text-dark-on-surface' : 'border-transparent text-dark-on-surface-variant')} style={top === k ? { borderColor: segLine } : undefined}>{l}</button>
          ))}
        </nav>
      </header>
      <section className="px-gutter-md pt-gutter-md pb-gutter-sm flex flex-col gap-gutter-sm">
        {top === 'idx' && (
          <div role={'tablist'} aria-label={'التقسيم'} className="grid grid-cols-3 rounded-sm overflow-hidden" style={{ border: '1px solid ' + segLine }}>
            {SEGS.map(([k, l], i) => (
              <button key={k} type={'button'} role={'tab'} aria-selected={seg === k} onClick={() => setSeg(k)} className={'py-gutter-xs text-center font-label text-label-md ' + (seg === k ? '' : 'text-dark-on-surface')} style={seg === k ? segOn : i === 1 ? { borderInline: '1px solid ' + segLine } : undefined}>{l}</button>
            ))}
          </div>
        )}
        <div className="relative flex items-center rounded px-gutter-md py-gutter-sm" style={{ background: searchBg }}>
          <svg className="w-5 h-5 text-dark-on-surface-variant shrink-0 ml-gutter-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} type={'search'} aria-label={'بحث في الفهرس'} placeholder={'بحث في الفهرس'} className="w-full bg-transparent border-0 p-0 font-title text-title-md text-dark-on-surface placeholder:text-dark-on-surface-variant focus:ring-0 focus:outline-none" />
        </div>
      </section>
      <main className="flex-1 flex flex-col">{body}</main>
      <div className="fixed bottom-0 inset-x-0 z-20 w-full max-w-md mx-auto">
        <nav aria-label={'التنقل الرئيسي'} className="grid grid-cols-4 px-gutter-sm py-gutter-xs bg-dark-surface-container-lowest border-t border-dark-outline-variant">
          {([['#/', 'home', 'الرئيسية'], ['#/mushaf', 'menu_book', 'المصحف'], ['#/duas', 'auto_stories', 'الأدعية'], ['#/more', 'grid_view', 'المزيد']] as const).map(([h, ic, l]) => (
            <a key={h} href={h} aria-current={h === '#/mushaf' ? 'page' : undefined} className={'flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs ' + (h === '#/mushaf' ? 'text-dark-primary' : 'text-dark-on-surface-variant')}>
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>{ic}</span>
              <span className="font-label text-label-sm">{l}</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
