// Jendela pilihan kontak WhatsApp panitia.
import { useEffect, useRef } from 'react';
import { PANITIA } from './content';
import { linkWA, nomorRapi } from './bersama';

export default function PilihWA() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const buka = () => ref.current?.showModal();
    addEventListener('pilih-wa', buka);
    return () => removeEventListener('pilih-wa', buka);
  }, []);
  const tutup = () => ref.current?.close();
  return (
    <dialog ref={ref} className="pilih-wa" aria-labelledby="judul-wa" onClick={(e) => { if (e.target === ref.current) tutup(); }}>
      <div className="pilih-wa-isi">
        <h2 id="judul-wa">Mau bertanya ke siapa?</h2>
        <p>Pilih salah satu panitia. WhatsApp akan terbuka.</p>
        <ul>
          {PANITIA.map((p) => (
            <li key={p.nomor}>
              <a href={linkWA(p.nomor)} target="_blank" rel="noopener" onClick={tutup}><b>{p.nama}</b><span>{nomorRapi(p.nomor)}</span></a>
            </li>
          ))}
        </ul>
        <button type="button" className="tombol tombol-garis" onClick={tutup}>Tutup</button>
      </div>
    </dialog>
  );
}
