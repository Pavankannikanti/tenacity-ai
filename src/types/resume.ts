export interface ResumeData {
    id: string;
    title: string;
    personalDetails: {
        fullName: string;
        email: string;
        phone: string;
        location: string;
        website: string;
        linkedin: string;
    };
    summary: string;
    experience: ExperienceItem[];
    education: EducationItem[];
    skills: string[];
    projects: ProjectItem[];
}

export interface ExperienceItem {
    id: string;
    jobTitle: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
}

export interface EducationItem {
    id: string;
    degree: string;
    school: string;
    location: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
}

export interface ProjectItem {
    id: string;
    name: string;
    description: string;
    link: string;
    technologies: string[];
}

export const initialResumeState: ResumeData = {
    id: '',
    title: 'Untitled Resume',
    personalDetails: {
        fullName: '',
        email: '',
        phone: '',
        location: '',
        website: '',
        linkedin: '',
    },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    projects: [],
};
