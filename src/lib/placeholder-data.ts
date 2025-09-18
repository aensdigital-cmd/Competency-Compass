import type { Employee, Competency, EmployeeCompetency, SkillLevel, CompetencySetting } from '@/lib/types';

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
      code: 'ETC', 
      competencyName: 'Ethics', 
      type: 'Personal Characteristic / Behaviour', 
      description: '-', 
      active: true, 
      behaviours: [
        {
          id: 'b-1',
          name: 'Integrity',
          ratingScale: [
            { level: 1, description: 'Demonstrates basic understanding of ethical principles.' },
            { level: 2, description: 'Consistently acts with honesty and transparency in daily tasks.' },
            { level: 3, description: 'Identifies and addresses ethical issues within the team.' },
            { level: 4, description: 'Promotes a culture of integrity and holds others accountable.' },
            { level: 5, description: 'Acts as a role model for ethical behaviour across the organization.' },
          ]
        }
      ] 
    },
    { id: '2', code: 'MIN', competencyName: 'Mining Industry Knowledge', type: 'Knowledge', description: '-', active: true, behaviours: [] },
    { id: '3', code: 'CC3', competencyName: 'Collaboration', type: 'Skill', description: '-', active: true, behaviours: [] },
    { id: '4', code: 'HSE', competencyName: 'Health and Safety Management', type: 'Skill', description: '-', active: true, behaviours: [] },
    { id: '5', code: 'KOL', competencyName: 'Kolaboratif (Collaboration)', type: 'Skill', description: '-', active: true, behaviours: [] },
    { id: '6', code: 'AGL', competencyName: 'Adaptif (Agility)', type: 'Skill', description: '-', active: true, behaviours: [] },
    { id: '7', code: 'LYL', competencyName: 'Loyal (Organizational Commitment)', type: 'Skill', description: '-', active: false, behaviours: [] },
];
