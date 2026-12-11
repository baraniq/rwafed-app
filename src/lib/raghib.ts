export type RaghibEntry = { l: string; r: string; p: number; t: string };
export type RaghibData = { title: string; author: string; source: string; entries: RaghibEntry[] };
let P: Promise<RaghibData> | null = null;
export const getRaghib = (): Promise<RaghibData> => (P ||= fetch('data/raghib.json').then((r) => r.json()));
/** تطبيع: حذف التشكيل والتطويل وتوحيد الألف والياء والتاء المربوطة */
export const norm = (s: string) => s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
/** مداخل محتملة لكلمة: حروف الجذر تقع بالترتيب داخل الكلمة (بعد حذف «ال» وما شابهها) — تقريب لا تحليل صرفي */
export function candidates(word: string, entries: RaghibEntry[]): RaghibEntry[] {
  const w = norm(word).replace(/^(ال|وال|بال|فال|لل)/, '');
  if (w.length < 2) return [];
  return entries.filter((e) => {
    const r = norm(e.r).replace(/\s/g, ''); if (r.length < 2 || r.length > w.length) return false;
    let i = 0; for (const c of w) if (c === r[i]) i++;
    return i === r.length && (r.length >= 3 || w.length <= 4);
  });
}
