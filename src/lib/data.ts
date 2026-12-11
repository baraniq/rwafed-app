/** بيانات الأدعية والزيارات: منقولة حرفيًا من روافد ك (safina_duas.json + الصحيفة السجادية من duas.json + حديث الكساء) */

export interface Section { key: string; title: string; icon: string; count: number }
export interface Dua { id: string; title: string; virtue: string; time: string; source?: string; paragraphs: string[] }
export type IndexEntry = [id: string, title: string, section: string];

const base = import.meta.env.BASE_URL + 'data/duas/';
const cache = new Map<string, Promise<unknown>>();

function load<T>(file: string): Promise<T> {
  if (!cache.has(file)) {
    cache.set(file, fetch(base + file).then((r) => {
      if (!r.ok) throw new Error('تعذّر تحميل ' + file);
      return r.json();
    }).catch((e) => { cache.delete(file); throw e; }));
  }
  return cache.get(file) as Promise<T>;
}

export const getSections = () => load<Section[]>('sections.json');
export const getIndex = () => load<IndexEntry[]>('index.json');
export const getSection = (key: string) => load<Dua[]>(key + '.json');
export async function getDua(section: string, id: string) {
  return (await getSection(section)).find((d) => d.id === id);
}

/** تطبيع للبحث: حذف التشكيل والتطويل وتوحيد الألف والياء والتاء المربوطة */
export function normalize(s: string): string {
  return s
    .replace(/[ً-ٰٟۖ-ۭـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ىی]/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ک/g, 'ك')
    .replace(/\s+/g, ' ')
    .trim();
}

export const arNum = (n: number) => n.toLocaleString('ar-EG');
