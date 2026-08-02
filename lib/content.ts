import {
  BarChart3,
  LineChart,
  ListChecks,
  Play,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "Code Visualizer",
  tagline: "Understand Code. Don't Just Read It.",
};

export const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "About", href: "/#about" },
  { label: "Docs", href: "/docs" },
] as const;

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const features: Feature[] = [
  {
    title: "Interactive animations",
    description:
      "Watch variables change, stacks grow, and pointers move as your code executes — step by step, frame by frame.",
    icon: Play,
  },
  {
    title: "AI Tutor",
    description:
      "Ask why a loop is infinite or what a pointer actually points to. Explanations are grounded in the exact code you're looking at.",
    icon: Sparkles,
  },
  {
    title: "Algorithm Visualizer",
    description:
      "Sorts, searches, graphs, and recursion trees — rendered live so the 'aha' moment isn't optional.",
    icon: BarChart3,
  },
  {
    title: "Quiz Generator",
    description:
      "Every lesson ends with questions generated from the visualization you just watched. Recall the mechanism, not the slides.",
    icon: ListChecks,
  },
  {
    title: "Track progress",
    description:
      "Streaks, mastery bars, and spaced review show exactly which concepts are solid — and which need another pass.",
    icon: LineChart,
  },
];

export const steps = [
  {
    number: "01",
    title: "Pick a concept",
    description:
      "Choose from loops, recursion, sorting, data structures, and more. No setup, no boilerplate.",
  },
  {
    number: "02",
    title: "Watch it run",
    description:
      "Step through real code with every value drawn on screen. Slow down, speed up, or replay any frame.",
  },
  {
    number: "03",
    title: "Prove you get it",
    description:
      "Answer questions generated from the exact visualization, and get a quiz built from your weak spots.",
  },
];

export const testimonials = [
  {
    quote:
      "I spent three weeks fighting recursion. Watching the call stack unwind frame by frame made it click in a single evening.",
    name: "Maya R.",
    role: "CS undergraduate",
  },
  {
    quote:
      "Our study group runs on Code Visualizer now. The quizzes stick because they're built from the animations we just watched.",
    name: "Daniel O.",
    role: "Software engineer, bootcamp grad",
  },
  {
    quote:
      "The AI tutor explains the why, not just the what. It's like having a TA that never gets tired of the same question.",
    name: "Priya S.",
    role: "Self-taught developer",
  },
];

export const stats = [
  { value: "40k+", label: "active learners" },
  { value: "120+", label: "visualizations" },
  { value: "14", label: "languages" },
] as const;

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Algorithm Visualizer", href: "/#features" },
      { label: "AI Tutor", href: "/#features" },
      { label: "Pricing", href: "/register" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Docs", href: "/docs" },
      { label: "Getting started", href: "/docs#getting-started" },
      { label: "Supported languages", href: "/docs#languages" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Blog", href: "/#features" },
      { label: "Careers", href: "/register" },
    ],
  },
] as const;
