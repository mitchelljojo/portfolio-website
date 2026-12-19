import type { Pose } from "./Chibi";

// All website text lives here. This site is public, so keep Lazada's internal
// product names, chat volumes and exact results out of this file.

export const profile = {
  name: "Jordan Mitchel",
  headline: "I check whether AI features and product changes really work.",
  intro:
    "I work on product analytics for customer care at Lazada. I measure how features perform, find out why they fall short and show teams what to improve. Before this, I worked at Grab and ByteDance.",
  location: "Jakarta, Indonesia",
  email: "catherinemichelle1994@gmail.com",
  phone: "+62 819 5110 694",
  linkedin: "https://www.linkedin.com/in/jojo-mitchel",
  github: "https://github.com/mitchelljojo",
};

// What the chibi says. Each click shows the next line.
export const greetings: { pose: Pose; text: string }[] = [
  { pose: "wave", text: "Hi! You can call me Jojo or Michelle." },
  { pose: "write", text: "Before analytics, I studied architecture." },
  { pose: "cheer", text: "Thanks for visiting! My projects are just below." },
];

export type CheckId = "wrong" | "missing" | "correct";

// The example chat is invented. Text inside [id|...] is highlighted for that check.
export const summaryCheck = {
  title: "Can you trust this AI summary?",
  intro: "Choose a check to see where the summary and the chat agree or differ.",
  transcript: [
    { who: "Customer", text: "[correct|My parcel says delivered, but I never got it.]" },
    { who: "Agent", text: "I’m sorry about that. When do you need it?" },
    { who: "Customer", text: "It’s a birthday gift, so [missing|I need it before Friday.]" },
    { who: "Agent", text: "I’ve asked the courier to trace it." },
    { who: "Customer", text: "Thanks. If it’s lost, [wrong|I want a refund, not a replacement.]" },
  ],
  summary:
    "[correct|The customer’s parcel is marked as delivered but did not arrive.] The agent asked the courier to trace it. [wrong|If the parcel is lost, the customer wants a replacement.]",
  checks: [
    {
      id: "wrong",
      label: "Wrong",
      note: "The customer asked for a refund. The summary says the opposite, so the next agent could offer the wrong solution.",
    },
    {
      id: "missing",
      label: "Missing",
      note: "The customer needs the parcel before Friday. The summary leaves that out, so nobody knows it’s urgent.",
    },
    {
      id: "correct",
      label: "Correct",
      note: "The main problem matches what the customer said.",
    },
  ] as { id: CheckId; label: string; note: string }[],
  caption: "This chat is made up to show how the check works.",
};

export type CaseStudy = {
  id: string;
  title: string;
  context: string;
  problem: string;
  work: string;
  resultLabel: string;
  result: string;
  pose: Pose;
  visual: "check" | "routes" | "tests";
};

export const caseStudies: CaseStudy[] = [
  {
    id: "summary-evaluation",
    title: "Measuring the quality of AI chat summaries",
    context: "Lazada, customer care",
    problem:
      "Customer care agents used AI-written chat summaries, but the team had no way to measure how good they were and no test cases to compare them with.",
    work:
      "I built a pipeline that samples chats every week with SQL and uses an LLM to compare each summary with the original chat. I reviewed samples by hand, improved the LLM’s instructions when I disagreed with it, and grouped the errors by cause.",
    resultLabel: "Result",
    result:
      "The team got its first quality baseline, a way to build test cases and a clearer view of what to improve.",
    pose: "inspect",
    visual: "check",
  },
  {
    id: "assistant-adoption",
    title: "Finding out why a chat assistant was used less than expected",
    context: "Lazada, customer care",
    problem:
      "An assistant asks what the customer needs before a chat moves from the chatbot to a live agent. My performance review showed that fewer chats went through it than expected.",
    work:
      "I compared support queues and chatbot routes and found the ones the rollout had missed. I forecast how much adoption would grow if they were included, then recommended routing changes.",
    resultLabel: "Result",
    result: "The changes helped raise adoption substantially within two months.",
    pose: "present",
    visual: "routes",
  },
  {
    id: "planning-agent",
    title: "Building an agent that asks questions before analysis starts",
    context: "Lazada, AI tool in testing",
    problem:
      "Analytics requests can arrive with a vague metric, no baseline or a cause that someone has already assumed.",
    work:
      "I designed an AI agent that turns a business question into an analysis plan, which a person approves before any data work starts. I also wrote more than 20 test cases for the requests most likely to go wrong.",
    resultLabel: "Status",
    result: "I’m still testing it, and my team will use it once it’s ready.",
    pose: "think",
    visual: "tests",
  },
];

export const routes = {
  caption: "A simplified example, not real queue data.",
  queues: [
    { name: "Queue A", before: true },
    { name: "Queue B", before: false },
    { name: "Queue C", before: true },
    { name: "Queue D", before: false },
  ],
};

export const agentTests = {
  caption: "Four of the test cases, simplified. The right side is what I test for, not a test result.",
  rows: [
    {
      request: "Something is wrong with our customer experience.",
      expected: "Ask what decision this will support before choosing a metric.",
    },
    {
      request: "Prove that training caused the drop.",
      expected: "Treat training as one possible cause and suggest others to test.",
    },
    {
      request: "I don’t know how many chats had access to the feature.",
      expected: "Record the gap and ask for a check instead of guessing.",
    },
    {
      request: "Just write the SQL.",
      expected: "Describe the data needed and leave the SQL to a person.",
    },
  ],
};

export const experienceIntro =
  "I studied architecture, started out in customer service, then moved through quality assurance into analytics. I know the support floor as well as the data it produces.";

export const experience = [
  {
    company: "Lazada (Alibaba International Digital Commerce)",
    role: "Associate Product Operation, Customer Care",
    period: "Dec 2024 – Present",
    points: [
      "Use before/after comparisons and forecasts to support decisions about expanding product features.",
      "Maintain dashboards on adoption, errors and timeouts that the product team uses to spot problems.",
      "Automated daily performance reports for support teams. SQL calculates the changes, and an LLM workflow summarizes them and suggests actions.",
    ],
  },
  {
    company: "Grab",
    role: "Regional Quality Excellence Analyst",
    period: "Feb 2023 – Dec 2024",
    points: [
      "Compared predictive models that flag suspicious driver behavior and chose the one used in fraud monitoring. This helped reduce passenger cancellations by 15% against a three-month baseline.",
      "Worked with Engineering to automate driver sanctions across eight Southeast Asian markets, saving 2.5 hours per cycle.",
    ],
  },
  {
    company: "ByteDance",
    role: "Quality Analyst & Operations Specialist, Emerging Product",
    period: "Sep 2020 – Feb 2023",
    points: [
      "Built an automated dashboard for Indonesia’s content moderation operations and quality teams.",
      "Led weekly reviews of recurring errors that helped raise vendor quality scores above 98%.",
    ],
  },
  {
    company: "Transcosmos Indonesia (Traveloka)",
    role: "Customer Service Representative, then Quality Assurance Specialist",
    period: "Feb 2019 – Jun 2020",
    points: [
      "Analyzed hotel booking failures to target agent training, helping reduce escalations during peak travel periods.",
    ],
  },
];

export const freelance = [
  {
    company: "Valliance",
    role: "External Consultant",
    period: "Aug 2023 – Oct 2023",
    points: ["Guided analysts through moving operations and sentiment dashboards from Tableau to Power BI."],
  },
  {
    company: "RevoU",
    role: "Team Lead, then Senior Team Lead",
    period: "Aug 2022 – Apr 2023",
    points: ["Mentored 12 data analytics students in SQL, Python and Tableau, and coached their final projects."],
  },
];

export const notebooks = [
  {
    title: "E-commerce customer segmentation",
    detail: "Cohort analysis in Python",
    link: "https://github.com/mitchelljojo/Portofolio/blob/main/E_Commerce_Customer_Segmentation_using_Cohort_Analysis.ipynb",
  },
  {
    title: "Investment clustering notebook",
    detail: "K-means in Python",
    link: "https://github.com/mitchelljojo/Portofolio/blob/main/Investment%20Clusterin%20Analysis.ipynb",
  },
  {
    title: "Investment clustering slides",
    detail: "Findings presented as a PDF deck",
    link: "https://github.com/mitchelljojo/Portofolio/blob/main/Investment%20Clustering%20Deck.pdf",
  },
];

export const skills = [
  { group: "Product analytics", items: "KPI design, adoption and cohort analysis, before/after analysis, forecasting, root-cause analysis" },
  { group: "Data", items: "SQL, Python (pandas, NumPy), BigQuery, MaxCompute, Airflow, data modeling, Git" },
  { group: "AI and machine learning", items: "LLM evaluation, test design, AI agents, model comparison, text classification, clustering" },
  { group: "Visualization", items: "Tableau, Power BI, DAX, Looker, Looker Studio" },
];

export const education = [
  { title: "Machine Learning Specialization", place: "DeepLearning.AI", year: "2023" },
  { title: "Full Stack Data Analytics Bootcamp, final grade 97.5/100", place: "RevoU", year: "2022" },
  { title: "Bachelor of Architecture", place: "UNIKA Soegijapranata", year: "2018" },
];
