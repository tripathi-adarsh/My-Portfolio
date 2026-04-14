export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export const skills = {
  Backend: [
    { name: 'PHP', icon: '🐘' },
    { name: 'Laravel', icon: '🔴' },
    { name: 'Node.js', icon: '🟢' },
  ],
  Frontend: [
    { name: 'JavaScript', icon: '⚡' },
    { name: 'React JS (Basic)', icon: '⚛️' },
    { name: 'HTML', icon: '🌐' },
    { name: 'CSS', icon: '🎨' },
  ],
  Database: [
    { name: 'MySQL', icon: '🗄️' },
    { name: 'PostgreSQL', icon: '🐘' },
  ],
  Tools: [
    { name: 'Git', icon: '🔧' },
    { name: 'Postman', icon: '📮' },
    { name: 'Docker', icon: '🐳' },
    { name: 'Jira', icon: '📋' },
  ],
  'AI Tools': [
    { name: 'ChatGPT', icon: '🤖' },
    { name: 'Cursor AI', icon: '🖱️' },
    { name: 'Kiro AI', icon: '✨' },
  ],
}

export const projects = [
  {
    title: 'CRM 2.0',
    description: 'Scalable CRM system using Node.js with secure auth and role-based access. Features: Login/Logout, Forgot & Reset Password, Role & Permission Management, Counsellor APIs, Batch & Fee Management APIs, Revenue & Recovery Module.',
    tech: ['Node.js', 'PostgreSQL', 'REST API', 'JavaScript'],
    github: 'https://github.com/tripathi-adarsh',
    live: 'https://crm2.wscubetech.com/dashboard',
    color: 'from-violet-500 to-indigo-500',
  },
  {
    title: 'CRM Backend',
    description: 'Backend development & optimization of CRM using Laravel. Features: Lead & Follow-up Management, Role-based Permissions, Batch & Manual Fee Management, Direct Payment Link Integration, Student Demo & Attendance, Reports System, DB Indexing & Laravel Version Upgrade.',
    tech: ['Laravel', 'PostgreSQL', 'Bootstrap', 'HTML', 'CSS','JS','AJAX'],
    github: 'https://github.com/tripathi-adarsh',
    live: 'https://crm.wscubetech.com/admin-panel/login',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'HRMS',
    description: 'Human Resource Management System with core HR modules — Employee Attendance Management and Payroll Management System.',
    tech: ['Laravel', 'MySQL', 'Bootstrap', 'HTML', 'CSS'],
    github: 'https://github.com/tripathi-adarsh/HRMS',
    live: null,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Old WsCube APIs & Payment',
    description: 'Frontend interaction and payment integration for WsCube website — Form Validation using AJAX & JavaScript, Dynamic Content Updates for Landing Pages, Razorpay Payment Gateway Integration.',
    tech: ['PHP', 'JavaScript', 'Razorpay', 'REST API'],
    github: 'https://github.com/tripathi-adarsh',
    live: null,
    color: 'from-orange-500 to-amber-500',
  },
  {
    title: 'A Digital Library System',
    description: 'Multi-domain management system — School, Class, Teacher & Student Management, Book Library Management System, Hospital & Industry Management Modules.',
    tech: ['PHP', 'Laravel', 'MySQL', 'Bootstrap','AJAX','Jquery'],
    github: 'https://github.com/tripathi-adarsh',
    live: 'http://www.alibrary.in/',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    title: 'Kids Play Hall',
    description: 'Business website for a local preschool startup — focused on Admissions & User Engagement with a simple, responsive UI.',
    tech: ['JavaScript', 'HTML', 'CSS', 'React'],
    github: 'https://github.com/tripathi-adarsh',
    live: 'https://kidsplayhall.vercel.app/',
    color: 'from-pink-500 to-rose-500',
  },
]

export const contactInfo = {
  phone: '+91 93051 73548',
  email: 'adarshtripathi454@gmail.com',
  github: 'https://github.com/tripathi-adarsh',
  linkedin: 'https://www.linkedin.com/in/adarsh-kumar-608832213/',
  naukri: 'https://www.naukri.com/mnjuser/profile',
  openFor: ['Noida', 'Delhi', 'Jaipur', 'Ahmedabad', 'Gujarat', 'Punjab', 'Jodhpur', 'Lucknow', 'Prayagraj'],
}
