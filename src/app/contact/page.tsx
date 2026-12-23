import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle, BriefcaseBusiness } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

export default function ContactPage() {
  return <><SiteHeader/><main><section className="hero"><div className="container" style={{maxWidth:900}}><Reveal><div className="eyebrow">Contact NextStage</div><h1 className="display" style={{margin:"22px 0"}}>Let's talk about <span style={{color:"var(--blue)"}}>what's next.</span></h1><p className="body-large" style={{maxWidth:690}}>Whether you're starting a business, exploring a project or simply have a question, we'll help you find the right next step.</p></Reveal></div></section>
  <section className="section" style={{paddingTop:25}}><div className="container" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:15}}>
    {[{icon:BriefcaseBusiness,title:"Start your business",copy:"Explore the website subscription and build a starting point around your needs.",href:"/start",cta:"Build your subscription"},{icon:Mail,title:"Custom project",copy:"Have a specific project or need a tailored solution? Tell us what you're looking to achieve.",href:"mailto:hello@nextstage.co.za?subject=NextStage%20project%20enquiry",cta:"Email about a project"},{icon:MessageCircle,title:"General enquiry",copy:"Questions about NextStage, our services or how we work? Get in touch.",href:"mailto:hello@nextstage.co.za?subject=NextStage%20general%20enquiry",cta:"Send an enquiry"}].map((c,i)=>{const Icon=c.icon;return <Reveal key={c.title} delay={i*.07}><div className="journey-card" style={{minHeight:260}}><div className="service-icon"><Icon size={19}/></div><h3 style={{marginTop:24}}>{c.title}</h3><p>{c.copy}</p><Link className="service-arrow" href={c.href}>{c.cta} <ArrowUpRight size={14} style={{verticalAlign:"middle"}}/></Link></div></Reveal>})}
  </div></section></main><SiteFooter/></>;
}