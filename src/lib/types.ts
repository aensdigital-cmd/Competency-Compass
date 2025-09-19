

export type Employee = {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  avatarUrl: string;
  manager?: string;
  hireDate: string;
};

export type ProficiencyIndicator = {
  level: number;
  description: string;
};

export type Competency = {
  id: string;
  name: string;
  code?: string;
  definition: string;
  category: 'Technical' | 'Leadership' | 'Communication' | 'Business Acumen';
  proficiencyScale: ProficiencyIndicator[];
};

export type SkillLevel = 'Novice' | 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export const skillLevelValues: Record<SkillLevel, number> = {
  Novice: 1,
  Beginner: 2,
  Intermediate: 3,
  Advanced: 4,
  Expert: 5,
};

export type Assessment = {
  id: string;
  competencyId: string;
  employeeId: string;
  level: SkillLevel;
  date: string;
  assessor: string;
  evidence?: string;
  nextAssessmentDate?: string;
};

export type EmployeeCompetency = {
  competency: Competency;
  currentLevel: SkillLevel;
  targetLevel: SkillLevel;
  assessments: Assessment[];
};

export type BehaviourRating = {
  level: number;
  description: string;
};

export type Behaviour = {
  id: string;
  name: string;
  ratingScale: BehaviourRating[];
};

export type CompetencySetting = {
  id: string;
  code: string;
  competencyName: string;
  type: 'Personal Characteristic / Behaviour' | 'Knowledge' | 'Skill';
  definition: string;
  active: boolean;
  behaviours: Behaviour[];
  proficiencyScale: ProficiencyIndicator[];
};

export type CompetencyCategory = {
  id: string;
  code: string;
  categoryName: string;
  description: string;
  active: boolean;
  competencies?: CompetencySetting[];
};

export type JobTitle = {
    id: string;
    code: string;
    titleName: string;
    description?: string;
    competencies: CompetencySetting[];
};

export type JobRole = {
    id: string;
    code: string;
    roleName: string;
    description?: string;
    jobTitles?: JobTitle[];
    competencies: CompetencySetting[];
};

export type JobFamily = {
    id: string;
    code: string;
    familyName: string;
    description?: string;
    competencies: CompetencySetting[];
};
