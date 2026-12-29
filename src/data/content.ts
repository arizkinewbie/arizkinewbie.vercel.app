/**
 * Data terstruktur — edit di sini, bukan di komponen.
 * Semua entri punya versi id + en.
 */

export type Locale = "id" | "en";

/* ---------- Kartu bukti kredibilitas ---------- */
export const proof = [
  {
    k: { id: "Teknologi & AI", en: "Tech & AI" },
    v: {
      id: "Robot Otonom KRI 2021 & Co-Founder SymptoMed AI",
      en: "Autonomous Robot KRI 2021 & Co-Founder of SymptoMed AI",
    },
  },
  {
    k: { id: "Prestasi Nasional", en: "National Awards" },
    v: {
      id: "Best Talent IndonesiaNEXT Season 7 (Telkomsel) & Bangkit Distinction Graduate",
      en: "Best Talent Telkomsel IndonesiaNEXT Season 7 & Bangkit Distinction Graduate",
    },
  },
  {
    k: { id: "Kepemimpinan", en: "Leadership" },
    v: {
      id: "Ketua BEM KHI Esa Unggul, Inisiator ARTRAKTIF & Tokoh Pemuda Muratara",
      en: "Student Body President (BEM KHI), ARTRAKTIF Initiator & Muratara Youth Leader",
    },
  },
  {
    k: { id: "Advokasi & Regulasi", en: "Policy & Advocacy" },
    v: {
      id: "Narasumber National Law Forum 2026 bersama Wamen Komdigi & Pembangunan Daerah",
      en: "National Law Forum 2026 Speaker with Dep. Minister Komdigi & Regional Advocate",
    },
  },
] as const;

/* ---------- Empat pilar topik ---------- */
export const pillars = [
  {
    ico: "💻",
    h: { id: "Rekayasa Software & AI", en: "Software & AI Engineering" },
    p: {
      id: "Arsitektur cloud, full-stack scalable, robotika otonom (KRI 2021), & health-tech SymptoMed.",
      en: "Cloud architecture, scalable full-stack, autonomous robotics (KRI 2021), & health-tech SymptoMed.",
    },
  },
  {
    ico: "⚖️",
    h: { id: "Tata Kelola & Regulasi AI", en: "AI Governance & Policy" },
    p: {
      id: "Advokasi etika AI, regulatory sandbox, kedaulatan digital, narasumber National Law Forum 2026.",
      en: "AI ethics advocacy, regulatory sandbox, digital sovereignty, National Law Forum 2026 speaker.",
    },
  },
  {
    ico: "🔐",
    h: { id: "Privasi Data & Keamanan", en: "Data Privacy & Security" },
    p: {
      id: "Kepatuhan UU PDP 27/2022, autentikasi dokumen tamper-proof QR-JWT, dan hardening sistem.",
      en: "PDP Law 27/2022 compliance, tamper-proof QR-JWT doc verification, and system hardening.",
    },
  },
  {
    ico: "📢",
    h: { id: "Advokasi Publik & Daerah", en: "Grassroots & Regional Impact" },
    p: {
      id: "Aksi jembatan publik Muratara (GAASS), pemberdayaan pemuda desa (IRMMR), dan talenta daerah.",
      en: "Muratara public bridge action (GAASS), village youth empowerment (IRMMR), and regional talent.",
    },
  },
] as const;

/* ---------- Rekam jejak panggung ---------- */
export const talks = [
  {
    yr: { id: "2026", en: "2026" },
    t: {
      id: "National Law Forum — Tata Kelola AI & Kedaulatan Digital",
      en: "National Law Forum — AI Governance & Digital Sovereignty",
    },
    m: { id: "DPN PERMAHI · Jakarta", en: "DPN PERMAHI · Jakarta" },
    href: "https://stitml.ac.id/artikel/putra-daerah-sumsel-asal-muratara-arizki-putra-rahman-bicara-tata-kelola-ai-di-national-law-forum-2026",
  },
  {
    yr: { id: "2025", en: "2025" },
    t: {
      id: "Advokasi Hak Publik & Penolakan Komersialisasi Jembatan",
      en: "Public Advocacy Against Bridge Access Commercialisation",
    },
    m: { id: "GAASS · Musi Rawas Utara", en: "GAASS · Musi Rawas Utara" },
    href: "https://rakyatempatlawang.disway.id/read/670393/gaass-musi-rawas-utara-protes-komersialisasi-akses-publik-desak-pemerintah-segera-bangun-ulang-jembatan/15",
  },
  {
    yr: { id: "2023", en: "2023" },
    t: { id: "IndonesiaNEXT Season 7 — Best Talent", en: "IndonesiaNEXT Season 7 — Best Talent" },
    m: { id: "Telkomsel", en: "Telkomsel" },
    href: "https://jalurinformasi.com/anak-mantan-ketua-pwi-muratara-menjadi-best-talent-indonesianext-season-7/",
  },
  {
    yr: { id: "2023", en: "2023" },
    t: {
      id: "Bangkit Academy — Distinction Graduate (500/4.000) & Bangkit Ambassador",
      en: "Bangkit Academy — Distinction Graduate (500/4,000) & Bangkit Ambassador",
    },
    m: { id: "Google · GoTo · Traveloka (Best 68 Capstone)", en: "Google · GoTo · Traveloka (Best 68 Capstone)" },
    href: "",
  },
  {
    yr: { id: "2022", en: "2022" },
    t: { id: "Ketua BEM KHI & Inisiator ARTRAKTIF", en: "Chairperson, BEM KHI & ARTRAKTIF Convenor" },
    m: { id: "Universitas Esa Unggul (Liputan Tempo.co)", en: "Esa Unggul University (Tempo.co)" },
    href: "https://event.tempo.co/read/1665679/fakultas-desain-dan-industri-universitas-esa-unggul-bekasi-sukses-selenggarakan-artraktif",
  },
  {
    yr: { id: "2022", en: "2022" },
    t: { id: "Program Kreativitas Mahasiswa (PKM) Riset Teknologi", en: "Student Creativity Programme (PKM) Applied Research" },
    m: { id: "Kemendikbudristek · Esa Unggul", en: "Ministry of Education & Esa Unggul" },
    href: "https://fin.co.id/read/87267/jelang-kompetisi-pkm-2022-universitas-esa-unggul-lakukan-persiapan-khusus",
  },
  {
    yr: { id: "2021", en: "2021" },
    t: { id: "Kontes Robot Indonesia (KRI 2021) — Robot Otonom Damkar 'Esgul Fire'", en: "Indonesian Robot Contest (KRI 2021) — Autonomous Firefighter 'Esgul Fire'" },
    m: { id: "Puspresnas (Liputan Tribunnews)", en: "Puspresnas (Tribunnews Coverage)" },
    href: "https://www.tribunnews.com/sains/2021/10/05/robot-damkar-otonom-berkaki-tingkat-buatan-mahasiswa-ueu-curi-perhatian-di-kontes-kri-2021",
  },
  {
    yr: { id: "2021", en: "2021" },
    t: { id: "Inisiator Seminar Kepemudaan 'Pemuda Kunci Pembangunan Desa'", en: "Youth Seminar Convenor 'Youth as the Key to Village Development'" },
    m: { id: "IRMMR & Karang Taruna Desa Remban", en: "IRMMR & Remban Youth Union" },
    href: "https://coganews.co.id/2021/02/14/pemuda-kunci-pembangunan-desa-irmmr-bersama-karang-taruna-desa-remban-sukses-adakan-seminar-kepemudaan/",
  },
  {
    yr: { id: "2019", en: "2019" },
    t: { id: "Inisiator Advokasi Transparansi Hak Siswa SMAN Surulangun", en: "Student Rights & Transparency Advocacy Initiator" },
    m: { id: "Muratara (Liputan Tribun Palembang)", en: "Muratara (Tribun Palembang Coverage)" },
    href: "https://palembang.tribunnews.com/2019/10/14/minta-ganti-kepsek-ratusan-siswa-sman-surulangun-kabupaten-muratara-demo-di-jalinsum",
  },
] as const;

/* ---------- Policy brief (tersinkron dengan halaman /pemikiran/) ---------- */
export const briefs = [
  {
    id: "ai",
    ico: "📄",
    t: {
      id: "Perpres AI: yang diatur dan yang sengaja dibiarkan",
      en: "The AI Regulation: what it covers and what it leaves open",
    },
    p: {
      id: "Membaca dua RPP final — etika dan peta jalan — dari sisi pelaku usaha.",
      en: "Reading the two final drafts — ethics and roadmap — from an operator's side.",
    },
    status: { id: "Policy Brief Resmi · 2026", en: "Official Policy Brief · 2026" },
    href: "",
  },
  {
    id: "pdp",
    ico: "📄",
    t: {
      id: "PP 33/2026: apa yang berubah untuk data pasien",
      en: "GR 33/2026: what changes for patient data",
    },
    p: {
      id: "Dampak langsung ke produk kesehatan digital dan AI diagnostik.",
      en: "Direct impact on digital health products and diagnostic AI.",
    },
    status: { id: "Kajian Praktis · 2025", en: "Practical Guide · 2025" },
    href: "",
  },
  {
    id: "data",
    ico: "📄",
    t: {
      id: "Kedaulatan data tanpa industri dalam negeri",
      en: "Data sovereignty without a domestic industry",
    },
    p: {
      id: "Kritik atas kebijakan data center yang tidak menyentuh kapasitas lokal.",
      en: "A critique of data centre policy that never touches local capacity.",
    },
    status: { id: "Kajian Kebijakan", en: "Policy Whitepaper" },
    href: "",
  },
  {
    id: "ekonomi",
    ico: "📄",
    t: {
      id: "Talenta digital daerah: yang tidak masuk roadmap",
      en: "Regional tech talent: what the roadmap leaves out",
    },
    p: {
      id: "Perspektif Sumsel dan Muratara atas peta jalan AI nasional.",
      en: "A South Sumatra and Muratara perspective on the national AI roadmap.",
    },
    status: { id: "Esai Kebijakan", en: "Policy Essay" },
    href: "",
  },
] as const;

/* ---------- Karya / perusahaan ---------- */
export const works = [
  {
    role: { id: "Founder & CEO", en: "Founder & CEO" },
    name: "Nbie Solutions",
    p: {
      id: "Tech & AI solutions, policy brief, talent, dan amplifikasi digital. Melayani organisasi dan institusi.",
      en: "Tech & AI solutions, policy briefs, talent, and digital amplification. Serving organisations and institutions.",
    },
    href: "https://nbies.id",
    light: false,
  },
  {
    role: { id: "CTO & Co-Founder", en: "CTO & Co-Founder" },
    name: "SymptoMed",
    p: {
      id: "Health-tech AI (Best 68 Capstone Bangkit 2023, dirintis sejak Maret 2024) untuk analisis gejala & rujukan faskes. Tersedia di Google Play.",
      en: "AI health-tech (Bangkit 2023 Best 68 Capstone, built since March 2024) for symptom analysis & facility referrals. Available on Google Play.",
    },
    href: "https://symptomed.id",
    light: true,
  },
] as const;

/* ---------- Arsip Liputan Media & Berita Terverifikasi ---------- */
export interface PressRelease {
  publisher: string;
  year: string;
  tag: { id: string; en: string };
  title: { id: string; en: string };
  url: string;
  badge: string;
  image?: string;
}

export const pressReleases: PressRelease[] = [
  {
    publisher: "DetikTV Sumsel",
    year: "2026",
    tag: { id: "Tata Kelola AI", en: "AI Governance" },
    title: {
      id: "Putra Daerah Sumsel Asal Muratara, Arizki Putra Rahman Bicara Tata Kelola AI di National Law Forum 2026",
      en: "South Sumatra Native from Muratara, Arizki Putra Rahman Speaks on AI Governance at National Law Forum 2026",
    },
    url: "https://www.detiktvsumsel.co.id/2026/09/putra-daerah-sumsel-asal-muratara.html",
    badge: "Media Daerah",
    image: "https://lh3.googleusercontent.com/-mE7sldem2e0/aq9UYDyICPI/AAAAAAAAJuI/ee4cpB3agk4J8fOh0pTulicYJIiMnPTSACNcBGAsYHQ/s1600/1001964002.jpg",
  },
  {
    publisher: "Tempo.co",
    year: "2022",
    tag: { id: "Kepemimpinan Kampus", en: "Student Leadership" },
    title: {
      id: "Fakultas Desain dan Industri Kreatif UEU Bersama BEM KHI Sukses Selenggarakan ARTRAKTIF",
      en: "FDIK Esa Unggul and BEM KHI Successfully Convene ARTRAKTIF Event",
    },
    url: "https://event.tempo.co/read/1665679/fakultas-desain-dan-industri-universitas-esa-unggul-bekasi-sukses-selenggarakan-artraktif",
    badge: "Media Nasional",
  },
  {
    publisher: "Tribunnews.com",
    year: "2021",
    tag: { id: "Robotika & Inovasi", en: "Robotics & Innovation" },
    title: {
      id: "Robot Damkar Otonom Berkaki Tingkat 'Esgul Fire' Buatan Mahasiswa UEU Curi Perhatian di KRI 2021",
      en: "Autonomous Firefighter Robot 'Esgul Fire' Catches National Spotlight at KRI 2021",
    },
    url: "https://www.tribunnews.com/sains/2021/10/05/robot-damkar-otonom-berkaki-tingkat-buatan-mahasiswa-ueu-curi-perhatian-di-kontes-kri-2021",
    badge: "Media Nasional",
    image: "https://asset.tribunnews.com/5vZsWMbgPfo5ML7-5J2esFoZbKc=/1200x675/filters:upscale():quality(30):format(webp):focal(0.5x0.5:0.5x0.5)/tribunnews/foto/bank/originals/robot-ueu.jpg",
  },
  {
    publisher: "Investor Daily (Investor.id)",
    year: "2021",
    tag: { id: "Teknologi Terapan", en: "Applied Tech" },
    title: {
      id: "Robot Buatan Mahasiswa UEU 'Esgul Fire' Berlaga di Kontes Robot Indonesia 2021",
      en: "Esa Unggul Student Robot 'Esgul Fire' Competes in Kontes Robot Indonesia 2021",
    },
    url: "https://investor.id/national/265866/robot-buatan-mahasiswa-ueu-quotesgul-firequot-berlaga-di-kontes-robot-indonesia-2021",
    badge: "Media Nasional",
    image: "https://img2.beritasatu.com/cache/investor/960x620-w/1633359871.jpg",
  },
  {
    publisher: "Rakyat Merdeka (RM.id)",
    year: "2021",
    tag: { id: "Robotika", en: "Robotics" },
    title: {
      id: "Robot Buatan Mahasiswa UEU 'Esgul Fire' Ramaikan Kontes Robot Indonesia 2021",
      en: "Student-Built Robot 'Esgul Fire' Enlivens Kontes Robot Indonesia 2021",
    },
    url: "https://rm.id/baca-berita/etalase-bisnis/93931/robot-buatan-mahasiswa-ueu-quotesgul-firequot-ramaikan-kontes-robot-indonesia-2021",
    badge: "Media Nasional",
    image: "https://rm.id/images/berita/med/robot-buatan-mahasiswa-ueu-esgul-fire--ramaikan-kontes-robot-indonesia-2021_93931.jpg",
  },
  {
    publisher: "Universitas Esa Unggul",
    year: "2021",
    tag: { id: "Robotika & Inovasi", en: "Robotics & Innovation" },
    title: {
      id: "“Esgul Fire” Robot Buatan Mahasiswa UEU Membara di Kontes Robot Indonesia (KRI) 2021",
      en: "“Esgul Fire” Esa Unggul Student-Built Robot Shines at Kontes Robot Indonesia (KRI) 2021",
    },
    url: "https://www.esaunggul.ac.id/esgul-fire-robot-buatan-mahasiswa-ueu-membara-di-kontes-robot-indonesia-kri-2021/",
    badge: "Portal Kampus",
    image: "https://www.esaunggul.ac.id/wp-content/uploads/2026/08/Logo-UEU-PBA-BARU-R-Potrait-fb.jpg",
  },
  {
    publisher: "Barak News",
    year: "2021",
    tag: { id: "Robotika", en: "Robotics" },
    title: {
      id: "Arizki Putra Remban, Ikut Kontes Robot Indonesia Tahun 2021",
      en: "Arizki Putra of Remban Competes in Kontes Robot Indonesia 2021",
    },
    url: "https://www.baraknews.com/berita-sumatera-selatan/arizki-putra-remban-ikut-kontes-robot-indonesia-tahun-2021",
    badge: "Media Daerah",
    image: "https://www.baraknews.com/wp-content/uploads/2021/09/IMG-20210925-WA0052.jpg",
  },
  {
    publisher: "SmartCityIndo",
    year: "2021",
    tag: { id: "Robotika & Inovasi", en: "Robotics & Innovation" },
    title: {
      id: "Robot Damkar Otonom Berkaki Tingkat Buatan Mahasiswa UEU Curi Perhatian di Kontes KRI 2021",
      en: "Autonomous Legged Firefighter Robot by UEU Students Draws Attention at KRI 2021",
    },
    url: "https://www.smartcityindo.com/2021/10/robot-damkar-otonom-berkaki-tingkat.html",
    badge: "Media Teknologi",
  },
  {
    publisher: "CitraFM",
    year: "2021",
    tag: { id: "Robotika", en: "Robotics" },
    title: {
      id: "Arizki Putra Remban Ikut Kontes Robot Indonesia Tahun 2021",
      en: "Arizki Putra of Remban Joins Kontes Robot Indonesia 2021",
    },
    url: "https://citrafm.co.id/arizki-putra-remban-ikut-kontes-robot-indonesia-tahun-2021/",
    badge: "Media Daerah",
  },
  {
    publisher: "Disway Network (Palpres)",
    year: "2022",
    tag: { id: "Organisasi Kampus", en: "Campus Governance" },
    title: {
      id: "Pemuda Asli Desa Remban Muratara Terpilih Jadi Ketua BEM KHI Universitas Esa Unggul",
      en: "Remban Native Youth Elected Chairperson of BEM KHI Universitas Esa Unggul",
    },
    url: "https://palpres.disway.id/read/422227/pemuda-asli-desa-remban-muratara-terpilih-ketua-bem-khi-ueu",
    badge: "Disway Network",
    image: "https://palpres.disway.id/upload/2022/05/Ketua-BEM-.jpg",
  },
  {
    publisher: "Barak News",
    year: "2022",
    tag: { id: "Organisasi Kampus", en: "Campus Governance" },
    title: {
      id: "Arizki Mahasiswa Asli Remban Muratara Terpilih Menjadi Ketua BEM UEU",
      en: "Arizki, Native Student from Remban Muratara, Elected Chairperson of BEM UEU",
    },
    url: "https://www.baraknews.com/berita-sumatera-selatan/arizki-mahasiswa-asli-remban-muratara-terpilih-menjadi-ketua-bem-ueu",
    badge: "Media Daerah",
    image: "https://www.baraknews.com/wp-content/uploads/2022/05/IMG-20220524-WA0074.jpg",
  },
  {
    publisher: "Media Sinar Muratara",
    year: "2022",
    tag: { id: "Organisasi Kampus", en: "Campus Governance" },
    title: {
      id: "Arizki Putra Rahman Terpilih Jadi Ketua BEM KHI Universitas Esa Unggul",
      en: "Arizki Putra Rahman Elected Chairperson of BEM KHI Universitas Esa Unggul",
    },
    url: "https://www.mediasinarmuratara.com/2022/05/arizki-putra-rahman-terpilih-jadi-ketua.html",
    badge: "Media Daerah",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgK_rbKGI0X8GBLVhzRYt6L68A_OKjOreJqOuCz3-PKe6VmKr-37UpkVSZWQcU0y21XGw2xAc1VPK2gqwAOn_UM34Jm-EoKt9QXmzpNpz7AZEEAVjJQG30TLt5yTjDd9_SCSsoYZ51TaMqk_Izr-DB9PgpIqck-K2nuWzrVFibuUQBjf2z6Sok1nfam/w1200-h630-p-k-no-nu/222.jpg",
  },
  {
    publisher: "Disway Network (Rakyat Empat Lawang)",
    year: "2025",
    tag: { id: "Advokasi Publik", en: "Public Advocacy" },
    title: {
      id: "GAASS Musi Rawas Utara Protes Komersialisasi Akses Publik, Desak Pemerintah Segera Bangun Jembatan",
      en: "GAASS Protests Commercialisation of Public River Crossing, Demands Immediate Bridge Reconstruction",
    },
    url: "https://rakyatempatlawang.disway.id/read/670393/gaass-musi-rawas-utara-protes-komersialisasi-akses-publik-desak-pemerintah-segera-bangun-ulang-jembatan/15",
    badge: "Disway Network",
    image: "https://rakyatempatlawang.disway.id/upload/29a0b33d07f7fa8e18fc7e7630f35f73.jpg",
  },
  {
    publisher: "Jalur Informasi",
    year: "2023",
    tag: { id: "Talenta Digital", en: "Digital Talent" },
    title: {
      id: "Anak Mantan Ketua PWI Muratara Menjadi Best Talent IndonesiaNEXT Season 7 Telkomsel",
      en: "Former Regional Press Head's Son Crowned Telkomsel IndonesiaNEXT Season 7 Best Talent",
    },
    url: "https://jalurinformasi.com/anak-mantan-ketua-pwi-muratara-menjadi-best-talent-indonesianext-season-7/",
    badge: "Prestasi Telkomsel",
    image: "https://jalurinformasi.com/wp-content/uploads/2023/09/IMG-20230908-WA0006.jpg",
  },
  {
    publisher: "Harian Negeri",
    year: "2025",
    tag: { id: "Advokasi Kebijakan", en: "Public Policy" },
    title: {
      id: "Masyarakat Lesung Batu Menjerit Satu Tahun Tanpa Jembatan, Akses Publik Malah Diberi Harga",
      en: "Lesung Batu Community Plight: One Year Without Bridge, Public Access Monetised",
    },
    url: "https://hariannegeri.com/masyarakat-lesung-batu-menjerit-satu-tahun-tanpa-jembatan-akses-publik-malah-diberi-harga",
    badge: "Advokasi Sosial",
    image: "https://hariannegeri.com/storage/./img-8657.webp",
  },
  {
    publisher: "CogaNews",
    year: "2021",
    tag: { id: "Gerakan Pemuda", en: "Youth Leadership" },
    title: {
      id: "Pemuda Kunci Pembangunan Desa: IRMMR & Karang Taruna Desa Remban Sukses Gelar Seminar Kepemudaan",
      en: "Youth as Engine of Rural Development: IRMMR & Youth Union Convene Youth Summit",
    },
    url: "https://coganews.co.id/2021/02/14/pemuda-kunci-pembangunan-desa-irmmr-bersama-karang-taruna-desa-remban-sukses-adakan-seminar-kepemudaan/",
    badge: "Daerah",
  },
  {
    publisher: "Tribunnews Palembang",
    year: "2019",
    tag: { id: "Integritas Sekolah", en: "Education Integrity" },
    title: {
      id: "Ratusan Siswa SMAN Surulangun Muratara Bergerak Tuntut Transparansi dan Kepemimpinan Bersih",
      en: "Hundreds of Surulangun High School Students Mobilise Demanding Transparency & Accountable Leadership",
    },
    url: "https://palembang.tribunnews.com/2019/10/14/minta-ganti-kepsek-ratusan-siswa-sman-surulangun-kabupaten-muratara-demo-di-jalinsum",
    badge: "Tribun Network",
  },
  {
    publisher: "Prabumulih Pos (MyEdisi)",
    year: "2019",
    tag: { id: "Integritas Sekolah", en: "Education Integrity" },
    title: {
      id: "Demo Tutup Jalinsum, Tuntut Kasek Mundur — SMAN Surulangun Muratara",
      en: "Jalinsum Student Demonstration Demanding Principal Resignation — SMAN Surulangun",
    },
    url: "https://www.myedisi.com/prabumulihpos/20191015/123417/demo-tutup-jalinsum-tuntut-kasek-mundur",
    badge: "Media Daerah",
    image: "https://a.cdn-myedisi.com/n_article/prabumulihpos-3317-5da4921db68fa.jpg",
  },
  {
    publisher: "Media Sinar Muratara",
    year: "2019",
    tag: { id: "Integritas Sekolah", en: "Education Integrity" },
    title: {
      id: "Pelajar SMAN Surulangun Kembali Lakukan Aksi Demo Tuntut Kepsek Mundur",
      en: "SMAN Surulangun Students Rally Again Demanding Principal Resignation",
    },
    url: "https://www.mediasinarmuratara.com/2019/10/pelajar-sman-surulangun-kembali-lakukan.html",
    badge: "Media Daerah",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhoeBEl6uYiFcHwM55G8utqYrwNRmw6-ScZWd_1wArRERpw3ZQnK5ZQRUdQT0-3HTQKXMgm_ruHmBG1MoOYMp-LzoFToGsdZvNtxVDNoQ7BL9j13rR6_9ybzA0vjnUOp7H7z0fSWNNgBPQ/w1200-h630-p-k-no-nu/IMG-20191014-WA0018.jpg",
  },
  {
    publisher: "Barak News",
    year: "2021",
    tag: { id: "Gerakan Pemuda", en: "Youth Leadership" },
    title: {
      id: "IRMM Remban Gelar Seminar Kepemudaan di Desa Remban, Muratara",
      en: "IRMM Remban Hosts Youth Leadership Seminar in Remban Village, Muratara",
    },
    url: "https://www.baraknews.com/berita-lampung/irmm-remban-gelar-seminar-kepemudaan-2",
    badge: "Media Daerah",
    image: "https://www.baraknews.com/wp-content/uploads/2021/02/IMG-20210214-WA0083.jpg",
  },
  {
    publisher: "Universitas Esa Unggul",
    year: "2022",
    tag: { id: "Riset & Inovasi", en: "Research & Innovation" },
    title: {
      id: "Sosialisasi Pengenalan Program Kreativitas Mahasiswa (PKM) Kemendikbud Ristek Tahun 2022",
      en: "2022 Student Creativity Programme (PKM) Socialisation at Universitas Esa Unggul",
    },
    url: "https://www.esaunggul.ac.id/171225/",
    badge: "Portal Kampus",
    image: "https://www.esaunggul.ac.id/wp-content/uploads/2026/08/Logo-UEU-PBA-BARU-R-Potrait-fb.jpg",
  },
  {
    publisher: "Fakta Peristiwa News",
    year: "2022",
    tag: { id: "Kepemimpinan Kampus", en: "Student Leadership" },
    title: {
      id: "Fakultas Desain dan Industri UEU Bersama BEM KHI & BEM FDIK Sukses Selenggarakan ARTRAKTIF",
      en: "FDIK Esa Unggul Together with BEM KHI & BEM FDIK Successfully Convene ARTRAKTIF",
    },
    url: "https://faktaperistiwanews.co/fakultas-desain-dan-industri-universitas-esa-unggul-bekasi-bersama-bem-khi-ueu-bem-fdik-sukses-selenggarakan-artraktif-berkolaborasi-dengan-sinergitas/",
    badge: "Media Nasional",
  },
  {
    publisher: "BeritaMuratara",
    year: "2025",
    tag: { id: "Advokasi Publik", en: "Public Advocacy" },
    title: {
      id: "Ketua GAASS Soroti Komersialisasi Jembatan Putus di Muratara",
      en: "GAASS Chair Highlights Commercialisation of Collapsed Bridge Access in Muratara",
    },
    url: "https://www.beritamuratara.com/2025/04/ketua-gerakan-pemuda-sumatra-selatan.html",
    badge: "Advokasi Sosial",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhMLfqp5cKZGQQW-PDTAnOk7JuIPhouuyrlLSHMtKDxMM_h7gbPkHRk7Md7LRwPqMjEzqQ6oRV91Jtfl4wApGrXqXGIUfC_Zcy68J5tOZ2kl2upoHxAgJrvTix71sdu16qWhMvtDSv9GSWT4rsw_cD_UkiVo69zP97_9MIC5m08GYggIf8L6P2M5nV49lk/w1200-h630-p-k-no-nu/1000094196.png",
  },
  {
    publisher: "BicaraJambi",
    year: "2025",
    tag: { id: "Advokasi Publik", en: "Public Advocacy" },
    title: {
      id: "Jembatan Putus Setahun, GAASS: Solusi Tak Jelas, Malah Dikomersialkan!",
      en: "One Year Without a Bridge, GAASS: Unclear Solutions, Monetised Instead!",
    },
    url: "https://www.bicarajambi.com/2025/04/jembatan-putus-setahun-gaass-solusi-tak.html",
    badge: "Advokasi Sosial",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjAXEozX1RfW6QPuvTEt7YTch-Zevguvsc2_SlUQtDQl-FLXTuY_tGuI9xBiU1a09MZe1Xapsn2sp0rY4ClE5xPdFcoX019Hb_LleIxLa2MUtw8Ybu3K9LVrG0EPgX0s9XT0_o1rBXsLMUJuPFePHvicgsxy4yY9EfUHXyTYbBtrbzOxDCw0DUXJiVpaw4/w360-h640/WhatsApp%20Image%202025-04-02%20at%2014.03.07_bad183e8.jpg",
  },
  {
    publisher: "Media Sinar Muratara",
    year: "2025",
    tag: { id: "Advokasi Publik", en: "Public Advocacy" },
    title: {
      id: "Komersialisasi Jembatan Putus Tahun Lalu, Pemerintah Harus Tanggung Jawab",
      en: "Commercialisation of Last Year's Collapsed Bridge, Government Must Take Responsibility",
    },
    url: "https://www.mediasinarmuratara.com/2025/04/komersialisasi-jembatan-putus-tahun.html",
    badge: "Advokasi Sosial",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgosnLaAVlI8upps-soKlsp3X003DprST2u0zbVCjt-ualFTJfGMnAGOLJc6bpGWc-IPVpGJccmmVk9bVMNhk7OAcaL9r5oCuNqAWkvpIEwnY8zOmyaDa63AoQYg8B9nNI8V0lrx9vW-h_keMm45kYRJwn-c0-cExF1JRqZpzWxj66FnJs4-jyo-fFCgSI/w1200-h630-p-k-no-nu/1000240775.jpg",
  },
  {
    publisher: "GaneshaAbadi",
    year: "2025",
    tag: { id: "Advokasi Publik", en: "Public Advocacy" },
    title: {
      id: "GAASS Desak Pemkab Muratara Hentikan Komersialisasi Akses Warga dan Segera Perbaiki Jembatan Gantung Lesung Batu",
      en: "GAASS Urges Muratara Regency to Halt Access Commercialisation & Repair Lesung Batu Suspension Bridge",
    },
    url: "https://ganeshaabadi.com/gaass-desak-pemkab-muratara-hentikan-komersialisasi-akses-warga-dan-segera-perbaiki-jembatan-gantung-lesung-batu/",
    badge: "Advokasi Sosial",
    image: "https://ganeshaabadi.com/wp-content/uploads/2025/04/IMG-20250406-WA0020.jpg",
  },
  {
    publisher: "Kompasiana",
    year: "2024",
    tag: { id: "Literasi Digital", en: "Digital Literacy" },
    title: {
      id: "Arizki Putra Rahman: \"Membangun Literasi Digital di Era Informasi Melimpah\"",
      en: "Arizki Putra Rahman: \"Building Digital Literacy in an Era of Information Abundance\"",
    },
    url: "https://www.kompasiana.com/dutivid5569/6758fb68ed6415648b123f22/membangun-literasi-digital-di-era-informasi-melimpah",
    badge: "Opini / Media",
    image: "https://assets.kompasiana.com/items/album/2024/12/11/gambar-whatsapp-2024-12-11-pukul-09-26-01-65eb2b7d-6758f99ac925c46bc04b10f2.jpg?t=o&v=770",
  },
  {
    publisher: "Rakyat Empat Lawang (BacaKoran)",
    year: "2025",
    tag: { id: "Advokasi Publik", en: "Public Advocacy" },
    title: {
      id: "Hentikan Komersialisasi Akses Publik!",
      en: "Stop the Commercialisation of Public Access!",
    },
    url: "https://rakyatempatlawang.bacakoran.co/read/25429/hentikan-komersialisasi-akses-publik",
    badge: "Advokasi Sosial",
  },
];
