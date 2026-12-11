// للشاشات التي لم تُنقل بعد من الستيتش: رسالة مؤقتة بأصناف الستيتش نفسها
import Nav from '../stitch/Nav';

export default function Pending({ name }: { name: string }) {
  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-24">
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
        <a href="#/" aria-label="العودة إلى الرئيسية" className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 shrink-0">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
        </a>
        <h1 className="font-headline text-headline-md text-light-on-surface truncate">قيد النقل</h1>
        <div className="w-10 h-10 shrink-0" aria-hidden="true" />
      </header>
      <main className="px-page-margin py-gutter-xl flex-1 flex flex-col items-center gap-gutter-md text-center">
        <span className="material-symbols-outlined text-light-on-surface-variant" style={{ fontSize: 48 }} aria-hidden="true">construction</span>
        <p className="font-title text-title-md text-light-on-surface">هذه الشاشة لم تُنقل من الستيتش بعد</p>
        <p className="font-label text-label-sm text-light-on-surface-variant" dir="ltr">{name}</p>
      </main>
      <Nav active={null} />
    </div>
  );
}
