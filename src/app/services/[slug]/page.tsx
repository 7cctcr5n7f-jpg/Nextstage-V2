import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

const contentBySlug = {
  "business-setup": {
    title:"Business Setup", headline:"Every great business starts somewhere.", intro:"Get clarity on the steps, requirements and specialist support involved in establishing your business.",
    introTitle:"A clearer path from idea to established business.", introCopy:"Starting a business can involve registration, local requirements, documentation and decisions about what comes next. NextStage helps coordinate the journey and connect you with qualified local specialists where required.",
    components:["Business discovery and setup planning","Company registration coordination","Country-specific requirements checklist","Document and administration guidance","Domain, email and digital launch planning"],
    packages:[["Business Starter","Discovery, requirements overview and a practical setup roadmap."],["Business Launch","Starter guidance plus registration coordination and an administration checklist."],["Business Complete","Launch coordination with brand essentials and a Digital Presence START pathway."]],
    note:"Legal, tax, accounting and other regulated services are delivered by appropriately qualified local specialists where available. Country availability and third-party fees are confirmed before engagement."
  },
  "brand-identity": {
    title:"Brand Identity", headline:"Make your business unmistakable.", intro:"Build a recognisable identity with a clear point of view, a considered visual system and practical brand assets.",
    introTitle:"More than a logo. A brand with direction.", introCopy:"A strong identity helps your business show up consistently. We bring strategy, creative direction and design together to create a visual foundation you can use with confidence.",
    components:["Brand discovery and strategy","Brand naming and direction","Logo and visual identity","Colour, typography and graphic elements","Brand guidelines and applications"],
    packages:[["Essential","A focused logo direction, core visual identity, revisions and a basic brand sheet."],["Professional","A fuller identity system with logo variations, graphic elements, guidelines and selected business applications."],["Signature","Deeper brand strategy, expanded identity, extended guidelines and a broader creative rollout direction."]],
    note:"Final artwork ownership transfers after agreed payment. Third-party fonts, stock assets and other licensed materials remain subject to their licence terms. Trademark clearance is not included."
  },
  "digital-presence": {
    title:"Digital Presence", headline:"Your business deserves to be seen.", intro:"Create a professional online home with the website, domain, email and digital foundations your business needs.",
    introTitle:"A digital foundation built around your business.", introCopy:"From a clear first website to a more advanced online experience, we bring your essential digital touchpoints together and help your business show up professionally.",
    components:["Website design and development","Domain registration and digital identity","Professional business email","Google Business Profile setup assistance where eligible","WhatsApp Business setup assistance","SEO foundations and mobile optimisation"],
    packages:[["START","A responsive website of up to five pages with contact forms, domain connection and basic SEO foundations."],["LAUNCH","A more extensive website of up to seven pages with tailored layouts, service pages, advanced forms and local presence setup assistance."],["GROW","A larger website of up to twelve standard pages with agreed booking, service payment, CRM and integration capabilities."]],
    note:"The R999/month core subscription includes a website of up to five pages, hosting, maintenance, domain allowance, three Afrihost-hosted email mailboxes and basic setup assistance. Analytics and Search Console setup are optional. New features and work outside the agreed scope are quoted separately."
  },
  "business-systems": {
    title:"Business Systems", headline:"Make your business work smarter.", intro:"Connect the tools and processes that help you manage customers, bookings, payments and everyday work.",
    introTitle:"Better-connected tools. Less friction.", introCopy:"The right systems can reduce manual administration and make the customer experience more consistent. We help select, configure and connect platforms around how your business works.",
    components:["CRM and customer management","Bookings and appointments","Payments and invoicing workflows","Process and task management","Software selection and integrations","Reporting and dashboards"],
    packages:[["Essential","One core platform, initial configuration, users, a basic workflow and handover guidance."],["Professional","Multiple platforms, agreed workflows, integrations, notifications and practical reporting."],["Advanced","More complex architecture, advanced workflows, reporting, access planning and custom integration assessment."]],
    note:"Platform subscriptions and usage fees are separate unless explicitly included in a proposal. Custom software and substantial development are scoped separately. Customers own their platform accounts."
  },
  "ai-automation": {
    title:"AI & Automation", headline:"Less manual work. More meaningful progress.", intro:"Use practical AI assistants and automation to reduce repetitive work and improve customer experiences.",
    introTitle:"Put useful technology to work.", introCopy:"AI should solve a real business problem, not add another complicated tool. We identify practical opportunities, design the workflow and build with clear oversight and defined usage.",
    components:["AI assistants and business knowledge","Workflow automation","AI-supported customer communication","Intelligent integrations","Document and information workflows","Custom AI applications"],
    packages:[["Essential","One simple assistant or automation, basic knowledge setup, testing and defined usage."],["Professional","Multiple agreed workflows, selected integrations, follow-ups, knowledge setup and optimisation."],["Advanced","Advanced assistant architecture, custom workflows, document processing, monitoring and reporting."]],
    note:"External AI platform subscriptions and API usage are disclosed separately or included only within explicit agreed allowances. Human oversight, privacy and access controls are considered as part of delivery."
  },
  "ongoing-support": {
    title:"Ongoing Support", headline:"We're here beyond the launch.", intro:"Keep your digital presence and business systems supported, maintained and moving forward.",
    introTitle:"A partner after launch day.", introCopy:"Your business changes. Your website and systems should be able to keep up. NextStage provides defined support and maintenance, with clear boundaries around included work and separately scoped improvements.",
    components:["Website maintenance and technical care","Hosting and infrastructure coordination","Domain and business email assistance","Business system support","Integration and automation checks","Technical guidance and improvement planning"],
    packages:[["Care Essential","Routine technical maintenance, backup monitoring, basic troubleshooting and minor wording corrections."],["Care Plus","Essential care plus priority support, up to two minor page content changes per month and monthly health checks."],["Care Pro","Plus care with a larger agreed content allowance, expanded technical support and quarterly reviews."]],
    note:"Support operates during agreed business hours. Response targets are acknowledgement and triage targets, not guaranteed resolution times. New features, new pages, redesigns and substantial development are quoted separately."
  },
  "ecommerce": {
    title:"E-commerce", headline:"Turn your products into business.", intro:"Create an online store with the right product, payment, delivery and customer experience foundations.",
    introTitle:"A store designed to make selling simpler.", introCopy:"From product presentation to checkout and fulfilment, we bring the moving parts of online selling together in a store designed around your customers and operations.",
    components:["Online store design and development","Products, categories and inventory","Payment gateway and checkout setup","Shipping and fulfilment integrations","Order and customer management","Commerce analytics and integrations"],
    packages:[["START","A responsive store with an agreed product allowance, categories, checkout, one suitable payment gateway and basic shipping setup."],["LAUNCH","A larger catalogue, advanced product options, search and filters, supported payment and courier integrations and customer workflows."],["GROW","Advanced store experiences, inventory and accounting integrations, custom fulfilment workflows and expanded commerce reporting."]],
    note:"Payment gateway availability, eligibility, settlement and supported currencies vary by country. Merchant accounts belong to the customer. Product entry, photography, copywriting, fulfilment and platform fees are scoped and disclosed separately."
  }
} as const;

type ServiceSlug = keyof typeof contentBySlug;
const slugs = Object.keys(contentBySlug) as ServiceSlug[];

export function generateStaticParams() {
  return slugs.map(slug => ({ slug }));
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!Object.prototype.hasOwnProperty.call(contentBySlug, slug)) notFound();
  const data = contentBySlug[slug as ServiceSlug];
  return <><SiteHeader/><main>
    <section className="hero service-hero"><div className="container" style={{maxWidth:960}}><Reveal><div className="eyebrow">NEXTSTAGE SERVICES / {data.title.toUpperCase()}</div><h1 className="display" style={{margin:"22px 0"}}>{data.headline}</h1><p className="body-large" style={{maxWidth:730}}>{data.intro}</p><div className="hero-actions" style={{marginTop:30}}><Link className="button-primary" href="/start">Discuss this service <ArrowUpRight size={16}/></Link><Link className="button-secondary" href="/what-we-do">All services <ArrowRight size={15}/></Link></div></Reveal></div></section>
    <section className="section problem"><div className="container global"><Reveal><div className="eyebrow">A connected approach</div><h2 className="section-title" style={{margin:"18px 0"}}>{data.introTitle}</h2><p className="body-large">{data.introCopy}</p></Reveal><Reveal delay={.1}><div className="journey-card" style={{background:"white"}}><div className="eyebrow">What we can help with</div><div style={{display:"grid",gap:17,marginTop:24}}>{data.components.map(item=><div key={item} style={{display:"flex",gap:11,alignItems:"start",fontSize:13}}><CheckCircle2 size={17} color="var(--blue)" style={{flexShrink:0}}/>{item}</div>)}</div></div></Reveal></div></section>
    <section className="section"><div className="container"><Reveal><div className="eyebrow">Ways to work together</div><h2 className="section-title" style={{margin:"18px 0 0",maxWidth:700}}>A level of support for your next step.</h2></Reveal><div className="journey-grid">{data.packages.map(([name,copy],i)=><Reveal key={name} delay={i*.07}><div className="journey-card"><b>0{i+1}</b><h3>{name}</h3><p>{copy}</p></div></Reveal>)}</div><p style={{fontSize:11,color:"var(--muted)",lineHeight:1.7,marginTop:22}}>{data.note}</p></div></section>
    <section className="cta-band"><div className="container"><h2>Let's make your next stage happen.</h2><p>Tell us what you need and we'll help shape the right approach.</p><Link className="button-primary" href="/start">Start Your Business <ArrowUpRight size={16}/></Link></div></section>
  </main><SiteFooter/></>;
}