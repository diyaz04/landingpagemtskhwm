// Komponen kecil yang dipakai di banyak tempat.
import { useState, type ReactNode } from 'react';
import { DRAF, INFO, PANITIA } from './content';

/** Nama alumni pengajak dari ?dari=... (dibersihkan, maksimal 40 huruf). */
export const PENGAJAK = (new URLSearchParams(location.search).get('dari') ?? '')
  .replace(/[^\p{L}\p{M}\s.,'’-]/gu, '')
  .trim()
  .slice(0, 40);

export function linkWA(nomor: string, pesan = 'Assalamu’alaikum, saya ingin bertanya tentang pendaftaran MTs KH. A. Wahab Muhsin.') {
  const isi = PENGAJAK ? `${pesan} Saya tahu dari ${PENGAJAK}.` : pesan;
  return `https://wa.me/${nomor}?text=${encodeURIComponent(isi)}`;
}

export const nomorRapi = (n: string) => n.replace(/^62(\d{3})(\d{4})(\d+)$/, '0$1-$2-$3');

export function idYoutube(url: string) {
  return url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/)?.[1] ?? '';
}

export function kabari(teks: string) {
  window.dispatchEvent(new CustomEvent('kabar', { detail: teks }));
}

export async function salin(teks: string) {
  try {
    await navigator.clipboard.writeText(teks);
    kabari('Sudah disalin.');
  } catch {
    kabari('Belum bisa menyalin. Tekan lama teksnya, lalu salin sendiri.');
  }
}

export function Nanti({ apa }: { apa: string }) {
  return DRAF ? <span className="nanti">Isi nanti: {apa}</span> : null;
}

type TombolProps = { jenis?: 'daftar' | 'wa'; kelas?: string; children?: ReactNode };
/** Tombol Daftar / WhatsApp. Kalau link belum diisi, muncul pemberitahuan. */
export function Tombol({ jenis = 'daftar', kelas = '', children }: TombolProps) {
  const wa = jenis === 'wa';
  const cls = `tombol ${wa ? 'tombol-wa' : 'tombol-daftar'} ${kelas}`;
  if (wa) return PANITIA.length ? <button type="button" className={cls} aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event('pilih-wa'))}>{children ?? 'Tanya lewat WhatsApp'}</button> : null;
  const isi = children ?? 'Daftar sekarang';
  if (INFO.linkDaftar) return <a className={cls} href={INFO.linkDaftar} target="_blank" rel="noopener">{isi}</a>;
  if (!DRAF) return null;
  return <button type="button" className={cls} onClick={() => kabari('Link web pendaftaran belum dipasang.')}>{isi}</button>;
}

export function Video({ url, judul }: { url: string; judul: string }) {
  const [putar, setPutar] = useState(false);
  const id = idYoutube(url);
  if (!id) return <div className="video video-kosong"><Nanti apa={`video ${judul.toLowerCase()}`} /></div>;
  if (putar)
    return (
      <div className="video">
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={judul} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      </div>
    );
  return (
    <button type="button" className="video" onClick={() => setPutar(true)} aria-label={`Putar video: ${judul}`}>
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
      <span className="putar" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
    </button>
  );
}

const lengkung = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + h}V${y + w * 0.6}Q${x} ${y + w * 0.2} ${x + w / 2} ${y}Q${x + w} ${y + w * 0.2} ${x + w} ${y + w * 0.6}V${y + h}Z`;

const JENDELA: { d: string; i: number }[] = [];
for (let lantai = 0; lantai < 3; lantai++)
  for (let k = 0; k < 13; k++) JENDELA.push({ d: lengkung(704 + k * 50, 178 + lantai * 70, 28, 46), i: (k * 7 + lantai * 5) % 17 });

/** Siluet pesantren: gunung, masjid, dan asrama berjendela lengkung. Warna ikut variabel CSS. */
export function Siluet() {
  return (
    <svg className="siluet" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path className="s-gunung" d="M0 400V250L150 205 290 150 350 96 392 112 430 92 520 168 660 216 820 190 1010 232 1200 196 1440 240V400Z" />
      <path className="s-bukit" d="M0 400V318Q190 262 420 306T860 300 1440 288V400Z" />
      <g className="s-bangunan">
        <path d="M520 400V286H548V268Q548 222 592 198Q636 222 636 268V286H664V400Z" />
        <path d="M590 198V176h4v22zM484 400V196l11-34 11 34V400zM478 240h34v8h-34z" />
        <path d="M684 400V168L700 140H1346L1362 168V400Z" />
        <path d="M980 140l43-42 43 42z" />
        <path d="M0 386H1440V400H0Z" />
      </g>
      <g className="s-jendela">
        {JENDELA.map((j, n) => <path key={n} d={j.d} style={{ ['--i' as string]: j.i }} />)}
        <path d={lengkung(576, 300, 32, 100)} style={{ ['--i' as string]: 3 }} />
        <path d={lengkung(534, 312, 22, 46)} style={{ ['--i' as string]: 6 }} />
        <path d={lengkung(628, 312, 22, 46)} style={{ ['--i' as string]: 9 }} />
      </g>
    </svg>
  );
}
