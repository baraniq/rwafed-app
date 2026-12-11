import './lib/legacyMigrate'; // أول استيراد: يرحّل بيانات النسخة القديمة قبل قراءة المتجر
import { createRoot } from 'react-dom/client';
import '@fontsource/noto-naskh-arabic/arabic-400.css';
import '@fontsource/noto-naskh-arabic/arabic-600.css';
import '@fontsource/noto-naskh-arabic/arabic-700.css';
// أنماط الستيتش أولًا ثم Tailwind، فتغلب الأدواتُ أنماطَ الرأس كما في صفحات الستيتش
import './stitch-styles.css';
import './stitch.css';
import App from './App';
import { applyTheme, settings, initUiPrefs } from './lib/store';
import { startNotify } from './lib/notify';
startNotify();

applyTheme();
initUiPrefs();
settings.subscribe(() => applyTheme());
createRoot(document.getElementById('root')!).render(<App />); // بلا StrictMode: سكربتات الستيتش تضيف مستمعين مباشرة إلى العناصر فلا تحتمل التشغيل المزدوج
