export const PROFILE = {
  name: "Vaidehi Gour",
  firstName: "Vaidehi",
  shortRole: "Frontend Developer (React) • Aspiring Full-Stack Developer",
  degreeBadge: "B.Tech CSE '28 • Technocrats Institute Of Technology",
  location: "Narmadapuram / Bhopal, Madhya Pradesh",
  phone: "9340588174",
  email: "vaidehigour612@gmail.com",
  objective:
    "Computer Science Engineering undergraduate (Class of 2028) and Frontend Developer specializing in React.js, JavaScript (ES6+), HTML5, and CSS3, with foundational proficiency in SQL, Java, and Python. Currently expanding into backend development with Node.js and Express.js while actively strengthening Data Structures & Algorithms (DSA) in Java.",
  seeking:
    "Seeking a Software Development / Frontend Internship or Junior Developer role to build scalable web applications and grow as a full-stack engineer.",
  socials: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
    codechef: "https://www.codechef.com/",
  },
};

export const EDUCATION = [
  {
    degree: "B.Tech in Computer Science Engineering",
    institution: "Technocrats Institute Of Technology, Bhopal",
    year: "2024 – 2028",
    score: "CGPA: 7.47",
    highlight: "Core CS: DSA, OOP, OS, DBMS",
  },
  {
    degree: "Higher Secondary (12th)",
    institution: "St. Charles Sr. Sec. School",
    year: "2024",
    score: "Percentage: 76%",
    highlight: "Science & Mathematics",
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    title: "Frontend Development",
    badge: "Core Specialty",
    color: "#EF99B4",
    bg: "#FCE2DA",
    skills: [
      "React.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Context API",
      "React Hook Form",
      "Axios",
      "Responsive Web Design",
    ],
  },
  {
    id: "backend",
    title: "Backend & Databases",
    badge: "Full-Stack Growth",
    color: "#5D8FCA",
    bg: "#C6EBFD",
    skills: [
      "Node.js (Learning)",
      "Express.js (Learning)",
      "MongoDB",
      "REST APIs",
      "SQL",
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    badge: "Problem Solving",
    color: "#8D79C8",
    bg: "#EFE9FF",
    skills: [
      "Java (OOP & DSA)",
      "Python (OOP & Exception Handling)",
      "JavaScript (ES6+)",
    ],
  },
  {
    id: "tools",
    title: "Tools & Core CS",
    badge: "Foundations",
    color: "#65A9B8",
    bg: "#E0FFFA",
    skills: [
      "Git & GitHub",
      "VS Code",
      "Postman",
      "Data Structures & Algorithms",
      "OOP",
      "Operating Systems",
      "DBMS",
    ],
  },
];

export const PROJECTS = [
  {
    number: "01",
    title: "SpendWise-Student",
    subtitle: "Personal Finance Management Web Application",
    status: "Completed • Live on Vercel",
    featured: true,
    description:
      "A full-stack, responsive personal finance management application enabling students to track monthly income, manage expenses, monitor savings goals, and analyze spending patterns with AI-powered financial insights.",
    highlights: [
      "Reusable modular UI with Tailwind CSS & global state via React Context API",
      "Secure auth with Google Sign-In, email OTP password reset & React Hook Form validation",
      "RESTful APIs in Node.js & Express.js backed by MongoDB",
      "AI-powered expense analysis, unusual spending detection & savings suggestions",
    ],
    tech: [
      "React.js",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Context API",
      "React Hook Form",
      "Axios",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    gradient: "from-[#C6EBFD] via-[#E0FFFA] to-[#FCE2DA]",
    accent: "#7AACEB",
    badge: "MERN + AI Insights",
    previewCards: [
      {
        label: "Architecture",
        value: "React Context API → Axios → Node/Express → MongoDB",
      },
      {
        label: "Security & AI",
        value: "Google Sign-In • Email OTP Reset • Unusual Spend Alerts",
      },
    ],
    footerNote: "Deployed on Vercel: spendwise-student.vercel.app",
    demo: "https://spendwise-student.vercel.app",
    github: "https://github.com/",
  },
  {
    number: "02",
    title: "EcoBuddy",
    subtitle: "Eco-Friendly Lifestyle & Sustainability Web App",
    status: "Completed • Live on Vercel",
    featured: true,
    description:
      "A responsive sustainability web application designed to help users adopt eco-friendly habits, track daily green actions, and measure their positive environmental impact through an engaging, user-friendly interface.",
    highlights: [
      "Reusable, modular React UI styled with Tailwind CSS for a clean, responsive experience",
      "Daily eco-habit tracking, sustainability tips & personal green progress dashboard",
      "Interactive state management & smooth form validation for logging eco activities",
      "RESTful API integration with backend data storage & deployed live on Vercel",
    ],
    tech: [
      "React.js",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "REST APIs",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    gradient: "from-[#E0FFFA] via-[#DCFCE7] to-[#C6EBFD]",
    accent: "#4F927D",
    badge: "Full-Stack Green Tech",
    previewCards: [
      {
        label: "Core Focus",
        value: "Daily Eco-Habits • Green Tips • Impact Tracking",
      },
      {
        label: "Tech Highlights",
        value: "Responsive React UI • Tailwind CSS • RESTful APIs",
      },
    ],
    footerNote: "Deployed on Vercel: frontend-tau-black-13.vercel.app",
    demo: "https://frontend-tau-black-13.vercel.app",
    github: "https://github.com/20vaidiii/EcoBuddy",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Oracle Certification — Generative AI",
    issuer: "ORACLE University",
    year: "2025",
    accent: "#EF99B4",
    bg: "#FCE2DA",
    description:
      "Certified in Generative AI fundamentals, prompt engineering, and modern LLM workflows.",
  },
  {
    title: "Python for Data Science",
    issuer: "NPTEL",
    year: "2025",
    accent: "#5D8FCA",
    bg: "#C6EBFD",
    description:
      "Completed coursework covering Python data structures, analysis, and scientific computing.",
  },
];

export const ACHIEVEMENTS = [
  {
    metric: "500+",
    title: "Problems Solved on CodeChef",
    subtitle: "Consistent DSA practice in Java & algorithmic problem solving",
    accent: "#8D79C8",
    bg: "#EFE9FF",
  },
  {
    metric: "7.47",
    title: "B.Tech CSE CGPA",
    subtitle: "Technocrats Institute Of Technology, Bhopal (Class of 2028)",
    accent: "#65A9B8",
    bg: "#E0FFFA",
  },
];
