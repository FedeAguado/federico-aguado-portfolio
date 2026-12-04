export const sections = {
  about: { label: 'About', number: '01', caption: 'Background' },
  experience: { label: 'Experience', number: '02', caption: 'Work history' },
  projects: { label: 'Projects', number: '03', caption: 'Selected work' },
  skills: { label: 'Skills', number: '04', caption: 'Toolkit' },
  contact: { label: 'Contact', number: '05', caption: 'Contact' },
} as const

export type SectionId = keyof typeof sections

export const contact = {
  email: 'fcaguado@gmail.com',
  github: 'https://github.com/FedeAguado',
  linkedin: 'https://www.linkedin.com/in/federico-aguado-anglada/',
  cv: '/files/Federico_Aguado_CV.pdf',
}
