// شاشات الستيتش المنقولة حرفيًا، تُحمَّل عند الطلب عبر #/s/<الاسم>
import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

export const STITCH: Record<string, LazyExoticComponent<ComponentType>> = {
  Prayer: lazy(() => import('./Prayer')), // 71
  HijriCalendar: lazy(() => import('./HijriCalendar')), // 28
  Istikhara: lazy(() => import('./Istikhara')), // 24
  IstikharaResult: lazy(() => import('./IstikharaResult')), // 25
  GroupKhatma: lazy(() => import('./GroupKhatma')), // 29
  GroupDua: lazy(() => import('./GroupDua')), // 31
  Calculators: lazy(() => import('./Calculators')), // 37
  MyLibrary: lazy(() => import('./MyLibrary')), // 39
  TajweedLessons: lazy(() => import('./TajweedLessons')), // 40
  FiqhRisalah: lazy(() => import('./FiqhRisalah')), // 42
  FiqhGlossary: lazy(() => import('./FiqhGlossary')), // 43
  NahjAlBalagha: lazy(() => import('./NahjAlBalagha')), // 44
  HadithChecker: lazy(() => import('./HadithChecker')), // 45
  JamiAlAhadith: lazy(() => import('./JamiAlAhadith')), // 46
  RemindMe: lazy(() => import('./RemindMe')), // 74
  Mujeeb: lazy(() => import('./Mujeeb')), // 72
  Publications: lazy(() => import('./Publications')), // 73
  AdminPublish: lazy(() => import('./AdminPublish')), // 3
  PdfReader: lazy(() => import('./PdfReader')), // 4
  Notifications: lazy(() => import('./Notifications')), // 60
  PrayerTimesSystem: lazy(() => import('./PrayerTimesSystem')), // 59
  PrayerTimesMethod: lazy(() => import('./PrayerTimesMethod')), // 36
  AdjustPrayerTimes: lazy(() => import('./AdjustPrayerTimes')), // 53
  ManualCity: lazy(() => import('./ManualCity')), // 56
  QiblaLocation: lazy(() => import('./QiblaLocation')), // 58
  QiblaCompass: lazy(() => import('./QiblaCompass')), // 33
  AppTour: lazy(() => import('./AppTour')), // 77
  MushafRecitation: lazy(() => import('./MushafRecitation')), // 61
  HijriDateAdjust: lazy(() => import('./HijriDateAdjust')), // 55
  DataBackup: lazy(() => import('./DataBackup')), // 57
  AboutSupport: lazy(() => import('./AboutSupport')), // 62
  AdhanSound: lazy(() => import('./AdhanSound')), // 32
  Tasbih: lazy(() => import('./Tasbih')), // 35
  EyeMenu: lazy(() => import('./EyeMenu')), // 48
  Tafsir: lazy(() => import('./Tafsir')), // 49
  PrayerCardBg: lazy(() => import('./PrayerCardBg')), // 76
  LockScreenNotifications: lazy(() => import('./LockScreenNotifications')), // 78
  KhumsHistory: lazy(() => import('./KhumsHistory')), // 38
  AyahTajweed: lazy(() => import('./AyahTajweed')), // 9
  ListenOptions: lazy(() => import('./ListenOptions')), // 10
  MiniPlayer: lazy(() => import('./MiniPlayer')), // 11
};
