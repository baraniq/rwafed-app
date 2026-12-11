import { useEffect, useState } from 'react';

/** موجّه بسيط يعتمد على hash، يعمل داخل Capacitor دون خادم */
export function useRoute(): string[] {
  const read = () => decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('?')[0].split('/').filter(Boolean);
  const [parts, setParts] = useState(read);
  useEffect(() => {
    const on = () => { setParts(read()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return parts;
}

export function query(name: string): string {
  const q = location.hash.split('?')[1] || '';
  return new URLSearchParams(q).get(name) || '';
}

export const go = (path: string) => { location.hash = '#/' + path.replace(/^\//, ''); };

export function back(fallback = '') {
  if (history.length > 1) history.back();
  else go(fallback);
}
