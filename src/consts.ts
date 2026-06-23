import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Lê Quang Phú",
  EMAIL: "quangphu.le512@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 1,
  NUM_WORKS_ON_HOMEPAGE: 2,
  NUM_PROJECTS_ON_HOMEPAGE: 2,
};

export const HOME: Metadata = {
  TITLE: "Lê Quang Phú – Data Analytics & ML Engineer",
  DESCRIPTION: "Portfolio of Lê Quang Phú, a data analytics / ML engineer with 8+ years across predictive modeling, time-series forecasting, and behavior-based anomaly detection. Production experience at FPT Vietnam and Tiki, plus open-source work in DeFi analytics (Uniswap Analytics Grants winner).",
  ABOUT: [
    "Data Analytics / Machine Learning engineer with 8+ years across predictive analytics, time-series forecasting, and behavior-based anomaly detection. Production experience at FPT Vietnam (state-space sales forecasting) and Tiki (growth analytics + FP&A), plus an active open-source presence in DeFi analytics (Uniswap Analytics Grants 1st-prize winner, Sep 2024). CFA Level I.",
    "Looking for a Senior IC or FDE role where I own end-to-end data products in production — analytics, modeling, and stakeholder delivery together — at companies that ship decisions, not dashboards.",
    "Stack: Python (Pandas, NumPy, Polars, StatsModels), SQL (BigQuery, PostgreSQL, DuckDB), dbt, Airflow, Snowflake, Databricks, Tableau, Power BI, Superset, Amplitude, Streamlit. Modeling strengths: state-space / ARIMA / exponential smoothing time-series, A/B testing, anomaly detection, classification, clustering."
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
