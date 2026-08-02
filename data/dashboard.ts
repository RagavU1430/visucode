import type { LucideIcon } from "lucide-react";
import { Binary, Braces, BrainCircuit, ChartNoAxesColumnIncreasing, Code2, FileCode2, GitBranch, LayoutDashboard, LibraryBig, Settings2, Sparkles, UserRound } from "lucide-react";

export type DashboardUser = { name: string; email: string; avatarUrl?: string | null };

export const navigation: { label: string; icon: LucideIcon; href: string; active?: boolean }[] = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard", active: true },
  { label: "Python Workspace", icon: Code2, href: "/workspace" },
  { label: "My Learning", icon: LibraryBig, href: "/docs" },
  { label: "Quiz", icon: BrainCircuit, href: "/docs" },
  { label: "Progress", icon: ChartNoAxesColumnIncreasing, href: "/docs" },
  { label: "Favorites", icon: Sparkles, href: "/docs" },
  { label: "Settings", icon: Settings2, href: "/docs" },
  { label: "Profile", icon: UserRound, href: "/docs" },
];

export const learningSummary = { overall: 68, xp: "2,480", level: 7, streak: 12, hours: 24.5, solved: 36 };

export const continuingLessons = [
  { language: "Python", topic: "Loops & iteration", progress: 75, hue: "bg-amber-50 text-amber-700", icon: Binary, time: "18 min left" },
  { language: "JavaScript", topic: "Array methods", progress: 48, hue: "bg-yellow-50 text-yellow-700", icon: Braces, time: "32 min left" },
  { language: "Algorithms", topic: "Binary search", progress: 32, hue: "bg-indigo-50 text-indigo-700", icon: GitBranch, time: "24 min left" },
];

export const quickActions = [
  { title: "Visualize new code", description: "Step through a program", icon: Code2, href: "/workspace" },
  { title: "Open saved programs", description: "Pick up where you left off", icon: FileCode2, href: "/workspace" },
  { title: "Practice a quiz", description: "Test your understanding", icon: BrainCircuit, href: "/docs" },
  { title: "Browse algorithms", description: "Explore core concepts", icon: GitBranch, href: "/docs" },
];

export const quotes = [
  { text: "The best programmers don't memorize code. They understand systems.", author: "Code Visualizer" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Learning never exhausts the mind.", author: "Leonardo da Vinci" },
];

export const activity = [
  { time: "Yesterday", title: "Visualized Bubble Sort", detail: "Algorithms · 14 minutes" },
  { time: "2 days ago", title: "Completed Arrays Quiz", detail: "Score: 9 / 10" },
  { time: "3 days ago", title: "Started Binary Search", detail: "Algorithms · In progress" },
];

export const topics = [
  { title: "Arrays", difficulty: "Beginner", time: "35 min", icon: Braces },
  { title: "Linked Lists", difficulty: "Intermediate", time: "45 min", icon: GitBranch },
  { title: "Trees", difficulty: "Intermediate", time: "55 min", icon: Binary },
  { title: "Recursion", difficulty: "Advanced", time: "40 min", icon: Code2 },
  { title: "Sorting", difficulty: "Beginner", time: "30 min", icon: ChartNoAxesColumnIncreasing },
];

export const achievements = [
  { title: "First visualization", description: "Created your first code walkthrough.", short: "01" },
  { title: "10 day streak", description: "Learned for ten days in a row.", short: "10" },
  { title: "Quiz master", description: "Scored 90% or higher on five quizzes.", short: "QM" },
  { title: "Problem solver", description: "Completed 25 programming challenges.", short: "25" },
];

export const stats = [
  { label: "Programs visualized", value: 48, suffix: "" },
  { label: "Algorithms learned", value: 14, suffix: "" },
  { label: "Quizzes completed", value: 22, suffix: "" },
  { label: "Hours practiced", value: 24, suffix: "h" },
];

export const calendar = Array.from({ length: 91 }, (_, index) => (index * 7 + index * index) % 9);
