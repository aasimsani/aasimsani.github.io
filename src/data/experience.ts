import type { Mat } from "./mat";

export type Experience = {
  company: string;
  logo: string;
  link?: string;
  dates: string;
  role: string;
  tagline?: string;
  subTagline?: string;
  paragraphs: string[];
  stage: "sprouting" | "tending" | "evergreen" | "composted";
  mat?: Mat;
};

export const experience: Experience[] = [
  {
    company: "Common Room",
    logo: "/images/commonroom.webp",
    link: "https://www.commonroom.io",
    dates: "Nov 2026 – present",
    role: "Senior Software Engineer",
    tagline: "Buyer intelligence that turns intent into pipeline.",
    stage: "sprouting",
    mat: "bleed",
    paragraphs: [
      `Common Room is a revenue platform for go-to-market teams, now part of Zoom. It pulls signals from CRM, product usage, marketing and engagement into one context layer that identifies each buyer, then runs outreach, dialing and forecasting on top of it.`,
    ],
  },
  {
    company: "Taxwire",
    logo: "/images/taxwire.webp",
    link: "https://taxwire.com",
    dates: "Jan 2024 – Nov 2026",
    role: "Founding Engineer (1st employee)",
    tagline: "Sales tax solved: monitor, register, calculate, file, and remit on autopilot.",
    stage: "evergreen",
    mat: "bleed",
    paragraphs: [
      `After seven years in AI I wanted to build systems where speed and correctness both matter. Sales tax compliance needs both, because every transaction has to compute fast and every return has to be right.`,
      `I joined as employee #1 and built the systems that run global sales tax inside finance and commerce stacks. They took the company to its first 300 customers and from $0 to $3M+ ARR.`,
      `<strong>Compute:</strong> a real-time tax calculation API in FastAPI that returns the exact tax on every transaction, plus the global nexus engine, the US sales tax engine, a geocoding service, and a multi-currency exchange layer.`,
      `<strong>Ingestion:</strong> Temporal pipelines that bring in 100M+ transactions a month from Stripe, QuickBooks, Shopify, Salesforce, Business Central, Odoo, Agree, Maxio, Measure, and Spree, plus 250+ HRIS systems through Finch. They run on webhooks and historical backfill, and a reconciliation system catches drift.`,
      `<strong>Ops:</strong> AWS infrastructure in Terraform, a Temporal-driven backfill orchestrator, an RWX-based CI/CD pipeline, and an internal Slack <code>/deploy</code> bot. Python, FastAPI, DuckDB, PostgreSQL, Temporal.`,
      `I onboarded our first 100 customers myself, ran integration support for the first 200, and built a certification program for customers’ own API integrations.`,
    ],
  },
  {
    company: "CopyCat",
    logo: "/images/copycat.webp",
    link: "https://copycat.dev",
    dates: "Jan 2021 – Jan 2024",
    role: "Co-founder & Chief AI Officer",
    tagline: "Figma to React in 30 seconds.",
    stage: "evergreen",
    mat: "bleed",
    paragraphs: [
      `At Orai, the handoff between designers and developers kept breaking our front-end pipeline. CopyCat fixed it with a generative-AI compiler that turned Figma designs into React code. It cut front-end build time by 80% and reached 20,000+ developers. Backed by OnDeck (ODF14) and venture investors.`,
    ],
  },
  {
    company: "Orai, Inc.",
    logo: "/images/orai.webp",
    link: "https://orai.com",
    dates: "Nov 2016 – Dec 2020",
    role: "Intern → Product Manager → Co-founder",
    tagline: "An AI speech coach for the other 95% who can’t afford a human one.",
    stage: "evergreen",
    mat: "bleed",
    paragraphs: [
      `My co-founders and I started Orai because of our experiences as ESL students in the United States. When we came to Drexel, we could speak English fluently, yet we weren’t expressive and confident enough, and because of this, we were limited both personally and professionally. We lost friends, internships, and jobs to this problem.`,
      `We tried books, online courses, Toastmasters, and finally a speech coach who offered to coach us for free. When we found out <a href="https://www.speak-simple.com/presentation-coach-cost/">a speech coach can charge close to $5,000 for that one-hour session</a>, we built an app that did the same job at a tiny fraction of the cost. Orai scaled to 1M+ users and was adopted by Comcast, IBM, Nike, and HPE. We raised $2.3M from <a href="https://comcastventures.com/portfolio/">Comcast Ventures</a>, <a href="https://menlovc.com/">Menlo VC</a>, and <a href="https://www.bdmifund.com/">BDMI Ventures</a>.`,
    ],
  },
];
