export interface SkillCategory {
  category: string
  skills: string[]
}

export const skills: SkillCategory[] = [
  {
    category: 'Programming Languages',
    skills: ['Java', 'Python', 'JavaScript', 'PHP', 'Kotlin', 'C++', 'C', 'SQL', 'R'],
  },
  {
    category: 'Web Development',
    skills: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    category: 'Backend & APIs',
    skills: ['Node.js', 'REST APIs', 'Java Web Applications'],
  },
  {
    category: 'Databases & Cloud',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Linux (Ubuntu)', 'AWS', 'Server Admin', 'HiveMQ Cloud'],
  },
  {
    category: 'Developer Tools',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'Figma', 'Power BI', 'VS Code', 'Eclipse', 'RStudio', 'CI/CD'],
  },
]
