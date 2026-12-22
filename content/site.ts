// Everything a visitor reads about you lives in this file, in content/work/
// and in content/notes/.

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
  name: "Shravan Kumar",
  fullName: "C S Shravan Kumar",
  role: "Product engineer",
  place: "Udupi, India",
  reach: "remote, or anywhere",
  email: "shravank120@gmail.com",
  github: "https://github.com/shravan-7",
  linkedin: "https://www.linkedin.com/in/csshravankumar",
  x: "https://x.com/csshravankumar",
  // A PDF in public/, made from the résumé on the About page by
  // `npm run resume`.
  resumePdf: "/resume.pdf",

  headline: "Curious how it all works, down to the last part.",
  intro:
    "I’m a software engineer at Interas Labs. Lately that means deciding which tools an AI agent may call, and keeping a record of what it did that no one can quietly rewrite.",
  // The ink note on the link preview image. Change it as your work changes.
  currently: "currently teaching AI agents to ask permission.",
  status: "Employed, and open to the right role or project.",

  about: {
    intro: [
      "I’m Shravan Kumar, a product engineer from Udupi, on the coast of Karnataka.",
      "I’m a simple guy who gets bored easily, which is probably why I keep taking things apart. It doesn’t matter much what the thing is. If it works, I want to know why it works that way and not some other way. Then I want to build it again from the ground up, to check that I really understood it.",
      "At work that has taken me from the screens people use all day down to Linux hosts, TLS certificates and signing keys. I like new tools, but I like knowing what they’re doing underneath even more.",
    ],
    margin: "I’d rather be great at a few things than average at many.",
    // What I'm on right now. Change the month whenever you change a line.
    now: {
      updated: "December 2026",
      items: [
        {
          title: "At work:",
          link: { text: "the AI agent governance platform", href: "/work/agent-governance" },
          text: ", mostly the backend and the deployment, plus some of the console.",
        },
        {
          title: "In my own time:",
          link: { text: "Vaultly", href: "/work/vaultly" },
          text: ", an open-source secrets manager I’m building from scratch.",
        },
        {
          title: "Learning:",
          text: "AWS services in depth, AI agents and the harness that runs them, and how systems work from first principles.",
        },
      ] as { title: string; link?: { text: string; href: string }; text: string }[],
    },
    offClock: [
      { thing: "Surfing at Mulki,", rest: "a short ride down the coast from home." },
      { thing: "Chess,", rest: "online and over the board with friends." },
      {
        thing: "Poker",
        rest: "with friends. I like it more than I probably should: it’s probability, patience and reading people at the same table.",
      },
      {
        thing: "Cricket,",
        rest: "as an all-rounder, because choosing between batting and bowling felt unnecessary.",
      },
      {
        thing: "Travel.",
        rest: "The plan is to see most of India first. The next place isn’t decided yet, which is half the fun.",
      },
    ],
    offClockClose: "I’m a bit of an introvert who still wants to meet everyone.",
    principles: [
      {
        title: "Check it against the real thing.",
        text: "A test that only talks to mocks hasn’t tested much. I’m not finished until it has run somewhere real.",
        proof: { text: "A limit only real AWS found", href: "/notes/kms-4kb" },
      },
      {
        title: "Write down what broke.",
        text: "My work logs keep a list of mistakes and of what wasn’t tested. That list is how the next person avoids them.",
        proof: { text: "How that works on my current team", href: "/work/agent-governance#how-i-work-on-this" },
      },
      {
        title: "Fail loudly.",
        text: "A bug that looks like success is the worst kind, so I’d rather an app stop with a clear error than carry on wrong.",
        proof: { text: "A config that failed politely", href: "/work/map-tool#what-broke" },
      },
      {
        title: "Own the whole path.",
        text: "I want to know how a feature works from the database to the screen, even the parts that aren’t mine.",
        proof: { text: "Screens, APIs and deploys on one app", href: "/work/map-tool" },
      },
    ],
  },

  // "Have something to build?" on the home page and "Work with me" on About.
  offer: [
    { title: "A first version of your product:", text: "from the database to a live URL." },
    { title: "Backends and APIs:", text: "the data model, the integrations, and the dull parts done properly." },
    {
      title: "Getting to production safely:",
      text: "CI, TLS, secrets, backups, and cloud access no wider than it needs to be.",
    },
  ],
  offerClose: "Tell me what you’re building and when you need it. I reply within a day.",

  resume: {
    experience: [
      {
        company: "Interas Labs",
        title: "Software engineer",
        period: "Jan 2025 to now",
        points: [
          "Built the tamper-proof audit trail for an AI agent governance platform: checkpoints signed with KMS over a hash chain, and signed audit packs that can be verified offline.",
          "Governed AI agent sandboxes on our servers and on customer-owned hosts, including outside AWS: signed policy bundles, signed commands, IAM Roles Anywhere and key rotation without a gap.",
          "Built the checks that connect a customer’s AWS account, and measured how long a revoked permission takes to stop an agent: a median of 8 to 11 seconds.",
          "Built the deployment setup almost alone: nginx and Let’s Encrypt, SSM secrets split by environment, GitHub-to-AWS deploys over OIDC, Postgres over TLS, off-site backups and an incident log.",
          "Top frontend contributor on two enterprise Angular apps: nested regions up to twenty levels deep in trees, charts and very large tables; composite audiences; permissions per client; shared components and keyboard support.",
          "Wrote Java APIs (JAX-RS, Hibernate) with schema changes, bulk import and change history, and GitHub Actions deploys to EC2.",
          "Wrote most of a to-scale canvas renderer for shelf layouts: the viewport, hit-testing at any zoom, and image caching.",
        ],
      },
      {
        company: "Ardelis Technologies",
        title: "Intern",
        period: "Sep 2024 to Jan 2025",
        points: [
          "Main developer of a platform for record labels and artists (173 of 195 commits): a Flask API, a Vue 3 frontend and a FastAPI storage service.",
          "Built company accounts with invitations, contract PDFs, spreadsheet import, live notifications, a separate file-storage service, token revocation through Redis, Docker, nginx and automatic SSL setup.",
        ],
      },
    ] as Job[],
    side: {
      name: "Vaultly",
      period: "2026",
      text: "open-source secrets manager in Go and Next.js, github.com/shravan-7/vaultly",
    },
    skills: [
      { area: "Interface", items: "TypeScript, Angular, React, Next.js, Vue, Tailwind" },
      { area: "Server", items: "Node.js and NestJS, Java (JAX-RS, Spring Boot), Python (Flask, FastAPI), Go" },
      { area: "Data", items: "PostgreSQL, Prisma, Hibernate, Redis, BullMQ" },
      {
        area: "Cloud and infrastructure",
        items: "AWS (IAM, KMS, SQS, SSM, EC2, ECR, Bedrock AgentCore), Docker, nginx, GitHub Actions, Linux",
      },
    ],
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
  },
};
