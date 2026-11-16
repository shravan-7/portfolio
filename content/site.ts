// Everything a visitor reads about you lives in this file, in
// content/projects/ and in content/posts/. All of it is sample text: replace
// every value before you share the site.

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
  url: "https://example.com",
  name: "Your Name",
  role: "Full-stack engineer",
  pitch:
    "I build products end to end, from the interface people touch to the infrastructure it runs on.",
  location: "City, Country",
  availability: "Open to full-stack and product engineering roles",
  email: "you@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-username",
  // Put a PDF in public/ and set this to its path, for example "/resume.pdf".
  resumePdf: null as string | null,

  about: [
    "A first paragraph about you goes here: what you build, how long you have been doing it, and what kind of problems you like most.",
    "A second paragraph goes here: how you work with a team, what you care about in a codebase, and the kind of role you want next.",
  ],

  // The tools you actually use in each layer.
  tools: {
    interface: ["Tool one", "Tool two", "Tool three"],
    api: ["Tool one", "Tool two", "Tool three"],
    data: ["Tool one", "Tool two"],
    infra: ["Tool one", "Tool two"],
  } as Record<LayerId, string[]>,

  experience: [
    {
      company: "Company name",
      title: "Job title",
      period: "2024 to present",
      points: [
        "One line on something you owned and shipped.",
        "One line on a result, with a number if you have a real one.",
      ],
    },
    {
      company: "Previous company",
      title: "Job title",
      period: "2021 to 2024",
      points: [
        "One line on something you owned and shipped.",
        "One line on how you worked across the stack.",
      ],
    },
  ] as Job[],

  education: [{ school: "School name", degree: "Degree, field of study", period: "2017 to 2021" }],
};
