"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  ["About Us", "/about"], ["Services", "/services"], ["Industries", "/industries"],
  ["Portfolio", "/portfolio"], ["Products", "/products"], ["Insights", "/insights"],
  ["Careers", "/careers"], ["Contact", "/contact"]
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050d19]/90 backdrop-blur-xl">
      <div className="container flex h-[76px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Gondal Digital Agency home">
          <span className="flex h-9 w-9 items-center justify-center border border-[#c9a45c]/70 text-sm font-bold text-[#e7c98c]">G</span>
          <span className="leading-tight"><strong className="block text-[13px] tracking-[.12em]">GONDAL</strong><span className="text-[9px] tracking-[.27em] text-[#c9a45c]">DIGITAL AGENCY</span></span>
        </Link>
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
          {links.map(([label, href]) => <Link className="nav-link" key={href} href={href}>{label}</Link>)}
        </nav>
        <Link href="/contact" className="btn btn-primary hidden md:inline-flex">Let&apos;s Talk <ArrowUpRight size={15}/></Link>
        <button className="text-white md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
      {open && <nav className="container grid gap-4 border-t border-white/10 py-6 md:hidden">
        {links.map(([label, href]) => <Link onClick={() => setOpen(false)} className="nav-link text-sm" key={href} href={href}>{label}</Link>)}
        <Link onClick={() => setOpen(false)} className="btn btn-primary w-fit" href="/contact">Let&apos;s Talk</Link>
      </nav>}
    </header>
  );
}
