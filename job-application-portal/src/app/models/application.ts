export interface PersonalInformation {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  pinCode: string;
}

export interface EducationalInformation {
  qualification: string;
  specialization: string;
  collegeName: string;
  graduationYear: number;
  percentage: number;
}

export interface ProfessionalInformation {
  jobRole: string;
  experienceType: 'Fresher' | 'Experienced';
  yearsOfExperience?: number;
  previousCompany?: string;
  expectedSalary: number;
  preferredLocation: string;
  noticePeriod?: string;
}

export interface AccountInformation {
  username: string;
  termsAccepted: boolean;
}

export interface Skill {
  skillName: string;
  proficiencyLevel: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface Project {
  projectTitle: string;
  technologiesUsed: string;
  projectDescription: string;
  githubUrl?: string;
}

export interface JobApplication {
  id: string;
  personalInformation: PersonalInformation;
  educationalInformation: EducationalInformation;
  professionalInformation: ProfessionalInformation;
  accountInformation: AccountInformation;
  skills: Skill[];
  projects: Project[];
}
