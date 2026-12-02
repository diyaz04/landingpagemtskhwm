// Lima pintu kelas + kuis minat.
import { useRef, useState, type KeyboardEvent } from 'react';
import { KELAS, KUIS, type KelasId } from './content';
import { Tombol } from './bersama';

export default function Kelas() {
  const [pilih, setPilih] = useState<KelasId>('tahfidz');
  const tab = useRef<(HTMLButtonElement | null)[]>([]);
  const k = KELAS.find((x) => x.id === pilih)!;
  const geser = (e: KeyboardEvent, i: number) => {
    const arah = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!arah) return;
    const n = (i + arah + KELAS.length) % KELAS.length;
    setPilih(KELAS[n].id);
    tab.current[n]?.focus();
  };
  return (
    <section id="kelas" className="bagian">
      <div className="lebar">
        <div className="kepala">
          <h2>Lima pintu. Anak masuk lewat minatnya.</h2>
          <p>Setiap anak dipetakan minat dan bakatnya, lalu belajar di kelas yang cocok. Ketuk pintunya.</p>
        </div>
        <div className="pintu-baris" role="tablist" aria-label="Pilihan kelas">
          {KELAS.map((x, i) => (
            <button key={x.id} ref={(el) => { tab.current[i] = el; }} id={`tab-${x.id}`} role="tab" aria-selected={x.id === pilih} aria-controls="panel-kelas" tabIndex={x.id === pilih ? 0 : -1}
              className="pintu" onClick={() => setPilih(x.id)} onKeyDown={(e) => geser(e, i)}>
              <span className="pintu-daun" aria-hidden="true">{x.tulisan}</span>
              <span className="pintu-nama">{x.nama}</span>
            </button>
          ))}
        </div>
        <div className="kelas-panel" id="panel-kelas" role="tabpanel" aria-labelledby={`tab-${k.id}`}>
          <div>
            <h3>Kelas {k.nama}</h3>
            <p>{k.cocok}</p>
            <p className="kelas-fokus">{k.fokus}</p>
          </div>
          <div>
            <p className="kecil-tebal">Biasanya anaknya begini:</p>
            <ul className="centang">{k.tanda.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
        <Kuis />
      </div>
    </section>
  );
}

function Kuis() {
  const [jawab, setJawab] = useState<KelasId[]>([]);
  const [mulai, setMulai] = useState(false);
  const isi = useRef<HTMLDivElement>(null);
  const fokus = () => requestAnimationFrame(() => isi.current?.focus({ preventScroll: true }));
  const n = jawab.length;
  const selesai = n === KUIS.length;

  let hasil: typeof KELAS = [];
  if (selesai) {
    const nilai = (id: KelasId) => jawab.filter((j) => j === id).length;
    const tinggi = Math.max(...KELAS.map((k) => nilai(k.id)));
    hasil = KELAS.filter((k) => nilai(k.id) === tinggi).slice(0, 2);
    // Semua jawaban berbeda: pakai jawaban terakhir (harapan orang tua) dan pertama.
    if (tinggi === 1) hasil = [jawab[n - 1], jawab[0]].map((id) => KELAS.find((k) => k.id === id)!);
  }
  const nama = hasil.map((h) => h.nama).join(' atau ');
  const pesan = `Saya baru coba kuis minat MTs KH. A. Wahab Muhsin. Hasilnya: kelas ${nama}. Coba juga: ${location.origin}/#kuis`;

  return (
    <div className="kuis" id="kuis">
      {!mulai ? (
        <div className="kuis-awal">
          <div>
            <h3>Belum tahu kelas mana yang cocok?</h3>
            <p>Jawab lima pertanyaan singkat tentang anak Anda.</p>
          </div>
          <button type="button" className="tombol tombol-biru" onClick={() => { setMulai(true); fokus(); }}>Mulai kuis</button>
        </div>
      ) : (
        <div ref={isi} tabIndex={-1} className="kuis-isi">
          {!selesai ? (
            <>
              <p className="kuis-hitung">Pertanyaan {n + 1} dari {KUIS.length}</p>
              <div className="kuis-batang" aria-hidden="true"><i style={{ width: `${(n / KUIS.length) * 100}%` }} /></div>
              <h3>{KUIS[n].q}</h3>
              <div className="kuis-opsi">
                {KUIS[n].o.map(([t, id]) => <button type="button" key={t} onClick={() => { setJawab([...jawab, id]); fokus(); }}>{t}</button>)}
              </div>
              {n > 0 && <button type="button" className="tautan" onClick={() => { setJawab(jawab.slice(0, -1)); fokus(); }}>Kembali</button>}
            </>
          ) : (
            <>
              <p className="kuis-hitung">Hasil kuis</p>
              <h3>Anak Anda cocok dicoba di kelas {nama}.</h3>
              {hasil.map((h) => <p key={h.id}><b>{h.nama}:</b> {h.cocok}</p>)}
              <p className="catatan">Ini gambaran awal. Penempatan kelas ditentukan madrasah setelah pemetaan minat dan bakat.</p>
              <div className="tombol-baris">
                <Tombol />
                <a className="tombol tombol-garis" target="_blank" rel="noopener" href={`https://wa.me/?text=${encodeURIComponent(pesan)}`}>Bagikan hasil</a>
                <button type="button" className="tautan" onClick={() => { setJawab([]); fokus(); }}>Ulangi kuis</button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
