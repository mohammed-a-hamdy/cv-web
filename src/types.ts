export interface Contact {
    type: string;
    value: string;
    url: string;
}

export interface ExperienceItem {
    company: string;
    role: string;
    duration: string;
    location: string;
    description: string;
    achievements?: string[];
}

export interface EducationItem {
    institution: string;
    degree: string;
    year: string;
}

export interface CertificationItem {
    name: string;
    issuer: string;
    date: string;
    credentialId?: string;
    url?: string;
    skills?: string[];
}

export interface DomainItem {
    name: string;
    company: string;
    description: string;
    tags: string[];
}

export interface SkillsData {
    domains: string[];
    top: string[];
    languages: string[];
    frameworks: string[];
    testing: string[];
    tools: string[];
}

export interface PersonalInfo {
    name: string;
    title: string;
    location: string;
    email: string;
    contacts: Contact[];
    summary: string;
}

export interface CVData {
    personalInfo: PersonalInfo;
    skills: SkillsData;
    certifications: CertificationItem[];
    experience: ExperienceItem[];
    education: EducationItem[];
    projectDomains: DomainItem[];
}
