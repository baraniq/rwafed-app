/** مواقيت الصلاة بحزمة adhan، بطرق الحساب التي في شاشة «نظام أوقات الصلاة» (59) */
import { CalculationMethod, CalculationParameters, Coordinates, Madhab, PrayerTimes, Qibla } from 'adhan';
import { prayerPrefs } from './store';

export type Method = 'qom' | 'tehran' | 'karachi' | 'ummalqura';
export type PrayerKey = 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
export const PRAYER_AR: Record<PrayerKey, string> = { fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' };

function params(m: Method): CalculationParameters {
  let p: CalculationParameters;
  if (m === 'tehran') p = CalculationMethod.Tehran();
  else if (m === 'karachi') p = CalculationMethod.Karachi();
  else if (m === 'ummalqura') p = CalculationMethod.UmmAlQura();
  else { p = CalculationMethod.Other(); p.fajrAngle = 16; p.ishaAngle = 14; p.maghribAngle = 4; } // معهد اللواء — قم
  p.madhab = Madhab.Shafi;
  return p;
}

/** أوقات يوم معيّن بعد تطبيق تعديل الدقائق؛ raw = قبل التعديل */
export function prayerTimes(date = new Date(), raw = false, method?: Method): Record<PrayerKey, Date> {
  const s = prayerPrefs.get();
  const t = new PrayerTimes(new Coordinates(s.lat, s.lng), date, params(method || s.method));
  const out = {} as Record<PrayerKey, Date>;
  (Object.keys(PRAYER_AR) as PrayerKey[]).forEach((k) => {
    out[k] = new Date(t[k].getTime() + (raw ? 0 : (s.adjust[k] || 0) * 60000));
  });
  return out;
}

const ar = (s: string) => s.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
/** «05:14 ص» بأرقام لاتينية كما في الستيتش، أو عربية مع arabic=true */
export function fmt(d: Date, arabic = false) {
  let h = d.getHours();
  const pm = h >= 12;
  h = h % 12 || 12;
  const s = String(h).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ' ' + (pm ? 'م' : 'ص');
  return arabic ? ar(s) : s;
}
export const hm = (d: Date) => { let h = d.getHours() % 12 || 12; return String(h).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
export const ampm = (d: Date) => (d.getHours() >= 12 ? 'م' : 'ص');

/** الصلاة القادمة في نظام الثلاثة أوقات (الفجر، الظهرين، العشاءين) أو الخمسة */
export function nextPrayer(now = new Date()) {
  const five = prayerPrefs.get().system === 5;
  const keys: PrayerKey[] = five ? ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] : ['fajr', 'dhuhr', 'maghrib'];
  const today = prayerTimes(now);
  for (const k of keys) if (today[k] > now) return { key: k, at: today[k], prev: prevOf(k, today, now) };
  const tomorrow = prayerTimes(new Date(now.getTime() + 86400000));
  return { key: 'fajr' as PrayerKey, at: tomorrow.fajr, prev: five ? today.isha : today.maghrib };
}
function prevOf(k: PrayerKey, t: Record<PrayerKey, Date>, now: Date) {
  const order: PrayerKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const i = order.indexOf(k);
  if (i > 0) return t[order[i - 1]];
  const y = prayerTimes(new Date(now.getTime() - 86400000));
  return y.isha;
}
export const SHIA_NAME: Partial<Record<PrayerKey, string>> = { fajr: 'الفجر', dhuhr: 'الظهرين', maghrib: 'العشاءين' };

export function countdown(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, '0')).join(':');
}

/** اتجاه القبلة بالدرجات من الشمال لموقع المستخدم المحفوظ */
export const qiblaDeg = () => { const s = prayerPrefs.get(); return Qibla(new Coordinates(s.lat, s.lng)); };
/** اسم الجهة كما في الستيتش (١٩٨° جنوب غرب): الجهة الأصلية إن كانت ضمن ١٠°، وإلا الربع */
export const dirName = (d: number) => { const x = ((d % 360) + 360) % 360; const C = ['شمال', 'شرق', 'جنوب', 'غرب', 'شمال']; const k = Math.round(x / 90); if (Math.abs(x - k * 90) <= 10) return C[k]; return ['شمال شرق', 'جنوب شرق', 'جنوب غرب', 'شمال غرب'][Math.floor(x / 90)]; };
