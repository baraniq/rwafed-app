// مولَّد من تصاميم ستيتش «بطاقات خيارات لمس الآية» (١٧ بطاقة) — HTML حرفي
export const CARDS: Record<string, string> = {
  clip: `<section aria-label="بطاقة المقطع" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">content_cut</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">قص مقطع من الآيات</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">تصدير مقطع صوتي أو بطاقة مرئية</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="grid grid-cols-2 gap-gutter-sm">
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col gap-0.5">
        <span class="font-label text-label-sm text-light-on-surface-variant">من آية</span>
        <span class="font-title text-title-md text-light-on-surface">الفجر • ١</span>
      </div>
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col gap-0.5">
        <span class="font-label text-label-sm text-light-on-surface-variant">إلى آية</span>
        <span class="font-title text-title-md text-light-on-surface">الفجر • ٥</span>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-gutter-xs">
      <button type="button" class="py-gutter-sm px-gutter-sm rounded-md bg-light-surface-variant border border-light-primary text-light-primary font-label text-label-sm">مقطع صوتي MP3</button>
      <button type="button" class="py-gutter-sm px-gutter-sm rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">بطاقة صورة</button>
    </div>
    <div class="grid grid-cols-2 gap-gutter-sm">
      <button type="button" class="py-gutter-sm px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg">إنشاء المقطع</button>
      <button type="button" id="copy-clip-btn" class="py-gutter-sm px-gutter-md rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-label text-label-lg flex items-center justify-center gap-gutter-xs">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">content_copy</span>
        <span id="copy-clip-label">نسخ المقطع</span>
      </button>
    </div>
  </section>`,
  mark: `<section aria-label="بطاقة العلامة" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">bookmark_add</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">إضافة علامة مرجعية</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">حفظ موضع القراءة والمراجعة</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="flex flex-col gap-gutter-xs">
      <button type="button" class="w-full rounded-md bg-light-surface-variant border border-light-primary p-gutter-md flex items-center justify-between">
        <div class="flex items-center gap-gutter-sm">
          <span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">bookmark</span>
          <span class="font-label text-label-lg text-light-primary">علامة الختمة اليومية</span>
        </div>
        <span class="font-label text-label-sm text-light-primary">محددة</span>
      </button>
      <button type="button" class="w-full rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-md flex items-center justify-between">
        <div class="flex items-center gap-gutter-sm">
          <span class="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">star</span>
          <span class="font-label text-label-lg text-light-on-surface">آيات الحفظ والمراجعة</span>
        </div>
        <span class="font-label text-label-sm text-light-on-surface-variant">إضافة</span>
      </button>
      <button type="button" class="w-full rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-md flex items-center justify-between">
        <div class="flex items-center gap-gutter-sm">
          <span class="material-symbols-outlined text-title-md text-light-on-surface-variant" aria-hidden="true">flag</span>
          <span class="font-label text-label-lg text-light-on-surface">موضع التوقف المؤقت</span>
        </div>
        <span class="font-label text-label-sm text-light-on-surface-variant">إضافة</span>
      </button>
    </div>
    <button type="button" class="w-full py-gutter-sm px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg">حفظ العلامة</button>
  </section>`,
  similar: `<section aria-label="بطاقة الآيات المتشابهة" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">compare_arrows</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">الآيات المتشابهة (شبيهه)</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">مقارنة المتشابهات اللفظية والموضوعية</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="flex flex-col gap-gutter-xs">
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col gap-0.5">
        <div class="flex items-center justify-between">
          <span class="font-label text-label-sm text-light-primary">سورة التكوير • آية ١٨</span>
          <span class="font-label text-label-sm text-light-secondary">تشابه موضوعي</span>
        </div>
        <span class="font-quran text-body-lg text-light-on-surface">وَالصُّبْحِ إِذَا تَنَفَّسَ</span>
      </div>
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col gap-0.5">
        <div class="flex items-center justify-between">
          <span class="font-label text-label-sm text-light-primary">سورة المدثر • آية ٣٤</span>
          <span class="font-label text-label-sm text-light-secondary">تشابه قسم</span>
        </div>
        <span class="font-quran text-body-lg text-light-on-surface">وَالصُّبْحِ إِذَا أَسْفَرَ</span>
      </div>
    </div>
    <button type="button" class="w-full py-gutter-sm px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg">عرض كل المتشابهات (٦)</button>
  </section>`,
  irab: `<section aria-label="بطاقة الإعراب" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">spellcheck</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">إعراب الآية</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">تحليل نحوي لمفردات الآية</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="flex flex-col gap-gutter-xs">
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col gap-0.5">
        <span class="font-quran text-body-lg text-light-primary">وَ</span>
        <span class="font-body text-body-md text-light-on-surface">حرف جرّ وقسم مبني على الفتح لا محل له من الإعراب.</span>
      </div>
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col gap-0.5">
        <span class="font-quran text-body-lg text-light-primary">الْفَجْرِ</span>
        <span class="font-body text-body-md text-light-on-surface">اسم مجرور بواو القسم وعلامة جرّه الكسرة الظاهرة في آخره.</span>
      </div>
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col gap-0.5">
        <span class="font-quran text-body-lg text-light-primary">وَلَيَالٍ عَشْرٍ</span>
        <span class="font-body text-body-md text-light-on-surface">معطوف مجرور بكسرة مقدّرة على الياء المحذوفة، و«عشرٍ» نعت مجرور.</span>
      </div>
    </div>
  </section>`,
  tajweed: `<section aria-label="دروس التجويد في الآية" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md p-gutter-sm flex flex-col gap-gutter-sm shadow-sm">
    <div class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-xs">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">school</span>
        <span class="font-label text-label-sm text-light-on-surface truncate">دروس التجويد — سورة الفجر • آية ٥</span>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-7 h-7 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 backdrop-blur-sm shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </div>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex flex-col gap-1">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed text-center">
        هَلْ <span data-ayah-word="mad" class="transition-colors duration-state-change rounded px-0.5"><span style="color: #854D0E;" class="font-semibold">فِي</span> <span style="color: #854D0E;" class="font-semibold">ذَٰ</span>لِكَ</span> <span data-ayah-word="idgham" class="transition-colors duration-state-change rounded px-0.5">قَسَ<span style="color: #475569;" class="font-semibold">مٌ لِّ</span>ذِي</span> <span data-ayah-word="qalqalah tafkheem" class="transition-colors duration-state-change rounded px-0.5">حِ<span style="color: #0369A1;" class="font-semibold">جْ</span><span style="color: #1D4ED8;" class="font-semibold">رٍ</span></span> ﴿٥﴾
      </p>
      <div class="flex items-center justify-between font-label text-label-sm text-light-on-surface-variant">
        <span>الآية المحددة • الفجر ٥</span>
        <span>اضغط على الحكم لتمييزه</span>
      </div>
    </div>

    <div class="flex flex-col gap-1.5">
      <div role="button" tabindex="0" data-rule="mad" class="tajweed-rule cursor-pointer bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-sm py-1.5 flex flex-col gap-1 transition-colors duration-state-change">
        <div class="flex items-center justify-between gap-1.5">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: #854D0E;"></span>
            <span class="font-label text-label-sm font-semibold truncate" style="color: #854D0E;">مد طبيعي (حركتان)</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="font-quran text-body-md text-light-on-surface"><span style="color: #854D0E;" class="font-semibold">فِي</span> <span style="color: #854D0E;" class="font-semibold">ذَٰ</span>لِكَ</span>
            <button type="button" data-listen="فِي ذَٰلِكَ" aria-label="استماع لنطق المد الطبيعي" class="listen-btn px-2 py-0.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-primary font-label text-label-sm flex items-center gap-1">
              <span class="material-symbols-outlined text-body-md" aria-hidden="true">volume_up</span>
              <span>استماع</span>
            </button>
          </div>
        </div>
        <span class="font-label text-label-sm text-light-on-surface-variant">يمد بمقدار حركتين فقط دون همز أو سكون بعده.</span>
      </div>

      <div role="button" tabindex="0" data-rule="idgham" class="tajweed-rule cursor-pointer bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-sm py-1.5 flex flex-col gap-1 transition-colors duration-state-change">
        <div class="flex items-center justify-between gap-1.5">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: #475569;"></span>
            <span class="font-label text-label-sm font-semibold truncate" style="color: #475569;">إدغام بغير غنة</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="font-quran text-body-md text-light-on-surface">قَسَ<span style="color: #475569;" class="font-semibold">مٌ لِّ</span>ذِي</span>
            <button type="button" data-listen="قَسَمٌ لِّذِي" aria-label="استماع لنطق الإدغام بغير غنة" class="listen-btn px-2 py-0.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-primary font-label text-label-sm flex items-center gap-1">
              <span class="material-symbols-outlined text-body-md" aria-hidden="true">volume_up</span>
              <span>استماع</span>
            </button>
          </div>
        </div>
        <span class="font-label text-label-sm text-light-on-surface-variant">إدخال النون الساكنة أو التنوين في اللام أو الراء إدغاماً كاملاً.</span>
      </div>

      <div role="button" tabindex="0" data-rule="qalqalah" class="tajweed-rule cursor-pointer bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-sm py-1.5 flex flex-col gap-1 transition-colors duration-state-change">
        <div class="flex items-center justify-between gap-1.5">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: #0369A1;"></span>
            <span class="font-label text-label-sm font-semibold truncate" style="color: #0369A1;">قلقلة</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="font-quran text-body-md text-light-on-surface">حِ<span style="color: #0369A1;" class="font-semibold">جْ</span>رٍ</span>
            <button type="button" data-listen="حِجْرٍ" aria-label="استماع لنطق القلقلة" class="listen-btn px-2 py-0.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-primary font-label text-label-sm flex items-center gap-1">
              <span class="material-symbols-outlined text-body-md" aria-hidden="true">volume_up</span>
              <span>استماع</span>
            </button>
          </div>
        </div>
        <span class="font-label text-label-sm text-light-on-surface-variant">اضطراب المخرج عند النطق بأحد حروف (قطب جد) الساكنة.</span>
      </div>

      <div role="button" tabindex="0" data-rule="tafkheem" class="tajweed-rule cursor-pointer bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-sm py-1.5 flex flex-col gap-1 transition-colors duration-state-change">
        <div class="flex items-center justify-between gap-1.5">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: #1D4ED8;"></span>
            <span class="font-label text-label-sm font-semibold truncate" style="color: #1D4ED8;">تفخيم</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="font-quran text-body-md text-light-on-surface">حِجْ<span style="color: #1D4ED8;" class="font-semibold">رٍ</span></span>
            <button type="button" data-listen="حِجْرٍ" aria-label="استماع لنطق التفخيم" class="listen-btn px-2 py-0.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-primary font-label text-label-sm flex items-center gap-1">
              <span class="material-symbols-outlined text-body-md" aria-hidden="true">volume_up</span>
              <span>استماع</span>
            </button>
          </div>
        </div>
        <span class="font-label text-label-sm text-light-on-surface-variant">تغليظ صوت الحرف عند النطق به كحروف الاستعلاء والراء المفخمة.</span>
      </div>
    </div>
  </section>`,
  note: `<section aria-label="بطاقة الملاحظة" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">edit_note</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">إضافة ملاحظة شخصية</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">دوّن خواطرك وتدبّرك حول الآية</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <textarea rows="3" placeholder="اكتب ملاحظتك أو فائدة تفسيرية هنا..." class="w-full rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-md font-body text-body-md text-light-on-surface focus:ring-light-primary focus:border-light-primary">القسم بالفجر يذكّر ببداية النهار وإخلاص النية في صلاة الصبح.</textarea>
    <div class="flex items-center justify-between gap-gutter-sm">
      <span class="font-label text-label-sm text-light-on-surface-variant">محفوظ في: مكتبتي • ملاحظاتي</span>
      <button type="button" class="py-gutter-sm px-gutter-xl min-w-[140px] rounded-md bg-light-primary text-light-on-primary font-label text-label-sm shrink-0">حفظ الملاحظة</button>
    </div>
  </section>`,
  copy: `<section aria-label="بطاقة النسخ" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">content_copy</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">نسخ الآية</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">اختر صيغة النسخ المناسبة</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="flex flex-col gap-gutter-xs">
      <button type="button" class="w-full text-right rounded-md bg-light-surface-variant border border-light-primary p-gutter-md flex items-center justify-between gap-gutter-sm">
        <div class="flex flex-col">
          <span class="font-label text-label-lg text-light-primary">بالرسم العثماني مع التشكيل</span>
          <span class="font-body text-body-md text-light-on-surface-variant">وَالْفَجْرِ ﴿١﴾ — سورة الفجر</span>
        </div>
        <span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check_circle</span>
      </button>
      <button type="button" class="w-full text-right rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-md flex items-center justify-between gap-gutter-sm">
        <div class="flex flex-col">
          <span class="font-label text-label-lg text-light-on-surface">نص إملائي بدون تشكيل</span>
          <span class="font-body text-body-md text-light-on-surface-variant">والفجر (1) — سورة الفجر</span>
        </div>
        <span class="material-symbols-outlined text-title-md text-light-on-surface-variant" aria-hidden="true">content_copy</span>
      </button>
      <button type="button" class="w-full text-right rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-md flex items-center justify-between gap-gutter-sm">
        <div class="flex flex-col">
          <span class="font-label text-label-lg text-light-on-surface">الآية مع خلاصة التفسير</span>
          <span class="font-body text-body-md text-light-on-surface-variant">يتضمن اسم السورة والرقم والمصدر</span>
        </div>
        <span class="material-symbols-outlined text-title-md text-light-on-surface-variant" aria-hidden="true">menu_book</span>
      </button>
    </div>
    <button type="button" class="w-full py-gutter-sm px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg">نسخ إلى الحافظة</button>
  </section>`,
  word: `<section aria-label="بطاقة البحث عن كلمة" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">search</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">البحث عن كلمة في الآية</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">اختر كلمة لعرض مواضعها في القرآن</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="grid grid-cols-3 gap-gutter-xs">
      <button type="button" class="py-1.5 px-gutter-sm rounded-full bg-light-primary text-light-on-primary font-quran text-body-lg text-center">وَالْفَجْرِ</button>
      <button type="button" class="py-1.5 px-gutter-sm rounded-full bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-quran text-body-lg text-center">وَلَيَالٍ</button>
      <button type="button" class="py-1.5 px-gutter-sm rounded-full bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-quran text-body-lg text-center">عَشْرٍ</button>
    </div>
    <div class="flex flex-col gap-1.5">
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col gap-0.5">
        <span class="font-label text-label-sm text-light-primary">سورة القدر • آية ٥</span>
        <span class="font-quran text-body-lg text-light-on-surface">سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ</span>
      </div>
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col gap-0.5">
        <span class="font-label text-label-sm text-light-primary">سورة الإسراء • آية ٧٨</span>
        <span class="font-quran text-body-lg text-light-on-surface">وَقُرْآنَ الْفَجْرِ إِنَّ قُرْآنَ الْفَجْرِ كَانَ مَشْهُودًا</span>
      </div>
    </div>
  </section>`,
  tafsir: `<section aria-label="بطاقة التفسير" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">menu_book</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">تفسير الآية المختارة</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">سورة الفجر • آية ١</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="grid grid-cols-4 gap-1.5">
      <button type="button" class="py-1.5 px-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm text-center">الأمثل</button>
      <button type="button" class="py-1.5 px-1 rounded-full bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm text-center">الميزان</button>
      <button type="button" class="py-1.5 px-1 rounded-full bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm text-center">مجمع البيان</button>
      <button type="button" class="py-1.5 px-1 rounded-full bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm text-center">الصافي</button>
    </div>
    <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-md flex flex-col gap-gutter-xs">
      <span class="font-label text-label-sm text-light-primary">الشيخ ناصر مكارم الشيرازي • الأمثل</span>
      <p class="font-body text-body-md text-light-on-surface leading-relaxed">
        القسم بالفجر إشارة إلى بداية انبلاج النور وتجدّد الحياة، والليالي العشر هي ليالي ذي الحجة المباركة أو العشر الأواخر من شهر رمضان.
      </p>
    </div>
    <div class="flex items-center gap-gutter-sm">
      <button type="button" class="flex-1 py-gutter-sm px-gutter-md rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">نسخ التفسير</button>
      <button type="button" class="flex-1 py-gutter-sm px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-sm">فتح التفسير كاملاً</button>
    </div>
  </section>`,
  color: `<section aria-label="بطاقة التلوين" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">palette</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">تلوين وتمييز الآية</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">اختر لون التظليل داخل المصحف</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="grid grid-cols-5 gap-gutter-sm">
      <button type="button" aria-label="ذهبي" class="h-10 rounded-md border-2 border-light-primary flex items-center justify-center" style="background-color: #FEF3C7;"><span class="material-symbols-outlined text-body-md" style="color: #715000;" aria-hidden="true">check</span></button>
      <button type="button" aria-label="زمردي" class="h-10 rounded-md border border-light-outline-variant/60" style="background-color: #EFE8D8;"></button>
      <button type="button" aria-label="سماوي" class="h-10 rounded-md border border-light-outline-variant/60" style="background-color: #DBEAFE;"></button>
      <button type="button" aria-label="وردي" class="h-10 rounded-md border border-light-outline-variant/60" style="background-color: #FCE7F3;"></button>
      <button type="button" aria-label="إزالة اللون" class="h-10 rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 flex items-center justify-center text-light-on-surface-variant"><span class="material-symbols-outlined text-body-md" aria-hidden="true">format_color_reset</span></button>
    </div>
    <div class="flex items-center justify-between gap-gutter-sm rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 px-gutter-md py-gutter-sm">
      <span class="font-body text-body-md text-light-on-surface">إضافة وسم «تأمل وتدبّر»</span>
      <span class="font-label text-label-sm text-light-primary">مفعّل</span>
    </div>
    <button type="button" class="w-full py-gutter-sm px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg">تطبيق التلوين</button>
  </section>`,
  repeat: `<section aria-label="بطاقة التكرار" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">repeat</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">تكرار الآية للحفظ</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">تحديد عدد المرات والفاصل الزمني</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="grid grid-cols-4 gap-gutter-xs">
      <button type="button" class="py-gutter-sm rounded bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-mono text-mono-sm">٣×</button>
      <button type="button" class="py-gutter-sm rounded bg-light-primary text-light-on-primary font-mono text-mono-sm">٥×</button>
      <button type="button" class="py-gutter-sm rounded bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-mono text-mono-sm">١٠×</button>
      <button type="button" class="py-gutter-sm rounded bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">مستمر</button>
    </div>
    <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex items-center justify-between">
      <span class="font-body text-body-md text-light-on-surface">الفاصل الصوتي للترديد</span>
      <span class="font-mono text-mono-sm text-light-primary">٢ ثانية</span>
    </div>
    <button type="button" class="w-full py-gutter-sm px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg">بدء التكرار</button>
  </section>`,
  groups: `<section aria-label="بطاقة المجموعات" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">folder_special</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">إضافة إلى المجموعات</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">تنظيم الآيات في مجلدات موضوعية</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="flex flex-col gap-gutter-xs">
      <label class="rounded-md bg-light-surface-variant border border-light-primary p-gutter-sm flex items-center justify-between cursor-pointer">
        <span class="font-label text-label-lg text-light-primary">آيات الخشوع والتدبّر</span>
        <input type="checkbox" checked class="rounded text-light-primary focus:ring-light-primary">
      </label>
      <label class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex items-center justify-between cursor-pointer">
        <span class="font-label text-label-lg text-light-on-surface">مقرر الحفظ الأسبوعي</span>
        <input type="checkbox" class="rounded text-light-primary focus:ring-light-primary">
      </label>
      <label class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex items-center justify-between cursor-pointer">
        <span class="font-label text-label-lg text-light-on-surface">القسم القرآني</span>
        <input type="checkbox" class="rounded text-light-primary focus:ring-light-primary">
      </label>
    </div>
    <button type="button" class="w-full py-gutter-sm px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg">إنشاء مجموعة جديدة</button>
  </section>`,
  share: `<section aria-label="بطاقة المشاركة" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">share</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">مشاركة الآية</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">تصدير بطاقة أنيقة أو نص منسّق</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="rounded-lg p-gutter-lg text-center flex flex-col gap-gutter-xs border border-light-outline-variant" style="background: linear-gradient(135deg, #574330 0%, #705A46 100%);">
      <p class="font-quran text-headline-md" style="color: #FFFFFF;">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm" style="color: #C2A68E;">سورة الفجر • تطبيق روافد</span>
    </div>
    <div class="grid grid-cols-2 gap-gutter-xs">
      <button type="button" class="py-gutter-sm px-gutter-md rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">مشاركة كنص</button>
      <button type="button" class="py-gutter-sm px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-sm">مشاركة كصورة</button>
    </div>
  </section>`,
  remind: `<section aria-label="بطاقة التذكير" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">notifications_active</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">تذكير بالآية</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">جدولة إشعار يومي أو أسبوعي بالآية</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="grid grid-cols-2 gap-gutter-sm">
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col gap-0.5">
        <span class="font-label text-label-sm text-light-on-surface-variant">وقت التنبيه</span>
        <span class="font-mono text-title-md text-light-primary" dir="ltr">05:30 AM</span>
      </div>
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col gap-0.5">
        <span class="font-label text-label-sm text-light-on-surface-variant">التكرار</span>
        <span class="font-title text-title-md text-light-on-surface">يومياً بعد الفجر</span>
      </div>
    </div>
    <button type="button" class="w-full py-gutter-sm px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg">تفعيل التذكير في ذكّرني</button>
  </section>`,
  locate: `<section aria-label="بطاقة الفهرست" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">toc</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">الفهرست والانتقال السريع</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">موقع الآية في المصحف الشريف</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="grid grid-cols-3 gap-gutter-xs text-center">
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col">
        <span class="font-label text-label-sm text-light-on-surface-variant">الصفحة</span>
        <span class="font-title text-title-md text-light-primary tabular-nums">٥٩٣</span>
      </div>
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col">
        <span class="font-label text-label-sm text-light-on-surface-variant">الجزء</span>
        <span class="font-title text-title-md text-light-primary tabular-nums">٣٠</span>
      </div>
      <div class="rounded-md bg-light-surface-container-low/75 border border-light-outline-variant/60 p-gutter-sm flex flex-col">
        <span class="font-label text-label-sm text-light-on-surface-variant">الحزب</span>
        <span class="font-title text-title-md text-light-primary tabular-nums">٦٠</span>
      </div>
    </div>
    <button type="button" class="w-full py-gutter-sm px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg">فتح فهرس السور والأجزاء</button>
  </section>`,
  search: `<section aria-label="بطاقة البحث" class="w-full max-w-md mx-auto bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md shadow-sm">
    <header class="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
      <div class="flex items-center gap-gutter-xs min-w-0">
        <span class="w-8 h-8 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">manage_search</span>
        </span>
        <div class="flex flex-col min-w-0">
          <h1 class="font-title text-title-md text-light-on-surface truncate">البحث الشامل من الآية</h1>
          <span class="font-label text-label-sm text-light-on-surface-variant truncate">ابحث في الآيات والتفاسير والأحاديث</span>
        </div>
      </div>
      <button type="button" data-close="1" aria-label="العودة إلى المصحف" title="العودة إلى المصحف" class="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 shrink-0">
        <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
      </button>
    </header>

    <div class="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <p class="font-quran text-quran-md text-light-on-surface leading-relaxed">وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾</p>
      <span class="font-label text-label-sm text-light-secondary shrink-0">الفجر ١-٢</span>
    </div>

    <div class="flex items-center gap-gutter-xs bg-light-surface-container-low/75 border border-light-outline-variant/60 rounded-md px-gutter-sm py-2">
      <span class="material-symbols-outlined text-body-md text-light-on-surface-variant shrink-0" aria-hidden="true">search</span>
      <input type="search" value="الفجر" placeholder="ابحث في القرآن والتفاسير..." class="w-full bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface focus:ring-0">
    </div>
    <div class="grid grid-cols-3 gap-gutter-xs">
      <button type="button" class="py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm">القرآن (٦)</button>
      <button type="button" class="py-1.5 rounded bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">التفاسير (١٢)</button>
      <button type="button" class="py-1.5 rounded bg-light-surface-container-low/75 border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">الأحاديث (٨)</button>
    </div>
  </section>`,
};
