"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles, Globe2, Layers3, MonitorSmartphone, Workflow, Palette, Headset, ShoppingBag, Building2, Check } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";
import { PinnedStory } from "@/components/pinned-story";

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
  return <div className="hero-art hero-scene" aria-label="NEXTSTAGE business website displayed across laptop and mobile devices">
    <div className="hero-orbit hero-orbit-one"/><div className="hero-orbit hero-orbit-two"/>
    <span className="hero-orbit-node node-a"/><span className="hero-orbit-node node-b"/><span className="hero-orbit-node node-c"/>
    <div className="hero-device-laptop">
      <div className="hero-device-screen">
        <div className="hero-browser-bar"><span className="browser-dots"><i/><i/><i/></span><span>yourbusiness.co.za</span><span className="browser-secure">● SECURE</span></div>
        <div className="hero-site-screen">
          <div className="hero-site-nav"><b>NEXT<span>STAGE</span></b><small>HOME　 ABOUT　 SERVICES　 CONTACT</small><i>GET STARTED ↗</i></div>
          <div className="hero-site-main"><div><small>YOUR BUSINESS. YOUR NEXT STAGE.</small><strong>Dream.<br/>Build. <em>Grow.</em></strong><p>Your business. Our support.</p><i>Get Started ↗</i></div><div className="hero-site-building"><span/><span/><span/><span/><span/><span/></div></div>
          <div className="hero-site-bottom"><span>01　LAUNCH FASTER</span><span>02　GROW SMARTER</span><span>03　BUILT AROUND YOU</span></div>
        </div>
      </div>
      <div className="hero-laptop-base"/>
    </div>
    <div className="hero-device-phone"><div className="hero-phone-camera"/><div className="hero-phone-site"><b>NEXT<span>STAGE</span></b><small>YOUR BUSINESS</small><strong>Dream.<br/>Build.<br/><em>Grow.</em></strong><i>Get Started ↗</i><div className="phone-building-art"/></div></div>
    <div className="hero-float-card email-float"><span className="float-card-icon">✉</span><span><b>Professional Email</b><small>you@yourbusiness.com</small></span><i>✓</i></div>
    <div className="hero-float-card google-float"><span className="google-mark">G</span><span><b>Google Business</b><small>✓ Verified · Map listing</small></span></div>
    <div className="hero-float-card growth-float"><span><b>Your Growth</b><small>More visibility. More opportunity.</small></span><strong>↗</strong><div className="growth-bars"><i/><i/><i/><i/><i/></div></div>
  </div>;
}

export default function HomePage() {
  return <>
    <SiteHeader/>
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <Reveal><div className="eyebrow hero-kicker"><i/> YOUR GROWTH PARTNER</div></Reveal>
            <Reveal delay={.08}><h1 className="display" style={{margin:"22px 0 0"}}>Your business<br/>starts <span style={{color:"var(--blue)"}}>here.</span></h1></Reveal>
            <Reveal delay={.16}><p className="body-large">Everything your business needs to get started, established and growing. One partner to bring it all together.</p></Reveal>
            <Reveal delay={.24}><div className="hero-actions"><Link className="button-primary" href="/start">Start Your Business <ArrowUpRight size={16}/></Link><Link className="button-secondary" href="/what-we-do">Explore What We Do <ArrowRight size={15}/></Link></div></Reveal>
            
          </div>
          <Reveal delay={.18}><ProductVisual/></Reveal>
        </div>
      </section>

      <div className="trust-strip"><div className="container trust-inner"><span>One connected partner</span><span>From idea to growth</span><span>Built around your business</span><span>Ready for what's next</span></div></div>

      <PinnedStory/>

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
        <div className="portfolio-grid portfolio-real">
          <Reveal><a className="project-card real-project tenrounds-project" href="https://tenrounds.co.za/" target="_blank" rel="noreferrer"><div className="real-project-browser"><div className="portfolio-browser-bar"><span>● ● ●</span><b>tenrounds.co.za</b><span>LIVE SITE ↗</span></div><img src="https://image.thum.io/get/width/1400/crop/900/noanimate/https://tenrounds.co.za/" alt="Live TENROUNDS website homepage preview" loading="lazy"/></div><div className="project-info"><small>Fitness · Brand · Digital experience</small><h3>TENROUNDS</h3><p>A complete digital experience for a coach-supported 30-minute HIIT studio in Pretoria East.</p></div></a></Reveal>
          <div className="real-project-stack">
            <Reveal delay={.1}><a className="project-card real-project sapl-project" href="https://www.southafricapadelleague.co.za/" target="_blank" rel="noreferrer"><div className="real-project-browser"><div className="portfolio-browser-bar"><span>● ● ●</span><b>southafricapadelleague.co.za</b><span>LIVE SITE ↗</span></div><img src="https://image.thum.io/get/width/1200/crop/680/noanimate/https://www.southafricapadelleague.co.za/" alt="Live South African Padel League website homepage preview" loading="lazy"/></div><div className="project-info"><small>Sport · Digital platform</small><h3>South African Padel League</h3><p>A team-based league platform with fixtures, rankings, clubs and competition.</p></div></a></Reveal>
            <Reveal delay={.16}><a className="project-card real-project tpt-project" href="https://www.southafricapadelleague.co.za/" target="_blank" rel="noreferrer"><div className="real-project-browser tpt-preview"><div className="portfolio-browser-bar"><span>● ● ●</span><b>TPT · THE PADEL TOUR</b><span>CASE STUDY</span></div><img src="https://image.thum.io/get/width/1200/crop/680/noanimate/https://www.thepadeltour.co.za/" alt="Live TPT The Padel Tour website homepage preview" loading="lazy"/></div><div className="project-info"><small>Sport · Digital experience</small><h3>TPT · The Padel Tour</h3><p>A dedicated padel competition experience built around players, events and the wider padel community.</p></div></a></Reveal>
          </div>
        </div>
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
