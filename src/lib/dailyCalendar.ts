export interface DailyCalendarEntry {
  date: string;
  weekday: string;
  gregorian: string;
  hijri: string;
  events: string;
  warning?: string;
  nufahat: string;
  fadael: string;
  hikma: string;
  sira: string;
  ziyara: string;
  dua: string;
  taweezh: string;
  dhikr: string;
  istighfar: string;
  adhkar: string;
  wird: string;
  sadaqa: string;
  fiqh: string;
  travel: string;
  marital: string;
  clothes: string;
  hair: string;
  nails: string;
}

import { fetchTodayFromTelegram } from "./telegramCalendar";

export function todayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getPhoneHijri(d: Date = new Date()): string {
  try {
    const shifted = new Date(d);
    shifted.setDate(shifted.getDate() - 1);
    return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(shifted);
  } catch {
    return "";
  }
}

let currentCallback: ((entry: DailyCalendarEntry | null) => void) | null = null;
let pollTimer: ReturnType<typeof setInterval> | null = null;

export function subscribeTodayCalendar(
  callback: (entry: DailyCalendarEntry | null) => void
): () => void {
  currentCallback = callback;
  const key = todayKey();

  fetchTodayFromTelegram(key).then((entry) => {
    if (currentCallback === callback) {
      callback(entry);
    }
  });

  if (pollTimer) clearInterval(pollTimer);
  pollTimer = setInterval(() => {
    const k = todayKey();
    fetchTodayFromTelegram(k).then((entry) => {
      if (currentCallback === callback && entry) {
        callback(entry);
      }
    });
  }, 5 * 60 * 1000);

  return () => {
    if (currentCallback === callback) currentCallback = null;
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
  };
}

export async function fetchTodayCalendar(): Promise<DailyCalendarEntry | null> {
  return fetchTodayFromTelegram(todayKey());
}
