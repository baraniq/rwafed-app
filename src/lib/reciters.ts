// قائمة القراء بتصميم ستيتش الأخير (ترتيل / تجويد / كلمة بكلمة). المجلدات كلها مُتحقَّق من وجودها على everyayah.com.
// ملاحظة: ستيتش ربط سبعة أسماء (خليل إسماعيل، مصطفى آل إبراهيم، ميثم التمار، عامر الكاظمي، عادل الكربلائي،
// عباس إمام جمعة، حامد شاكر) بمجلد العفاسي كعنصر نائب؛ لم تُضَف لأن الصوت سيكون لقارئ غيرهم. تُضاف حين يتوفر مصدر صوتهم.
export type Reciter = { dir: string; name: string; soon?: boolean };
export type ReciterTab = { key: string; label: string; items: Reciter[] };
export const RECITER_TABS: ReciterTab[] = [
  { key: 'tarteel', label: 'ترتيل', items: [
    { dir: '', name: 'الحافظ خليل إسماعيل', soon: true },
    { dir: '', name: 'مصطفى آل إبراهيم', soon: true },
    { dir: '', name: 'ميثم التمار', soon: true },
    { dir: '', name: 'عامر الكاظمي', soon: true },
    { dir: '', name: 'عادل الكربلائي', soon: true },
    { dir: '', name: 'عباس إمام جمعة', soon: true },
    { dir: '', name: 'حامد شاكر', soon: true },
    { dir: 'Karim_Mansoori_40kbps', name: 'كريم منصوري' },
    { dir: 'Parhizgar_48kbps', name: 'شهريار پرهيزگار' },
    { dir: 'Mustafa_Ismail_48kbps', name: 'مصطفى إسماعيل' },
    { dir: 'Husary_128kbps', name: 'محمود خليل الحصري' },
    { dir: 'Abdul_Basit_Murattal_192kbps', name: 'عبد الباسط عبد الصمد' },
    { dir: 'Minshawy_Murattal_128kbps', name: 'محمد صديق المنشاوي' },
  ] },
  { key: 'tajweed', label: 'تجويد', items: [
    { dir: 'Karim_Mansoori_40kbps', name: 'كريم منصوري' },
    { dir: 'Abdul_Basit_Mujawwad_128kbps', name: 'عبد الباسط عبد الصمد' },
  ] },
  { key: 'wordbyword', label: 'كلمة بكلمة', items: [
    { dir: 'Husary_Muallim_128kbps', name: 'محمود خليل الحصري (المعلّم)' },
  ] },
];
export const reciterName = (dir: string, cat?: string) => {
  const tab = RECITER_TABS.find((t) => t.key === cat && t.items.some((i) => i.dir === dir)) || RECITER_TABS.find((t) => t.items.some((i) => i.dir === dir));
  const it = tab && tab.items.find((i) => i.dir === dir);
  return it ? it.name + ' • ' + tab!.label : '';
};
