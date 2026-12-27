import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Lê Quang Phú",
  EMAIL: "quangphu.le512@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 1,
  NUM_WORKS_ON_HOMEPAGE: 2,
  NUM_PROJECTS_ON_HOMEPAGE: 2,
};

export const HOME: Metadata = {
  TITLE: "Lê Quang Phú – Data & Analytics Engineer | Agentic Engineering",
  DESCRIPTION: "Portfolio of Lê Quang Phú, a Data & Analytics Engineer specializing in data and ML pipelines, causal and time-series modeling, and Agentic Engineering / AI-assisted workflows. Experience at FPT Software and Tiki, 2x 1st-prize winner at Uniswap Foundation Unigrants Community Analytics Program (2023), and CFA Level I.",
  ABOUT: [
    "Data & Analytics Engineer with a strong foundation in data platforms, ML pipelines, and causal/time-series modeling, focused on advancing Agentic Engineering and AI-assisted delivery workflows. Production experience at FPT Software and Tiki, 2x 1st-prize winner at the Uniswap Foundation Unigrants Community Analytics Program (2023) for Uniswap User Origin and Uniswap Memecoin Mania, and CFA Level I.",
    "Focused on owning end-to-end data products and reliable, governed AI-assisted engineering workflows that turn analytics and modeling into production decisions.",
    "Stack: Python, SQL, dbt, Dataiku DSS, Snowflake, GitHub Copilot, Claude Code, Looker Studio, Superset, Amplitude. Modeling strengths: causal inference (DML), time-series modeling, A/B testing, anomaly detection, and regression/classification pipelines."
  ]
};

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "A collection of articles on topics I am passionate about.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Where I have worked and what I have done.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "A collection of my projects, with links to repositories and demos.",
};

export const CERTIFICATIONS: Metadata = {
  TITLE: "Certifications",
  DESCRIPTION: "Professional certifications and training programs completed.",
};

export const SOCIALS: Socials = [
  {
    NAME: "x (twitter)",
    HREF: "https://x.com/iamlequangphu",
  },
  {
    NAME: "github",
    HREF: "https://github.com/lequangphu",
  },
  {
    NAME: "linkedin",
    HREF: "https://linkedin.com/in/lequangphu",
  }
];
