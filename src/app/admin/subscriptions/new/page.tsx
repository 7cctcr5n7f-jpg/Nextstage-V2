import Link from "next/link";
import { Save } from "lucide-react";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";

async function createSubscription(formData:FormData){
 "use server";
 const customerId=String(formData.get("customerId")||"");
 const planName=String(formData.get("planName")||"").trim();
 const amount=Number(formData.get("monthlyAmount"));
 const status=String(formData.get("status")||"pending");
 const currency=String(formData.get("currency")||"ZAR");
 const billingDay=Number(formData.get("billingDay"))||null;
 const nextDate=String(formData.get("nextBillingDate")||"");
 if(!customerId||!planName||!Number.isFinite(amount)||amount<0||!["pending","active","paused","cancelled"].includes(status)||!["ZAR","USD","EUR","GBP"].includes(currency)) redirect("/admin/subscriptions/new?error=1");
 const customer=await db.customer.findUnique({where:{id:customerId},select:{id:true}});
 if(!customer) redirect("/admin/subscriptions/new?error=1");
 const subscription=await db.subscription.create({data:{customerId,planName,monthlyAmount:amount,status,currency,billingDay:billingDay&&billingDay>=1&&billingDay<=28?billingDay:null,nextBillingDate:nextDate?new Date(nextDate+"T00:00:00.000Z"):null}});
 await db.activityEvent.create({data:{customerId,eventType:"subscription.created",title:"Subscription recorded",description:planName}});
 redirect("/admin/subscriptions");
}
export default async function NewSubscriptionPage({searchParams}:{searchParams:Promise<{error?:string}>}){
 const {error}=await searchParams;
 const customers=await db.customer.findMany({where:{status:{not:"closed"}},orderBy:{businessName:"asc"},select:{id:true,businessName:true,contactName:true,email:true}});
 return <main className="admin-shell"><aside className="admin-sidebar"><Link href="/" className="admin-brand">NEXT<span>STAGE</span><small>BUSINESS LAUNCH PARTNER</small></Link><div className="admin-workspace"><span className="admin-workspace-mark">N</span><div><b>NextStage</b><small>Owner workspace</small></div></div></aside><section className="admin-main"><header className="admin-topbar"><div><Link href="/admin">Workspace</Link><span> / </span><Link href="/admin/subscriptions">Subscriptions</Link><span> / New</span></div></header><div className="admin-content"><div className="admin-welcome"><div><div className="eyebrow">RECURRING REVENUE</div><h1>New subscription.</h1><p>Record a customer plan and its recurring value.</p></div></div><section className="admin-panel admin-form-panel"><div className="admin-panel-heading"><div><h2>Subscription details</h2><p>This records billing information only. It does not collect payment or create a debit order.</p></div></div>{error&&<div className="admin-login-error">Check the customer, plan and monthly amount.</div>}{customers.length?<form action={createSubscription} className="admin-customer-form"><label>Customer<select name="customerId" required defaultValue=""><option value="" disabled>Select a customer</option>{customers.map(c=><option value={c.id} key={c.id}>{c.businessName||c.contactName} · {c.email}</option>)}</select></label><div className="admin-form-grid"><label>Plan name<input name="planName" required placeholder="Website Essential"/></label><label>Monthly amount<input name="monthlyAmount" type="number" min="0" step="0.01" required placeholder="999"/></label><label>Currency<select name="currency" defaultValue="ZAR"><option>ZAR</option><option>USD</option><option>EUR</option><option>GBP</option></select></label><label>Status<select name="status" defaultValue="pending"><option value="pending">Pending</option><option value="active">Active</option><option value="paused">Paused</option><option value="cancelled">Cancelled</option></select></label><label>Billing day<input name="billingDay" type="number" min="1" max="28" placeholder="1 to 28"/></label><label>Next billing date<input name="nextBillingDate" type="date"/></label></div><div className="admin-form-actions"><Link href="/admin/subscriptions" className="button-secondary">Cancel</Link><button className="admin-primary" type="submit"><Save size={15}/> Save subscription</button></div></form>:<div className="admin-empty"><b>Add a customer first.</b><p>A subscription must belong to a customer record.</p><Link href="/admin/customers/new" className="admin-primary">Create customer</Link></div>}</section></div></section></main>;
}
