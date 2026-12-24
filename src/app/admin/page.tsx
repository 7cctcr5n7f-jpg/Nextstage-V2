import Link from "next/link";
import { Activity, ArrowUpRight, Users } from "lucide-react";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [leads, total, thisMonth] = await Promise.all([
    db.customer.findMany({ where: { status: "lead" }, orderBy: { createdAt: "desc" }, take: 100 }),
    db.customer.count({ where: { status: "lead" } }),
    db.customer.count({ where: { status: "lead", createdAt: { gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) } } }),
  ]);
  return <main className="admin-shell"><aside className="admin-sidebar"><Link href="/" className="admin-brand">NEXT<span>STAGE</span><small>BUSINESS LAUNCH PARTNER</small></Link><div className="admin-workspace"><span className="admin-workspace-mark">N</span><div><b>NextStage</b><small>Lead inbox</small></div></div><div className="admin-nav-label">INBOX</div><div className="admin-nav-item active"><Users size={16}/> Website enquiries</div><div className="admin-sidebar-foot"><div className="admin-avatar">NS</div><div><b>Owner account</b><small>Secure session</small></div></div></aside>
  <section className="admin-main"><header className="admin-topbar"><div><span>NextStage</span><b> / Website enquiries</b></div><span className="admin-prototype-pill admin-live-pill">LEAD INBOX</span></header><div className="admin-content">
    <div className="admin-welcome"><div><div className="eyebrow">YOUR NEXT CONVERSATION</div><h1>Website enquiries</h1><p>People who have asked NextStage to get in touch. Take it from here, personally.</p></div><Link href="/" className="admin-primary">View public website <ArrowUpRight size={15}/></Link></div>
    <div className="admin-metrics"><article className="admin-metric"><div className="admin-metric-top"><span>Total leads</span><Users size={17}/></div><strong>{total}</strong><small>All website enquiries</small></article><article className="admin-metric"><div className="admin-metric-top"><span>New this month</span><Activity size={17}/></div><strong>{thisMonth}</strong><small>Since the start of this month</small></article></div>
    <section className="admin-panel" style={{marginTop:28}}><div className="admin-panel-heading"><div><h2>Recent enquiries</h2><p>Contact them directly by email or WhatsApp.</p></div><span>{leads.length} SHOWN</span></div>
    {leads.length ? <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Name / business</th><th>Email</th><th>Phone / WhatsApp</th><th>Received</th><th>Source</th></tr></thead><tbody>{leads.map(lead=><tr key={lead.id}><td><b>{lead.contactName}</b><small>{lead.businessName || "Individual enquiry"}</small></td><td><a href={"mailto:"+lead.email}>{lead.email}</a></td><td>{lead.phone ? <a href={"https://wa.me/"+lead.phone.replace(/\D/g,"")}>{lead.phone}</a> : "Not provided"}</td><td>{new Date(lead.createdAt).toLocaleDateString("en-ZA",{day:"numeric",month:"short",year:"numeric"})}</td><td>{lead.source || "Website"}</td></tr>)}</tbody></table></div> : <div className="admin-empty"><div className="admin-empty-icon"><Users size={20}/></div><b>No enquiries yet.</b><p>When someone submits the website enquiry form, their details will appear here.</p></div>}</section>
    <div className="admin-footer-note">NEXTSTAGE LEAD INBOX <span>No project delivery or customer portal workflows.</span></div>
  </div></section></main>;
}