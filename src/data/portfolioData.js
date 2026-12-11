import { Code2, Layout, Server, Wrench, BookOpen, Users, GraduationCap, Briefcase, FolderGit2, Award, Trophy, Medal, Crown, Swords, HeartHandshake, Cpu, Container } from 'lucide-react'

export const profile = {
  name: 'Adlin Sakini S R',
  short: 'Adlin Sakini',
  initials: 'AS',
  email: 'adlinsakini@gmail.com',
  phone: '+91 9345630228',
  location: 'Nagercoil, Kanyakumari, Tamil Nadu, India',
  github: 'https://github.com/Adlin2201',
  linkedin: 'https://www.linkedin.com/in/adlin-sakini-30250b3b7/',
  resume: '/Adlin_Sakini_Resume.pdf',
}

export const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact']

export const roles = ['Full Stack Developer', 'AI & Machine Learning Enthusiast', 'Software Developer', 'Cloud Computing Enthusiast']

export const aboutParagraphs = [
  "I'm Adlin Sakini S R, a Computer Science and Engineering student at Thiagarajar College of Engineering, Madurai. I enjoy exploring the intersection of software engineering and artificial intelligence.",
  'My interests include Full Stack Development, Artificial Intelligence, Machine Learning, and Cloud Computing. I enjoy solving technical problems, learning emerging technologies, and developing practical applications that address real-world challenges.',
  'Through internships and academic projects, I have gained hands-on experience in frontend development, backend development, REST APIs, predictive analytics, and container monitoring.',
]

export const stats = [
  { value: '9.04/10', label: 'Current CGPA', icon: GraduationCap },
  { value: '2', label: 'Internship Experiences', icon: Briefcase },
  { value: '2+', label: 'Academic Projects', icon: FolderGit2 },
  { value: '3', label: 'Certifications / Achievements', icon: Award },
]

export const skillCategories = [
  { title: 'Programming Languages', icon: Code2, items: ['Java', 'C', 'C++', 'Python'] },
  { title: 'Frontend Development', icon: Layout, items: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  { title: 'Backend Development', icon: Server, items: ['Node.js', 'Spring Boot', 'REST API Development'] },
  { title: 'Tools and Platforms', icon: Wrench, items: ['VS Code', 'Git', 'GitHub', 'Jupyter Notebook', 'Google Colab', 'Docker', 'Kubernetes'] },
  { title: 'Core Computer Science', icon: BookOpen, items: ['Data Structures', 'Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks', 'Object-Oriented Programming'] },
  { title: 'Soft Skills', icon: Users, items: ['Analytical Thinking', 'Team Collaboration', 'Communication', 'Problem Solving'] },
]

// github / demo: set a real URL to enable the buttons. null = placeholder shown.
export const projects = [
  {
    title: 'AI-Powered Predictive Maintenance Platform',
    category: 'Full Stack Development | AI/ML',
    icon: Cpu,
    description: 'Developed an AI-powered predictive maintenance platform using Spring Boot and Machine Learning to analyze sensor data, predict equipment failures, and support proactive maintenance through REST APIs.',
    tech: ['Java', 'Spring Boot', 'Machine Learning', 'REST APIs'],
    github: null,
    demo: null,
  },
  {
    title: 'Docker Autopilot – Self-Healing Container Monitoring & Recovery System',
    category: 'Cloud Computing | DevOps',
    icon: Container,
    description: 'Built a Python-based Docker self-healing system that detects unhealthy containers, automates recovery, and monitors recovery activities using PostgreSQL, Prometheus, and Grafana.',
    tech: ['Python', 'Docker', 'PostgreSQL', 'Prometheus', 'Grafana'],
    github: null,
    demo: null,
  },
]

export const experience = [
  {
    org: 'JCS Infotech', role: 'Intern', location: 'Nagercoil', date: 'June 2026',
    description: 'Gained practical experience in Artificial Intelligence and Machine Learning, Spring Boot, REST API development, and predictive analytics through the development of an AI-powered predictive maintenance platform.',
    tags: ['AI/ML', 'Spring Boot', 'REST APIs', 'Predictive Analytics'],
  },
  {
    org: 'Rajagiri Information System', role: 'Intern', location: 'Madurai', date: 'July 2025',
    description: 'Gained practical experience in frontend development using HTML, CSS, Bootstrap, and JavaScript, with hands-on exposure to DOM manipulation, validation, and localStorage through a ride management application.',
    tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
  },
]

export const education = [
  { featured: true, school: 'Thiagarajar College of Engineering', place: 'Thiruparankundram, Madurai, Tamil Nadu', qualification: 'B.E. Computer Science and Engineering', period: '2024–2028', result: 'CGPA: 9.04/10.0' },
  { school: "St. Joseph's Convent Higher Secondary School", place: 'Nagercoil, Kanyakumari', qualification: 'Higher Secondary (Class XII) · Biology with Mathematics', period: '2023–2024', result: 'Percentage: 93.33%' },
  { school: "St. Joseph's Convent Higher Secondary School", place: 'Nagercoil, Kanyakumari', qualification: 'Class X', period: '2021–2022', result: 'Percentage: 98.2%' },
]

export const certifications = [
  { title: 'ADPP', issuer: 'CSC', icon: Award },
  { title: 'Hackfest 2025', issuer: 'Thiagarajar College of Engineering & SAP', icon: Trophy },
  { title: 'SIH Internal Hackathon 2025', issuer: 'Thiagarajar College of Engineering', icon: Medal },
]

export const activities = [
  { title: 'Placement Representative', icon: Users },
  { title: 'Chess Tournament Organizer', icon: Crown },
  { title: 'Chess Team Member', icon: Swords },
  { title: 'NSS Volunteer', icon: HeartHandshake },
]
