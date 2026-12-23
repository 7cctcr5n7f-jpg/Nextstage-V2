"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["What We Do", "/what-we-do"],
  ["Packages & Pricing", "/pricing"],
  ["Our Work", "/work"],
  ["About Us", "/about"],
  ["Contact", "/contact"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="wordmark" aria-label="NextStage home">
          NEXT<span>STAGE</span>
          <small>BUSINESS LAUNCH PARTNER</small>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Link href="/start" className="button-primary header-cta">Start Your Business <ArrowUpRight size={15}/></Link>
        <button className="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={23}/> : <Menu size={23}/>}
        </button>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">
        {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link className="button-primary" href="/start" onClick={() => setOpen(false)}>Start Your Business <ArrowUpRight size={15}/></Link>
      </nav>}
    </header>
  );
}