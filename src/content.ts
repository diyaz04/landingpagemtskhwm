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
    { id: 'bk', nama: 'Guru BK', madrasah: 'Bersama wali kelas, menyediakan ruang konsultasi yang aman dan rahasia.', asrama: 'Menindaklanjuti laporan dari asrama bersama pengurus.' },
    { id: 'wali', nama: 'Wali kelas', madrasah: 'Bersama guru BK, memantau perkembangan karakter dan relasi sosial harian murid.', asrama: '' },
    { id: 'kesiswaan', nama: 'Kesiswaan', madrasah: 'Menegakkan tata tertib dan membina disiplin secara edukatif.', asrama: '' },
    { id: 'santri', nama: 'Dewan Santri', madrasah: '', asrama: 'Menjadi teladan sebaya, mendampingi keseharian santri, dan mendeteksi dini gesekan kecil di kamar atau kegiatan asrama.' },
    { id: 'pembina', nama: 'Pengurus', madrasah: '', asrama: 'Menindaklanjuti laporan Dewan Santri bersama guru BK.' },
  ],
  alurJudul: 'Gesekan kecil ditangani sebelum menjadi besar',
  alur: [
    ['Terdeteksi', 'Dewan Santri mengenali gesekan kecil di kamar atau kegiatan asrama.'],
    ['Diteruskan', 'Kejadian itu segera disampaikan kepada pengurus dan guru BK.'],
    ['Ditindaklanjuti', 'Pengurus dan guru BK menanganinya bersama.'],
  ],
  janji: 'Putra-putri Anda akan tumbuh dalam lingkungan yang terlindungi, saling menghargai, dan kondusif untuk berprestasi.',
  lengkap: 'MTs KH. A. Wahab Muhsin menerapkan sistem pencegahan dan penanganan perundungan (bullying) yang terpadu antara lingkungan madrasah dan pesantren melalui kolaborasi aktif guru Bimbingan Konseling (BK), wali kelas, bagian kesiswaan, serta pengurus Dewan Santri saat berada di asrama. Di lingkungan madrasah, wali kelas dan guru BK memantau perkembangan karakter serta relasi sosial harian murid dan menyediakan ruang konsultasi yang aman dan rahasia, sementara bagian kesiswaan menegakkan tata tertib dan pembinaan disiplin secara edukatif; ketika memasuki kehidupan asrama, peran tersebut bersinergi langsung dengan pengurus Dewan Santri yang menjadi teladan sebaya, mendampingi keseharian santri, serta menjadi garda terdepan dalam mendeteksi dini gesekan kecil di kamar atau kegiatan asrama untuk segera diteruskan dan ditindaklanjuti bersama pengurus dan guru BK. Melalui keterpaduan pengawasan 24 jam yang humanis, preventif, dan berlandaskan nilai akhlak mulia ini, kami meyakinkan Bapak/Ibu orang tua/wali bahwa putra-putri Anda akan tumbuh dalam lingkungan yang terlindungi, saling menghargai, dan kondusif untuk berprestasi di MTs KH. A. Wahab Muhsin.',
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

// KISAH SANTRI ASLI (Desember 2026). Pastikan orang tua sudah mengizinkan nama dan foto anaknya tampil.
// Foto: simpan di public/foto/santri/ lalu isi "foto", misalnya '/foto/santri/khaila.webp'. Kosong = bingkai berisi inisial.
export const CERITA: { judul: string; sub: string; pembuka: string; murid: { nama: string; foto: string; lencana?: string; dulu: string; lalu: string; kini: string; ilmu: string[] }[]; penutup: string } = {
  judul: 'Satu ayat, satu bintang',
  sub: 'Kisah lima santri, dari bacaan yang terbata hingga fasih.',
  pembuka: 'Tidak ada yang datang ke sini dengan bacaan yang sempurna. Mereka memulai dari huruf yang tertukar dan napas yang pendek. Lalu guru menemani dengan sabar, satu ayat demi satu ayat, sampai bacaan mereka bersinar.',
  murid: [
    { nama: 'Khaila Almira', foto: '/foto/santri/khaila.webp', dulu: 'Huruf-huruf masih sering tertukar di lidahnya. Panjang-pendek bacaannya belum terjaga, ia kerap berhenti di tempat yang keliru, dan hukum tajwid masih terasa asing.', lalu: 'Gurunya tidak tergesa. Latihan disusun setahap demi setahap, dengan kesabaran yang tidak pernah habis.', kini: 'Kini bacaannya jelas, tertata, dan fasih.', ilmu: ['Makharijul huruf', 'Panjang-pendek', 'Waqaf dan washal', 'Hukum tajwid'] },
    { nama: 'Syifa Hamda', foto: '/foto/santri/syifa.webp', dulu: 'Syifa membaca seolah sedang dikejar waktu. Karena terburu-buru, mad, dengung ikhfa, serta waqaf dan washalnya sering kurang tepat.', lalu: 'Gurunya membuatkan latihan khusus untuknya, agar ia belajar membaca dengan lebih pelan dan tertata.', kini: 'Kini bacaannya tenang, indah, dan penuh percaya diri.', ilmu: ['Mad', 'Dengung ikhfa', 'Waqaf dan washal'] },
    { nama: 'Nugi M. Fasya', foto: '/foto/santri/nugi.webp', dulu: 'Napasnya sering habis di tengah ayat. Panjang-pendek, ikhfa, dan waqaf-washalnya pun ikut goyah.', lalu: 'Hari demi hari, ia rutin berlatih olah napas dan tajwid.', kini: 'Kini ia membaca dengan lancar dan mantap.', ilmu: ['Olah napas', 'Panjang-pendek', 'Ikhfa', 'Waqaf dan washal'] },
    { nama: 'M. Zainudin', foto: '/foto/santri/zainudin.webp', lencana: 'Wisuda Tahfidzul Qur’an', dulu: 'Zainudin memulai dari titik paling awal: napas belum terlatih, ghunnah belum sempurna, waqaf-washal sering keliru, dan makhraj belum tepat.', lalu: 'Gurunya melihat sesuatu yang belum ia sadari sendiri: minatnya pada hafalan. Ia pun diarahkan ke program tahfidz.', kini: 'Kini ia berhasil mengikuti Wisuda Tahfidzul Qur’an.', ilmu: ['Olah napas', 'Ghunnah', 'Waqaf dan washal', 'Makhraj', 'Hafalan'] },
    { nama: 'Syabil Al Farel', foto: '/foto/santri/syabil.webp', dulu: 'Makhrajnya belum tepat, napasnya pendek, dan tajwid maupun mad belum ia pahami.', lalu: 'Ia tidak dipaksa berlari. Ia belajar langkah demi langkah, sesuai kemampuannya.', kini: 'Kini ia membaca Al-Qur’an dengan lancar dan bertajwid.', ilmu: ['Makhraj', 'Olah napas', 'Tajwid', 'Mad'] },
  ],
  penutup: 'Mereka tidak datang ke sini sudah fasih. Mereka datang, lalu ditemani. Anak Anda pun bisa memulai ayat pertamanya di sini.',
};

// Hafidz yang masih aktif sebagai siswa (Desember 2026). Urutan juz = urutan hafalan.
// Foto hafidz: simpan di public/foto/hafidz/ lalu isi "foto". Kosong = lingkaran berisi inisial.
export const HAFIDZ: { nama: string; foto?: string; juz: number[] }[] = [
  { nama: 'Ali Syariati Permana', foto: '/foto/hafidz/ali.webp', juz: [30, 29, 28, 27, 1, 2] },
  { nama: 'Raisha Nahlatul Fatihah', foto: '/foto/hafidz/raisha.webp', juz: [30, 29, 28, 27, 26, 25] },
  { nama: 'Mumtaz Azka Khiyari', foto: '/foto/hafidz/mumtaz.webp', juz: [30, 29, 28, 27, 26] },
  { nama: 'Dinda Salma Salsabila', foto: '/foto/hafidz/dinda.webp', juz: [30, 29, 28, 27] },
  { nama: 'Liyana Zahiroh', foto: '/foto/hafidz/liyana.webp', juz: [30, 29, 28, 1] },
];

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
