"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Bell, ChevronDown, Flame, LogOut, Menu, Search, X } from "lucide-react";
import { signOutAction } from "@/lib/actions/auth";
import { SiteLogo } from "@/components/layout/site-logo";
import { Button } from "@/components/ui/button";
import { dashboardUserFallback, type DashboardUser } from "@/features/dashboard/components/types";
import { navigation } from "@/data/dashboard";
import { DashboardContent } from "./dashboard-content";

function initials(name: string) { return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase(); }

export function DashboardShell({ user }: { user: DashboardUser }) {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const firstName = user.name.split(" ")[0] || dashboardUserFallback.name;
  const avatar = useMemo(() => initials(user.name), [user.name]);
  return <div className="min-h-screen bg-background">
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[280px] flex-col border-r border-border bg-card px-4 py-6 transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex items-center justify-between px-3"><SiteLogo /><button onClick={() => setOpen(false)} className="rounded-lg p-2 text-muted lg:hidden" aria-label="Close navigation"><X className="size-5" /></button></div>
      <nav className="mt-10 space-y-1" aria-label="Main navigation">{navigation.map(({ label, icon: Icon, href, active }) => <Link key={label} href={href} className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${active ? "bg-primary-soft text-primary" : "text-muted hover:bg-background hover:text-foreground"}`}><Icon className="size-[18px]" />{label}{active && <span className="ml-auto size-1.5 rounded-full bg-primary" />}</Link>)}</nav>
      <div className="mt-auto rounded-2xl border border-border bg-background p-4"><div className="flex items-center gap-2 text-sm font-medium"><Flame className="size-4 text-orange-500" />{12} day learning streak</div><p className="mt-1 text-xs leading-5 text-muted">A little momentum goes a long way.</p></div>
      <form action={signOutAction} className="mt-4"><button type="submit" className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-muted transition-colors hover:bg-red-50 hover:text-red-600"><LogOut className="size-[18px]" />Logout</button></form>
    </aside>
    {open && <button onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-foreground/20 lg:hidden" aria-label="Close navigation overlay" />}
    <div className="lg:pl-[280px]"><header className="sticky top-0 z-20 flex h-20 items-center border-b border-border bg-background/95 px-5 backdrop-blur sm:px-8"><button onClick={() => setOpen(true)} className="mr-3 rounded-lg p-2 text-foreground lg:hidden" aria-label="Open navigation"><Menu className="size-5" /></button><div><p className="text-sm text-muted">{greeting}, <span className="font-semibold text-foreground">{firstName}</span></p><p className="mt-0.5 text-xs text-muted">Here&apos;s your learning space.</p></div><div className="ml-auto flex items-center gap-2 sm:gap-3"><label className="hidden h-10 w-64 items-center gap-2 rounded-xl border border-border bg-card px-3 text-muted md:flex"><Search className="size-4" /><span className="sr-only">Search visualizations</span><input className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted" placeholder="Search your work" /></label><Button variant="ghost" size="icon" aria-label="Notifications"><Bell className="size-[18px]" /></Button><div className="relative"><button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-2 rounded-xl p-1.5 outline-none transition-colors hover:bg-card focus-visible:ring-2 focus-visible:ring-primary/40" aria-expanded={profileOpen} aria-haspopup="menu"><span className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">{avatar}</span><ChevronDown className="hidden size-4 text-muted sm:block" /></button>{profileOpen && <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="absolute right-0 mt-2 w-56 rounded-2xl border border-border bg-card p-2 shadow-panel" role="menu"><div className="border-b border-border px-3 py-2.5"><p className="truncate text-sm font-semibold">{user.name}</p><p className="truncate text-xs text-muted">{user.email}</p></div><Link href="/docs" className="mt-1 block rounded-xl px-3 py-2 text-sm hover:bg-background">View profile</Link><Link href="/docs" className="block rounded-xl px-3 py-2 text-sm hover:bg-background">Settings</Link><form action={signOutAction}><button className="w-full rounded-xl px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50">Logout</button></form></motion.div>}</div></div></header><main className="px-5 py-8 sm:px-8 lg:px-10 lg:py-10"><DashboardContent name={firstName} /></main></div>
  </div>;
}
