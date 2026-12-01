import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import mcpHubImg from "../public/mcp-hub.png";
import cvMakerImg from "../public/cv-maker.png";
import cityAnalyzerImg from "../public/city-analyzer.png";
import gitInsightsImg from "../public/git-insights.png";
import ecg3dImg from "../public/ecg-3d.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

// Each step: a one-line summary (description), then what I did (highlights) and the stack.
// The career map shows the summary; the timeline shows everything.
export type Experience = {
  title: string;
  location: string;
  description: string;
  highlights?: readonly string[];
  stack?: string;
  icon: React.ReactNode;
  date: string;
};

export const experiencesData: readonly Experience[] = [
  {
    title: "Freelance full-stack developer",
    location: "France · remote",
    description:
      "SaaS and web apps for clients in insurance, gaming and digital services, from architecture to production.",
    highlights: [
      "Built React and TypeScript interfaces on top of FastAPI services: secure REST APIs for business data and real-time flows.",
      "Built the webhook integrations that connect client apps to third-party services, and added maps with Leaflet and Mapbox.",
      "Automated unit, integration and end-to-end tests (Jest, Pytest, Cypress), shipped through GitHub Actions to Docker and Kubernetes.",
    ],
    stack: "React, TypeScript, Python (FastAPI), REST, Docker, Kubernetes, GitHub Actions",
    icon: React.createElement(FaReact),
    date: "May 2025 - Present",
  },
  {
    title: "Lead front-end developer · Geotwin",
    location: "Paris",
    description:
      "Lead developer of a platform to explore synthetic populations: millions of geospatial data points, used by urban planners, local authorities and researchers.",
    highlights: [
      "Built the platform's main front-end in React and kept maps of millions of points smooth with DeckGL (WebGL) and Mapbox.",
      "Cut the map's first load from 5 s to 2 s by caching data in the browser instead of calling the API every time.",
      "Cut PDF report generation from 18 s to 5 s, and made it instant when the data is already loaded.",
      "Added the analysis tools: charts with Recharts and D3.js, area calculations with Turf.js, PDF reports exported from the map.",
      "Worked on the Go back-end (REST APIs) and on deployments to Kubernetes through Docker images and CI/CD.",
      "Led the external developers on the project: split the work and reviewed every pull request.",
    ],
    stack: "React, TypeScript, Redux, DeckGL, Mapbox, D3.js, Go, Docker, Kubernetes, ArangoDB, Gatsby",
    icon: React.createElement(FaReact),
    date: "Aug 2021 - Jan 2025",
  },
  {
    title: "Full-stack developer intern · Datascio",
    location: "Île-de-France",
    description:
      "A visual editor, drawn on canvas with Konva, to design a data warehouse's star schema and its extract-and-transform steps, backed by a GraphQL API on MongoDB.",
    stack: "React, Apollo, GraphQL, Node.js, MongoDB, Konva, Docker",
    icon: React.createElement(CgWorkAlt),
    date: "Mar 2020 - Sep 2020",
  },
  {
    title: "Master's in Management & Business Administration · IAE Rouen",
    location: "Université de Rouen",
    description:
      "A business degree on top of engineering: I can talk product, budget and deadlines with non-developers.",
    icon: React.createElement(LuGraduationCap),
    date: "2019 - 2020",
  },
  {
    title: "Front-end developer intern · Orange",
    location: "Arcueil",
    description:
      "A single portal to monitor every app of Orange's B2B store, with alerts as soon as one misbehaves.",
    stack: "React, Python, Elasticsearch, Kibana, Prometheus, Nginx",
    icon: React.createElement(CgWorkAlt),
    date: "Mar 2019 - Sep 2019",
  },
  {
    title: "Erasmus year · Télécom SudParis",
    location: "Évry",
    description:
      "High Tech Imaging track, during the last year of my engineering degree.",
    icon: React.createElement(LuGraduationCap),
    date: "2018 - 2019",
  },
  {
    title: "Engineering degree in IT · INPT",
    location: "Rabat",
    description:
      "Five-year engineering degree in computer science (Master's level).",
    icon: React.createElement(LuGraduationCap),
    date: "2016 - 2019",
  },
];

// Each project: a one-line pitch (description), then one short line each for why I built it, what I built and the hard part.
export const projectsData = [
  {
    title: "City Analyzer",
    description: "Draw any area on a map and see who lives there.",
    why: "A light, public version of my Geotwin work, for clients to try.",
    built: "Draw any shape on a map, get its population and demographics in charts.",
    hard: "Geospatial maths in the browser with Turf.js, answers in milliseconds.",
    tags: ["React", "TypeScript", "Mapbox GL", "Recharts", "Turf.js"],
    imageUrl: cityAnalyzerImg,
    url: "https://city-analyzer.vercel.app/",
  },

  {
    title: "ECG 3D Visualization",
    description: "See the heart's electrical activity in 3D, next to a live 500 Hz ECG.",
    why: "A med-tech technical test I took much further than the brief.",
    built: "A live 3D point cloud on a heart, to hover, select and pin, next to a 500 Hz ECG monitor.",
    hard: "Every live point in one instanced mesh: a single draw call, nothing recreated each second.",
    tags: ["React", "TypeScript", "Three.js", "React Three Fiber", "uPlot", "Vitest"],
    imageUrl: ecg3dImg,
    url: "https://ecg-3d-visualization.vercel.app/",
  },
  {
    title: "MCP Hub",
    description: "Musicians & Concerts Platform: find where your favourite artists played, and when they're coming to your town.",
    why: "As a music fan, I wanted to know where my favourite artists play.",
    built: "A React front and an Express API with search and location filters.",
    hard: "Merging events from several sources without duplicates, and searching by distance.",
    tags: ["TypeScript", "React", "Express", "Vite", "Node.js"],
    imageUrl: mcpHubImg,
    url: "https://mcp-learning-hub.vercel.app/",
  },
  {
    title: "GitInsights",
    description: "Paste a GitHub repository, get a code review of it in about 10 seconds.",
    why: "Learn to build on an AI model's API, and watch my own repositories.",
    built: "A Node.js API that asks Claude to grade quality, security and performance.",
    hard: "Choosing which files to send, so large repositories fit in the model's context.",
    tags: ["React", "Node.js", "Express", "Claude AI", "Recharts", "Tailwind"],
    imageUrl: gitInsightsImg,
    url: "https://git-insights-frontend.vercel.app/",
  },
  {
    title: "CV Maker",
    description: "Write your CV once, switch between 8 templates, export a clean PDF.",
    why: "I struggled to make a good-looking CV, so I built the tool I wanted.",
    built: "8 templates, live preview and auto-save, all in the browser.",
    hard: "A PDF that matches the on-screen preview, page breaks included.",
    tags: ["React", "Vite", "Tailwind", "Zustand", "PDF Renderer"],
    imageUrl: cvMakerImg,
    url: "https://cv-maker-xi-dun.vercel.app/",
  },
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Git",
  "Tailwind",
  "MongoDB",
  "Redux",
  "GraphQL",
  "Apollo",
  "Python",
  "Go",
  "Docker",
  "Kubernetes",
  "GitHub Actions",
  "Framer Motion",
  "DeckGL",
  "Mapbox",
  "Recharts",
  "D3.js",
  "Three.js",
  "React Three Fiber",
  "uPlot",
  "Vitest",
  "Jest",
  "Cypress"
] as const;