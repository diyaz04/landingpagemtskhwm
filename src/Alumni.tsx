// Halaman /alumni: alumni membuat link ajakan sendiri.
import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { INFO } from './content';
import { salin, Siluet } from './bersama';

export default function Alumni() {
  const [nama, setNama] = useState('');
  const [qr, setQr] = useState('');
  const bersih = nama.replace(/[^\p{L}\p{M}\s.,'’-]/gu, '').trim().slice(0, 40);
  const link = bersih ? `${location.origin}/?dari=${encodeURIComponent(bersih)}` : `${location.origin}/`;
  const pesan = `Assalamu’alaikum. Kalau putra-putrinya sedang cari sekolah sambil mondok, coba lihat MTs KH. A. Wahab Muhsin di Sukahideng. Siang belajar di madrasah, malam dibimbing di asrama. Ada lima kelas sesuai minat anak. Penjelasannya di sini: ${link}`;

  useEffect(() => { QRCode.toDataURL(link, { margin: 1, width: 360 }).then(setQr).catch(() => {}); }, [link]);

  return (
    <main className="alumni">
      <div className="alumni-atas">
        <div className="lebar">
          <a className="kembali" href="/">← Ke halaman utama</a>
          <h1>Satu ajakan dari alumni lebih dipercaya daripada seribu brosur.</h1>
          <p>Madrasah ini lahir dari Pesantren Sukahideng dan menjadi amanah kita bersama. Mari khidmat dengan cara sederhana: ceritakan pengalaman Anda kepada satu keluarga.</p>
        </div>
        <Siluet />
      </div>
      <div className="lebar alumni-isi">
        <form onSubmit={(e) => e.preventDefault()}>
          <h2>Buat link ajakan Anda</h2>
          <label htmlFor="nama">Nama yang dikenal keluarga itu</label>
          <input id="nama" value={nama} maxLength={40} autoComplete="name" placeholder="Contoh: Ustaz Ahmad" onChange={(e) => setNama(e.target.value)} />
          <p className="catatan">Nama ini muncul di halaman yang dibuka calon wali. Kami tidak menyimpannya.</p>
          <p className="kecil-tebal">Pesan siap kirim</p>
          <p className="pesan">{pesan}</p>
          <div className="tombol-baris">
            <a className="tombol tombol-wa" target="_blank" rel="noopener" href={`https://wa.me/?text=${encodeURIComponent(pesan)}`}>Kirim lewat WhatsApp</a>
            <button type="button" className="tombol tombol-garis" onClick={() => salin(pesan)}>Salin pesan</button>
          </div>
        </form>
        <aside>
          {qr && <img src={qr} alt="Kode QR link ajakan" width="260" height="260" />}
          <p>Kode QR untuk ditempel atau ditunjukkan langsung.</p>
          {qr && <a className="tombol tombol-garis" href={qr} download="qr-ajakan-pmbm.png">Unduh kode QR</a>}
        </aside>
      </div>
      <footer className="kaki"><div className="lebar">{INFO.nama}, {INFO.tempat}</div></footer>
    </main>
  );
}
