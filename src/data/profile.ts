export const profile = {
  name: "Ali Haider",
  initials: "AH",
  title: "Senior Software QA Engineer",
  subtitle: "SDET  •  ISTQB® Certified  •  AI-Augmented Testing",
  company: "Stewart Pakistan",
  location: "Lahore, Pakistan",
  email: "alihaidersqa@gmail.com",
  phone: "+92 300 4355039",
  linkedin: "https://www.linkedin.com/in/ali-haider-qa/",
  github: "https://github.com/alihaider121",
  medium: "https://medium.com/@alihaidersqa",
  resume: "/resume.pdf",
  photo: "/profile.jpg",
  tagline:
    "I engineer quality into the product lifecycle — building scalable, AI-augmented test automation frameworks that help teams ship faster with confidence.",
  summary: [
    "I'm a Senior SDET with 5+ years of hands-on experience across fintech, CRM, healthcare, and e-commerce. I design test automation frameworks from scratch and shift quality left so teams can ship without surprises.",
    "My focus is full-stack quality — UI automation with Cypress and Playwright, contract and integration testing with ReadyAPI and Postman, and performance engineering with JMeter — all stitched into CI/CD pipelines on Azure DevOps, Jenkins, and GitHub Actions.",
    "Lately I've been leaning hard into AI-augmented testing — using Claude and GitHub Copilot inside my daily workflow, and building agentic AI frameworks on top of Playwright at Stewart to make automation self-healing, context-aware, and dramatically faster to author.",
  ],
  stats: [
    { label: "Years of experience", value: "5+" },
    { label: "Regression time reduced", value: "40%" },
    { label: "Domains covered", value: "5+" },
    { label: "Frameworks built", value: "3" },
  ],
  experience: [
    {
      company: "Stewart Pakistan Private Limited",
      role: "Senior Software Quality Assurance Engineer",
      period: "Dec 2025 — Present",
      location: "Lahore, Pakistan",
      highlights: [
        "Driving quality engineering for Stewart's title insurance and real-estate technology platforms.",
        "Building an agentic AI framework on top of Playwright — using Claude and GitHub Copilot to generate, maintain, and self-heal automation suites.",
        "Designing automation strategies and integrating them into the team's Azure DevOps CI/CD workflow.",
      ],
      tech: ["Playwright", "Claude", "GitHub Copilot", "Agentic AI", "Azure DevOps", "API Testing"],
    },
    {
      company: "Techlogix",
      role: "Senior Quality Assurance Engineer",
      period: "Jan 2024 — Sep 2025",
      location: "Lahore, Pakistan",
      highlights: [
        "Spearheaded QE for the Forum Sentry API Gateway integration — a critical project processing sensitive US Healthcare Insurance data.",
        "Designed advanced API validation scenarios in ReadyAPI to ensure interoperability between MuleSoft and Forum Sentry.",
        "Executed high-load stress tests using JMeter, identifying bottlenecks and optimizing response times for enterprise-scale traffic.",
        "Audited Functional Requirements Documents (FRDs) pre-development to catch logic gaps before they became architectural bugs.",
        "Led peer reviews of test suites across distributed teams, standardizing quality bars.",
      ],
      tech: ["ReadyAPI", "MuleSoft", "JMeter", "Forum Sentry", "Cypress", "JIRA"],
    },
    {
      company: "EMPG Labs / Dubizzle Labs",
      role: "Software Quality Assurance Engineer",
      period: "Jan 2021 — Dec 2023",
      location: "Lahore, Pakistan",
      highlights: [
        "Orchestrated end-to-end testing strategies for CRM products Jarvis and PropOne, owning regression coverage from inception.",
        "Pioneered the setup of automation frameworks from scratch, cutting regression cycles by over 40%.",
        "Ran rigorous API testing for backend services, ensuring system reliability under production loads.",
        "Partnered with cross-functional product, dev, and ops teams to align quality goals with delivery timelines.",
      ],
      tech: ["Cypress", "Postman", "JIRA", "TestRails", "MySQL"],
    },
  ],
  projects: [
    {
      title: "Agentic AI Framework for Playwright",
      subtitle: "Stewart Pakistan",
      description:
        "Designing an agentic AI layer on top of Playwright that uses Claude and GitHub Copilot to author, repair, and reason about end-to-end tests. Goals: self-healing locators, natural-language test authoring, and dramatically lower maintenance overhead for regression suites.",
      tags: ["Playwright", "Claude", "GitHub Copilot", "Agentic AI", "TypeScript"],
      role: "QE Lead",
    },
    {
      title: "Forum Sentry × MuleSoft Integration",
      subtitle: "US Healthcare Insurance",
      description:
        "Quality engineering lead for a critical API gateway migration processing sensitive US healthcare data. Designed multi-layer validation suites in ReadyAPI, ran enterprise-scale load tests in JMeter, and shifted testing left by auditing FRDs before sprint kickoff.",
      tags: ["API Testing", "ReadyAPI", "JMeter", "MuleSoft", "Healthcare"],
      role: "QE Lead",
    },
    {
      title: "Jarvis CRM Automation",
      subtitle: "Dubizzle Labs",
      description:
        "Built the end-to-end Cypress automation framework from zero — including custom commands, fixtures, and CI integration. Owned regression for sales and lead-management flows that powered the company's largest revenue funnel.",
      tags: ["Cypress", "JavaScript", "CI/CD", "Regression"],
      role: "Automation Engineer",
    },
    {
      title: "PropOne CRM Testing",
      subtitle: "Dubizzle Labs",
      description:
        "Designed and executed API + UI regression suites for PropOne's property CRM, covering listing workflows, lead pipelines, and integrations with external real-estate portals. Postman collections doubled as living API documentation.",
      tags: ["Postman", "API Testing", "Cypress", "Regression"],
      role: "SQA Engineer",
    },
  ],
  skills: [
    { category: "Automation", items: ["Cypress", "Playwright"] },
    { category: "AI & Agentic Tooling", items: ["Claude", "GitHub Copilot", "Agentic AI for Playwright", "Prompt Engineering"] },
    { category: "API & Performance", items: ["ReadyAPI", "Postman", "REST Assured", "JMeter"] },
    { category: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL"] },
    { category: "Databases", items: ["MySQL", "NoSQL"] },
    { category: "DevOps & CI/CD", items: ["Azure DevOps", "Jenkins", "GitHub Actions", "GitLab CI", "Docker"] },
    { category: "Test Management", items: ["Azure DevOps Boards", "JIRA", "TestRails"] },
  ],
  certifications: [
    { name: "ISTQB® Certified Tester", issuer: "ISTQB Foundation Level" },
    { name: "Cypress Automation Course", issuer: "Udemy" },
    { name: "SQL Intermediate", issuer: "HackerRank" },
  ],
  education: {
    degree: "Bachelor of Computer Science",
    school: "FAST National University (NUCES)",
    period: "2016 — 2020",
  },
};

export type Profile = typeof profile;
