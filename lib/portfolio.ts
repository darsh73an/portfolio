export const profile = {
  name: "Darshan R",
  monogram: "DR",
  role: "Software Development Engineer",
  location: "Bengaluru, India",
  timeZone: "Asia/Kolkata",
  coordinates: { latitude: 12.9716, longitude: 77.5946 },
  map: "https://www.openstreetmap.org/?mlat=12.9716&mlon=77.5946#map=11/12.9716/77.5946",
  availability: "Open to SDE opportunities",
  email: "darsh73an@gmail.com",
  githubHandle: "darsh73an",
  introduction:
    "I’m a final-year Computer Science and Engineering student. I build full-stack applications and enjoy working on backend systems, algorithms, and system design.",
  contactHeading: "Let’s build something together.",
  resume: "/Resume.pdf",
  resumeThumbnail: "/assets/resume-preview.webp",
  socials: [
    { id: "github", name: "GitHub", url: "https://github.com/darsh73an" },
    {
      id: "linkedin",
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/darsh73an/",
    },
    {
      id: "leetcode",
      name: "LeetCode",
      url: "https://leetcode.com/u/Darshankok/",
    },
    {
      id: "geeksforgeeks",
      name: "GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/profile/darshankok",
    },
  ],
} as const;

export const sections = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const projectStack = [
  "TypeScript",
  "Next.js",
  "Express.js",
  "PostgreSQL",
  "Prisma",
  "Redis",
  "BullMQ",
] as const;

export const skillGroups = [
  { name: "Languages", skills: ["TypeScript", "JavaScript", "C++", "SQL"] },
  {
    name: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "GraphQL", "BullMQ", "JWT"],
  },
  {
    name: "Data & caching",
    skills: ["PostgreSQL", "Redis", "MongoDB", "Prisma"],
  },
  { name: "Frontend", skills: ["Next.js", "React", "Tailwind CSS"] },
  {
    name: "Testing & tools",
    skills: ["Vitest", "Git", "Docker", "Linux", "Postman"],
  },
  {
    name: "CS fundamentals",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
] as const;

export const marqueeStack = [
  "TypeScript",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Redis",
  "React",
  "Prisma",
  "Docker",
  "Tailwind CSS",
  "GraphQL",
] as const;

export const learning = [
  "Low-Level Design",
  "System Design",
  "Backend Engineering",
  "Advanced Data Structures & Algorithms",
] as const;

export const coding = [
  {
    id: "leetcode",
    stats: [
      { value: 200, suffix: "+", label: "Problems solved" },
      { value: 1520, suffix: "", label: "Contest rating" },
    ],
  },
  {
    id: "geeksforgeeks",
    stats: [{ value: 100, suffix: "+", label: "Problems solved" }],
  },
] as const;

export const education = {
  degree: "Bachelor of Engineering",
  field: "Computer Science and Engineering",
  school: "Sri Venkateshwara College of Engineering",
  location: "Bengaluru, India",
  period: "2023–2027",
  grade: "7.0/10",
  certificate: {
    name: "The Complete Full-Stack Web Development Bootcamp",
    issuer: "Udemy",
    date: "June 2026",
    url: "https://www.udemy.com/certificate/UC-ee223c96-442f-486d-864a-5b52840c3a1f/",
  },
} as const;
