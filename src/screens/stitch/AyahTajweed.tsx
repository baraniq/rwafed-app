// منقول حرفيًا من الستيتش: _9\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body m-0 p-0
export default function AyahTajweed() {
  return (
    <>
    <section aria-label={'دروس التجويد في الآية'} className="w-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md p-gutter-sm flex flex-col gap-gutter-sm">
      <div className="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-xs">
        <div className="flex items-center gap-gutter-xs min-w-0">
          <span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden={'true'}>
            school
          </span>
          <span className="font-label text-label-sm text-light-on-surface truncate">
            دروس التجويد — سورة الفجر • آية ٥
          </span>
        </div>
        <button type={'button'} aria-label={'إغلاق'} className="w-7 h-7 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 backdrop-blur-sm shrink-0">
          <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
            close
          </span>
        </button>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-sm py-1.5 flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: '#854D0E' }}>
            </span>
            <span className="font-label text-label-sm font-semibold" style={{ color: '#854D0E' }}>
              مد طبيعي (حركتان) — مثال: «فِي ذَٰلِكَ»
            </span>
          </div>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            يمد بمقدار حركتين فقط دون همز أو سكون بعده.
          </span>
        </div>
        <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-sm py-1.5 flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: '#475569' }}>
            </span>
            <span className="font-label text-label-sm font-semibold" style={{ color: '#475569' }}>
              إدغام بغير غنة — مثال: «قَسَمٌ لِّذِي»
            </span>
          </div>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            إدخال النون الساكنة أو التنوين في اللام أو الراء إدغاماً كاملاً.
          </span>
        </div>
        <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-sm py-1.5 flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: '#0369A1' }}>
            </span>
            <span className="font-label text-label-sm font-semibold" style={{ color: '#0369A1' }}>
              قلقلة — مثال: «حِجْرٍ»
            </span>
          </div>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            اضطراب المخرج عند النطق بأحد حروف (قطب جد) الساكنة.
          </span>
        </div>
        <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-sm py-1.5 flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: '#1D4ED8' }}>
            </span>
            <span className="font-label text-label-sm font-semibold" style={{ color: '#1D4ED8' }}>
              تفخيم — مثال: «حِجْرٍ»
            </span>
          </div>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            تغليظ صوت الحرف عند النطق به كحروف الاستعلاء والراء المفخمة.
          </span>
        </div>
      </div>
    </section>
    </>
  );
}
