"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Plus, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

const addons = [
  { id:"ecommerce", title:"E-commerce", desc:"Add an online store to sell products or services." },
  { id:"systems", title:"Business Systems", desc:"Set up customer management, bookings, payments or workflows." },
  { id:"ai", title:"AI & Automation", desc:"Explore practical assistants and workflow automation." },
  { id:"creative", title:"Brand & Creative", desc:"Create or develop your brand identity and creative assets." },
  { id:"care", title:"Care Plus / Pro", desc:"Upgrade your ongoing website care and support." },
];

export default function StartPage() {
  const [country,setCountry] = useState("South Africa");
  const [selected,setSelected] = useState<string[]>([]);
  const [care,setCare] = useState("Essential");
  const [name,setName] = useState("");
  const [business,setBusiness] = useState("");
  const [email,setEmail] = useState("");
  const [phone,setPhone] = useState("");
  const [stage,setStage] = useState(0);
  const [sent,setSent] = useState(false);
  const toggle=(id:string)=>setSelected(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);
  const submit=(e:React.FormEvent)=>{e.preventDefault();setSent(true);};
  return <><SiteHeader/><main><section className="hero"><div className="container" style={{maxWidth:900}}><Reveal><div className="eyebrow">Start your business</div><h1 className="display" style={{margin:"22px 0"}}>Your next stage starts <span style={{color:"var(--blue)"}}>here.</span></h1><p className="body-large" style={{maxWidth:690}}>Start with a website subscription, then choose the additional services you'd like us to discuss with you.</p></Reveal></div></section>
  <section className="section" style={{paddingTop:15}}><div className="container" style={{maxWidth:900}}>
    {sent?<div className="journey-card" style={{textAlign:"center",padding:48}}><div className="service-icon" style={{margin:"0 auto"}}><Check/></div><h2 style={{fontSize:32,margin:"22px 0 12px"}}>Your request preview is ready.</h2><p className="body-large" style={{fontSize:14}}>This is a preview only. Nothing has been submitted, no personal details have been transmitted and no payment has been taken. The secure enquiry and owner approval workflow will be connected before this configurator is used with customers.</p><Link className="button-secondary" href="/" style={{marginTop:20}}>Return home</Link></div>:<form onSubmit={submit} style={{border:"1px solid var(--line)",borderRadius:22,padding:"clamp(22px,4vw,42px)",boxShadow:"0 18px 55px rgba(25,48,100,.05)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:20,flexWrap:"wrap"}}><div><div className="eyebrow">YOUR NEXT STAGE · STEP {stage+1} OF 3</div><h2 style={{fontSize:27,margin:"10px 0"}}>{stage===0?"Choose your foundation":stage===1?"Add what you need":"Your business details"}</h2></div><div style={{fontSize:11,color:"var(--muted)"}}>R0 upfront</div></div>
      <div style={{display:"flex",gap:5,margin:"20px 0 32px"}}>{[0,1,2].map(x=><div key={x} style={{height:4,flex:1,borderRadius:5,background:x<=stage?"var(--blue)":"#e8ebf0"}}/>)}</div>
      {stage===0&&<div>
        <div style={{background:"var(--surface)",borderRadius:16,padding:24,marginBottom:22}}><div className="eyebrow">REQUIRED · WEBSITE SUBSCRIPTION</div><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:15,flexWrap:"wrap",marginTop:12}}><div><h3 style={{fontSize:22,margin:"0 0 5px"}}>Your business, online.</h3><p style={{fontSize:12,color:"var(--muted)",margin:0}}>Up to 5 pages, domain, 3 email mailboxes, hosting, maintenance and Care Essential.</p></div><strong style={{fontSize:23}}>R999<span style={{fontSize:11,color:"var(--muted)"}}>/mo</span></strong></div><div style={{display:"flex",gap:8,alignItems:"center",marginTop:18,fontSize:11,color:"var(--muted)"}}><ShieldCheck size={15} color="var(--blue)"/> No upfront setup fee</div></div>
        <label style={{fontSize:12,fontWeight:650}}>Where will your business operate?</label><select value={country} onChange={e=>setCountry(e.target.value)} style={{display:"block",width:"100%",padding:14,marginTop:8,border:"1px solid var(--line)",borderRadius:10,background:"white"}}>{["South Africa","Mozambique","United Kingdom","United States","Australia","Other"].map(x=><option key={x}>{x}</option>)}</select><p style={{fontSize:10,color:"var(--muted)",lineHeight:1.6}}>Country selection helps us confirm service availability, domain options and local requirements. It does not guarantee every service is available in every market.</p>
      </div>}
      {stage===1&&<div><p className="body-large" style={{fontSize:14,marginBottom:22}}>Select the additional services you'd like to discuss. These are not automatically priced or activated. We'll confirm scope and pricing before approval.</p><div style={{display:"grid",gap:10}}>{addons.map(a=><button type="button" key={a.id} onClick={()=>toggle(a.id)} style={{display:"flex",alignItems:"center",gap:14,textAlign:"left",padding:17,borderRadius:13,border:selected.includes(a.id)?"1px solid var(--blue)":"1px solid var(--line)",background:selected.includes(a.id)?"#f5f8ff":"white",cursor:"pointer"}}><span style={{width:22,height:22,borderRadius:7,display:"grid",placeItems:"center",background:selected.includes(a.id)?"var(--blue)":"#f0f2f5",color:"white"}}>{selected.includes(a.id)?<Check size={14}/>:<Plus size={14} color="#858c99"/>}</span><span><strong style={{display:"block",fontSize:13}}>{a.title}</strong><small style={{display:"block",marginTop:4,color:"var(--muted)",fontSize:11}}>{a.desc}</small></span></button>)}</div><label style={{display:"block",fontSize:12,fontWeight:650,marginTop:24}}>Website care level</label><div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:10}}>{["Essential","Plus","Pro"].map(x=><button type="button" key={x} onClick={()=>setCare(x)} className={care===x?"button-primary":"button-secondary"} style={{minHeight:42}}>{x}{x==="Essential"?" · Included":""}</button>)}</div><p style={{fontSize:10,color:"var(--muted)",marginTop:10}}>Plus and Pro upgrades are quoted separately. No unconfirmed add-on pricing is included in the total.</p></div>}
      {stage===2&&<div style={{display:"grid",gap:14}}><label style={{fontSize:12,fontWeight:650}}>Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" style={field}/></label><label style={{fontSize:12,fontWeight:650}}>Business name<input value={business} onChange={e=>setBusiness(e.target.value)} placeholder="Business or working name" style={field}/></label><label style={{fontSize:12,fontWeight:650}}>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@business.com" style={field}/></label><label style={{fontSize:12,fontWeight:650}}>Phone / WhatsApp<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Contact number" style={field}/></label><div className="request-summary"><div className="eyebrow">YOUR SELECTION</div><div className="request-summary-row"><span>Country</span><strong>{country}</strong></div><div className="request-summary-row"><span>Website subscription</span><strong>R999 / month</strong></div><div className="request-summary-row"><span>Care level</span><strong>{care}</strong></div><div className="request-summary-row"><span>Additional services</span><strong>{selected.length ? selected.map(id=>addons.find(a=>a.id===id)?.title).join(", ") : "None selected"}</strong></div><p>Additional services and care upgrades are not priced here. We'll confirm scope, availability and all charges before activation.</p></div><label style={{display:"flex",gap:10,alignItems:"start",fontSize:11,lineHeight:1.6}}><input type="checkbox" required style={{marginTop:3}}/>I agree that NextStage may contact me about this request. This prototype does not yet record formal subscription terms acceptance.</label></div>}
      <div style={{display:"flex",justifyContent:"space-between",gap:12,marginTop:32,borderTop:"1px solid var(--line)",paddingTop:22}}>{stage>0?<button type="button" className="button-secondary" onClick={()=>setStage(s=>s-1)}><ArrowLeft size={15}/> Back</button>:<span/>}{stage<2?<button type="button" className="button-primary" onClick={()=>setStage(s=>s+1)}>Continue <ArrowRight size={15}/></button>:<button type="submit" className="button-primary">Preview request <ArrowRight size={15}/></button>}</div>
    </form>}
  </div></section></main><SiteFooter/></>;
}

const field: React.CSSProperties = {display:"block",width:"100%",padding:13,marginTop:8,border:"1px solid var(--line)",borderRadius:10,background:"white",font:"inherit",fontSize:13};