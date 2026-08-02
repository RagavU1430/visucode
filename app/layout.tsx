import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Code Visualizer — Understand Code. Don't Just Read It.",
    template: "%s — Code Visualizer",
  },
  description:
    "Visualize every line of code with animations, AI explanations, and interactive learning.",
  applicationName: "Code Visualizer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {children}
        <Toaster position="top-right" offset={16} richColors closeButton />
      </body>
    </html>
  );
}
