"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Moon, PanelLeft, X } from "lucide-react";
import { nav } from "./nav";
import { Logo } from "./Logo";
export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false);
  const current = nav.find(n => path === `/dashboard${n.slug && "/" + n.slug}`);
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.theme = dark ? "dark" : "light"; } catch {}
  }
  return (<div className="flex min-h-screen">
    {open && <button aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 z-10 bg-black/40 md:hidden" />}
    <aside className={`${open ? "block" : "hidden"} fixed inset-y-0 z-20 w-64 overflow-y-auto border-r border-line bg-card p-3 md:static md:block ${small ? "md:w-16" : ""}`}>
      <div className="mb-4 flex h-9 items-center justify-between px-2"><span className={small ? "md:hidden" : ""}><Logo /></span>
        <button aria-label="Close menu" onClick={() => setOpen(false)} className="md:hidden"><X size={20} /></button>
        <button aria-label="Collapse sidebar" onClick={() => setSmall(!small)} className="hidden md:block"><PanelLeft size={20} /></button></div>
      <nav>{nav.map(({ slug, label, icon: Icon }) => <Link key={label} href={slug ? `/dashboard/${slug}` : "/dashboard"} title={label} onClick={() => setOpen(false)} aria-current={current?.slug === slug ? "page" : undefined}
        className={`flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm ${current?.slug === slug ? "bg-brand/10 font-semibold text-brand" : "text-muted hover:bg-bg"}`}><Icon size={18} className="shrink-0" /><span className={small ? "md:sr-only" : ""}>{label}</span></Link>)}</nav>
    </aside>
    <div className="min-w-0 flex-1">
      <header className="flex items-center gap-3 border-b border-line bg-card px-5 py-3">
        <button aria-label="Open menu" onClick={() => setOpen(true)} className="md:hidden"><Menu /></button>
        <h1 className="flex-1 text-lg font-semibold">{current?.label}</h1>
        <button aria-label="Toggle dark mode" onClick={toggleTheme}><Moon size={20} /></button>
      </header>
      <main className="p-5">{children}</main>
    </div></div>);
}
