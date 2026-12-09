// Kisah santri: langit makin terang saat digulir, dan setiap kemampuan yang dikuasai menyala seperti bintang.
import { useEffect, useRef, type CSSProperties } from 'react';
import { CERITA, HAFIDZ } from './content';

const acak = (n: number) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const BINTANG = Array.from({ length: 64 }, (_, i) => ({ x: acak(i + 1), y: acak(i + 501), r: 1.5 + acak(i + 901) * 2.5 }));
const inisial = (n: string) => n.replace(/^M\.\s*/, '').split(' ').slice(0, 2).map((k) => k[0]).join('');
const TOTAL_JUZ = HAFIDZ.reduce((n, h) => n + h.juz.length, 0);

function Bintang() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.900 6.100 6.600.8-4.900 4.600 1.300 6.600L12 17.300l-5.900 3.300 1.300-6.600-4.900-4.600 6.600-.8z" /></svg>;
}

export default function Cerita() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const titik = [...el.querySelectorAll<HTMLElement>('.titik')];
    let nyala = 0, menunggu = 0;
    const hitung = () => {
      menunggu = 0;
      const r = el.getBoundingClientRect();
      const t = Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height));
      const target = Math.round(t * titik.length);
      for (let i = Math.min(nyala, target); i < Math.max(nyala, target); i++) titik[i].classList.toggle('nyala', i < target);
      nyala = target;
    };
    const minta = () => { if (!menunggu) menunggu = requestAnimationFrame(hitung); };
    // Bintang kemampuan dan peta juz menyala sekali saat terlihat.
    const lihat = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('nyala'); lihat.unobserve(x.target); } }), { threshold: 0.6 });
    el.querySelectorAll('.ilmu, .hafidz li').forEach((x) => lihat.observe(x));
    hitung();
    addEventListener('scroll', minta, { passive: true });
    addEventListener('resize', minta);
    return () => { lihat.disconnect(); removeEventListener('scroll', minta); removeEventListener('resize', minta); cancelAnimationFrame(menunggu); };
  }, []);

  return (
    <section className="cerita" id="cerita" ref={ref} aria-labelledby="judul-cerita">
      <div className="cerita-langit" aria-hidden="true">
        {BINTANG.map((b, i) => <i key={i} className="titik" style={{ '--x': b.x, '--y': b.y, '--r': `${b.r}px` } as CSSProperties} />)}
      </div>
      <div className="lebar cerita-isi">
        <header className="cerita-kepala">
          <h2 id="judul-cerita">{CERITA.judul}</h2>
          <p className="cerita-sub">{CERITA.sub}</p>
          <p>{CERITA.pembuka}</p>
        </header>

        {CERITA.murid.map((m, n) => (
          <article className="murid" key={m.nama}>
            <figure className="murid-foto">
              <span className="murid-no" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>
              <div className="bingkai">
                {m.foto ? <img src={m.foto} alt={m.nama} loading="lazy" decoding="async" /> : <span className="inisial" aria-hidden="true">{inisial(m.nama)}</span>}
              </div>
              {m.lencana && <figcaption className="lencana"><Bintang />{m.lencana}</figcaption>}
            </figure>
            <div className="murid-teks">
              <h3>{m.nama}</h3>
              <dl className="murid-alur">
                <div><dt>Dulu</dt><dd>{m.dulu}</dd></div>
                <div><dt>Lalu</dt><dd>{m.lalu}</dd></div>
              </dl>
              <p className="kini">{m.kini}</p>
              <ul className="ilmu" aria-label="Yang kini ia kuasai">
                {m.ilmu.map((x, i) => <li key={x} style={{ '--i': i } as CSSProperties}><Bintang />{x}</li>)}
              </ul>
            </div>
          </article>
        ))}

        <p className="cerita-tutup">{CERITA.penutup}</p>

        <div className="hafidz">
          <header>
            <p className="hafidz-kecil">Hafidz yang masih belajar bersama kami</p>
            <h3>{HAFIDZ.length} santri, {TOTAL_JUZ} juz hafalan</h3>
            <p>Setiap kotak yang menyala adalah satu juz yang mereka jaga di dalam dada. Kotak itu menyala sesuai urutan hafalannya.</p>
          </header>
          <ol>
            {HAFIDZ.map((h) => (
              <li key={h.nama}>
                <div className="hafidz-nama">
                  <span className="hafidz-foto" aria-hidden="true">{h.foto ? <img src={h.foto} alt="" width="120" height="120" loading="lazy" decoding="async" /> : inisial(h.nama)}</span>
                  <b>{h.nama}</b>
                  <span><strong>{h.juz.length}</strong> juz</span>
                  <small>Juz {h.juz.join(', ')}</small>
                </div>
                <div className="mushaf" aria-hidden="true">
                  {Array.from({ length: 30 }, (_, i) => {
                    const u = h.juz.indexOf(i + 1);
                    return <i key={i} className={u >= 0 ? 'hafal' : ''} style={{ '--u': u } as CSSProperties}>{i + 1}</i>;
                  })}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
