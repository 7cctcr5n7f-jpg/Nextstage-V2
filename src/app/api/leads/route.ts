import { NextResponse } from "next/server";
import { db } from "@/lib/db";

const countryCodes: Record<string, string> = { "South Africa": "ZA", Mozambique: "MZ", "United Kingdom": "GB", "United States": "US", Australia: "AU" };

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
    const business = typeof body.business === "string" ? body.business.trim().slice(0, 160) : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 254) : "";
    const phone = typeof body.phone === "string" ? body.phone.trim().slice(0, 40) : "";
    const country = typeof body.country === "string" ? body.country.trim().slice(0, 80) : "";
    const services = Array.isArray(body.selected) ? body.selected.filter((item: unknown) => typeof item === "string").slice(0, 10) : [];
    const care = typeof body.care === "string" ? body.care.slice(0, 30) : "Essential";
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Please provide a name and valid email address." }, { status: 400 });
    const customer = await db.customer.create({ data: { customerType: business ? "business" : "individual", businessName: business || null, contactName: name, email, phone: phone || null, countryCode: countryCodes[country] ?? null, status: "lead", source: "website", notes: JSON.stringify({ country, requestType: "Website subscription enquiry", selectedServices: services, careLevel: care }) } });
    await db.activityEvent.create({ data: { customerId: customer.id, eventType: "lead_created", title: "New website enquiry", description: name + " submitted a website subscription enquiry.", actor: "website" } });
    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not send your request. Please try again." }, { status: 500 });
  }
}