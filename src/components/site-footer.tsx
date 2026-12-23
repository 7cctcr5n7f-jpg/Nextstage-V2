import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div>
          <Link href="/" className="wordmark">NEXT<span>STAGE</span><small>BUSINESS LAUNCH PARTNER</small></Link>
          <p className="footer-intro">Everything your business needs to start, establish and grow. One partner, from the first idea to what comes next.</p>
        </div>
        <div className="footer-col"><strong>Explore</strong><Link href="/what-we-do">What We Do</Link><Link href="/pricing">Packages & Pricing</Link><Link href="/work">Our Work</Link><Link href="/about">About NextStage</Link></div>
        <div className="footer-col"><strong>Services</strong><Link href="/services/business-setup">Business Setup</Link><Link href="/services/brand-identity">Brand Identity</Link><Link href="/services/digital-presence">Digital Presence</Link><Link href="/services/business-systems">Business Systems</Link></div>
        <div className="footer-col"><strong>Get started</strong><Link href="/start">Start Your Business <ArrowUpRight size={12}/></Link><Link href="/contact">Contact</Link><Link href="/services/ai-automation">AI & Automation</Link><Link href="/services/ongoing-support">Ongoing Support</Link><Link href="/services/ecommerce">E-commerce</Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} NextStage. All rights reserved.</span><span>Built for what comes next.</span></div>
    </div>
  </footer>;
}