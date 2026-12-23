import { NextRequest, NextResponse } from "next/server";

const COOKIE = "nextstage_owner_session";

async function validSession(value: string | undefined) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!value || !secret || secret.length < 32) return false;
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return false;
  try {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    const bytes = Uint8Array.from(atob(signature.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
    const valid = await crypto.subtle.verify("HMAC", key, bytes, encoder.encode(payload));
    if (!valid) return false;
    const decoded = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
    return typeof decoded.email === "string" && decoded.email.toLowerCase() === (process.env.ADMIN_EMAIL ?? "").toLowerCase() && decoded.exp > Math.floor(Date.now() / 1000);
  } catch { return false; }
}

export async function middleware(request: NextRequest) {
  const isLogin = request.nextUrl.pathname === "/admin/login";
  const token = request.cookies.get(COOKIE)?.value;
  const authenticated = await validSession(token);
  if (isLogin && authenticated) return NextResponse.redirect(new URL("/admin", request.url));
  if (!isLogin && !authenticated) return NextResponse.redirect(new URL("/admin/login", request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
