// Brosur resmi yang dibolak-balik seperti buku.
import { forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { BROSUR, BROSUR_PDF, INFO } from './content';
import { kabari, salin } from './bersama';

const Hal = forwardRef<HTMLDivElement, { src: string; alt: string; keras: boolean }>(({ src, alt, keras }, ref) => (
  <div ref={ref} className="hal" data-density={keras ? 'hard' : 'soft'}>
    <img className="hal-gambar" src={src} alt={alt} draggable={false} />
  </div>
));

const Flip = HTMLFlipBook as any;
const total = BROSUR.length;
const halaman = BROSUR.map((b, i) => <Hal key={b.src} {...b} keras={i === 0 || i === total - 1} />);

export default function Brosur() {
  const wadah = useRef<HTMLDivElement>(null);
  const buku = useRef<any>(null);
  const zum = useRef<HTMLDialogElement>(null);
  const halRef = useRef(0);
  const [hal, setHal] = useState(0);
  const [penuh, setPenuh] = useState(false);
  const [ukuran, setUkuran] = useState({ w: 0, h: 0, satu: true });

  const hitung = useCallback(() => {
    const el = wadah.current;
    if (!el) return;
    const lebar = el.clientWidth;
    const satu = lebar < 700;
    const maksTinggi = penuh ? innerHeight - 130 : Math.max(420, Math.min(680, innerHeight - 150));
    let w = satu ? lebar : lebar / 2;
    let h = w * 1.4145;
    if (h > maksTinggi) { h = maksTinggi; w = h / 1.4145; }
    const b = { w: Math.floor(w), h: Math.floor(h), satu };
    setUkuran((a) => (Math.abs(a.w - b.w) < 2 && a.satu === b.satu ? a : b));
  }, [penuh]);

  useEffect(() => {
    hitung();
    const ro = new ResizeObserver(hitung);
    if (wadah.current) ro.observe(wadah.current);
    return () => ro.disconnect();
  }, [hitung]);

  useEffect(() => {
    if (!penuh) return;
    document.body.style.overflow = 'hidden';
    const tombol = (e: KeyboardEvent) => { if (e.key === 'Escape' && !zum.current?.open) setPenuh(false); };
    addEventListener('keydown', tombol);
    return () => { document.body.style.overflow = ''; removeEventListener('keydown', tombol); };
  }, [penuh]);

  const balik = (n: 1 | -1) => { const b = buku.current?.pageFlip?.(); n > 0 ? b?.flipNext() : b?.flipPrev(); };
  const bagikan = async () => {
    const url = `${location.origin}/#brosur`;
    if (navigator.share) { try { await navigator.share({ title: `Brosur ${INFO.nama}`, url }); } catch { /* dibatalkan */ } }
    else await salin(url);
  };
  // Di laptop, dua halaman terlihat sekaligus kecuali sampul depan dan belakang.
  const dua = !ukuran.satu && hal > 0 && hal < total - 1;
  const tampil = dua ? BROSUR.slice(hal, hal + 2) : BROSUR.slice(hal, hal + 1);

  return (
    <section id="brosur" className="brosur">
      <div className="lebar">
        <div className="kepala">
          <h2>Brosur yang bisa dibolak-balik</h2>
          <p>Geser halamannya seperti membaca buku. Tulisan kecil? Tekan Perbesar.</p>
        </div>
        <div className={penuh ? 'buku-area penuh' : 'buku-area'} role={penuh ? 'dialog' : undefined} aria-modal={penuh || undefined} aria-label="Brosur digital"
          onKeyDown={(e) => { if (e.key === 'ArrowRight') balik(1); if (e.key === 'ArrowLeft') balik(-1); }}>
          <div className="buku-wadah" ref={wadah} style={{ minHeight: ukuran.h }}>
            {ukuran.w > 0 && (
              <Flip key={`${ukuran.w}-${ukuran.satu}-${penuh}`} ref={buku} width={ukuran.w} height={ukuran.h} size="fixed" showCover usePortrait={ukuran.satu}
                mobileScrollSupport maxShadowOpacity={0.4} flippingTime={700} startPage={halRef.current} drawShadow className="buku" style={{}} clickEventForward
                onFlip={(e: { data: number }) => { halRef.current = e.data; setHal(e.data); }}>
                {halaman}
              </Flip>
            )}
          </div>
          <div className="buku-kendali">
            <button type="button" onClick={() => balik(-1)} disabled={hal === 0} aria-label="Halaman sebelumnya">‹</button>
            <span aria-live="polite">Halaman {dua ? `${hal + 1}–${hal + 2}` : hal + 1} dari {total}</span>
            <button type="button" onClick={() => balik(1)} disabled={hal + (dua ? 2 : 1) >= total} aria-label="Halaman berikutnya">›</button>
            <div className="buku-lain">
              <button type="button" className="panjang" onClick={() => zum.current?.showModal()}>Perbesar</button>
              <button type="button" className="panjang" onClick={() => setPenuh(!penuh)}>{penuh ? 'Tutup' : 'Layar penuh'}</button>
              <button type="button" className="panjang" onClick={() => bagikan().catch(() => kabari('Belum bisa membagikan.'))}>Bagikan</button>
              <a className="panjang" href={BROSUR_PDF} download>Unduh PDF</a>
            </div>
          </div>
          <dialog ref={zum} className="zum" aria-label="Brosur diperbesar">
            <button type="button" className="tombol tombol-daftar zum-tutup" onClick={() => zum.current?.close()}>Tutup</button>
            <div className="zum-isi">{tampil.map((b) => <img key={b.src} src={b.src} alt={b.alt} />)}</div>
          </dialog>
        </div>
      </div>
    </section>
  );
}
