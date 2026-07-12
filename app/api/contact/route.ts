// app/api/contact/route.ts
// Self-contained contact endpoint: validates the payload and acknowledges it.
// To deliver mail, plug a transport in where marked (the live site uses SMTP).

import { NextResponse } from "next/server";

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const topic = String(body?.topic ?? "support").trim();
    const industry = String(body?.industry ?? "").trim();
    const company = String(body?.company ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const message = String(body?.message ?? "").trim();
    const website = String(body?.website ?? "").trim(); // honeypot

    if (website) return NextResponse.json({ ok: true }); // silently pass bots
    if (!name || !message) {
      return NextResponse.json({ ok: false, error: "Please add your name and a message" }, { status: 400 });
    }
    if (!isEmail(email)) {
      return NextResponse.json({ ok: false, error: "Please enter a valid email" }, { status: 400 });
    }

    // TODO: deliver the message (SMTP / Resend / CRM ticket). For now, log + ack.
    console.log("[contact]", { name, email, topic, industry, company, phone, message });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Something went wrong";
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
