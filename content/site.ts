// Everything a visitor reads about you lives in this file, in
// content/projects/ and in content/posts/.

export const LAYERS = [
  { id: "interface", label: "Interface" },
  { id: "api", label: "API" },
  { id: "data", label: "Data" },
  { id: "infra", label: "Infra" },
] as const;

export type LayerId = (typeof LAYERS)[number]["id"];

export type Job = {
  company: string;
  title: string;
  period: string;
  points: string[];
};

export const site = {
  // The address the site is published at. Used for the sitemap and RSS feed.
  // Change it when a custom domain is added in Cloudflare Pages.
  url: "https://csshravankumar.pages.dev",
  name: "C S Shravan Kumar",
  role: "Full-stack developer",
  pitch:
    "I build web products end to end, from Vue and React interfaces to the Python and Go APIs and the databases behind them.",
  location: "Udupi, Karnataka, India",
  availability: "Open to full-stack and product engineering roles",
  email: "shravank120@gmail.com",
  github: "https://github.com/shravan-7",
  linkedin: "https://www.linkedin.com/in/csshravankumar",
  // Put a PDF in public/ and set this to its path, for example "/resume.pdf".
  resumePdf: "/resume.pdf" as string | null,

  about: [
    "I am a computer science graduate from St Joseph Engineering College, Mangaluru. Since September 2024 I have been an intern at Ardelis Technologies, where I build Arthead, a web platform that helps record labels and independent artists manage releases, artist profiles, contracts and industry contacts.",
    "Most of my work is in Python and JavaScript: Flask, Django and FastAPI on the server, Vue.js and React in the browser, and PostgreSQL underneath. My latest project, Vaultly, is written in Go and Next.js. I am looking for a full-stack or product engineering role where I can own a feature from the database to the screen.",
  ],

  // The tools you actually use in each layer.
  tools: {
    interface: ["Vue.js", "Nuxt", "React", "Next.js", "TypeScript", "TailwindCSS"],
    api: ["Python", "Flask", "Django", "FastAPI", "Go"],
    data: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
    infra: ["Docker", "GitHub Actions", "Linux", "Git"],
  } as Record<LayerId, string[]>,

  experience: [
    {
      company: "Ardelis Technologies",
      title: "Intern",
      period: "Sep 2024 to present",
      points: [
        "Developed Arthead, a web platform built with Flask, Vue.js and PostgreSQL that centralizes music releases, artist profiles and industry contacts for record labels and independent artists.",
        "Built contract generation and secure file upload, so artists and managers can handle legal documents and release materials in one place.",
        "Built a RESTful API for managing and tracking artist and release details.",
      ],
    },
  ] as Job[],

  education: [
    {
      school: "St Joseph Engineering College, Mangaluru",
      degree: "B.E. in Computer Science, CGPA 7.93",
      period: "Dec 2020 to Mar 2024",
    },
    {
      school: "Govinda Dasa PU College, Surathkal",
      degree: "12th grade, Computer Science, 93.33%",
      period: "Jun 2018 to Mar 2020",
    },
  ],
};
