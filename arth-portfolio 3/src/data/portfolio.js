export const projects = [
  {
    id: 1,
    title: "DevConnect",
    description: "A real-time developer collaboration platform with live code sharing, chat rooms, and GitHub integration. Built for teams who want seamless async and sync workflows.",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    color: "from-violet-500 to-indigo-500",
    link: "#",
    github: "#",
    featured: true,
  },
  {
    id: 2,
    title: "ShopSwift",
    description: "Full-stack e-commerce platform with Stripe payments, real-time inventory, admin dashboard, and JWT-based auth. 10k+ products supported.",
    tags: ["React", "Express", "Tailwind", "PostgreSQL"],
    color: "from-cyan-500 to-blue-500",
    link: "#",
    github: "#",
    featured: true,
  },
  {
    id: 3,
    title: "TaskFlow",
    description: "Kanban-style project management app with drag-and-drop, team workspaces, deadline tracking, and Slack-style notifications.",
    tags: ["React", "Node.js", "Tailwind", "MongoDB"],
    color: "from-pink-500 to-rose-500",
    link: "#",
    github: "#",
    featured: false,
  },
  {
    id: 4,
    title: "WeatherNow",
    description: "Beautiful weather dashboard with animated weather states, 7-day forecast, geolocation, and historical weather charts.",
    tags: ["React", "REST API", "Chart.js", "CSS"],
    color: "from-emerald-500 to-teal-500",
    link: "#",
    github: "#",
    featured: false,
  },
];

export const skills = [
  { name: "React.js", level: 90, category: "Frontend" },
  { name: "JavaScript (ES6+)", level: 88, category: "Frontend" },
  { name: "HTML & CSS", level: 95, category: "Frontend" },
  { name: "Tailwind CSS", level: 92, category: "Frontend" },
  { name: "Node.js", level: 82, category: "Backend" },
  { name: "Express.js", level: 80, category: "Backend" },
  { name: "MongoDB", level: 75, category: "Backend" },
  { name: "REST APIs", level: 85, category: "Backend" },
  { name: "Git & GitHub", level: 87, category: "Tools" },
  { name: "Figma", level: 70, category: "Tools" },
];

export const education = [
  {
    degree: "Bachelor of Technology",
    field: "Computer Science & Engineering",
    institution: "Your University Name",
    year: "2022 – 2026",
    grade: "8.5 CGPA",
    icon: "🎓",
  },
  {
    degree: "Higher Secondary (12th)",
    field: "Science – PCM + CS",
    institution: "Your School Name",
    year: "2020 – 2022",
    grade: "93.4%",
    icon: "📚",
  },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
