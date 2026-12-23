import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

const projects = [
  { name:"TENROUNDS", type:"Fitness · Digital presence", summary:"A boutique fitness brand with a focused digital experience.", tone:"dark", display:"30 minutes. 10 rounds. All heart." },
  { name:"SAPL", type:"Sport · Digital platform", summary:"A digital platform concept created around the South African padel league.", tone:"blue", display:"A new way to play." },
  { name:"TPT · The Padel Tour", type:"Sport · Digital platform", summary:"A dedicated digital experience for competitive padel events and players.", tone:"light", display:"The next point." },
];

export default function WorkPage() {
  return <><SiteHeader/><main><section className="hero"><div className="container" style={{maxWidth:900}}><Reveal><div className="eyebrow">Our work</div><h1 className="display" style={{margin:"22px 0"}}>Ideas made <span style={{color:"var(--blue)"}}>real.</span></h1><p className="body-large" style={{maxWidth:700}}>A selection of businesses and digital projects that show how strategy, design and technology can come together.</p></Reveal></div></section>
  <section className="section" style={{paddingTop:25}}><div className="container" style={{display:"grid",gap:20}}>{projects.map((p,i)=><Reveal key={p.name} delay={i*.07}><article className="project-card" style={{display:"grid",gridTemplateColumns:"1.1fr .9fr",alignItems:"stretch"}}><div className={"project-visual "+p.tone} style={{minHeight:310}}><div className={"project-ui "+(p.tone==="dark"?"dark-ui":"")}><div className="project-ui-top"><span>{p.name}</span><span>NEXTSTAGE PROJECT</span></div><div className="project-ui-title" style={{maxWidth:350,color:p.tone==="blue"?"var(--blue)":undefined}}>{p.display}</div><div className="project-ui-lines"><i/><i/><i/></div></div></div><div className="project-info" style={{padding:"clamp(24px,4vw,48px)",alignSelf:"center"}}><small>{p.type}</small><h2 style={{fontSize:29,margin:"12px 0"}}>{p.name}</h2><p style={{fontSize:14}}>{p.summary}</p><p style={{fontSize:10,color:"var(--muted)",marginTop:20}}>Project case study and approved visuals to be added.</p></div></article></Reveal>)}</div></section>
  <section className="cta-band"><div className="container"><h2>Your project could be next.</h2><p>Tell us what you're building.</p><Link className="button-primary" href="/start">Start Your Business <ArrowUpRight size={16}/></Link></div></section></main><SiteFooter/></>;
}