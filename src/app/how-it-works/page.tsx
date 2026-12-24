import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Layers3, Wrench, Rocket, Headset } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

const steps = [
  { n:"01", title:"Discover", copy:"We start with a conversation about your business, where you are today and what you want to achieve.", icon:Compass },
  { n:"02", title:"Shape the plan", copy:"We identify the right services, priorities and practical next steps. No unnecessary extras.", icon:Layers3 },
  { n:"03", title:"Bring it together", copy:"We coordinate the right specialists and technology to build the foundations your business needs.", icon:Wrench },
  { n:"04", title:"Launch with confidence", copy:"We review the work together, make the agreed refinements and help you take the next step.", icon:Rocket },
  { n:"05", title:"Keep moving", copy:"As your business grows, you can return to NextStage for additional services and ongoing support.", icon:Headset },
];

export default function HowItWorksPage() {
  return <><SiteHeader/><main>
    <section className="hero"><div className="container" style={{maxWidth:1050}}><Reveal><div className="eyebrow">How it works</div><h1 className="display" style={{margin:"22px 0"}}>One clear path.<br/><span style={{color:"var(--blue)"}}>Your next stage.</span></h1><p className="body-large" style={{maxWidth:690}}>Starting or growing a business comes with enough moving parts. We make the journey simpler, bringing the right services and expertise together around what you need.</p><div className="hero-actions" style={{marginTop:30}}><Link className="button-primary" href="/start">Start a conversation <ArrowUpRight size={16}/></Link><Link className="button-secondary" href="/what-we-do">Explore services <ArrowRight size={15}/></Link></div></Reveal></div></section>
    <section className="section"><div className="container"><Reveal><div className="eyebrow">The NextStage journey</div><h2 className="section-title" style={{maxWidth:720,margin:"18px 0 0"}}>From first idea to what's next.</h2></Reveal><div className="how-journey-list">{steps.map((step,i)=>{const Icon=step.icon;return <Reveal key={step.n} delay={i*.07}><article className="how-journey-item"><div className="how-journey-index">{step.n}</div><div className="how-journey-icon"><Icon size={24}/></div><div><h2>{step.title}</h2><p>{step.copy}</p></div><span className="how-journey-arrow">↗</span></article></Reveal>})}</div></div></section>
    <section className="cta-band"><div className="container"><Reveal><h2>It starts with a conversation.</h2><p>Tell us about your business. We'll help you work out what comes next.</p><Link className="button-primary" href="/start">Start Your Business <ArrowUpRight size={16}/></Link></Reveal></div></section>
  </main><SiteFooter/></>;
}
