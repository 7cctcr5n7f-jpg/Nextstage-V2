import Link from "next/link";
import { ArrowLeft, Plus, Search, Users } from "lucide-react";
import { db } from "@/lib/db";
export const dynamic = "force-dynamic";

export default async function CustomersPage() {
  const customers = await db.customer.findMany({ orderBy: { createdAt: "desc" }, take: 100, include: { _count: { select: { subscriptions: true, projects: true, websites: true } } } });
  return <main className="admin-shell"><aside className="admin-sidebar"><Link href="/" className="admin-brand">NEXT<span>STAGE</span><small>BUSINESS LAUNCH PARTNER</small></Link><div className="admin-workspace"><span className="admin-workspace-mark">N</span><div><b>NextStage</b><small>Owner workspace</small></div></div><div className="admin-nav-label">WORKSPACE</div><Link className="admin-nav-item" href="/admin">Overview</Link><div className="admin-nav-item active"><Users size={16}/> Customers</div></aside>
  <section className="admin-main"><header className="admin-topbar"><div><Link href="/admin">Workspace</Link><span> / Customers</span></div><span className="admin-prototype-pill admin-live-pill">DATABASE CONNECTED</span></header><div className="admin-content">
    <div className="admin-welcome"><div><div className="eyebrow">RELATIONSHIP MANAGEMENT</div><h1>Customers</h1><p>Manage customer details and their NextStage journey.</p></div><Link href="/admin/customers/new" className="admin-primary"><Plus size={15}/> New customer</Link></div>
    <section className="admin-panel"><div className="admin-panel-heading"><div><h2>All customers</h2><p>{customers.length} customer records shown</p></div></div>
    {customers.length ? <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Customer</th><th>Contact</th><th>Status</th><th>Subscriptions</th><th>Projects</th><th>Added</th></tr></thead><tbody>{customers.map(c=><tr key={c.id}><td><b>{c.businessName || c.contactName}</b><small>{c.customerType === "business" ? "Business" : "Individual"}</small></td><td>{c.contactName}<small>{c.email}</small></td><td><span className={`admin-status status-${c.status}`}>{c.status.replace("_"," ")}</span></td><td>{c._count.subscriptions}</td><td>{c._count.projects}</td><td>{new Date(c.createdAt).toLocaleDateString("en-ZA")}</td></tr>)}</tbody></table></div> : <div className="admin-empty"><div className="admin-empty-icon"><Users size={20}/></div><b>No customers yet.</b><p>Add your first customer to begin tracking subscriptions, websites and project delivery.</p><Link href="/admin/customers/new" className="admin-primary"><Plus size={15}/> Add first customer</Link></div>}</section>
    <div className="admin-footer-note">NEXTSTAGE CUSTOMER RECORDS <span>Private owner workspace</span></div>
  </div></section></main>;
}
