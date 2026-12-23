import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";

async function createCustomer(formData: FormData) {
  "use server";
  const contactName = String(formData.get("contactName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const businessName = String(formData.get("businessName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const countryCode = String(formData.get("countryCode") ?? "").trim().toUpperCase();
  const customerType = String(formData.get("customerType") ?? "business");
  if (!contactName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !["business","individual"].includes(customerType)) {
    redirect("/admin/customers/new?error=1");
  }
  const customer = await db.customer.create({ data: { contactName, email, businessName: businessName || null, phone: phone || null, countryCode: /^[A-Z]{2}$/.test(countryCode) ? countryCode : null, customerType, status: "lead" } });
  await db.activityEvent.create({ data: { customerId: customer.id, eventType: "customer.created", title: "Customer record created", description: customer.businessName || customer.contactName } });
  redirect("/admin/customers");
}

export default async function NewCustomerPage({searchParams}:{searchParams:Promise<{error?:string}>}) {
 const {error}=await searchParams;
 return <main className="admin-shell"><aside className="admin-sidebar"><Link href="/" className="admin-brand">NEXT<span>STAGE</span><small>BUSINESS LAUNCH PARTNER</small></Link><div className="admin-workspace"><span className="admin-workspace-mark">N</span><div><b>NextStage</b><small>Owner workspace</small></div></div></aside>
 <section className="admin-main"><header className="admin-topbar"><div><Link href="/admin">Workspace</Link><span> / </span><Link href="/admin/customers">Customers</Link><span> / New</span></div><span className="admin-prototype-pill admin-live-pill">DATABASE CONNECTED</span></header><div className="admin-content">
 <div className="admin-welcome"><div><div className="eyebrow">CUSTOMER MANAGEMENT</div><h1>Add a customer.</h1><p>Create a customer record in the NextStage workspace.</p></div></div>
 <section className="admin-panel admin-form-panel"><div className="admin-panel-heading"><div><h2>Customer details</h2><p>Start with the primary contact information. You can add services and projects later.</p></div></div>
 {error && <div className="admin-login-error">Please enter a valid contact name, email address and customer type.</div>}
 <form action={createCustomer} className="admin-customer-form">
 <label>Customer type<select name="customerType" defaultValue="business"><option value="business">Business</option><option value="individual">Individual</option></select></label>
 <label>Business name<input name="businessName" placeholder="Registered or trading name"/></label>
 <div className="admin-form-grid"><label>Primary contact<input name="contactName" required placeholder="Full name"/></label><label>Email address<input name="email" type="email" required placeholder="name@business.com"/></label><label>Phone number<input name="phone" type="tel" placeholder="+27 ..."/></label><label>Country code<input name="countryCode" maxLength={2} placeholder="ZA"/></label></div>
 <div className="admin-form-actions"><Link href="/admin/customers" className="button-secondary">Cancel</Link><button className="admin-primary" type="submit"><Save size={15}/> Save customer</button></div>
 </form></section>
 </div></section></main>;
}
