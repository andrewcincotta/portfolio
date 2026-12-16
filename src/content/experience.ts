import type { Track } from "@/lib/lens";

/**
 * Work experience, newest first. Bullets come from the resume.
 * Wrap a number in [[double brackets]] to highlight it as a metric.
 * `tracks` on a bullet decides whether it is emphasized under the Finance or Engineering lens.
 */

export type Bullet = { text: string; tracks: Track[] };

export type Role = {
  title: string;
  period: string;
  location: string;
  bullets: Bullet[];
};

export type Employer = {
  company: string;
  period: string;
  roles: Role[];
  tools?: string[];
  tracks: Track[];
};

export const experience: Employer[] = [
  {
    company: "Nomura Securities International",
    period: "Aug 2025 – Present",
    tracks: ["finance", "engineering"],
    tools: ["Python", "Alteryx", "Power BI", "Power Query", "Excel"],
    roles: [
      {
        title: "Global Markets Operations Analyst (Part-time)",
        period: "Jan 2026 – Present",
        location: "Remote",
        bullets: [
          {
            text: "Developing a Loan Exposure Dashboard to monitor portfolio concentration risk and collateral coverage across the credit portfolio, giving senior management real-time insight for credit limit management and exposure mitigation.",
            tracks: ["finance", "engineering"],
          },
          {
            text: "Maintain the data infrastructure and analytics behind the Total Cost of Ownership (TCO) suite, keeping management reporting accurate and running.",
            tracks: ["engineering", "finance"],
          },
        ],
      },
      {
        title: "Global Markets Operations Co-op, SABRE Group",
        period: "Aug – Dec 2025",
        location: "New York, NY",
        bullets: [
          {
            text: "Built an automated Total Cost of Ownership reporting suite for the MD of Operations, consolidating cross-regional financial data to give ExCo visibility into Front Office resource allocation.",
            tracks: ["finance", "engineering"],
          },
          {
            text: "Engineered Alteryx and Python workflows to reconcile [[14,000+]] monthly records, bridging HR metrics and P&L statements to expose cost leakage and operational breaks.",
            tracks: ["engineering", "finance"],
          },
          {
            text: "Developed headcount cost analytics and attrition forecasting models to support budget planning and resource optimization across the division.",
            tracks: ["finance"],
          },
          {
            text: "Translated senior stakeholder requirements into technical specifications, replacing manual CSV processes with an automated Power BI reporting suite.",
            tracks: ["engineering"],
          },
        ],
      },
    ],
  },
  {
    company: "Florida Financial Advisors",
    period: "Jul – Oct 2023",
    tracks: ["finance"],
    tools: ["YCharts", "Excel"],
    roles: [
      {
        title: "Financial Advisor Intern",
        period: "Jul – Oct 2023",
        location: "Remote",
        bullets: [
          {
            text: "Collaborated with the investment team to maintain an average annual portfolio return of [[14%]] through sector rotation strategies and style-factor analysis.",
            tracks: ["finance"],
          },
          {
            text: "Produced comprehensive financial plans detailing assets, liabilities and cash flows to support senior advisors in client strategy meetings.",
            tracks: ["finance"],
          },
          {
            text: "Used YCharts to analyze portfolio performance with metrics such as alpha and beta to justify investment reallocations.",
            tracks: ["finance"],
          },
          {
            text: "Advised clients on 401(k) optimization, with strategies for moving from target-date funds to actively managed options.",
            tracks: ["finance"],
          },
        ],
      },
    ],
  },
];
