import { db } from "./firebase";
import {
  ref,
  onValue,
  off,
  get,
  DataSnapshot,
} from "firebase/database";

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

export function todayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Get today's Hijri date from the phone itself (sunset-based: -1 day) */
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

function mapEntry(key: string, raw: any): DailyCalendarEntry | null {
  if (!raw || typeof raw !== "object") return null;
  return { date: key, ...raw } as DailyCalendarEntry;
}

/**
 * Subscribe to today's calendar entry in real time.
 * Uses Firebase onValue which fires immediately with current data
 * AND again whenever the entry is added or updated.
 * If the entry is published while the app is open, it appears automatically.
 * Returns an unsubscribe function.
 */
export function subscribeTodayCalendar(
  callback: (entry: DailyCalendarEntry | null) => void
): () => void {
  const todayRef = ref(db, `dailyCalendar/${todayKey()}`);
  const handler = (snapshot: DataSnapshot) => {
    const raw = snapshot.val();
    callback(raw && typeof raw === "object" ? mapEntry(todayKey(), raw) : null);
  };
  onValue(todayRef, handler);
  return () => off(todayRef, "value", handler);
}

/** One-time fetch of today's calendar entry (null if not published yet). */
export async function fetchTodayCalendar(): Promise<DailyCalendarEntry | null> {
  const snap = await get(ref(db, `dailyCalendar/${todayKey()}`));
  const raw = snap.val();
  return raw && typeof raw === "object" ? mapEntry(todayKey(), raw) : null;
}

/** Fetch the most recent published entry (fallback if today's not available yet). */
export async function fetchLatestCalendar(): Promise<DailyCalendarEntry | null> {
  try {
    const snap = await get(ref(db, "dailyCalendar"));
    const all = snap.val();
    if (!all || typeof all !== "object") return null;
    const keys = Object.keys(all).sort().reverse();
    if (keys.length === 0) return null;
    const latest = keys[0];
    return mapEntry(latest, all[latest]);
  } catch {
    return null;
  }
}
