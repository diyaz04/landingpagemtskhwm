import { lazy, Suspense, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/el-messiri/500.css';
import '@fontsource/el-messiri/700.css';
import '@fontsource-variable/plus-jakarta-sans';
import './gaya.css';
import Beranda from './Beranda';
import PilihWA from './PilihWA';

const Alumni = lazy(() => import('./Alumni'));

function Kabar() {
  const [teks, setTeks] = useState('');
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const dengar = (e: Event) => { setTeks((e as CustomEvent<string>).detail); clearTimeout(t); t = setTimeout(() => setTeks(''), 3500); };
    addEventListener('kabar', dengar);
    return () => { removeEventListener('kabar', dengar); clearTimeout(t); };
  }, []);
  return <div className={teks ? 'kabar tampil' : 'kabar'} role="status">{teks}</div>;
}

const alumni = location.pathname.replace(/\/$/, '') === '/alumni';
createRoot(document.getElementById('root')!).render(
  <>
    {alumni ? <Suspense fallback={null}><Alumni /></Suspense> : <Beranda />}
    <PilihWA />
    <Kabar />
  </>,
);
