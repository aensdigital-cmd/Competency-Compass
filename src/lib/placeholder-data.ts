import type { Employee, Competency, EmployeeCompetency, SkillLevel } from '@/lib/types';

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
  { id: 'c1', name: 'React Development', description: 'Building user interfaces with React.', category: 'Technical' },
  { id: 'c2', name: 'Project Management', description: 'Planning, executing, and closing projects.', category: 'Leadership' },
  { id: 'c3', name: 'User Research', description: 'Understanding user behaviors and needs.', category: 'Technical' },
  { id: 'c4', name: 'Data Analysis', description: 'Interpreting data to inform business decisions.', category: 'Technical' },
  { id: 'c5', name: 'Public Speaking', description: 'Delivering effective presentations.', category: 'Communication' },
  { id: 'c6', name: 'Strategic Planning', description: 'Defining and implementing long-term goals.', category: 'Business Acumen' },
  { id: 'c7', name: 'Cloud Infrastructure (AWS)', description: 'Managing and deploying applications on AWS.', category: 'Technical'},
  { id: 'c8', name: 'Conflict Resolution', description: 'Mediating disputes and finding solutions.', category: 'Communication'},
];

const allSkillLevels: SkillLevel[] = ['Novice', 'Beginner', 'Intermediate', 'Advanced', 'Expert'];

export const employeeCompetencies: Record<string, EmployeeCompetency[]> = {
  '1': [
    { competency: competencies[0], currentLevel: 'Expert', targetLevel: 'Expert', assessments: [] },
    { competency: competencies[1], currentLevel: 'Advanced', targetLevel: 'Expert', assessments: [] },
    { competency: competencies[7], currentLevel: 'Intermediate', targetLevel: 'Advanced', assessments: [] },
  ],
  '2': [
    { competency: competencies[1], currentLevel: 'Expert', targetLevel: 'Expert', assessments: [] },
    { competency: competencies[5], currentLevel: 'Advanced', targetLevel: 'Expert', assessments: [] },
    { competency: competencies[2], currentLevel: 'Advanced', targetLevel: 'Expert', assessments: [] },
  ],
  '3': [
    { competency: competencies[2], currentLevel: 'Expert', targetLevel: 'Expert', assessments: [] },
    { competency: competencies[4], currentLevel: 'Intermediate', targetLevel: 'Advanced', assessments: [] },
  ],
  '4': [
    { competency: competencies[3], currentLevel: 'Expert', targetLevel: 'Expert', assessments: [] },
    { competency: competencies[4], currentLevel: 'Advanced', targetLevel: 'Advanced', assessments: [] },
  ],
  '6': [
      { competency: competencies[0], currentLevel: 'Beginner', targetLevel: 'Intermediate', assessments: [] },
  ]
};
