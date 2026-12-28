"use client";

import {
  BarChart3,
  Boxes,
  Cloud,
  Code2,
  Cpu,
  Database,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import Section from "@/components/Section";
import SkillGraph, { type SkillGroup } from "@/components/SkillGraph";

const skillGroups: SkillGroup[] = [
  {
    title: "AI Engineering",
    icon: Cpu,
    family: "ai",
    skills: [
      "Generative AI applications",
      "Prompt engineering",
      "Context engineering",
      "LLM orchestration",
      "Agentic systems",
      "AI evaluations",
    ],
  },
  {
    title: "RAG, ML & Data Systems",
    icon: Database,
    family: "ai",
    skills: [
      "Retrieval-Augmented Generation",
      "Embeddings and vector search",
      "Chunking and retrieval design",
      "ETL / ELT pipelines",
      "ML data flows",
      "Traceability systems",
    ],
  },
  {
    title: "Data Analysis",
    icon: BarChart3,
    family: "ai",
    skills: [
      "Exploratory data analysis",
      "SQL analytics",
      "Power BI and Tableau",
      "KPI tracking",
      "Data storytelling",
      "Data cleaning and transformation",
    ],
  },
  {
    title: "Cloud & Infrastructure",
    icon: Cloud,
    family: "engineering",
    skills: [
      "AWS, GCP, Azure",
      "Docker and Kubernetes",
      "CI/CD pipelines",
      "Infrastructure as Code",
      "Cloud-native deployment",
      "Scalable runtime systems",
    ],
  },
  {
    title: "Backend & Full-Stack Engineering",
    icon: Code2,
    family: "engineering",
    skills: [
      "Python, TypeScript, JavaScript",
      "FastAPI and REST APIs",
      "Microservices",
      "React and Next.js",
      "Platform architecture",
      "Async distributed workflows",
    ],
  },
  {
    title: "Platforms & Systems",
    icon: Boxes,
    family: "engineering",
    skills: [
      "Enterprise integration",
      "System design",
      "Observability",
      "Performance tuning",
      "Production operations",
      "API-based integrations",
    ],
  },
  {
    title: "Security & Governance",
    icon: ShieldCheck,
    family: "delivery",
    skills: [
      "Secure architectures",
      "Access control",
      "Compliance-aware design",
      "Data and AI governance",
      "Responsible AI safeguards",
      "Human-in-the-loop controls",
    ],
  },
  {
    title: "Management & Delivery",
    icon: Users,
    family: "delivery",
    skills: [
      "Stakeholder management",
      "Requirement gathering",
      "Agile / Scrum delivery",
      "Sprint planning",
      "Cross-functional collaboration",
      "Execution tracking",
    ],
  },
  {
    title: "Software & Tools",
    icon: Wrench,
    family: "delivery",
    skills: [
      "Git, GitHub, Bitbucket",
      "Jira and Confluence",
      "Azure DevOps",
      "Postman and Swagger",
      "VS Code and Jupyter",
      "Jenkins, Harness, OpenShift",
    ],
  },
];

// Skills in different groups that work together. Names must match the lists above.
const relatedSkills: [string, string][] = [
  ["Context engineering", "Chunking and retrieval design"],
  ["Agentic systems", "Human-in-the-loop controls"],
  ["LLM orchestration", "Async distributed workflows"],
  ["Generative AI applications", "Responsible AI safeguards"],
  ["AI evaluations", "Observability"],
  ["ETL / ELT pipelines", "Data cleaning and transformation"],
  ["Traceability systems", "Data and AI governance"],
  ["ML data flows", "Exploratory data analysis"],
  ["Docker and Kubernetes", "Microservices"],
  ["CI/CD pipelines", "Jenkins, Harness, OpenShift"],
  ["Infrastructure as Code", "Production operations"],
  ["Scalable runtime systems", "Performance tuning"],
  ["FastAPI and REST APIs", "API-based integrations"],
  ["Platform architecture", "System design"],
  ["Access control", "Enterprise integration"],
  ["Agile / Scrum delivery", "Jira and Confluence"],
  ["KPI tracking", "Execution tracking"],
];

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Capabilities"
      title="Nine skill groups spanning AI depth through delivery range."
      subtitle="What I build with, how I ship it, and how I run it in production. Lines show how the skills work together."
      // `hidden` would stop the graph caption from sticking to the window.
      className="overflow-clip!"
    >
      <SkillGraph groups={skillGroups} related={relatedSkills} />
    </Section>
  );
}
