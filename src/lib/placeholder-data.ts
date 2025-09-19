

import type { Employee, Competency, EmployeeCompetency, SkillLevel, CompetencySetting, CompetencyCategory, JobTitle, JobRole, JobFamily } from '@/lib/types';

export const employees: Employee[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice.j@example.com', role: 'Senior Software Engineer', department: 'Engineering', avatarUrl: 'https://picsum.photos/seed/1/100/100', manager: 'Bob Williams', hireDate: '2021-03-15' },
  { id: '2', name: 'David Smith', email: 'david.s@example.com', role: 'Product Manager', department: 'Product', avatarUrl: 'https://picsum.photos/seed/2/100/100', manager: 'Carol White', hireDate: '2020-07-22' },
  { id: '3', name: 'Emily Brown', email: 'emily.b@example.com', role: 'UX Designer', department: 'Design', avatarUrl: 'https://picsum.photos/seed/3/100/100', manager: 'Frank Green', hireDate: '2022-01-10' },
  { id: '4', name: 'Michael Clark', email: 'michael.c@example.com', role: 'Data Scientist', department: 'Analytics', avatarUrl: 'https://picsum.photos/seed/4/100/100', manager: 'Grace Hall', hireDate: '2021-11-05' },
  { id: '5', name: 'Sarah Miller', email: 'sarah.m@example.com', role: 'Marketing Lead', department: 'Marketing', avatarUrl: 'https://picsum.photos/seed/5/100/100', manager: 'Carol White', hireDate: '2019-05-30' },
  { id: '6', name: 'James Wilson', email: 'james.w@example.com', role: 'Junior Developer', department: 'Engineering', avatarUrl: 'https://picsum.photos/seed/6/100/100', manager: 'Alice Johnson', hireDate: '2023-08-01' },
  { id: '7', name: 'Patricia Garcia', email: 'patricia.g@example.com', role: 'HR Business Partner', department: 'Human Resources', avatarUrl: 'https://picsum.photos/seed/7/100/100', manager: 'Grace Hall', hireDate: '2020-02-18' },
  { id: '8', name: 'Robert Rodriguez', email: 'robert.r@example.com', role: 'DevOps Engineer', department: 'Engineering', avatarUrl: 'https://picsum.photos/seed/8/100/100', manager: 'Bob Williams', hireDate: '2022-09-12' },
];

export const competencies: Competency[] = [
  {
    id: 'c1',
    name: 'React Development',
    code: 'T01',
    definition: 'Kemampuan untuk membangun antarmuka pengguna yang kompleks dan dapat digunakan kembali menggunakan pustaka React.js.',
    category: 'Technical',
    proficiencyScale: [
      { level: 1, description: 'Memahami konsep dasar JSX, komponen, props, dan state.' },
      { level: 2, description: 'Mampu membuat aplikasi React sederhana dan mengelola state dengan hook.' },
      { level: 3, description: 'Menerapkan perutean sisi klien, mengelola state global, dan mengambil data dari API.' },
      { level: 4, description: 'Mengoptimalkan kinerja aplikasi, menerapkan pengujian, dan memahami pola-pola lanjutan.' },
      { level: 5, description: 'Merancang arsitektur aplikasi React yang besar, dapat diskalakan, dan dapat dipelihara.' },
    ],
  },
  {
    id: 'c2',
    name: 'Project Management',
    code: 'L01',
    definition: 'Kemampuan untuk merencanakan, melaksanakan, dan menyelesaikan proyek secara efisien untuk mencapai tujuan tertentu.',
    category: 'Leadership',
    proficiencyScale: [
      { level: 1, description: 'Memahami siklus hidup proyek dan terminologi dasar.' },
      { level: 2, description: 'Membuat rencana proyek dasar dan melacak kemajuan terhadap milestone.' },
      { level: 3, description: 'Mengelola risiko, sumber daya, dan komunikasi pemangku kepentingan untuk proyek-proyek kecil.' },
      { level: 4, description: 'Memimpin proyek kompleks, mengelola anggaran, dan menerapkan metodologi manajemen proyek.' },
      { level: 5, description: 'Mengelola beberapa proyek secara bersamaan, membimbing manajer proyek junior, dan menyelaraskan proyek dengan tujuan strategis.' },
    ],
  },
  {
    id: 'c3',
    name: 'User Research',
    code: 'T02',
    definition: 'Kemampuan untuk memahami perilaku, kebutuhan, dan motivasi pengguna melalui teknik observasi dan umpan balik.',
    category: 'Technical',
    proficiencyScale: [
        { level: 1, description: 'Memahami pentingnya riset pengguna dan dapat melakukan wawancara pengguna sederhana.' },
        { level: 2, description: 'Membuat persona pengguna dan melakukan pengujian kegunaan dasar.' },
        { level: 3, description: 'Merancang dan melaksanakan studi riset pengguna campuran dan menganalisis data kualitatif.' },
        { level: 4, description: 'Memanfaatkan metode riset lanjutan dan menerjemahkan temuan menjadi wawasan yang dapat ditindaklanjuti.' },
        { level: 5, description: 'Mengembangkan strategi riset pengguna, membimbing peneliti lain, dan memengaruhi peta jalan produk.' },
    ],
  },
  {
    id: 'c4',
    name: 'Data Analysis',
    code: 'T03',
    definition: 'Kemampuan untuk memeriksa, membersihkan, mengubah, dan memodelkan data dengan tujuan menemukan informasi yang berguna.',
    category: 'Technical',
    proficiencyScale: [
        { level: 1, description: 'Mampu melakukan analisis data deskriptif dasar menggunakan spreadsheet.' },
        { level: 2, description: 'Menggunakan alat statistik untuk menganalisis kumpulan data dan memvisualisasikan temuan.' },
        { level: 3, description: 'Menerapkan teknik pemodelan statistik dan menafsirkan hasilnya.' },
        { level: 4, description: 'Mengembangkan model prediktif dan menggunakan data besar untuk mendorong keputusan bisnis.' },
        { level: 5, description: 'Memimpin inisiatif ilmu data, merancang eksperimen, dan mengomunikasikan wawasan kompleks kepada pemangku kepentingan.' },
    ],
  },
];

const allSkillLevels: SkillLevel[] = ['Novice', 'Beginner', 'Intermediate', 'Advanced', 'Expert'];

export const employeeCompetencies: Record<string, EmployeeCompetency[]> = {
  '1': [
    { competency: competencies[0], currentLevel: 'Expert', targetLevel: 'Expert', assessments: [] },
    { competency: competencies[1], currentLevel: 'Advanced', targetLevel: 'Expert', assessments: [] },
  ],
  '2': [
    { competency: competencies[1], currentLevel: 'Expert', targetLevel: 'Expert', assessments: [] },
    { competency: competencies[2], currentLevel: 'Advanced', targetLevel: 'Expert', assessments: [] },
  ],
  '3': [
    { competency: competencies[2], currentLevel: 'Expert', targetLevel: 'Expert', assessments: [] },
  ],
  '4': [
    { competency: competencies[3], currentLevel: 'Expert', targetLevel: 'Expert', assessments: [] },
  ],
  '6': [
      { competency: competencies[0], currentLevel: 'Beginner', targetLevel: 'Intermediate', assessments: [] },
  ]
};


export const competencySettingsData: CompetencySetting[] = [
    { 
      id: '1', 
      code: 'ADM', 
      competencyName: 'Administration Management', 
      type: 'Skill', 
      definition: 'Pengetahuan dan kemampuan melakukan pengelolaan administrasi dengan menggunakan peralatan dan teknik yang tepat dan relevan.', 
      active: true, 
      behaviours: [],
      proficiencyScale: [
        { level: 1, description: 'Mampu memahami proses administrasi sederhana.' },
        { level: 2, description: 'Mampu menyelenggarakan tugas administrasi rutin (pembuatan surat, filing dokumen dan lain-lain).' },
        { level: 3, description: 'Mampu menjalankan tugas-tugas khusus administrasi (pembuatan surat-surat resmi/formal, input data ke dalam sistem aplikasi dan lain-lain).' },
        { level: 4, description: 'Mampu melakukan evaluasi dan membuat rekomendasi tindakan perbaikan terhadap pengelolaan administrasi yang ada.' },
        { level: 5, description: 'Mampu menyusun strategi dan pengelolaan administrasi dalam lingkup skala perusahaan.' },
      ]
    },
    { 
      id: '2', 
      code: 'MIN', 
      competencyName: 'Mining Industry Knowledge', 
      type: 'Knowledge', 
      definition: 'Memahami prinsip-prinsip dasar industri pertambangan, termasuk siklus hidup tambang, peraturan, dan praktik terbaik.', 
      active: true, 
      behaviours: [], 
      proficiencyScale: [
        { level: 1, description: 'Mengetahui terminologi dasar pertambangan.' },
        { level: 2, description: 'Dapat menjelaskan tahapan utama dalam operasi penambangan.' },
        { level: 3, description: 'Menganalisis dampak lingkungan dan sosial dari kegiatan pertambangan.' },
        { level: 4, description: 'Mengelola aspek operasional tambang skala kecil.' },
        { level: 5, description: 'Mengembangkan strategi jangka panjang untuk operasi pertambangan yang berkelanjutan.' },
      ]
    },
    { 
      id: '3', 
      code: 'CC3', 
      competencyName: 'Collaboration', 
      type: 'Skill', 
      definition: 'Kemampuan untuk bekerja secara efektif dengan orang lain untuk mencapai tujuan bersama.', 
      active: true, 
      behaviours: [], 
      proficiencyScale: [
        { level: 1, description: 'Berpartisipasi aktif dalam diskusi tim.' },
        { level: 2, description: 'Membangun hubungan kerja yang positif dengan rekan kerja.' },
        { level: 3, description: 'Memfasilitasi diskusi kelompok untuk mencapai konsensus.' },
        { level: 4, description: 'Memimpin tim lintas fungsi dalam proyek yang kompleks.' },
        { level: 5, description: 'Menciptakan budaya kolaborasi di seluruh organisasi.' },
      ] 
    },
    { 
      id: '4', 
      code: 'HSE', 
      competencyName: 'Health and Safety Management', 
      type: 'Skill', 
      definition: 'Menerapkan dan mengelola program kesehatan dan keselamatan kerja untuk memastikan lingkungan kerja yang aman.', 
      active: true, 
      behaviours: [], 
      proficiencyScale: [
        { level: 1, description: 'Mengidentifikasi bahaya umum di tempat kerja.' },
        { level: 2, description: 'Melakukan inspeksi keselamatan rutin.' },
        { level: 3, description: 'Mengembangkan prosedur keselamatan dan memberikan pelatihan.' },
        { level: 4, description: 'Menyelidiki insiden dan menerapkan tindakan korektif.' },
        { level: 5, description: 'Merancang dan mengimplementasikan sistem manajemen K3 yang komprehensif.' },
      ] 
    },
    { 
      id: '5', 
      code: 'KOL', 
      competencyName: 'Kolaboratif (Collaboration)', 
      type: 'Skill', 
      definition: 'Bekerja sama secara proaktif dengan rekan kerja dan pemangku kepentingan untuk mencapai hasil yang optimal.', 
      active: true, 
      behaviours: [], 
      proficiencyScale: [
        { level: 1, description: 'Mendengarkan secara aktif dan menghargai pendapat orang lain.' },
        { level: 2, description: 'Berbagi informasi dan sumber daya secara sukarela.' },
        { level: 3, description: 'Memberikan umpan balik yang membangun kepada anggota tim.' },
        { level: 4, description: 'Mengelola konflik secara konstruktif.' },
        { level: 5, description: 'Mendorong sinergi dan inovasi melalui kerja sama tim.' },
      ] 
    },
    { 
      id: '6', 
      code: 'AGL', 
      competencyName: 'Adaptif (Agility)', 
      type: 'Skill', 
      definition: 'Kemampuan untuk beradaptasi dengan cepat terhadap perubahan lingkungan, prioritas, dan tuntutan pekerjaan.', 
      active: true, 
      behaviours: [], 
      proficiencyScale: [
        { level: 1, description: 'Terbuka terhadap ide-ide baru dan cara kerja yang berbeda.' },
        { level: 2, description: 'Menyesuaikan rencana sebagai respons terhadap informasi baru.' },
        { level: 3, description: 'Tetap efektif di bawah tekanan dan dalam situasi yang tidak pasti.' },
        { level: 4, description: 'Mempelajari keterampilan baru dengan cepat untuk memenuhi kebutuhan yang berubah.' },
        { level: 5, description: 'Memimpin perubahan organisasi dan membantu orang lain menavigasi transisi.' },
      ] 
    },
    { 
      id: '7', 
      code: 'LYL', 
      competencyName: 'Loyal (Organizational Commitment)', 
      type: 'Skill', 
      definition: 'Menunjukkan komitmen terhadap tujuan, nilai, dan keberhasilan organisasi.', 
      active: false, 
      behaviours: [], 
      proficiencyScale: [
        { level: 1, description: 'Menunjukkan etos kerja yang kuat dan keandalan.' },
        { level: 2, description: 'Berbicara secara positif tentang organisasi kepada orang lain.' },
        { level: 3, description: 'Bertindak sebagai duta merek bagi perusahaan.' },
        { level: 4, description: 'Memprioritaskan kepentingan organisasi di atas kepentingan pribadi.' },
        { level: 5, description: 'Menginspirasi loyalitas dan komitmen pada orang lain.' },
      ]
    },
];

export const competencyCategoryData: CompetencyCategory[] = [
  { id: '1', code: 'CC', categoryName: 'Core Competency (AKHLAK)', description: 'Competencies related to Core Competency', active: true, competencies: [] },
  { id: '2', code: 'MT', categoryName: 'Manage Task', description: 'Competencies related to Manage Task', active: true, competencies: [] },
  { id: '3', code: 'MR', categoryName: 'Manage Relationship', description: 'Competencies related to Manage Relationship', active: true, competencies: [] },
  { id: '4', code: 'MP', categoryName: 'Manage Problem', description: 'Competencies related to Manage Problem', active: true, competencies: [] },
  { id: '5', code: 'LS', categoryName: 'Leadership', description: 'Competencies related to Leadership', active: true, competencies: [] },
];

export const jobTitleData: JobTitle[] = [
    { id: 'jt1', code: '00-00', titleName: 'Head of Human Capital', competencies: [] },
    { id: 'jt2', code: 'SHCobn', titleName: 'Section Head of Comben', competencies: [] },
    { id: 'jt3', code: 'SPCTA', titleName: 'Specialist TA', competencies: [] },
    { id: 'jt4', code: 'DEPTHED', titleName: 'Head of HC', competencies: [] },
    { id: 'jt5', code: 'DTYOPD', titleName: 'Deputy OPD', competencies: [] },
    { id: 'jt6', code: 'SHTM', titleName: 'Section Head of TM', competencies: [] },
    { id: 'jt7', code: 'TM', titleName: 'TM Specialist', competencies: [] },
    { id: 'jt8', code: 'ITBA', titleName: 'Business Analyst', competencies: [] },
];

export const jobRoleData: JobRole[] = [
    { id: 'jr1', code: 'ADMIN', roleName: 'Administrator', description: 'Manages system administration tasks.', competencies: [], jobTitles: [] },
    { id: 'jr2', code: 'HRM', roleName: 'Human Resources Manager', description: 'Manages HR functions and staff.', competencies: [], jobTitles: [] },
    { id: 'jr3', code: 'DEV', roleName: 'Developer', description: 'Develops and maintains software applications.', competencies: [], jobTitles: [] },
    { id: 'jr4', code: 'QA', roleName: 'Quality Assurance', description: 'Ensures software quality through testing.', competencies: [], jobTitles: [] },
];

export const jobFamilyData: JobFamily[] = [
    { id: 'jf1', code: 'ENG', familyName: 'Engineering', description: 'Covers all engineering roles.', competencies: [] },
    { id: 'jf2', code: 'PROD', familyName: 'Product', description: 'Covers all product management and design roles.', competencies: [] },
    { id: 'jf3', code: 'HR', familyName: 'Human Resources', description: 'Covers all HR-related roles.', competencies: [] },
    { id: 'jf4', code: 'FIN', familyName: 'Finance', description: 'Covers all finance and accounting roles.', competencies: [] },
];
