import { lazy, Suspense, useEffect, useState } from 'react';
import { BERKAS, BIAYA, DRAF, EKSKUL, FAQ, FASILITAS, INFO, JADWAL, JAGA, LANGKAH, PRESTASI, TANYA, TESTIMONI, VIDEO, VIDEO_TUTORIAL } from './content';
import { idYoutube, Nanti, PENGAJAK, Siluet, Tombol, Video } from './bersama';
import Sehari from './Sehari';
import Kelas from './Kelas';
import Cerita from './Cerita';
import Pengawalan from './Pengawalan';

const Brosur = lazy(() => import('./Brosur'));
const ada = (d: [string, string][]) => DRAF || d.some(([, v]) => v);

export default function Beranda() {
  const [turun, setTurun] = useState(false);
  useEffect(() => {
    const f = () => setTurun(scrollY > innerHeight * 0.6);
    f();
    addEventListener('scroll', f, { passive: true });
    // Buka #bagian langsung dari link yang dibagikan
    if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 400);
    return () => removeEventListener('scroll', f);
  }, []);

  return (
    <>
      <a className="lompat" href="#isi">Langsung ke isi</a>
      <header className={turun ? 'atas padat' : 'atas'}>
        <a className="merek" href="#awal"><img src="/logo-132.png" alt="" width="44" height="44" /><span>{INFO.nama}<small>{INFO.tempat}</small></span></a>
        <nav aria-label="Menu utama">
          <a href="#sehari">Keseharian</a><a href="#kelas">Kelas</a><a href="#video">Video</a><a href="#brosur">Brosur</a><a href="#daftar">Cara daftar</a>
        </nav>
        <Tombol kelas="kecil">Daftar</Tombol>
      </header>

      <main id="isi">
        <section className="awal" id="awal">
          <img className="awal-foto" src="/foto/madrasah-1600.webp" srcSet="/foto/madrasah-1000.webp 1000w, /foto/madrasah-1600.webp 1600w" sizes="(max-width: 700px) 200vw, 100vw" width="1600" height="1204" fetchPriority="high" alt="Murid berbaris di halaman MTs KH. A. Wahab Muhsin pada pagi hari" />
          <div className="lebar awal-isi">
            {PENGAJAK && <p className="diajak">Anda diajak oleh <b>{PENGAJAK}</b>, alumni Sukahideng.</p>}
            <h1>Anak Anda tidak harus juara. <span>Ia perlu ditemani bertumbuh.</span></h1>
            <p className="awal-sub">{INFO.nama}. Siang belajar di madrasah, malam dibimbing di asrama, dalam satu arahan Pesantren Sukahideng.</p>
            <div className="tombol-baris">
              <Tombol>Daftar PMBM {INFO.tahun}</Tombol>
              <a className="tombol tombol-terang" href="#tanya">Kenali dulu</a>
            </div>
            <p className="masa-daftar">Pendaftaran: <b>{INFO.masaDaftar}</b></p>
          </div>
        </section>

        <section className="bagian" id="tanya">
          <div className="lebar">
            <h2 className="judul-kecil">Yang biasanya ada di hati orang tua</h2>
            {TANYA.map((t) => (
              <div className="tanya" key={t.q}>
                <h3>{t.q}</h3>
                <div><p>{t.a}</p><a className="tautan" href={t.ke}>{t.label}</a></div>
              </div>
            ))}
          </div>
        </section>

        <Sehari />

        <section className="bagian aman" id="aman">
          <div className="lebar dua">
            <figure className="lapis">
              <svg viewBox="0 0 420 460" role="img" aria-label="Tiga lapis penjagaan: orang tua, asrama, dan madrasah mengelilingi anak">
                <path d="M10 460V210Q10 70 210 8Q410 70 410 210V460Z" fill="#0135b8" />
                <path d="M70 460V240Q70 130 210 84Q350 130 350 240V460Z" fill="#046cf2" />
                <path d="M130 460V276Q130 196 210 162Q290 196 290 276V460Z" fill="#ffd83d" />
                <g textAnchor="middle" fontFamily="inherit" fontWeight="700">
                  <text x="210" y="60" fill="#fff" fontSize="19">Orang tua</text>
                  <text x="210" y="136" fill="#fff" fontSize="19">Asrama</text>
                  <text x="210" y="222" fill="#0a1f52" fontSize="19">Madrasah</text>
                </g>
                <g fill="#0a1f52">
                  <circle cx="176" cy="346" r="22" /><path d="M140 460V426Q140 380 176 380T212 426V460Z" />
                  <path d="M248 316Q280 318 278 356Q290 396 284 460H214Q208 396 218 356Q216 318 248 316Z" />
                </g>
                <path d="M155 340Q155 318 176 318T197 340Z" fill="#fff" />
                <ellipse cx="248" cy="350" rx="16" ry="19" fill="#ffe9a0" />
              </svg>
              <figcaption>Anak di tengah. Tiga pihak menjaga dengan aturan yang sama.</figcaption>
            </figure>
            <div>
              <h2>Bel pulang berbunyi, penjagaan tetap berjalan.</h2>
              <p>Banyak masalah remaja muncul di sela waktu: setelah sekolah, sebelum sampai rumah. Di sini sela itu kami perkecil, karena madrasah dan pesantren berjalan dalam satu arahan.</p>
              <dl className="jaga">{JAGA.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
              <p className="catatan">Berlaku di ketiga pilihan pesantren: Sukahideng, Sukamanah, dan Al-Ma’mur Rancabolang.</p>
            </div>
          </div>
        </section>

        <Pengawalan />

        <Kelas />

        <section className="bagian ekskul" id="ekskul">
          <div className="lebar">
            <h2>{EKSKUL.length} ekskul untuk dicoba</h2>
            <p>Tidak perlu jago dulu. Cukup mau mulai.</p>
            <ul className="ekskul-daftar">{EKSKUL.map((e) => <li key={e}>{e}</li>)}</ul>
            <p className="prestasi">{PRESTASI} Kami bangga, dan kami juga bangga pada anak yang tumbuh tanpa piala.</p>
          </div>
        </section>

        <section className="bagian fasilitas" id="fasilitas">
          <div className="lebar dua">
            <div>
              <h2>Tempat belajarnya</h2>
              <p>Anak dibimbing guru lulusan S1 dan S2. Bahasa Arab dan Inggris dibiasakan setiap hari, mulai dari tegur sapa.</p>
            </div>
            <ul className="centang">{FASILITAS.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </section>

        <Cerita />

        {TESTIMONI.length > 0 && (
          <section className="bagian" id="testimoni">
            <div className="lebar">{TESTIMONI.map((t) => <blockquote key={t.dari}><p>{t.isi}</p><cite>{t.dari}</cite></blockquote>)}</div>
          </section>
        )}

        <section className="bagian" id="video">
          <div className="lebar">
            <div className="kepala"><h2>Lihat sendiri suasananya</h2></div>
            <div className="video-kisi">
              {VIDEO.filter((v) => DRAF || idYoutube(v.url)).map((v) => (
                <div key={v.judul}><Video url={v.url} judul={v.judul} /><h3>{v.judul}</h3><p>{v.ket}</p></div>
              ))}
            </div>
          </div>
        </section>

        <Suspense fallback={<section id="brosur" className="brosur" style={{ minHeight: 900 }} />}><Brosur /></Suspense>

        <section className="bagian" id="daftar">
          <div className="lebar">
            <div className="kepala"><h2>Cara mendaftar</h2><p>Bisa online, bisa juga datang langsung ke madrasah.</p></div>
            <div className="dua daftar-dua">
              <ol className="langkah">{LANGKAH.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol>
              {(DRAF || VIDEO_TUTORIAL) && <div><Video url={VIDEO_TUTORIAL} judul="Tutorial daftar" /><p className="catatan">Bingung? Ikuti video ini sambil mengisi.</p></div>}
            </div>
            <div className="rinci">
              {ada(JADWAL) && <div><h3>Jadwal</h3><dl>{JADWAL.filter(([, b]) => DRAF || b).map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b || <Nanti apa="tanggal" />}</dd></div>)}</dl></div>}
              {ada(BIAYA) && <div><h3>Biaya</h3><dl>{BIAYA.filter(([, b]) => DRAF || b).map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b || <Nanti apa="nominal" />}</dd></div>)}</dl>{BIAYA.some(([, b]) => !b) && <p className="catatan biaya-tanya">Untuk rincian biaya, silakan tanya panitia lewat WhatsApp.</p>}</div>}
              <div><h3>Berkas</h3><ul className="centang">{BERKAS.map((b) => <li key={b}>{b}</li>)}</ul></div>
            </div>
            <div className="tombol-baris"><Tombol /><Tombol jenis="wa" /><a className="tombol tombol-garis" href={INFO.formulirPdf} target="_blank" rel="noopener">Unduh formulir cetak</a></div>
          </div>
        </section>

        <section className="bagian faq" id="faq">
          <div className="lebar dua">
            <h2>Pertanyaan yang sering muncul</h2>
            <div>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          </div>
        </section>

        <section className="penutup">
          <div className="lebar">
            <h2>Satu jendela lagi menunggu menyala.</h2>
            <p>Mungkin itu milik anak Anda.</p>
            <div className="tombol-baris"><Tombol /><Tombol jenis="wa" kelas="tombol-terang" /></div>
          </div>
          <Siluet />
        </section>
      </main>

      <footer className="kaki">
        <div className="lebar">
          <p><b>{INFO.nama}</b><br />{INFO.alamat}<br />{INFO.jam}</p>
          <p><a href={INFO.youtube} target="_blank" rel="noopener">YouTube</a> <a href={INFO.tiktok} target="_blank" rel="noopener">TikTok</a> <a href="/alumni">Untuk alumni</a></p>
        </div>
      </footer>

      <div className={turun ? 'bar-hp tampil' : 'bar-hp'} inert={!turun}><Tombol /><Tombol jenis="wa" kelas="tombol-garis">WhatsApp</Tombol></div>
    </>
  );
}
