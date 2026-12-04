// ============================================================
//  SEMUA ISI WEB ADA DI FILE INI. Ubah teks di sini saja.
//  Isi yang masih kosong ('') diberi tanda "isi nanti"
//  selama DRAF = true. Saat DRAF = false, isi kosong disembunyikan.
// ============================================================
export const DRAF = false;

export const INFO = {
  nama: 'MTs KH. A. Wahab Muhsin',
  tempat: 'Sukahideng, Tasikmalaya',
  tahun: '2027/2028',
  linkDaftar: 'https://pmbm.mtskhawahabmuhsin.sch.id/login',
  formulirPdf: 'https://drive.google.com/file/d/1v5NbFw3HdJ4B4VtTFmktNINXHSxdr7wS/view?usp=sharing',
  alamat: 'Jl. Pahlawan KH. Zainal Musthafa, Desa Sukarapih, Kec. Sukarame, Kab. Tasikmalaya 46461',
  jam: 'Senin–Sabtu, 08.00–14.00 WIB',
  masaDaftar: '11 Januari – 10 Juli 2027',
  youtube: 'https://www.youtube.com/@mtskhawahabmuhsin',
  tiktok: 'https://www.tiktok.com/@mtskhawahabmuhsin',
};

// Kontak panitia. Nomor ditulis dengan awalan 62, tanpa spasi.
export const PANITIA = [
  { nama: 'Muhammad Fakhri', nomor: '6285351741988' },
  { nama: 'Khoerumansyah', nomor: '6285244105744' },
  { nama: 'Zahir Zarir', nomor: '6281903156852' },
  { nama: 'Dede Jatnika', nomor: '6282216971647' },
];

export const TANYA = [
  {
    q: 'Apakah anak saya akan betah?',
    a: 'Rindu rumah di minggu-minggu awal itu wajar. Di sini anak punya teman sekamar, kegiatan yang jelas dari subuh sampai malam, dan pengurus asrama yang bisa diajak bicara.',
    ke: '#sehari',
    label: 'Lihat satu hari di sini',
  },
  {
    q: 'Apakah anak saya aman dan diperhatikan?',
    a: 'Madrasah dan pesantren memakai satu arahan dan satu aturan. Saat jam sekolah selesai, pengawasan tidak ikut selesai.',
    ke: '#aman',
    label: 'Lihat cara kami menjaga',
  },
  {
    q: 'Anak saya bukan juara. Apa ia tetap bisa berkembang?',
    a: 'Bisa. Kami mulai dari mengenali minat dan bakatnya, lalu menempatkannya di kelas yang cocok. Ada lima pilihan kelas.',
    ke: '#kelas',
    label: 'Lihat lima kelas',
  },
];

// Jadwal per hari dari madrasah (4 Desember 2026). Jam belum ditulis karena belum ada.
// hari: 0 = Senin sampai 6 = Minggu. Tiap waktu harus mencakup ketujuh hari.
export const HARI: { nama: string; ikon: 'bendera' | 'duha' | 'bola' | 'bicara' | 'rumah'; khas: string }[] = [
  { nama: 'Senin', ikon: 'bendera', khas: 'upacara bendera' },
  { nama: 'Selasa', ikon: 'duha', khas: 'salat Dhuha dan doa bersama' },
  { nama: 'Rabu', ikon: 'duha', khas: 'salat Dhuha dan doa bersama' },
  { nama: 'Kamis', ikon: 'bola', khas: 'salat Dhuha, lalu ekskul sepulang sekolah' },
  { nama: 'Jumat', ikon: 'bola', khas: 'salat Dhuha, lalu ekskul sepulang sekolah' },
  { nama: 'Sabtu', ikon: 'bicara', khas: 'konseling dan penguatan nilai keagamaan' },
  { nama: 'Minggu', ikon: 'rumah', khas: 'kebersihan dan olahraga di pesantren' },
];
const LANGKAH_KECIL = 'Belajar lewat langkah kecil: satu ayat, satu kosakata Arab, dan satu kosakata Inggris setiap hari.';
const ASAR = 'Istirahat, bersiap salat Asar berjamaah, lalu berangkat ke kelas pengajian sore.';
export const SEHARI: { waktu: string; pilihan: { hari: number[]; kapan: string; judul: string; isi: string; tambah?: string[] }[] }[] = [
  { waktu: 'Subuh', pilihan: [
    { hari: [0, 1, 2, 3, 4, 5, 6], kapan: 'Setiap hari', judul: 'Bangun dan salat bersama', isi: 'Hari dibuka dengan salat berjamaah, lalu tadarus Al-Qur’an bersama teman-teman. Setelah itu, berangkat ke kelas pengajian subuh.' },
  ] },
  { waktu: 'Pagi', pilihan: [
    { hari: [0], kapan: 'Senin', judul: 'Berangkat ke madrasah', isi: LANGKAH_KECIL, tambah: ['Upacara bendera'] },
    { hari: [1, 2, 3, 4], kapan: 'Selasa sampai Jumat', judul: 'Berangkat ke madrasah', isi: LANGKAH_KECIL, tambah: ['Pembiasaan salat Dhuha', 'Membaca Al-Qur’an', 'Asmaul Husna dan doa bersama'] },
    { hari: [5], kapan: 'Sabtu', judul: 'Berangkat ke madrasah', isi: LANGKAH_KECIL, tambah: ['Pengarahan konseling', 'Penguatan nilai-nilai keagamaan'] },
    { hari: [6], kapan: 'Minggu', judul: 'Kegiatan pesantren', isi: 'Pagi hari diisi dengan kegiatan bersama di pesantren.', tambah: ['Kebersihan', 'Olahraga'] },
  ] },
  { waktu: 'Siang', pilihan: [
    { hari: [0, 1, 2, 3, 4, 5], kapan: 'Senin sampai Sabtu', judul: 'Belajar di kelas peminatan', isi: 'Anak belajar bersama teman yang punya minat sama, dengan guru yang tahu kemampuannya.' },
    { hari: [6], kapan: 'Minggu', judul: 'Kegiatan pesantren', isi: 'Siang hari, anak mengikuti kegiatan di pesantren.' },
  ] },
  { waktu: 'Sore', pilihan: [
    { hari: [0, 1, 2, 5, 6], kapan: 'Setiap hari', judul: 'Istirahat dan bersiap salat Asar', isi: ASAR },
    { hari: [3, 4], kapan: 'Kamis dan Jumat', judul: 'Ekskul, lalu bersiap salat Asar', isi: ASAR, tambah: ['Ekstrakurikuler sepulang sekolah'] },
  ] },
  { waktu: 'Malam', pilihan: [
    { hari: [0, 1, 2, 3, 4, 5, 6], kapan: 'Setiap hari', judul: 'Mengaji kitab', isi: 'Kelas mengaji dibagi menurut kemampuan. Yang baru mulai, belajar dari dasar.' },
  ] },
];

// Sumber: brosur Pesantren Sukahideng 2025/2026. Dikonfirmasi berlaku sama di ketiga pesantren (Des 2026).
export const JAGA: [string, string][] = [
  ['Pulang harus dijemput', 'Anak hanya boleh pulang bersama wali yang menunjukkan Kartu Izin Antar Jemput.'],
  ['Keluar kompleks harus bersama wali', 'Anak tidak keluar lingkungan pesantren sendirian.'],
  ['Tanpa HP selama di pesantren', 'Anda tetap bisa menghubungi anak lewat pengurus asrama.'],
  ['Orang tua ikut memantau', 'Wali berkonsultasi dengan pengurus minimal sekali tiap semester.'],
];

// Sumber: teks resmi madrasah tentang pencegahan perundungan (4 Desember 2026).
// Urutan penjaga = urutan di lingkaran. Isi "madrasah" / "asrama" kosong = tidak disorot di tempat itu.
export const PENGAWALAN: { judul: string; subjudul: string; pembuka: string; penjaga: { id: string; nama: string; madrasah: string; asrama: string }[]; alurJudul: string; alur: [string, string][]; janji: string; lengkap: string } = {
  judul: 'Pengawalan Karakter dan Pencegahan Perundungan',
  subjudul: '(Bullying) Berbasis Madrasah–Pesantren',
  pembuka: 'Pengawasan 24 jam yang humanis, preventif, dan berlandaskan akhlak mulia. Saat anak pindah dari kelas ke asrama, penjaganya berganti peran, tetapi lingkarannya tidak terputus.',
  penjaga: [
    { id: 'bk', nama: 'Guru BK', madrasah: 'Bersama wali kelas, menyediakan ruang konsultasi yang aman dan rahasia.', asrama: 'Menindaklanjuti laporan dari asrama bersama pembina.' },
    { id: 'wali', nama: 'Wali kelas', madrasah: 'Bersama guru BK, memantau perkembangan karakter dan relasi sosial harian murid.', asrama: '' },
    { id: 'kesiswaan', nama: 'Kesiswaan', madrasah: 'Menegakkan tata tertib dan membina disiplin secara edukatif.', asrama: '' },
    { id: 'santri', nama: 'Dewan Santri', madrasah: '', asrama: 'Menjadi teladan sebaya, mendampingi keseharian santri, dan mendeteksi dini gesekan kecil di kamar atau kegiatan asrama.' },
    { id: 'pembina', nama: 'Pembina', madrasah: '', asrama: 'Menindaklanjuti laporan Dewan Santri bersama guru BK.' },
  ],
  alurJudul: 'Gesekan kecil ditangani sebelum menjadi besar',
  alur: [
    ['Terdeteksi', 'Dewan Santri mengenali gesekan kecil di kamar atau kegiatan asrama.'],
    ['Diteruskan', 'Kejadian itu segera disampaikan kepada pembina dan guru BK.'],
    ['Ditindaklanjuti', 'Pembina dan guru BK menanganinya bersama.'],
  ],
  janji: 'Putra-putri Anda akan tumbuh dalam lingkungan yang terlindungi, saling menghargai, dan kondusif untuk berprestasi.',
  lengkap: 'MTs KH. A. Wahab Muhsin menerapkan sistem pencegahan dan penanganan perundungan (bullying) yang terpadu antara lingkungan madrasah dan pesantren melalui kolaborasi aktif guru Bimbingan Konseling (BK), wali kelas, bagian kesiswaan, serta pengurus Dewan Santri saat berada di asrama. Di lingkungan madrasah, wali kelas dan guru BK memantau perkembangan karakter serta relasi sosial harian murid dan menyediakan ruang konsultasi yang aman dan rahasia, sementara bagian kesiswaan menegakkan tata tertib dan pembinaan disiplin secara edukatif; ketika memasuki kehidupan asrama, peran tersebut bersinergi langsung dengan pengurus Dewan Santri yang menjadi teladan sebaya, mendampingi keseharian santri, serta menjadi garda terdepan dalam mendeteksi dini gesekan kecil di kamar atau kegiatan asrama untuk segera diteruskan dan ditindaklanjuti bersama pembina dan guru BK. Melalui keterpaduan pengawasan 24 jam yang humanis, preventif, dan berlandaskan nilai akhlak mulia ini, kami meyakinkan Bapak/Ibu orang tua/wali bahwa putra-putri Anda akan tumbuh dalam lingkungan yang terlindungi, saling menghargai, dan kondusif untuk berprestasi di MTs KH. A. Wahab Muhsin.',
};

export type KelasId = 'tahfidz' | 'arab' | 'inggris' | 'agama' | 'olimpiade';
export const KELAS: { id: KelasId; nama: string; tulisan: string; fokus: string; cocok: string; tanda: string[] }[] = [
  { id: 'tahfidz', nama: 'Tahfidz', tulisan: 'حفظ', fokus: 'Fokus: tahsin dan penguatan hafalan Al-Qur’an secara tartil.', cocok: 'Untuk anak yang tenang saat mengulang dan ingin dekat dengan Al-Qur’an.', tanda: ['Suka menirukan bacaan Al-Qur’an', 'Sabar mengulang sampai bisa', 'Bangga saat hafalannya bertambah'] },
  { id: 'arab', nama: 'Bahasa Arab', tulisan: 'لغة', fokus: 'Fokus: ilmu alat dan percakapan aktif dalam Bahasa Arab.', cocok: 'Untuk anak yang penasaran arti bacaan salat dan ingin membaca kitab sendiri.', tanda: ['Sering bertanya “ini artinya apa?”', 'Senang menulis huruf Arab', 'Ingin paham isi kitab'] },
  { id: 'inggris', nama: 'Bahasa Inggris', tulisan: 'Hello', fokus: 'Fokus: tata bahasa dan percakapan aktif dalam Bahasa Inggris.', cocok: 'Untuk anak yang suka bercerita dan penasaran dengan dunia luar.', tanda: ['Suka menirukan lagu atau film', 'Senang bercerita', 'Ingin berani bicara di depan orang'] },
  { id: 'agama', nama: 'Keagamaan', tulisan: 'فقه', fokus: 'Fokus: tartil Al-Qur’an dan praktik ibadah sesuai fikih.', cocok: 'Untuk anak yang suka bertanya soal agama dan senang menolong orang.', tanda: ['Sering bertanya “kenapa?” soal ibadah', 'Senang ikut kegiatan masjid', 'Suka kisah nabi dan ulama'] },
  { id: 'olimpiade', nama: 'Olimpiade', tulisan: 'x² + y', fokus: 'Fokus: sains dan riset.', cocok: 'Untuk anak yang gemas kalau belum menemukan jawaban.', tanda: ['Suka teka-teki dan hitungan', 'Suka membongkar dan mencoba', 'Tidak mudah menyerah pada soal sulit'] },
];

export const KUIS: { q: string; o: [string, KelasId][] }[] = [
  { q: 'Saat punya waktu luang, anak paling sering…', o: [['Mengaji atau mendengar murotal', 'tahfidz'], ['Main teka-teki atau bongkar barang', 'olimpiade'], ['Bercerita atau menirukan film', 'inggris'], ['Membaca kisah nabi dan ulama', 'agama'], ['Menulis atau menghias huruf Arab', 'arab']] },
  { q: 'Pertanyaan yang paling sering ia ajukan?', o: [['“Ayat ini artinya apa?”', 'arab'], ['“Kok bisa begitu?”', 'olimpiade'], ['“Kenapa kita harus begini?”', 'agama'], ['“Bahasa Inggrisnya apa?”', 'inggris'], ['“Bacaanku sudah benar?”', 'tahfidz']] },
  { q: 'Ia paling bangga kalau…', o: [['Berani bicara di depan orang', 'inggris'], ['Hafalannya bertambah', 'tahfidz'], ['Bisa membaca tulisan Arab gundul', 'arab'], ['Berhasil memecahkan soal sulit', 'olimpiade'], ['Bisa membantu orang lain', 'agama']] },
  { q: 'Cara belajar yang paling cocok untuknya?', o: [['Membaca dan mencatat', 'arab'], ['Diskusi dan mendengar cerita', 'agama'], ['Mencoba sendiri', 'olimpiade'], ['Mengulang sampai lancar', 'tahfidz'], ['Ngobrol dan praktik', 'inggris']] },
  { q: 'Anda paling ingin ia tumbuh menjadi anak yang…', o: [['Paham dan mengamalkan agama', 'agama'], ['Percaya diri bergaul', 'inggris'], ['Dekat dengan Al-Qur’an', 'tahfidz'], ['Mampu membaca kitab', 'arab'], ['Kritis dan teliti', 'olimpiade']] },
];

// Sumber: brosur PMBM 2027/2028.
export const EKSKUL = ['Paskibra', 'Pramuka', 'PMR', 'Futsal', 'Bulu tangkis', 'Firqoh Arobiyah', 'English Club', 'Hadroh', 'Paduan suara', 'Silat', 'Sanggar seni', 'Voli', 'Nasyid'];
export const FASILITAS = ['Masjid', 'Televisi di tiap kelas', 'Laboratorium IPA', 'Laboratorium komputer', 'Studio multimedia', 'Ruang pelayanan satu pintu', 'Lapangan upacara', 'Lapangan olahraga', 'Aula terbuka', 'Perpustakaan', 'Ruang BK', 'Kantin', 'WC'];

// CERITA ILUSTRASI. Tokohnya rekaan, jadi "keterangan" harus selalu tampil.
// Kalau diganti kisah asli: minta izin murid dan orang tua, lalu ubah "keterangan".
export const CERITA = {
  judul: 'Satu ayat, satu bintang',
  pembuka: 'Cerita Hana, yang dulu malu kalau diminta mengaji.',
  keterangan: 'Cerita ilustrasi. Hana adalah tokoh rekaan. Program satu ayat sehari ada di madrasah kami.',
  babak: [
    { waktu: 'Hari pertama', ayat: '1 ayat', bintang: 1, isi: 'Hana membaca terbata-bata. Ia berhenti di tengah, lalu menunduk. Gurunya duduk di sebelahnya. “Hari ini satu ayat saja. Kita baca berdua.”' },
    { waktu: 'Hari ke-30', ayat: '30 ayat', bintang: 30, isi: 'Masih ada ayat yang tertukar. Setiap malam di asrama, teman sekamarnya menyimak. Kalau Hana lupa, temannya membisikkan satu kata pertama.' },
    { waktu: 'Hari ke-200', ayat: '200 ayat', bintang: 200, isi: 'Dulu Hana menghitung berapa ayat yang belum ia hafal. Malam itu ia sadar, sekarang ia menghitung berapa yang sudah.' },
    { waktu: 'Libur di rumah', ayat: '1 ayat lagi', bintang: 201, isi: 'Adiknya membaca terbata-bata. Ia berhenti di tengah, lalu menunduk. Hana duduk di sebelahnya. “Hari ini satu ayat saja. Kita baca berdua.”' },
  ],
  penutup: 'Anak yang pernah ditemani akan tahu cara menemani.',
};
export const TESTIMONI: { isi: string; dari: string }[] = [];

// Tempel link YouTube di "url".
export const VIDEO: { judul: string; ket: string; url: string }[] = [
  { judul: 'Profil madrasah', ket: 'Versi lengkap', url: 'https://youtu.be/o0ACmNVz-0I' },
  { judul: 'Profil singkat', ket: 'Kalau waktu Anda sedikit', url: 'https://youtu.be/XRWuMlmcnj4' },
  { judul: 'Program unggulan', ket: 'Cara anak belajar di kelas', url: '' },
  { judul: 'Keseharian santri', ket: 'Asrama, kelas, dan ekskul', url: '' },
];
export const VIDEO_TUTORIAL = 'https://youtu.be/0OYTmvJC5VM'; // link YouTube tutorial daftar

export const PRESTASI = 'Murid kami pernah meraih prestasi di bidang sains, bahasa, agama, futsal, dan pencak silat, dari tingkat kabupaten sampai nasional.';

// Sumber: pmbm.mtskhawahabmuhsin.sch.id
export const LANGKAH: [string, string][] = [
  ['Buat akun', 'Buka web PMBM, lalu pilih “Buat akun disini”.'],
  ['Isi formulir', 'Pilih jalur masuk dan dua pilihan kelas. Siapkan Kartu Keluarga, akta, dan rapor anak.'],
  ['Unggah berkas', 'Untuk jalur prestasi, unggah juga sertifikatnya.'],
  ['Cetak formulir', 'Cetak bersama surat pernyataan murid, orang tua, dan kesediaan tinggal di pesantren.'],
  ['Tes klasifikasi dan daftar ulang', 'Daftar ulang dilakukan langsung di madrasah.'],
];
// Sumber: brosur PMBM 2027/2028.
// Rapat orang tua 10–15 Juli, sama dengan brosur (diperbarui 3 Desember 2026).
export const JADWAL: [string, string][] = [['Pendaftaran', '11 Januari – 10 Juli 2027'], ['Tes klasifikasi', '5–10 Juli 2027'], ['Rapat orang tua', '10–15 Juli 2027']];
export const BIAYA: [string, string][] = [['Waktu pembayaran', 'Saat daftar ulang'], ['Daftar ulang', ''], ['Bulanan', '']];
// Sumber: pmbm.mtskhawahabmuhsin.sch.id
export const BERKAS = [
  'Formulir pendaftaran dan surat pernyataan',
  'Fotokopi kartu NISN (3 lembar)',
  'Fotokopi Kartu Keluarga (3 lembar)',
  'Fotokopi KTP orang tua/wali (3 lembar)',
  'Fotokopi akta kelahiran (3 lembar)',
  'Surat kelakuan baik dari sekolah asal (2 lembar)',
  'Fotokopi ijazah SD/MI dilegalisasi (3 lembar)',
  'Fotokopi ijazah MDTA atau sertifikat lulus Iqro',
  'Fotokopi KIP, bagi yang punya (3 lembar)',
  'Fotokopi sertifikat, untuk jalur prestasi',
  'Surat pindah, untuk murid pindahan',
];

export const FAQ: [string, string][] = [
  ['Apakah harus daftar online?', 'Tidak harus. Anda juga bisa datang langsung ke madrasah dengan membawa formulir cetak.'],
  ['Apa saja jalur masuknya?', 'Prestasi dan reguler untuk kelas 7, serta pindahan untuk kelas 8 dan 9.'],
  ['Apakah semua murid harus mondok?', 'Ya. Ada tiga pilihan pesantren terdekat: Sukahideng, Sukamanah, atau Al-Ma’mur Rancabolang.'],
  ['Anak saya belum bisa membaca kitab. Bagaimana?', 'Tidak masalah. Anak ikut tes dulu, lalu masuk kelas mengaji sesuai kemampuannya.'],
  ['Bagaimana cara menghubungi anak?', 'Lewat pengurus asrama. Anak tidak membawa HP selama tinggal di pesantren.'],
  ['Kapan anak boleh pulang?', 'Setelah tinggal minimal dua bulan, mengikuti aturan izin, dan dijemput wali.'],
  ['Apakah kelas peminatan dipilih sendiri?', 'Anak memilih dua kelas di formulir. Madrasah lalu menyesuaikannya dengan bakat dan hasil tes klasifikasi.'],
];

// Halaman brosur (folder public/brosur). Jumlah halaman sebaiknya genap.
export const BROSUR_PDF = '/brosur/brosur-pmbm-mts-wahab-muhsin.pdf';
export const BROSUR = [
  { src: '/brosur/1.webp', alt: 'Sampul brosur Penerimaan Murid Baru 2027/2028, visi madrasah, lima kelas, alamat, dan kontak panitia.' },
  { src: '/brosur/2.webp', alt: 'Program unggulan dan inovasi, serta syarat pendaftaran.' },
  { src: '/brosur/3.webp', alt: 'Alasan memilih madrasah, daftar ekstrakurikuler, dan fasilitas.' },
  { src: '/brosur/4.webp', alt: 'Jadwal pendaftaran, tes klasifikasi, dan rapat orang tua.' },
];
