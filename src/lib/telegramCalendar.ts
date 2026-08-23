import type { DailyCalendarEntry } from "./dailyCalendar";
import { CapacitorHttp } from "@capacitor/core";

const CHANNEL_URL = "https://t.me/s/Sadaka_Ta";
const CACHE_KEY = "tgCalendarCache";
const CACHE_TTL = 30 * 60 * 1000;

const ARABIC_NUM_MAP: Record<string, string> = {
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
  "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
};

const ARABIC_MONTHS: Record<string, string> = {
  "يناير": "01", "فبراير": "02", "مارس": "03", "أبريل": "04",
  "أيار": "05", "يونيو": "06", "يوليو": "07", "آب": "08",
  "أغسطس": "08", "سبتمبر": "09", "أكتوبر": "10", "نوفمبر": "11", "ديسمبر": "12",
};

const ARABIC_WEEKDAYS: Record<string, string> = {
  "الأحد": "الأحد", "الاثنين": "الإثنين", "الثلاثاء": "الثلاثاء",
  "الأربعاء": "الأربعاء", "الخميس": "الخميس", "الجمعة": "الجمعة", "السبت": "السبت",
};

function toWesternDigits(s: string): string {
  return s.replace(/[\u0660-\u0669]/g, (c) => ARABIC_NUM_MAP[c] || c);
}

function parseGregorianDate(text: string): string | null {
  const m = text.match(/[◀➤]\s*(\d+)\s*\/\s*([^\s\/]+)\s*\/\s*(\d{4})\s*م/);
  if (!m) {
    const m2 = text.match(/(\d+)\s*\/\s*([^\s\/]+)\s*\/\s*(\d{4})\s*م/);
    if (!m2) return null;
    const day = toWesternDigits(m2[1]).padStart(2, "0");
    const monthKey = m2[2].replace(/[""]/g, "").trim();
    const month = ARABIC_MONTHS[monthKey];
    const year = toWesternDigits(m2[3]);
    if (!month) return null;
    return `${year}-${month}-${day}`;
  }
  const day = toWesternDigits(m[1]).padStart(2, "0");
  const monthKey = m[2].replace(/[""]/g, "").trim();
  const month = ARABIC_MONTHS[monthKey];
  const year = toWesternDigits(m[3]);
  if (!month) return null;
  return `${year}-${month}-${day}`;
}

function extractWeekday(text: string): string {
  const m = text.match(/ليوم\s+(\S+?):/);
  if (m) {
    const name = m[1].trim();
    return ARABIC_WEEKDAYS[name] || name;
  }
  return "";
}

function extractHijri(text: string): string {
  const m = text.match(/[◀➤]\s*([\d٠-٩]+\s*\/\s*[^\s\/]+\s*\/\s*[\d٠-٩]+)\s*هـ/);
  return m ? m[1].trim() : "";
}

function extractSection(text: string, marker: string, nextMarkers: string[]): string {
  const idx = text.indexOf(marker);
  if (idx === -1) return "";
  const start = idx + marker.length;
  let end = text.length;
  for (const nm of nextMarkers) {
    const ni = text.indexOf(nm, start);
    if (ni !== -1 && ni < end) end = ni;
  }
  return text.substring(start, end).replace(/^\s*[:\-]?\s*/, "").trim();
}

function parsePostText(fullText: string, key: string): DailyCalendarEntry | null {
  const gregorian = parseGregorianDate(fullText);
  if (!gregorian) return null;

  const weekday = extractWeekday(fullText);
  const hijri = extractHijri(fullText);

  const markers = [
    "🗓 وقائع اليوم",
    "🚩 من نفحات زيارة عاشوراء",
    "✨ من فضائل أمير المؤمنين",
    "۞ حكمة اليوم",
    "🕊️ من سيرة الإمام المنتظر",
    "۞ زيارة اليوم",
    "🤲 دعاء يوم",
    "🛡 تعويذة يوم",
    "📿 ذكر اليوم",
    "📿 الاستغفار اليومي المعتبر",
    "📿 أذكار عامة",
    "📖 الورد القرآني",
    "💰 صدقة اليوم",
    "🚿 تنبيهات فقهية",
    "⚠️ تنبيه",
    "🔰 السفر",
    "🔰 المقاربة الزوجية",
    "🔰 إقتناء الملابس",
    "🔰 إصلاح الشعر",
    "🔰 تقليم الأظافر",
  ];

  const find = (marker: string) => {
    const idx = fullText.indexOf(marker);
    if (idx === -1) return "";
    const start = idx + marker.length;
    let end = fullText.length;
    for (const nm of markers) {
      if (nm === marker) continue;
      const ni = fullText.indexOf(nm, start);
      if (ni !== -1 && ni < end) end = ni;
    }
    let result = fullText.substring(start, end);
    result = result.replace(/^[\s:\-историка]*/, "").trim();
    const markers2 = ["📌 ملاحظة", "الدروع الواقية", " books"];
    for (const m2 of markers2) {
      const mi = result.indexOf(m2);
      if (mi !== -1) result = result.substring(0, mi).trim();
    }
    return result;
  };

  const travelBlock = find("🔰 السفر");
  const travelVerdict = travelBlock.replace(/🔰\s*السفر\s*/, "").trim();

  const maritalBlock = find("🔰 المقاربة الزوجية");
  const maritalVerdict = maritalBlock.replace(/🔰\s*المقاربة الزوجية[^:]*:\s*/, "").trim();

  const clothesBlock = find("🔰 إقتناء الملابس");
  const clothesVerdict = clothesBlock.replace(/🔰\s*إقتناء الملابس[^:]*:\s*/, "").trim();

  const hairBlock = find("🔰 إصلاح الشعر");
  const hairVerdict = hairBlock.replace(/🔰\s*إصلاح الشعر[^:]*:\s*/, "").trim();

  const nailsBlock = find("🔰 تقليم الأظافر");
  const nailsVerdict = nailsBlock.replace(/🔰\s*تقليم الأظافر\s*/, "").trim();

  const fiqhBlock = find("🚿 تنبيهات فقهية");
  const warningBlock = find("⚠️ تنبيه");

  const duaMarker = `🤲 دعاء يوم ${weekday.replace(/[^\u0600-\u06FF]/g, "")}`;
  const duaBlock = find(duaMarker) || find("🤲 دعاء يوم");

  const taweezhMarker = `🛡 تعويذة يوم ${weekday.replace(/[^\u0600-\u06FF]/g, "")}`;
  const taweezhBlock = find(taweezhMarker) || find("🛡 تعويذة يوم");

  const cleanBlock = (b: string) => {
    return b.replace(/^[\s:\-]+/, "").replace(/[\n\s]+/g, " ").trim();
  };

  return {
    date: key,
    weekday,
    gregorian: fullText.match(/[◀➤]\s*[\d٠-٩]+\s*\/\s*[^\s\/]+\s*\/\s*\d{4}\s*م/)?.[0]?.replace(/[◀➤]/g, "").trim() || gregorian,
    hijri: hijri + " هـ",
    events: cleanBlock(find("🗓 وقائع اليوم")),
    warning: warningBlock ? cleanBlock(warningBlock) : undefined,
    nufahat: cleanBlock(find("🚩 من نفحات زيارة عاشوراء")),
    fadael: cleanBlock(find("✨ من فضائل أمير المؤمنين")),
    hikma: cleanBlock(find("۞ حكمة اليوم")),
    sira: cleanBlock(find("🕊️ من سيرة الإمام المنتظر")),
    ziyara: cleanBlock(find("۞ زيارة اليوم")),
    dua: cleanBlock(duaBlock),
    taweezh: cleanBlock(taweezhBlock),
    dhikr: cleanBlock(find("📿 ذكر اليوم")),
    istighfar: cleanBlock(find("📿 الاستغفار اليومي المعتبر")),
    adhkar: cleanBlock(find("📿 أذكار عامة")),
    wird: cleanBlock(find("📖 الورد القرآني")),
    sadaqa: cleanBlock(find("💰 صدقة اليوم")),
    fiqh: fiqhBlock ? cleanBlock(fiqhBlock) : "",
    travel: cleanBlock(travelVerdict),
    marital: cleanBlock(maritalVerdict),
    clothes: cleanBlock(clothesVerdict),
    hair: cleanBlock(hairVerdict),
    nails: cleanBlock(nailsVerdict),
  };
}

interface CacheData {
  entries: Record<string, DailyCalendarEntry>;
  timestamp: number;
}

function loadCache(): CacheData | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveCache(data: CacheData) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch { /* ignore */ }
}

function extractPosts(html: string): string[] {
  const posts: string[] = [];
  const regex = /class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    let text = match[1];
    text = text.replace(/<br\s*\/?>/gi, "\n");
    text = text.replace(/<[^>]+>/g, "");
    text = text.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
    text = text.trim();
    if (text.includes("التقويم_الإسلامي") || text.includes("التقويم")) {
      posts.push(text);
    }
  }
  return posts;
}

export async function fetchTodayFromTelegram(
  todayGregorianKey: string
): Promise<DailyCalendarEntry | null> {
  const cache = loadCache();
  if (cache && cache.entries[todayGregorianKey] && Date.now() - cache.timestamp < CACHE_TTL) {
    return cache.entries[todayGregorianKey];
  }

  try {
    const resp = await CapacitorHttp.get({ url: CHANNEL_URL });
    const html = resp.data as string;
    if (!html || typeof html !== "string") return cache?.entries[todayGregorianKey] || null;
    const posts = extractPosts(html);

    const newCache: CacheData = {
      entries: cache?.entries || {},
      timestamp: Date.now(),
    };

    for (const post of posts) {
      const gregKey = parseGregorianDate(post);
      if (gregKey) {
        const entry = parsePostText(post, gregKey);
        if (entry) {
          newCache.entries[gregKey] = entry;
        }
      }
    }

    saveCache(newCache);
    return newCache.entries[todayGregorianKey] || null;
  } catch {
    return cache?.entries[todayGregorianKey] || null;
  }
}

export async function fetchAllFromTelegram(): Promise<Record<string, DailyCalendarEntry>> {
  const cache = loadCache();
  if (cache && Date.now() - cache.timestamp < CACHE_TTL) {
    return cache.entries;
  }

  try {
    const resp = await CapacitorHttp.get({ url: CHANNEL_URL });
    const html = resp.data as string;
    if (!html || typeof html !== "string") return cache?.entries || {};
    const posts = extractPosts(html);

    const newCache: CacheData = {
      entries: cache?.entries || {},
      timestamp: Date.now(),
    };

    for (const post of posts) {
      const gregKey = parseGregorianDate(post);
      if (gregKey) {
        const entry = parsePostText(post, gregKey);
        if (entry) {
          newCache.entries[gregKey] = entry;
        }
      }
    }

    saveCache(newCache);
    return newCache.entries;
  } catch {
    return cache?.entries || {};
  }
}
