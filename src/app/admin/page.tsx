import Link from "next/link";
import { Activity, ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Building2, CircleHelp, CreditCard, Gauge, LayoutDashboard, LogOut, Plus, Settings2, Users, WalletCards, Globe2, ChevronRight } from "lucide-react";

const metrics = [
  { label: "Monthly recurring revenue", value: "R0", note: "No live billing connected", icon: WalletCards },
  { label: "Active subscriptions", value: "0", note: "Awaiting backend connection", icon: CreditCard },
  { label: "New customers", value: "0", note: "This month", icon: Users },
  { label: "Open projects", value: "0", note: "No project records yet", icon: BriefcaseBusiness },
];

const modules = [
  { name: "Customers", detail: "Customer profiles and contact details", icon: Users, count: "Customer records" },
  { name: "Subscriptions & billing", detail: "Plans, payment status and renewals", icon: CreditCard, count: "Billing overview" },
  { name: "Websites", detail: "Domains, deployments and care status", icon: Globe2, count: "Website portfolio" },
  { name: "Projects & onboarding", detail: "Setup progress, tasks and approvals", icon: BriefcaseBusiness, count: "Delivery pipeline" },
  { name: "Support desk", detail: "Customer requests and follow-ups", icon: CircleHelp, count: "Support requests" },
  { name: "Services & content", detail: "Public services, pricing and website content", icon: Settings2, count: "Content management" },
];

export default function AdminPage() {
  return <main className="admin-shell">
    <aside className="admin-sidebar">
      <Link href="/" className="admin-brand">NEXT<span>STAGE</span><small>BUSINESS LAUNCH PARTNER</small></Link>
      <div className="admin-workspace"><span className="admin-workspace-mark">N</span><div><b>NextStage</b><small>Owner workspace</small></div><ChevronRight size={14}/></div>
      <div className="admin-nav-label">WORKSPACE</div>
      <div className="admin-nav-item active"><LayoutDashboard size={16}/> Overview</div>
      {modules.map(({name,icon:Icon})=><div className="admin-nav-item" key={name}><Icon size={16}/>{name}</div>)}
      <div className="admin-nav-label admin-nav-bottom">PREFERENCES</div>
      <div className="admin-nav-item"><Settings2 size={16}/> Settings</div>
      <div className="admin-sidebar-foot"><div className="admin-avatar">NS</div><div><b>Owner account</b><small>Authentication not connected</small></div><LogOut size={15}/></div>
    </aside>
    <section className="admin-main">
      <header className="admin-topbar"><div><span>Workspace</span><ChevronRight size={13}/><b>Overview</b></div><div className="admin-top-actions"><span className="admin-prototype-pill">UI PROTOTYPE</span><div className="admin-avatar">NS</div></div></header>
      <div className="admin-content">
        <div className="admin-welcome"><div><div className="eyebrow">OWNER WORKSPACE</div><h1>Good morning.</h1><p>Your NextStage operations, all in one place.</p></div><button className="admin-primary" type="button"><Plus size={15}/> New customer</button></div>
        <div className="admin-notice"><Activity size={17}/><div><b>Dashboard preview</b><p>This is the visual and navigation prototype. It is not connected to customer records, billing, project data or authentication. Sample values are intentionally zero, not business results.</p></div></div>
        <div className="admin-section-heading"><div><h2>Business overview</h2><p>Live operating metrics will appear here once the secure data layer is connected.</p></div><span className="admin-period">Illustrative empty state</span></div>
        <div className="admin-metrics">{metrics.map(({label,value,note,icon:Icon})=><article className="admin-metric" key={label}><div className="admin-metric-top"><span>{label}</span><span className="admin-metric-icon"><Icon size={17}/></span></div><strong>{value}</strong><small>{note}</small></article>)}</div>
        <div className="admin-lower-grid">
          <section className="admin-panel"><div className="admin-panel-heading"><div><h2>Workspace modules</h2><p>The main areas of the owner platform.</p></div><span>06 MODULES</span></div><div className="admin-module-list">{modules.map(({name,detail,icon:Icon,count})=><div className="admin-module" key={name}><div className="admin-module-icon"><Icon size={17}/></div><div><b>{name}</b><small>{detail}</small></div><span>{count}</span><ChevronRight size={15}/></div>)}</div></section>
          <section className="admin-panel admin-activity"><div className="admin-panel-heading"><div><h2>Recent activity</h2><p>Latest changes across NextStage.</p></div></div><div className="admin-empty"><div className="admin-empty-icon"><Gauge size={20}/></div><b>Your activity will appear here.</b><p>Customer enquiries, subscription updates, project milestones and support activity will be listed in this feed.</p></div></section>
        </div>
        <div className="admin-footer-note">NEXTSTAGE OWNER WORKSPACE <span>Prototype · Secure access and live data to follow</span></div>
      </div>
    </section>
  </main>;
}
