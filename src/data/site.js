// Konfigurasi situs, menu, dan cerita (story slider)
export const SITE = {
  name: 'Sekolah Tak Bertuan',
  tagline: 'Cerdas, Kreatif dan Religius',
  copyright: '© 2026 - Sekolah Tak Bertuan',
  logo: '/uploads/2026/06/logo.png',
  schoolLogo: '/uploads/2026/06/logo2.png',
  origin: 'https://theme.co.id/mobischool',
  showPromoBar: false, // bar hitam "theme.co.id - Buy Now" di atas; set false untuk menyembunyikan
  postsPerPage: 10,
};

export const MAIN_MENU = [
  { label: 'Home', to: '/' },
  { label: 'Profil', to: '/profil' },
  { label: 'Guru', to: '/guru' },
  { label: 'Fasilitas', to: '/fasilitas' },
  { label: 'Agenda', to: '/agenda' },
  { label: 'Artikel', to: '/artikel' },
];

const pdf = '/uploads/2026/06/file-earmark-pdf.svg';
const arrow = '/uploads/2026/06/arrow-right-short.svg';
export const OFFCANVAS_MENU = [
  { heading: 'Tentang Kami' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Fasilitas', to: '/fasilitas' },
  { label: 'Kontak', to: '/kontak' },
  { heading: 'Dokumen' },
  { label: 'Regulasi KTSP', to: '/download-regulasi-ktsp', icon: pdf },
  { label: 'Kurikulum', to: '/download-kurikulum', icon: pdf },
  { heading: 'Jurusan' },
  { label: 'Pariwisata dan Kuliner', to: '/pariwisata-dan-kuliner', icon: arrow },
  { label: 'Bisnis dan Manajemen', to: '/bisnis-dan-manajemen', icon: arrow },
  { label: 'Rekayasa Perangkat Lunak', to: '/rekayasa-perangkat-lunak', icon: arrow },
  { heading: 'Artikel' },
  { label: 'Agenda', to: '/agenda', icon: '/uploads/2026/06/Agenda.svg' },
  { label: 'Pengumuman', to: '/category/pengumuman', icon: '/uploads/2026/06/megaphone.svg' },
  { label: 'Karir', to: '/category/karir', icon: '/uploads/2026/06/Sports.svg' },
];

export const STORIES = [
  { title: 'Kepala Sekolah', to: '/guru/safitri-wandari-s-pd', img: '/uploads/2025/09/guru-7.webp', alt: '' },
  { title: 'Pengumunan Siswa Baru', to: '/agenda/pengumuman-olimpiade-matematika-2026', img: '/uploads/2026/06/Announcement.webp', alt: 'pengumuman' },
  { title: 'Jurusan Favorit', to: '/pariwisata-dan-kuliner', img: '/uploads/2026/06/Gemini_Generated_Image_bj2dukbj2dukbj2d-copy.webp', alt: 'jurusan' },
  { title: 'Profile Sekolah', to: '/profil', img: '/uploads/2026/06/Gemini_Generated_Image_tj4vpdtj4vpdtj4v.webp', alt: 'profile' },
  { title: 'Peluang Karir 2026 ', to: '/category/karir', img: '/uploads/2026/06/job.webp', alt: 'peluang' },
];

export const JURUSAN = [
  { title: 'Pariwisata dan Kuliner', to: '/pariwisata-dan-kuliner', img: '/uploads/2026/06/Gemini_Generated_Image_e1rdg0e1rdg0e1rd-1024x559.webp' },
  { title: 'Bisnis dan Manajemen', to: '/bisnis-dan-manajemen', img: '/uploads/2026/06/Gemini_Generated_Image_bj2dukbj2dukbj2d-copy-1024x559.webp' },
  { title: 'Rekayasa Perangkat Lunak', to: '/rekayasa-perangkat-lunak', img: '/uploads/2026/06/Gemini_Generated_Image_wt65iswt65iswt65-copy-1024x559.webp' },
];

export const CATEGORY_LABEL = { pengumuman: 'Pengumuman', karir: 'Karir', artikel: 'Artikel', uncategorized: 'Uncategorized' };
export const TAG_LABEL = { osis: 'OSIS', 'berita-sekolah': 'Berita Sekolah', ekstrakurikuler: 'Ekstrakurikuler' };
