import { Suspense, useEffect } from 'react';
import { back, useRoute } from './lib/router';
import Home from './screens/Home'; // 66
import Duas from './screens/Duas'; // 70
import SectionList from './screens/SectionList'; // 15–18، 20–23
import Reader from './screens/Reader'; // 14
import MyDuas from './screens/MyDuas'; // 64
import Deeds from './screens/Deeds'; // 27
import Taqeeb from './screens/Taqeeb'; // 34
import More from './screens/More'; // 67
import Settings from './screens/Settings'; // 68
import Theme from './screens/Theme'; // 75
import Search from './screens/Search';
import Pending from './screens/Pending';
import Mushaf from './screens/Mushaf';
import SurahIndex from './screens/SurahIndex';
import MushafFormat from './screens/MushafFormat';
import Raghib from './screens/Raghib';
import AyahDetails from './screens/AyahDetails';
import { STITCH } from './screens/stitch';

// أسماء صفحات الستيتش التي لها شاشات مبنية في التطبيق
const ALIAS: Record<string, string> = { page_33: 's/QiblaCompass', page_36: 's/PrayerTimesMethod', page_6: 's/EyeMenu', SurahPlayer: 's/MiniPlayer', Taqibat: 'taqeeb', SurahIndex: 'mushaf/index', MushafFormatMenu: 'mushaf/format', DailyDeeds: 'deeds', DuasArchive: 'mine', ThemeColor: 'settings/theme', Mushaf: 'mushaf', Duas: 'duas', DuaReader: 'duas', SahifaRasul: 'duas/s_mhd', SahifaAli: 'duas/s_ali', SahifaZahra: 'duas/s_fatema', SahifaSajjadiya: 'duas/sajjadiyya', DuasList: 'duas/dua', ZiyaratList: 'duas/zeara', MunajatList: 'duas/monajat', SalawatList: 'duas/hojej' };

function StitchScreen({ name }: { name: string }) {
  const C = STITCH[name];
  useEffect(() => { if (!C && ALIAS[name]) location.replace('#/' + ALIAS[name]); }, [C, name]);
  if (!C) return ALIAS[name] ? null : <Pending name={name} />;
  return <Suspense fallback={null}><C key={name} /></Suspense>;
}

export default function App() {
  const [a, b, c] = useRoute();

  // زر الرجوع في أندرويد
  useEffect(() => {
    let off: (() => void) | undefined;
    import('@capacitor/app').then(({ App: Cap }) => {
      Cap.addListener('backButton', () => {
        if (!location.hash || location.hash === '#/' || location.hash === '#') Cap.exitApp();
        else back();
      }).then((h) => { off = () => h.remove(); });
    }).catch(() => {});
    return () => off?.();
  }, []);

  switch (a) {
    case undefined: return <Home />;
    case 'duas': return b ? <SectionList key={b} sectionKey={b} /> : <Duas />;
    case 'read': return <Reader key={b + '/' + c} section={b} id={c} />;
    case 'mine': return <MyDuas />;
    case 'deeds': return <Deeds />;
    case 'taqeeb': return <Taqeeb />;
    case 'more': return <More />;
    case 'settings': return b === 'theme' ? <Theme /> : <Settings />;
    case 'search': return <Search />;
    case 'raghib': return <Raghib key={location.hash} />;
    case 'ayah': return <AyahDetails key={location.hash} />;
    case 'mushaf': return b === 'index' ? <SurahIndex /> : b === 'format' ? <MushafFormat /> : <Mushaf key={location.hash} />;
    case 's': return <StitchScreen key={location.hash} name={b} />;
    case 'prayer': return <StitchScreen key="Prayer" name="Prayer" />;
    default: return <Pending name={a} />;
  }
}
