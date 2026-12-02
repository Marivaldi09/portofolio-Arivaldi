export interface Project {
  id: string;
  title: string;
  description: string;
  category: "Web App" | "Mobile / API" | "Tugas Akhir / Riset";
  tags: string[];
  image: string;
  extraImages?: string[];
  demoUrl?: string;
  githubUrl?: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  major: string;
  period: string;
  gpa?: string;
  achievements?: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  companyOrOrg: string;
  type: "Magang" | "Organisasi" | "Freelance" | "Proyek Kampus";
  period: string;
  location: string;
  responsibilities: string[];
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: "Dasar" | "Menengah" | "Mahir"; icon?: string }[];
}

export const portfolioData = {
  personal: {
    name: "Muhammad Arivaldi",
    headline: "Fresh Graduate Teknik Informatika | Software Developer & AI Enthusiast",
    shortBio:
      "Lulusan baru Teknik Informatika Universitas Jenderal Achmad Yani dengan minat di bidang Software Development, Machine Learning, dan Artificial Intelligence. Berpengalaman mengembangkan aplikasi web menggunakan PHP, CodeIgniter 4, dan PostgreSQL, serta terlibat dalam penelitian Machine Learning.",
    location: "Cilamaya Wetan, Karawang",
    status: "Tersedia untuk Kerja Penuh Waktu / Magang",
    statusAvailable: true,
    email: "m.arivaldi09@gmail.com",
    phone: "+628988988438",
    socialLinks: {
      github: "https://github.com/Marivaldi09",
      linkedin: "https://linkedin.com/in/muhammad-arivaldi-118151250",
      instagram: "https://instagram.com/m4riv_ald",
    },
    resumeUrl: "#", // Taruh file CV PDF di folder public/ lalu isi: "/cv.pdf"
  },

  stats: [
    { label: "Status", value: "Fresh Graduate" },
    { label: "Tahun Lulus", value: "2026" },
    { label: "Sertifikasi", value: "5+" },
    { label: "Proyek", value: "8+" },
  ],

  about: {
    longBio: [
      "Halo! Saya Arivaldi, lulusan baru Teknik Informatika Universitas Jenderal Achmad Yani yang gemar memecahkan masalah melalui kode dan teknologi. Selama masa studi, saya aktif mengembangkan berbagai proyek web, riset Machine Learning, hingga pengembangan sistem informasi nyata.",
      "Saya memiliki minat kuat di bidang Software Development, Machine Learning, dan Artificial Intelligence. Saya terbiasa bekerja dalam tim, memiliki kemampuan analitis dan pemecahan masalah, serta selalu antusias belajar teknologi baru di industri.",
    ],
    strengths: [
      {
        title: "Cepat Beradaptasi",
        description: "Mampu mempelajari teknologi, framework, dan alur kerja baru dalam waktu singkat.",
      },
      {
        title: "Problem Solver",
        description: "Terbiasa mengurai masalah kompleks menjadi solusi kode yang terstruktur dan efisien.",
      },
      {
        title: "Kolaborasi Tim",
        description: "Pengalaman organisasi dan proyek tim melatih komunikasi yang jelas dan tanggap.",
      },
      {
        title: "Riset & AI",
        description: "Terlibat aktif dalam penelitian Machine Learning dan Deep Learning untuk aplikasi nyata.",
      },
    ],
  },

  skills: [
    {
      category: "Bahasa Pemrograman",
      skills: [
        { name: "PHP", level: "Mahir" },
        { name: "JavaScript", level: "Mahir" },
        { name: "Python", level: "Menengah" },
        { name: "Java", level: "Menengah" },
        { name: "C / C++", level: "Dasar" },
      ],
    },
    {
      category: "Web & Database",
      skills: [
        { name: "CodeIgniter 4", level: "Mahir" },
        { name: "HTML & CSS", level: "Mahir" },
        { name: "PostgreSQL", level: "Menengah" },
        { name: "MySQL", level: "Menengah" },
        { name: "Laragon", level: "Menengah" },
      ],
    },
    {
      category: "AI & Tools Lain",
      skills: [
        { name: "Machine Learning / Deep Learning", level: "Menengah" },
        { name: "Figma", level: "Menengah" },
        { name: "Adobe Animate", level: "Menengah" },
        { name: "Android Studio", level: "Dasar" },
        { name: "Unity", level: "Dasar" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "project-1",
      title: "Sistem Web Seminar Nasional Informatika",
      description:
        "Sistem pengelolaan Seminar Nasional Informatika berbasis web yang menggantikan proses manual via email dan spreadsheet, dikembangkan bersama satu rekan (Kerja Praktik 2025).",
      category: "Web App",
      tags: ["PHP", "CodeIgniter 4", "PostgreSQL", "Midtrans", "Waterfall"],
      image: "/project-seminar-1.jpg",
      extraImages: ["/project-seminar-2.jpg"],
      highlights: [
        "Alur login pengguna, pengiriman abstrak & makalah peserta, penilaian reviewer, dan pengelolaan admin",
        "Integrasi pembayaran online melalui Midtrans",
        "Proses seminar menjadi lebih rapi, mudah dipantau, dan minim kesalahan data",
      ],
    },
    {
      id: "project-2",
      title: "Klasifikasi Nyamuk Anopheles — Deep Learning (Skripsi)",
      description:
        "Penelitian skripsi untuk mengklasifikasikan spesies nyamuk Anopheles berdasarkan suara kepakan sayap menggunakan model Deep Learning.",
      category: "Tugas Akhir / Riset",
      tags: ["Python", "Deep Learning", "Machine Learning", "Audio Classification"],
      image: "/project-skripsi.jpg",
      highlights: [
        "Klasifikasi berbasis sinyal audio suara kepakan sayap nyamuk",
        "Menggunakan arsitektur Deep Learning untuk pengenalan pola suara",
        "Berpotensi diaplikasikan dalam sistem deteksi dini wabah malaria",
      ],
    },
  ] as Project[],

  education: [
    {
      institution: "Universitas Jenderal Achmad Yani (Unjani)",
      degree: "Sarjana Komputer (S.Kom)",
      major: "Teknik Informatika",
      period: "2022 - 2026",
      achievements: [
        "Mata kuliah relevan: Pengenalan Pola, Pengolahan Citra Digital, Machine Learning, Animasi Komputer, Grafika Komputer, Agen Cerdas, Algoritma Genetika, Teori Game, Basis Data, serta Analisis dan Perancangan Perangkat Lunak",
      ],
    },
  ] as EducationItem[],

  certifications: [
    {
      title: "Student Developer Initiative",
      issuer: "Program Pengembangan Developer",
      issueDate: "2024",
      skills: ["Software Development", "Developer Tools", "Collaboration"],
    },
    {
      title: "Use Generative AI for Software Development",
      issuer: "Program Sertifikasi AI",
      issueDate: "2024",
      skills: ["Generative AI", "AI-assisted Coding", "Prompt Engineering"],
    },
    {
      title: "IBM Granite Models for Software Development",
      issuer: "IBM",
      issueDate: "2024",
      skills: ["IBM Granite", "AI Models", "Software Development"],
    },
    {
      title: "Next-Gen Admin",
      issuer: "Program Sertifikasi IT",
      issueDate: "2024",
      skills: ["System Administration", "IT Management"],
    },
    {
      title: "Unlocking Educational Potential With AI",
      issuer: "Program Sertifikasi AI Edukasi",
      issueDate: "2024",
      skills: ["AI in Education", "EdTech", "Machine Learning"],
    },
  ] as CertificationItem[],

  experience: [
    {
      role: "Information System Staff (Kerja Praktik)",
      companyOrOrg: "Universitas Jenderal Achmad Yani (Unjani)",
      type: "Magang",
      period: "Juli 2025 - Sekarang",
      location: "Cimahi, Jawa Barat",
      responsibilities: [
        "Membangun sistem web pengelolaan Seminar Nasional Informatika bersama satu rekan, menggantikan proses yang sebelumnya dikelola lewat email dan spreadsheet.",
        "Mengerjakan alur utama sistem: login pengguna, pengiriman abstrak dan makalah oleh peserta, penilaian oleh reviewer, pengelolaan naskah oleh admin, dan pembayaran online melalui Midtrans.",
        "Mengembangkan sistem dengan PHP (CodeIgniter 4) dan PostgreSQL menggunakan metode Waterfall, serta menguji seluruh fitur hingga berjalan sesuai rancangan.",
        "Hasil: proses seminar menjadi lebih rapi, mudah dipantau, dan minim kesalahan data.",
      ],
    },
    {
      role: "Staff Divisi Humas",
      companyOrOrg: "Acara BAPKMO",
      type: "Organisasi",
      period: "2023",
      location: "Kampus Unjani",
      responsibilities: [
        "Menjadi staff divisi Hubungan Masyarakat pada acara BAPKMO kampus.",
        "Mengelola komunikasi dan koordinasi antar peserta dan panitia acara.",
      ],
    },
    {
      role: "Peserta Latihan Dasar Kepemimpinan",
      companyOrOrg: "LDKK (Latihan Dasar Kedisiplinan dan Kepemimpinan)",
      type: "Organisasi",
      period: "2022",
      location: "Kampus Unjani",
      responsibilities: [
        "Mengikuti program Latihan Dasar Kedisiplinan dan Kepemimpinan (LDKK) sebagai bagian dari pengembangan karakter mahasiswa.",
        "Melatih kemampuan kepemimpinan, kedisiplinan, dan kerja sama tim.",
      ],
    },
  ] as ExperienceItem[],
};
