export interface Profile {
    name: string;
    title: string;
    location: string;
    phone: string;
    email: string;
    summary: string;
    skills: {
        programming_languages: string[];
        frameworks_libraries: string[];
        databases: string[];
        tools_platforms: string[];
        concepts: string[];
    };
    experience: {
        company: string;
        role: string;
        duration: string;
        responsibilities: string[];
        tech_stack: string[];
    }[];
    projects: {
        name: string;
        company: string;
        description: string;
        impact?: string;
        tech: string[];
    }[];
    personal_projects: {
        name: string;
        description: string;
        tech: string[];
    }[];
    education: {
        degree: string;
        institution: string;
        duration: string;
    }[];
    contact_links: {
        github: string;
        linkedin: string;
        leetcode: string;
    };
}
