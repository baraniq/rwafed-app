/** التاريخ الهجري من تقويم الجهاز (أم القرى) مع إزاحة يدوية يضبطها المستخدم من الإعدادات */
export function hijri(offsetDays: number, d = new Date()) {
  const t = new Date(d.getTime() + (offsetDays - 1) * 86400000); // كما في روافد ك: الافتراضي يتأخر عن أم القرى بيوم (حساب العراق)
  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-arab', o).format(t);
  return {
    day: fmt({ day: 'numeric' }),
    month: fmt({ month: 'long' }),
    year: fmt({ year: 'numeric' }).replace(/\s*هـ$/, ''),
  };
}

export function gregorian(d = new Date()) {
  return new Intl.DateTimeFormat('ar-IQ', { weekday: 'long', day: 'numeric', month: 'long' }).format(d);
}

export function weekdayAr(d = new Date()) {
  return new Intl.DateTimeFormat('ar', { weekday: 'long' }).format(d);
}

const NUM = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { year: 'numeric', month: 'numeric', day: 'numeric' });
/** التاريخ الهجري رقميًا بالطريقة نفسها (للتقويم): { y, m, d } */
export function hijriNum(d: Date, offsetDays: number) {
  const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - 1 + offsetDays);
  const o: Record<string, number> = {};
  NUM.formatToParts(x).forEach((p) => { if (p.type === 'year' || p.type === 'month' || p.type === 'day') o[p.type] = parseInt(p.value, 10); });
  return { y: o.year, m: o.month, d: o.day };
}
