// "Sehari jadi santri": warna langit mengikuti gulir, dari subuh sampai malam.
import { useEffect, useRef } from 'react';
import { SEHARI } from './content';
import { Nanti, Siluet } from './bersama';

type RGB = [number, number, number];
const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
// atas langit, bawah langit, gunung, bangunan, jendela
const WARNA = [
  ['#0d1b3e', '#e0916a', '#2c3560', '#141c38', '#ffd97a'],
  ['#3d97ee', '#e4f1ff', '#8fb8ea', '#1c55b8', '#dcebff'],
  ['#0373f8', '#d3e9ff', '#6aa5ea', '#0a48b8', '#d3e6ff'],
  ['#5a93bf', '#ffc873', '#a08c6c', '#5c4a34', '#ffe3a1'],
  ['#2a2155', '#ea6a41', '#4a2c57', '#221633', '#ffcf6b'],
  ['#050b1f', '#1d3260', '#111d3d', '#0a1228', '#ffc95c'],
].map((b) => b.map(hex));
const NAMA = ['--atas', '--bawah', '--gunung', '--bangunan', '--jendela'];

export default function Sehari() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let menunggu = 0;
    const gambar = () => {
      menunggu = 0;
      const momen = el.querySelectorAll<HTMLElement>('.momen-isi');
      const tengah = innerHeight / 2;
      const titik = [...momen].map((m) => { const r = m.getBoundingClientRect(); return r.top + r.height / 2; });
      let p = 0;
      if (titik[titik.length - 1] <= tengah) p = titik.length - 1;
      else for (let i = 0; i < titik.length - 1; i++)
        if (titik[i] <= tengah && titik[i + 1] > tengah) p = i + (tengah - titik[i]) / (titik[i + 1] - titik[i]);
      const a = Math.floor(p), b = Math.min(a + 1, WARNA.length - 1), t = p - a;
      NAMA.forEach((n, i) => {
        const c = WARNA[a][i].map((v, k) => Math.round(v + (WARNA[b][i][k] - v) * t));
        el.style.setProperty(n, `rgb(${c})`);
      });
      el.style.setProperty('--p', (p / (WARNA.length - 1)).toFixed(4));
      el.style.setProperty('--bintang', String(Math.max(0, 1 - p * 1.4, (p - 3.6) / 1.2)));
    };
    const minta = () => { if (!menunggu) menunggu = requestAnimationFrame(gambar); };
    gambar();
    addEventListener('scroll', minta, { passive: true });
    addEventListener('resize', minta);
    return () => { removeEventListener('scroll', minta); removeEventListener('resize', minta); cancelAnimationFrame(menunggu); };
  }, []);

  return (
    <section id="sehari" className="sehari" ref={ref}>
      <div className="langit" aria-hidden="true">
        <div className="bintang" />
        <div className="surya" />
        <div className="bulan" />
        <Siluet />
      </div>
      <div className="lebar momen-wadah">
        <header className="momen-kepala">
          <h2>Sehari menjadi santri</h2>
          <p>Gulir pelan. Langitnya ikut berganti.</p>
          <Nanti apa="jadwal harian resmi dari madrasah" />
        </header>
        {SEHARI.map((m) => (
          <article className="momen" key={m.waktu}>
            <div className="momen-isi">
              <p className="momen-waktu">{m.waktu}</p>
              <h3>{m.judul}</h3>
              <p>{m.isi}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
