import Link from "next/link";
import { Activity, BriefcaseBusiness, CircleHelp, CreditCard, Gauge, Globe2, LayoutDashboard, LogOut, Plus, Settings2, Users, WalletCards, ChevronRight } from "lucide-react";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

const modules = [
  { name: "Customers", detail: "Customer profiles and contact details", icon: Users, count: "Customer records" },
  { name: "Subscriptions & billing", detail: "Plans, payment status and renewals", icon: CreditCard, count: "Billing overview" },
  { name: "Websites", detail: "Domains, deployments and care status", icon: Globe2, count: "Website portfolio" },
  { name: "Projects & onboarding", detail: "Setup progress, tasks and approvals", icon: BriefcaseBusiness, count: "Delivery pipeline" },
  { name: "Support desk", detail: "Customer requests and follow-ups", icon: CircleHelp, count: "Support requests" },
  { name: "Services & content", detail: "Public services, pricing and website content", icon: Settings2, count: "Content management" },
];

function money(value: number) {
  return new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", maximumFractionDigits: 0 }).format(value);
}

export default async function AdminPage() {
  const [customers, activeSubscriptions, newCustomers, openProjects, mrr, recentActivity, openSupport] = await Promise.all([
    db.customer.count(),
    db.subscription.count({ where: { status: "active" } }),
    db.customer.count({ where: { createdAt: { gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) } } }),
    db.project.count({ where: { status: { notIn: ["completed", "cancelled"] } } }),
    db.subscription.aggregate({ where: { status: "active" }, _sum: { monthlyAmount: true } }),
    db.activityEvent.findMany({ take: 5, orderBy: { createdAt: "desc" }, include: { customer: { select: { contactName: true, businessName: true } } } }),
    db.supportRequest.count({ where: { status: { in: ["open", "in_progress", "waiting_customer"] } } }),
  ]);
  const metrics = [
    { label: "Monthly recurring revenue", value: money(Number(mrr._sum.monthlyAmount ?? 0)), note: "Active subscriptions", icon: WalletCards },
    { label: "Active subscriptions", value: String(activeSubscriptions), note: "Currently active", icon: CreditCard },
    { label: "New customers", value: String(newCustomers), note: "This month", icon: Users },
    { label: "Open projects", value: String(openProjects), note: "In delivery pipeline", icon: BriefcaseBusiness },
  ];
  return <main className="admin-shell">
    <aside className="admin-sidebar">
      <Link href="/" className="admin-brand">NEXT<span>STAGE</span><small>BUSINESS LAUNCH PARTNER</small></Link>
      <div className="admin-workspace"><span className="admin-workspace-mark">N</span><div><b>NextStage</b><small>Owner workspace</small></div><ChevronRight size={14}/></div>
      <div className="admin-nav-label">WORKSPACE</div>
      <div className="admin-nav-item active"><LayoutDashboard size={16}/> Overview</div>
      {modules.map(({name,icon:Icon})=><div className="admin-nav-item" key={name}><Icon size={16}/>{name}</div>)}
      <div className="admin-nav-label admin-nav-bottom">PREFERENCES</div>
      <div className="admin-nav-item"><Settings2 size={16}/> Settings</div>
      <div className="admin-sidebar-foot"><div className="admin-avatar">NS</div><div><b>Owner account</b><small>Secure session</small></div><LogOut size={15}/></div>
    </aside>
    <section className="admin-main">
      <header className="admin-topbar"><div><span>Workspace</span><ChevronRight size={13}/><b>Overview</b></div><div className="admin-top-actions"><span className="admin-prototype-pill admin-live-pill">DATABASE CONNECTED</span><div className="admin-avatar">NS</div></div></header>
      <div className="admin-content">
        <div className="admin-welcome"><div><div className="eyebrow">OWNER WORKSPACE</div><h1>Good morning.</h1><p>Your NextStage operations, all in one place.</p></div><Link href="/admin/customers/new" className="admin-primary"><Plus size={15}/> New customer</Link></div>
        <div className="admin-notice"><Activity size={17}/><div><b>Live workspace data</b><p>These figures are read from your NextStage database. Revenue reflects active subscription monthly amounts recorded in the system. Payment collection is not yet integrated.</p></div></div>
        <div className="admin-section-heading"><div><h2>Business overview</h2><p>Current operating metrics from the owner database.</p></div><span className="admin-period">{customers} customer records</span></div>
        <div className="admin-metrics">{metrics.map(({label,value,note,icon:Icon})=><article className="admin-metric" key={label}><div className="admin-metric-top"><span>{label}</span><span className="admin-metric-icon"><Icon size={17}/></span></div><strong>{value}</strong><small>{note}</small></article>)}</div>
        <div className="admin-lower-grid">
          <section className="admin-panel"><div className="admin-panel-heading"><div><h2>Workspace modules</h2><p>Manage the main areas of your business.</p></div><span>06 MODULES</span></div><div className="admin-module-list">{modules.map(({name,detail,icon:Icon,count})=><div className="admin-module" key={name}><div className="admin-module-icon"><Icon size={17}/></div><div><b>{name}</b><small>{detail}</small></div><span>{count}</span><ChevronRight size={15}/></div>)}</div></section>
          <section className="admin-panel admin-activity"><div className="admin-panel-heading"><div><h2>Recent activity</h2><p>Latest changes across NextStage.</p></div></div>
            {recentActivity.length ? <div className="admin-module-list">{recentActivity.map(event=><div className="admin-module" key={event.id}><div className="admin-module-icon"><Activity size={16}/></div><div><b>{event.title}</b><small>{event.customer?.businessName || event.customer?.contactName || event.description || event.eventType}</small></div><span>{new Date(event.createdAt).toLocaleDateString("en-ZA",{day:"numeric",month:"short"})}</span></div>)}</div> : <div className="admin-empty"><div className="admin-empty-icon"><Gauge size={20}/></div><b>Your activity will appear here.</b><p>Customer updates, subscription changes, project milestones and support activity will appear in this feed.</p></div>}
            <div className="admin-support-summary"><CircleHelp size={15}/><span>Open support requests</span><b>{openSupport}</b></div>
          </section>
        </div>
        <div className="admin-footer-note">NEXTSTAGE OWNER WORKSPACE <span>Secure owner access · Neon PostgreSQL</span></div>
      </div>
    </section>
  </main>;
}
