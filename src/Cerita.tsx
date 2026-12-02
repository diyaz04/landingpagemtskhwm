// Cerita ilustrasi: setiap ayat menyalakan satu bintang. Langit makin penuh saat digulir.
import { useEffect, useRef, type CSSProperties } from 'react';
import { CERITA } from './content';

// Letak bintang tetap (acak semu), jumlahnya mengikuti babak dengan bintang terbanyak.
const JUMLAH = Math.max(...CERITA.babak.map((b) => b.bintang));
const acak = (n: number) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const BINTANG = Array.from({ length: JUMLAH }, (_, i) => ({ x: acak(i + 1), y: acak(i + 501), r: 2 + acak(i + 901) * 3 }));

export default function Cerita() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const bintang = [...el.querySelectorAll<HTMLElement>('.titik')];
    const babak = [...el.querySelectorAll<HTMLElement>('.babak')];
    let nyala = 0, menunggu = 0;
    const hitung = () => {
      menunggu = 0;
      const tengah = innerHeight * 0.5;
      const y = babak.map((b) => { const r = b.getBoundingClientRect(); return r.top + r.height / 2; });
      const nilai = CERITA.babak.map((b) => b.bintang);
      let target = 0;
      if (y[0] <= tengah) {
        target = nilai[nilai.length - 1];
        for (let i = 0; i < y.length - 1; i++)
          if (y[i] <= tengah && y[i + 1] > tengah) { target = Math.round(nilai[i] + (nilai[i + 1] - nilai[i]) * ((tengah - y[i]) / (y[i + 1] - y[i]))); break; }
      }
      for (let i = Math.min(nyala, target); i < Math.max(nyala, target); i++) bintang[i].classList.toggle('nyala', i < target);
      nyala = target;
    };
    const minta = () => { if (!menunggu) menunggu = requestAnimationFrame(hitung); };
    hitung();
    addEventListener('scroll', minta, { passive: true });
    addEventListener('resize', minta);
    return () => { removeEventListener('scroll', minta); removeEventListener('resize', minta); cancelAnimationFrame(menunggu); };
  }, []);

  return (
    <section className="cerita" id="cerita" ref={ref}>
      <div className="cerita-langit" aria-hidden="true">
        {BINTANG.map((b, i) => <i key={i} className={i === JUMLAH - 1 ? 'titik akhir' : 'titik'} style={{ '--x': b.x, '--y': b.y, '--r': `${b.r}px` } as CSSProperties} />)}
      </div>
      <div className="lebar cerita-isi">
        <header className="cerita-kepala">
          <h2>{CERITA.judul}</h2>
          <p>{CERITA.pembuka}</p>
          <p className="ilustrasi">{CERITA.keterangan}</p>
        </header>
        {CERITA.babak.map((b) => (
          <article className="babak" key={b.waktu}>
            <p className="babak-waktu">{b.waktu}</p>
            <h3 className="babak-ayat">{b.ayat}</h3>
            <p>{b.isi}</p>
          </article>
        ))}
        <p className="cerita-tutup">{CERITA.penutup}</p>
      </div>
    </section>
  );
}
