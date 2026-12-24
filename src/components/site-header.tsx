"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const links = [
  ["Home", "/"],
  ["What We Do", "/what-we-do"],
  ["How It Works", "/how-it-works"],
  ["Our Work", "/work"],
  ["Pricing", "/pricing"],
  ["About Us", "/about"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="site-header">
    <div className="container header-inner">
      <Link href="/" className="wordmark" aria-label="NextStage home">NEXT<span>STAGE</span><small>BUSINESS LAUNCH PARTNER</small></Link>
      <nav className="nav-links" aria-label="Main navigation">
        {links.map(([label, href]) => <Link key={href} href={href} className={pathname===href || (href==="/what-we-do" && pathname.startsWith("/services/")) ? "active" : ""}>{label}{href==="/what-we-do"&&<ChevronDown size={12}/>}{(pathname===href || (href==="/what-we-do" && pathname.startsWith("/services/"))) && <motion.i layoutId="nav-active" className="nav-active-line" transition={{type:"spring",stiffness:500,damping:38}}/>}</Link>)}
      </nav>
      <div className="header-actions"><span className="header-currency">◎ <b>ZAR</b>⌄</span><Link href="/start" className="button-primary header-cta">Start Your Business <ArrowUpRight size={15}/></Link></div>
      <button className="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={23}/> : <Menu size={23}/>}</button>
    </div>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className={pathname===href?"active":""}>{label}</Link>)}<Link className="button-primary" href="/start" onClick={() => setOpen(false)}>Start Your Business <ArrowUpRight size={15}/></Link></nav>}
  </header>;
}
