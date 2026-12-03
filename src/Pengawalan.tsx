// Pencegahan perundungan: lingkaran penjaga (siang/malam) dan gelombang yang menjadi tenang.
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { PENGAWALAN as P } from './content';
import { Tombol } from './bersama';

type Waktu = 'madrasah' | 'asrama';

const IKON: Record<string, string> = {
  bk: 'M4 5h16v11h-9l-5 4v-4H4zM8 9h8M8 12h5',
  wali: 'M12 6C9.500 4.400 6.500 4 3 4.400V18c3.500-.4 6.500 0 9 1.600M12 6c2.500-1.600 5.500-2 9-1.600V18c-3.500-.4-6.500 0-9 1.600M12 6v13.600',
  kesiswaan: 'M12 3l8 3v5.500c0 4.600-3.200 7.800-8 9.500-4.800-1.700-8-4.900-8-9.500V6zM8.500 12l2.500 2.500 4.500-5',
  santri: 'M8.500 11a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400zM2.500 19.500c0-3.600 2.600-6 6-6s6 2.400 6 6M16 11.200a2.800 2.800 0 1 0-.8-5.400M17 13.700c2.700.4 4.500 2.600 4.500 5.800',
  pembina: 'M3.500 11.500L12 4l8.500 7.500M6 10v10h12V10M12 17.200c-2.200-1.500-3.200-2.700-3.200-4 0-1.900 2.300-2.300 3.200-.6.9-1.700 3.200-1.300 3.200.6 0 1.300-1 2.500-3.200 4z',
};

// Lima penjaga di lingkaran. Guru BK di perbatasan karena berperan di dua tempat.
const LETAK = P.penjaga.map((p, i) => {
  const s = ((180 + i * 72) * Math.PI) / 180;
  return { ...p, x: 50 + 35 * Math.cos(s), y: 50 + 35 * Math.sin(s) };
});

// Gelombang: ramai di kiri, makin tenang ke kanan.
const GELOMBANG = Array.from({ length: 301 }, (_, i) => {
  const t = i / 300;
  const y = 90 + 76 * Math.exp(-4.2 * t) * (Math.sin(t * 92) * 0.72 + Math.sin(t * 157 + 1) * 0.28);
  return `${i ? 'L' : 'M'}${(t * 1200).toFixed(1)} ${y.toFixed(1)}`;
}).join('');

export default function Pengawalan() {
  const [waktu, setWaktu] = useState<Waktu>('madrasah');
  const [pilih, setPilih] = useState('');
  const gelombang = useRef<HTMLDivElement>(null);
  const aktif = LETAK.filter((p) => p[waktu]);

  useEffect(() => {
    const el = gelombang.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.setProperty('--g', '1'); return; }
    let menunggu = 0;
    const hitung = () => {
      menunggu = 0;
      const r = el.getBoundingClientRect();
      const g = (innerHeight * 0.92 - r.top) / (innerHeight * 0.55);
      el.style.setProperty('--g', String(Math.max(0.04, Math.min(1, g))));
    };
    const minta = () => { if (!menunggu) menunggu = requestAnimationFrame(hitung); };
    hitung();
    addEventListener('scroll', minta, { passive: true });
    addEventListener('resize', minta);
    return () => { removeEventListener('scroll', minta); removeEventListener('resize', minta); cancelAnimationFrame(menunggu); };
  }, []);

  const ganti = (w: Waktu) => { setWaktu(w); setPilih(''); };
  const panah = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const w = waktu === 'madrasah' ? 'asrama' : 'madrasah';
    ganti(w);
    document.getElementById(`tab-${w}`)?.focus();
  };

  return (
    <section id="perundungan" aria-labelledby="judul-perundungan">
      <div className={`kawal ${waktu}`}>
        <div className="kawal-malam" aria-hidden="true"><div className="bintang" /></div>
        <div className="lebar kawal-isi">
          <header className="kawal-kepala">
            <h2 id="judul-perundungan">{P.judul}</h2>
            <p className="kawal-sub">{P.subjudul}</p>
            <p>{P.pembuka}</p>
          </header>

          <div className="cincin">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle className="cincin-jalur" cx="50" cy="50" r="35" />
              <circle className="cincin-cahaya" cx="50" cy="50" r="35" pathLength="100" />
              {LETAK.map((p) => <line key={p.id} className={`tali${p[waktu] ? ' nyala' : ''}${pilih === p.id ? ' dipilih' : ''}`} x1="50" y1="50" x2={p.x} y2={p.y} />)}
            </svg>
            <div className="orbit" aria-hidden="true"><i /></div>
            <div className="cincin-anak">
              <svg viewBox="128 296 168 164" aria-hidden="true">
                <g fill="#0a1f52">
                  <circle cx="176" cy="346" r="22" /><path d="M140 460V426Q140 380 176 380T212 426V460Z" />
                  <path d="M248 316Q280 318 278 356Q290 396 284 460H214Q208 396 218 356Q216 318 248 316Z" />
                </g>
                <path d="M155 340Q155 318 176 318T197 340Z" fill="#fff" />
                <ellipse cx="248" cy="350" rx="16" ry="19" fill="#ffe9a0" />
              </svg>
            </div>
            {LETAK.map((p) => (
              <button type="button" key={p.id} className={`penjaga${p[waktu] ? ' nyala' : ''}`} style={{ left: `${p.x}%`, top: `${p.y}%` } as CSSProperties}
                disabled={!p[waktu]} aria-pressed={pilih === p.id} onClick={() => setPilih(pilih === p.id ? '' : p.id)}>
                <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={IKON[p.id]} /></svg></span>
                <b>{p.nama}</b>
              </button>
            ))}
          </div>

          <div className="kawal-peran">
            <div className="saklar" role="tablist" aria-label="Pilih tempat" onKeyDown={panah}>
              {(['madrasah', 'asrama'] as const).map((w) => (
                <button type="button" key={w} id={`tab-${w}`} role="tab" aria-selected={waktu === w} aria-controls="panel-penjaga" tabIndex={waktu === w ? 0 : -1} onClick={() => ganti(w)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {w === 'madrasah'
                      ? <path d="M12 16.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800" />
                      : <path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z" />}
                  </svg>
                  {w === 'madrasah' ? 'Di madrasah' : 'Di asrama'}
                </button>
              ))}
            </div>
            <div id="panel-penjaga" role="tabpanel" aria-labelledby={`tab-${waktu}`} tabIndex={0}>
              <dl key={waktu}>
                {aktif.map((p) => <div key={p.id} className={pilih === p.id ? 'dipilih' : pilih ? 'redup' : ''}><dt>{p.nama}</dt><dd>{p[waktu]}</dd></div>)}
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="tenang">
        <div className="lebar">
          <h3 className="tenang-judul">{P.alurJudul}</h3>
          <div className="gelombang" ref={gelombang}>
            <svg viewBox="0 0 1200 180" preserveAspectRatio="none" aria-hidden="true">
              <defs><linearGradient id="warna-gelombang"><stop offset="0" stopColor="#ffb800" /><stop offset=".4" stopColor="#0373f8" /><stop offset="1" stopColor="#0135b8" /></linearGradient></defs>
              <path d={GELOMBANG} fill="none" stroke="url(#warna-gelombang)" />
            </svg>
          </div>
          <ol className="tenang-alur">{P.alur.map(([a, b]) => <li key={a}><h4>{a}</h4><p>{b}</p></li>)}</ol>
          <blockquote className="janji">{P.janji}</blockquote>
          <div className="tenang-akhir">
            <details>
              <summary>Baca penjelasan lengkap dari madrasah</summary>
              <p>{P.lengkap}</p>
            </details>
            <Tombol jenis="wa">Tanya soal penjagaan anak</Tombol>
          </div>
        </div>
      </div>
    </section>
  );
}
