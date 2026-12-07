export interface ExperienceEntry {
  id: string
  role: string
  company: string
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Freelance' | 'Contract'
  startDate: string
  endDate: string | null
  description: string
  highlights: string[]
}

export const experience: ExperienceEntry[] = [
  {
    id: 'exp-1',
    role: 'Intern Software Developer',
    company: 'Sri Lanka Telecom PLC',
    type: 'Internship',
    startDate: 'Jan 2026',
    endDate: 'Jul 2026',
    description:
      'Working as a software developer contributing to the design and development of internal and client-facing applications.',
    highlights: [
      'Deployed, configured, and maintained the AI Hub platform using Linux (Ubuntu), integrating AI-powered agents and supporting application hosting, server administration, and troubleshooting. (https://aihub.sltdigitallab.lk/)',
      'Administered Linux-based servers (Ubuntu) for application hosting, server configuration, system administration, deployment, and troubleshooting.',
      'Customized and deployed Open edX LMS, integrating WSO2 Identity Server for user authentication and identity management.',
    ],
  },
]
