export interface IProject {
  id: string
  title: string
  description: string
  tags?: string[]
  link?: string
}

export interface IContact {
  email: string
  phone?: string
  location?: string
  social: { [key: string]: string }
}

export interface IResumeData {
  name: string
  role: string
  about: string
  education: { institute: string; degree: string; year: string }[]
  skills: string[]
  projects: IProject[]
  certifications: string[]
  leadership: string[]
  contact: IContact
}

const resumeData: IResumeData = {
  name: 'Shruthi',
  role: 'Business Analyst Aspirant',
  about:
    'Business Analyst aspirant with experience in data analysis, visualization, and building analytical models. Passionate about turning data into actionable insights to drive business decisions.',
  education: [
    { institute: 'Your University', degree: 'B.Sc. / Relevant Degree', year: '2020 - 2023' },
  ],
  skills: ['SQL', 'Python', 'Power BI', 'Tableau', 'React', 'TypeScript'],
  projects: [
    {
      id: 'p1',
      title: 'RuralCare Connect (Telemedicine Platform)',
      description:
        'A telemedicine platform connecting rural patients to healthcare professionals with remote consultations, scheduling, and basic triage flows.',
      tags: ['Healthcare', 'Fullstack'],
    },
    {
      id: 'p2',
      title: 'Loan AI Credit Decision System',
      description:
        'An AI-assisted credit decisioning system that analyzes applicant data to provide risk scoring and decision recommendations.',
      tags: ['ML', 'Finance'],
    },
    {
      id: 'p3',
      title: 'Weather Forecast App',
      description: 'A responsive web app that visualizes weather forecasts with interactive charts and alerts.',
      tags: ['React', 'API'],
    },
  ],
  certifications: ['Power BI Certified', 'Tableau Desktop Specialist'],
  leadership: ['SESSWA Secretary', 'Student Leadership Council Secretary'],
  contact: {
    email: 'shruthi@example.com',
    phone: '+91-XXXXXXXXXX',
    location: 'City, Country',
    social: {
      linkedin: 'https://www.linkedin.com/in/your-profile',
      github: 'https://github.com/your-profile',
    },
  },
}

export default resumeData
