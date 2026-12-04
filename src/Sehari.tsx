// "Sehari jadi santri": langit mengikuti gulir, kartu dan adegan mengikuti hari yang dipilih.
import { useEffect, useRef, useState } from 'react';
import { HARI, SEHARI } from './content';
import { Siluet } from './bersama';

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
// Letak tiap waktu di deret WARNA. Sore ke malam melewati warna senja.
const LETAK = [0, 1, 2, 3, 5];
// Letak rombongan santri: masjid, halaman, kelas, halaman, (senja) dekat masjid, masjid.
const JALAN = [600, 960, 1000, 960, 760, 600];

const IKON = {
  bendera: 'M6 21V3M6 4h12l-3 3.500 3 3.500H6',
  duha: 'M3 18h18M6.500 18a5.500 5.500 0 0 1 11 0M12 5v3.500M4.200 10l2.300 1.800M19.800 10l-2.300 1.800',
  bola: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8l3.800 2.800-1.500 4.400H9.700l-1.500-4.400zM12 8V3.200M15.800 10.800l4.800-1.600M14.300 15.200l2.900 4M9.700 15.200l-2.900 4M8.200 10.800L3.400 9.200',
  bicara: 'M4 5h16v11h-9l-5 4v-4H4zM8 9h8M8 12h5',
  rumah: 'M3.500 11.500L12 4l8.500 7.500M6 10v10h12V10M10 20v-5h4v5',
};

function Santri({ x, kerudung, i = 0 }: { x: number; kerudung?: boolean; i?: number }) {
  return (
    <g transform={`translate(${x} 388) scale(1.6)`}>
      <g className="santri" style={{ animationDelay: `${i * -0.17}s` }}>
        {kerudung
          ? <><path d="M-9 0L-6-20Q0-27 6-20L9 0Z" fill="#fff" /><path d="M-8-18Q-9-40 0-40T8-18Q0-12-8-18Z" fill="#9fd0ff" /><circle cy="-30" r="5" fill="#e9b98c" /></>
          : <><path d="M-8 0L-7-18Q-7-25 0-25T7-18L8 0Z" fill="#fff" /><circle cy="-31" r="7" fill="#e9b98c" /><path d="M-7.500-31Q-8-40 0-40T7.500-31Z" fill="#0a1f52" /></>}
      </g>
    </g>
  );
}

function Adegan() {
  return (
    <svg className="siluet adegan" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice">
      <g className="a-duha">{[-64, -32, 0, 32, 64].map((d) => <path key={d} d="M586 214L572 40H612L598 214Z" transform={`rotate(${d} 592 250)`} />)}</g>
      <g className="a-bendera">
        <path d="M766 386V150h5V386ZM754 380h29v8h-29z" fill="#fff" /><circle cx="768.500" cy="147" r="5" fill="#ffd83d" />
        <g className="bendera-naik"><g className="bendera-kibar">
          <path d="M771 156Q792 148 808 156T846 156V176Q826 184 808 176T771 176Z" fill="#e0202c" />
          <path d="M771 176Q792 168 808 176T846 176V196Q826 204 808 196T771 196Z" fill="#fff" />
        </g></g>
        <Santri x={690} /><Santri x={722} i={2} />
      </g>
      <g className="a-bicara">
        <Santri x={712} /><Santri x={776} i={3} />
        <path d="M728 258h56q10 0 10 10v24q0 10-10 10h-18l-8 12-4-12h-26q-10 0-10-10v-24q0-10 10-10z" fill="#ffd83d" />
        <g className="titik-bicara" fill="#0a1f52"><circle cx="740" cy="280" r="5" /><circle cx="757" cy="280" r="5" /><circle cx="774" cy="280" r="5" /></g>
      </g>
      <g className="a-bola">
        <Santri x={684} /><Santri x={848} i={2} />
        <g className="bola-x"><g className="bola-y"><circle cx="710" cy="372" r="12" fill="#ffd83d" /><path d="M710 360v24M698 372h24" stroke="#0a1f52" strokeWidth="2" /></g></g>
      </g>
      <g className="rombongan"><Santri x={-56} /><Santri x={-24} i={1} /><Santri x={32} kerudung i={3} /><Santri x={64} kerudung i={4} /></g>
    </svg>
  );
}

const HARI_INI = (new Date().getDay() + 6) % 7;

export default function Sehari() {
  const ref = useRef<HTMLElement>(null);
  const [hari, setHari] = useState(HARI_INI);

  useEffect(() => {
    const el = ref.current!;
    let menunggu = 0;
    const gambar = () => {
      menunggu = 0;
      const tengah = innerHeight / 2;
      const titik = [...el.querySelectorAll<HTMLElement>('.momen-isi')].map((m) => { const r = m.getBoundingClientRect(); return r.top + r.height / 2; });
      let p = 0;
      if (titik[titik.length - 1] <= tengah) p = LETAK[LETAK.length - 1];
      else for (let i = 0; i < titik.length - 1; i++)
        if (titik[i] <= tengah && titik[i + 1] > tengah) p = LETAK[i] + (LETAK[i + 1] - LETAK[i]) * ((tengah - titik[i]) / (titik[i + 1] - titik[i]));
      const a = Math.floor(p), b = Math.min(a + 1, WARNA.length - 1), t = p - a;
      const isi = (n: string, v: number) => el.style.setProperty(n, v.toFixed(4));
      const dekat = (q: number) => Math.max(0, Math.min(1, 1.7 - Math.abs(p - q) * 2.2));
      NAMA.forEach((n, i) => {
        const c = WARNA[a][i].map((v, k) => Math.round(v + (WARNA[b][i][k] - v) * t));
        el.style.setProperty(n, `rgb(${c})`);
      });
      isi('--p', p / (WARNA.length - 1));
      isi('--bintang', Math.max(0, 1 - p * 1.4, (p - 3.6) / 1.2));
      isi('--jalan', JALAN[a] + (JALAN[b] - JALAN[a]) * t);
      isi('--pagi', dekat(1));
      isi('--sore', dekat(3));
      isi('--kelas', 1 - Math.max(0, Math.min(1, 1.6 - Math.abs(p - 2) * 2.4)));
      isi('--naik', Math.max(0, Math.min(1, (p - 0.3) / 0.7)));
    };
    const minta = () => { if (!menunggu) menunggu = requestAnimationFrame(gambar); };
    gambar();
    // Tinggi kartu berubah saat hari diganti, jadi letaknya dihitung ulang.
    const ukur = new ResizeObserver(minta);
    ukur.observe(el);
    addEventListener('scroll', minta, { passive: true });
    addEventListener('resize', minta);
    return () => { ukur.disconnect(); removeEventListener('scroll', minta); removeEventListener('resize', minta); cancelAnimationFrame(menunggu); };
  }, []);

  return (
    <section id="sehari" className="sehari" ref={ref} data-hari={hari}>
      <div className="langit" aria-hidden="true">
        <div className="bintang" />
        <div className="surya" />
        <div className="bulan" />
        <Siluet />
        <Adegan />
      </div>
      <div className="lebar momen-wadah">
        <header className="momen-kepala">
          <h2>Sehari menjadi santri</h2>
          <p>Pilih harinya, lalu gulir pelan dari subuh sampai malam.</p>
        </header>
        <div className="pekan">
          <div className="pekan-hari" role="group" aria-label="Pilih hari">
            {HARI.map((h, i) => (
              <button type="button" key={h.nama} aria-pressed={hari === i} aria-label={i === HARI_INI ? `${h.nama}, hari ini` : h.nama} onClick={() => setHari(i)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={IKON[h.ikon]} /></svg>
                <span>{h.nama.slice(0, 3)}<i>{h.nama.slice(3)}</i></span>
              </button>
            ))}
          </div>
          <p className="pekan-khas" aria-live="polite"><b>{HARI[hari].nama}{hari === HARI_INI ? ' (hari ini)' : ''}:</b> {HARI[hari].khas}</p>
        </div>
        {SEHARI.map((m) => {
          const n = m.pilihan.findIndex((v) => v.hari.includes(hari));
          const v = m.pilihan[n];
          return (
            <article className="momen" key={m.waktu}>
              <div className="momen-isi" key={n}>
                <p className="momen-waktu">{m.waktu} <span>{v.kapan}</span></p>
                <h3>{v.judul}</h3>
                <p>{v.isi}</p>
                {v.tambah && <ul>{v.tambah.map((x) => <li key={x}>{x}</li>)}</ul>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
