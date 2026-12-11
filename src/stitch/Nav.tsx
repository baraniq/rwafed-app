// الشريط السفلي ذو الأربعة أزرار — منقول حرفيًا من الستيتش (نسختا light و dark كما تظهران في الشاشات)
type Tab = 'home' | 'mushaf' | 'duas' | 'more' | null;

const TABS = [
  { k: 'home', href: '#/', icon: 'home', label: 'الرئيسية' },
  { k: 'mushaf', href: '#/mushaf', icon: 'menu_book', label: 'المصحف' },
  { k: 'duas', href: '#/duas', icon: 'auto_stories', label: 'الأدعية' },
  { k: 'more', href: '#/more', icon: 'grid_view', label: 'المزيد' },
] as const;

export default function Nav({ active, tone = 'light' }: { active: Tab; tone?: 'light' | 'dark' }) {
  const navCls = tone === 'light'
    ? 'grid grid-cols-4 px-gutter-sm py-gutter-xs bg-light-surface-container-lowest/80 backdrop-blur-md border-t border-light-outline-variant'
    : 'grid grid-cols-4 px-gutter-sm py-gutter-xs bg-dark-surface-container-low/80 backdrop-blur-md border-t border-dark-outline-variant';
  const off = tone === 'light'
    ? 'flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-light-on-surface-variant hover:text-light-on-surface'
    : 'flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-dark-on-surface-variant hover:text-dark-on-surface';
  const on = tone === 'light'
    ? 'flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-light-primary'
    : 'flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-dark-primary';
  return (
    <div className="fixed bottom-0 inset-x-0 z-20 w-full max-w-md mx-auto">
      <nav aria-label="التنقل الرئيسي" className={navCls}>
        {TABS.map((t) => (
          <a key={t.k} href={t.href} aria-current={active === t.k ? 'page' : undefined} className={active === t.k ? on : off}>
            <span className="material-symbols-outlined text-title-md" style={active === t.k ? { fontVariationSettings: "'FILL' 1" } : undefined} aria-hidden="true">
              {t.icon}
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              {t.label}
            </span>
          </a>
        ))}
      </nav>
    </div>
  );
}
