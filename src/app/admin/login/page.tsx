import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createAdminSession, ADMIN_COOKIE, adminEnvironmentReady, verifyAdminPassword } from "@/lib/admin-auth";

async function signIn(formData: FormData) {
  "use server";
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const expectedEmail = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  const storedHash = process.env.ADMIN_PASSWORD_HASH ?? "";
  if (!adminEnvironmentReady() || !expectedEmail || email !== expectedEmail || !verifyAdminPassword(password, storedHash)) {
    redirect("/admin/login?error=1");
  }
  const session = createAdminSession(email);
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, session.value, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: session.maxAge });
  redirect("/admin");
}

export default async function AdminLoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const ready = adminEnvironmentReady();
  return <main className="admin-login-page"><section className="admin-login-card">
    <a href="/" className="admin-brand">NEXT<span>STAGE</span><small>BUSINESS LAUNCH PARTNER</small></a>
    <div className="admin-login-kicker">OWNER ACCESS</div><h1>Welcome back.</h1><p>Sign in to your NextStage workspace.</p>
    {!ready && <div className="admin-login-warning">Owner access is not configured yet. Add the three ADMIN environment variables in the deployment settings before enabling this workspace.</div>}
    {error && <div className="admin-login-error">Those credentials could not be verified. Please try again.</div>}
    <form action={signIn}>
      <label htmlFor="email">Owner email</label><input id="email" name="email" type="email" autoComplete="username" required disabled={!ready}/>
      <label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required disabled={!ready}/>
      <button type="submit" disabled={!ready}>Sign in <span>→</span></button>
    </form>
    <small className="admin-login-foot">Private workspace · Access restricted to the owner</small>
  </section></main>;
}
