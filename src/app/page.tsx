"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles, Globe2, Layers3, MonitorSmartphone, Workflow, Palette, Headset, ShoppingBag, Building2, Check } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

const services = [
  { icon: Building2, title: "Business Setup", copy: "A clearer path from business idea to business-ready.", href: "/services/business-setup" },
  { icon: Palette, title: "Brand Identity", copy: "Create a brand people recognise, remember and trust.", href: "/services/brand-identity" },
  { icon: MonitorSmartphone, title: "Digital Presence", copy: "Bring your business online with a presence built to grow.", href: "/services/digital-presence" },
  { icon: Layers3, title: "Business Systems", copy: "Connect the tools and processes that keep business moving.", href: "/services/business-systems" },
  { icon: Sparkles, title: "AI & Automation", copy: "Make everyday work simpler, faster and more intelligent.", href: "/services/ai-automation" },
  { icon: Headset, title: "Ongoing Support", copy: "A partner to help keep everything working after launch.", href: "/services/ongoing-support" },
  { icon: ShoppingBag, title: "E-commerce", copy: "Build an online store that makes selling feel seamless.", href: "/services/ecommerce" },
];

const journey = [
  { stage: "01 / START", title: "Get online.", copy: "Give your business the essentials: a professional website, domain, business email and a clear digital foundation." },
  { stage: "02 / LAUNCH", title: "Build your presence.", copy: "Bring your brand, customer experience and business tools together in one considered launch." },
  { stage: "03 / GROW", title: "Build for what's next.", copy: "Add smarter systems, e-commerce, automation and ongoing support as your business evolves." },
];

const steps = [
  ["01", "Discover", "We understand your business, goals and what you need next."],
  ["02", "Plan", "We shape the right combination of services and a clear way forward."],
  ["03", "Build", "We bring the pieces together with care, clarity and attention to detail."],
  ["04", "Launch", "We review, refine and help you take your next step with confidence."],
  ["05", "Support", "We're here to help your business keep moving beyond launch."],
];

function ProductVisual() {
  return <div className="hero-art hero-scene" aria-label="A premium business website displayed on a laptop, with connected business tools">
    <div className="art-glow"/>
    <div className="device-stage">
      <div className="laptop">
        <div className="laptop-screen">
          <div className="website-preview">
            <div className="preview-nav"><b>NEXT<span>STAGE</span></b><small>WHAT WE DO　 ABOUT　 CONTACT</small><i>LET'S TALK ↗</i></div>
            <div className="preview-hero"><div className="preview-kicker">YOUR BUSINESS. YOUR NEXT STAGE.</div><div className="preview-heading">Make room<br/>for <em>what's next.</em></div><div className="preview-copy">A clearer way to build, launch and grow.</div><div className="preview-button">Explore what's possible　↗</div></div>
            <div className="preview-foot"><span>STRATEGY</span><span>DESIGN</span><span>TECHNOLOGY</span></div>
          </div>
        </div>
        <div className="laptop-base"><span/></div>
      </div>
      <div className="phone"><div className="phone-island"/><div className="phone-brand">NEXT<span>STAGE</span></div><div className="phone-kicker">YOUR BUSINESS STARTS HERE</div><div className="phone-heading">Build your<br/><em>next stage.</em></div><div className="phone-lines"><i/><i/><i/></div><div className="phone-cta">Get started ↗</div></div>
      <div className="tool-float email-float"><div className="tool-icon mail-icon">✉</div><div><b>Business email</b><small>Professional from day one</small></div><span className="tool-check">✓</span></div>
      <div className="tool-float crm-float"><div className="tool-icon crm-icon">◎</div><div><b>Customer systems</b><small>Everything in sync</small></div><span className="tool-check">✓</span></div>
      <div className="tool-float google-float"><div className="google-mark">G</div><div><b>Google Business</b><small>Ready to be discovered</small></div></div>
    </div>
  </div>;
}

export default function HomePage() {
  return <>
    <SiteHeader/>
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <Reveal><div className="eyebrow">A better way to build a business</div></Reveal>
            <Reveal delay={.08}><h1 className="display" style={{margin:"22px 0 0"}}>Your business<br/>starts <span style={{color:"var(--blue)"}}>here.</span></h1></Reveal>
            <Reveal delay={.16}><p className="body-large">Everything you need to start, establish and grow your business. From business setup and branding to websites, business systems and AI automation, we bring it all together under one partner.</p></Reveal>
            <Reveal delay={.24}><div className="hero-actions"><Link className="button-primary" href="/start">Start Your Business <ArrowUpRight size={16}/></Link><Link className="button-secondary" href="/what-we-do">Explore What We Do <ArrowRight size={15}/></Link></div></Reveal>
            <div className="hero-note">A BUSINESS LAUNCH PARTNER FOR WHAT COMES NEXT</div>
          </div>
          <Reveal delay={.18}><ProductVisual/></Reveal>
        </div>
      </section>

      <div className="trust-strip"><div className="container trust-inner"><span>One connected partner</span><span>From idea to growth</span><span>Built around your business</span><span>Ready for what's next</span></div></div>

      <section className="section problem">
        <div className="container problem-grid">
          <Reveal className="problem-copy"><div className="eyebrow">A simpler way forward</div><h2 className="section-title" style={{margin:"18px 0 20px"}}>Starting a business shouldn't feel like starting ten different projects.</h2><p className="body-large">Different suppliers. Disconnected tools. Endless decisions. Building a business is already a big enough job. Getting the essentials in place should feel simpler.</p></Reveal>
          <Reveal delay={.12}><div className="problem-tiles"><div className="problem-tile"><span>01</span><strong>Too many people to coordinate</strong></div><div className="problem-tile"><span>02</span><strong>Tools that don't work together</strong></div><div className="problem-tile"><span>03</span><strong>No clear place to start</strong></div><div className="problem-tile"><span>04</span><strong>Support that stops at launch</strong></div></div></Reveal>
        </div>
      </section>

      <section className="solution-band"><div className="container"><Reveal><div className="eyebrow">Meet your business launch partner</div><h2>Everything your business needs.<br/><span>One partner.</span></h2></Reveal></div></section>

      <section className="section"><div className="container">
        <Reveal><div className="eyebrow">Your next stage</div><h2 className="section-title" style={{maxWidth:650,margin:"18px 0 0"}}>Start with what you need. Grow into what comes next.</h2></Reveal>
        <div className="journey-grid">{journey.map((item,i)=><Reveal key={item.stage} delay={i*.08}><div className="journey-card"><b>{item.stage}</b><h3>{item.title}</h3><p>{item.copy}</p></div></Reveal>)}</div>
      </div></section>

      <section className="section" id="services"><div className="container">
        <Reveal><div className="services-head"><div><div className="eyebrow">What we bring together</div><h2 className="section-title" style={{margin:"18px 0 0"}}>The essentials.<br/>All connected.</h2></div><p className="body-large">Choose the support you need today. Add more as your business takes its next step.</p></div></Reveal>
        <div className="service-grid">{services.map((service,i)=>{const Icon=service.icon;return <Reveal key={service.title} delay={(i%3)*.07}><Link className="service-card" href={service.href}><div className="service-icon"><Icon size={19}/></div><h3>{service.title}</h3><p>{service.copy}</p><span className="service-arrow">Explore service <ArrowUpRight size={14} style={{verticalAlign:"middle"}}/></span></Link></Reveal>})}</div>
        <div style={{marginTop:30}}><Link className="button-secondary" href="/what-we-do">Explore all services <ArrowRight size={15}/></Link></div>
      </div></section>

      <section className="section portfolio"><div className="container">
        <Reveal><div className="portfolio-head"><div><div className="eyebrow">Selected work</div><h2 className="section-title" style={{margin:"18px 0 0"}}>Good ideas deserve<br/>great execution.</h2></div><Link className="button-secondary" href="/work">Explore our work <ArrowRight size={15}/></Link></div></Reveal>
        <div className="portfolio-grid">
          <Reveal><article className="project-card"><div className="project-visual dark"><div className="project-ui dark-ui"><div className="project-ui-top"><span>TENROUNDS</span><span>TRAIN · MOVE · GROW</span></div><div className="project-ui-title">30 minutes.<br/>10 rounds.<br/><span style={{color:"#6f94ff"}}>All heart.</span></div><div className="project-ui-lines"><i/><i/><i/></div></div></div><div className="project-info"><small>Fitness · Digital presence</small><h3>TENROUNDS</h3><p>A boutique fitness brand with a focused digital experience.</p></div></article></Reveal>
          <div style={{display:"grid",gap:16}}><Reveal delay={.1}><article className="project-card"><div className="project-visual blue"><div className="project-ui"><div className="project-ui-top"><span>SAPL</span><span>PADEL LEAGUE</span></div><div className="project-ui-title" style={{color:"var(--blue)"}}>Play your<br/>next match.</div><div className="project-ui-lines"><i/><i/><i/></div></div></div><div className="project-info"><small>Sport · Digital platform</small><h3>SAPL</h3><p>A platform concept built around the padel community.</p></div></article></Reveal><Reveal delay={.16}><article className="project-card"><div className="project-visual light"><div className="project-ui"><div className="project-ui-top"><span>TPT</span><span>THE PADEL TOUR</span></div><div className="project-ui-title">The next<br/><span style={{color:"var(--blue)"}}>point.</span></div><div className="project-ui-lines"><i/><i/><i/></div></div></div><div className="project-info"><small>Sport · Digital platform</small><h3>TPT · The Padel Tour</h3><p>A dedicated digital experience for competitive padel.</p></div></article></Reveal></div>
        </div>
        <p style={{fontSize:10,color:"var(--muted)",marginTop:14}}>Project visuals shown here are conceptual placeholders. Approved project screenshots and descriptions will replace them before publication.</p>
      </div></section>

      <section className="section"><div className="container how-grid">
        <Reveal><div className="eyebrow">A clear way forward</div><h2 className="section-title" style={{margin:"18px 0 18px"}}>From first conversation to what's next.</h2><p className="body-large">A considered process that keeps the moving parts connected and the next step clear.</p></Reveal>
        <div className="steps">{steps.map(([num,title,copy],i)=><Reveal key={num} delay={i*.06}><div className="step"><span className="step-num">{num}</span><div><h3>{title}</h3><p>{copy}</p></div></div></Reveal>)}</div>
      </div></section>

      <section className="section why"><div className="container">
        <Reveal><div className="eyebrow">Why NextStage</div><h2 className="section-title" style={{maxWidth:680,margin:"18px 0 0"}}>A business partner that thinks beyond the launch.</h2></Reveal>
        <div className="why-grid">{[["01","Everything connected","Bring essential services and systems together through one partner."],["02","One point of contact","Spend less time coordinating suppliers and more time building."],["03","Guided from the beginning","Know what you need, what comes next and how to get there."],["04","Beyond launch","Keep improving with support as your business changes and grows."]].map(([num,title,copy],i)=><Reveal key={num} delay={i*.06}><div className="why-item"><span>{num}</span><h3>{title}</h3><p>{copy}</p></div></Reveal>)}</div>
      </div></section>

      <section className="section"><div className="container global">
        <Reveal><div className="eyebrow">Built without borders</div><h2 className="section-title" style={{margin:"18px 0 18px"}}>Your business ambitions shouldn't stop at borders.</h2><p className="body-large">A remote-first partner with an international outlook, bringing together the right services and local expertise for the market you're building in.</p><Link className="button-secondary" style={{marginTop:26}} href="/about">Discover NextStage <ArrowRight size={15}/></Link></Reveal>
        <Reveal delay={.12}><div className="global-art"><div className="globe"><div className="globe-line"/></div></div></Reveal>
      </div></section>

      <section className="cta-band"><div className="container"><Reveal><div className="eyebrow" style={{color:"#dce6ff"}}>Your next stage starts here</div><h2>Ready to make your business happen?</h2><p>Start with a conversation. We'll help you work out what comes next.</p><Link className="button-primary" href="/start">Start Your Business <ArrowUpRight size={16}/></Link></Reveal></div></section>
    </main>
    <SiteFooter/>
  </>;
}
