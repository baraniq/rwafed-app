// ترحيل بيانات المستخدم من النسخة القديمة (7.x) إلى هذه النسخة عند أول تشغيل بعد التحديث.
// لا يحذف شيئًا من المفاتيح القديمة (تبقى كما هي)، ويكتب فقط ما لم يكن للمستخدم قيمة جديدة له.
// يجب استيراده أول ملف في main.tsx، لأن store.ts يقرأ التخزين عند تحميله.
const FLAG = 'rw_legacy_migrated_v8';

function readJson(key: string): unknown {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch { return null; }
}

try {
  if (!localStorage.getItem(FLAG)) {
    // 1) موقع المستخدم (مواقيت الصلاة)
    const c = readJson('naseem_coords') as { latitude?: number; longitude?: number } | null;
    if (c && typeof c.latitude === 'number' && typeof c.longitude === 'number' && !localStorage.getItem('rawafed.prayer')) {
      localStorage.setItem('rawafed.prayer', JSON.stringify({ lat: c.latitude, lng: c.longitude, city: 'موقعي' }));
    }
    // 2) علامات المصحف: كانت {صفحة: وصف}، وصارت قائمة صفحات
    const b = readJson('naseem_bookmarks') as Record<string, string> | null;
    if (b && typeof b === 'object') {
      const pages = Object.keys(b).map(Number).filter((n) => n >= 1 && n <= 604);
      const cur = (readJson('rawafed_mushaf_marks') as number[] | null) || [];
      const merged = Array.from(new Set([...cur, ...pages])).sort((x, y) => x - y);
      if (merged.length) localStorage.setItem('rawafed_mushaf_marks', JSON.stringify(merged));
    }
    localStorage.setItem(FLAG, '1');
  }
} catch { /* التخزين غير متاح: نتجاوز */ }

export {};
