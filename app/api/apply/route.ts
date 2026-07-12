// app/api/apply/route.ts
// Self-contained job-application endpoint: validates the multipart form and
// acknowledges it. To store/deliver, plug in storage + mail where marked.

import { NextResponse } from "next/server";

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(req: Request) {
  try {
    const fd = await req.formData();
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const linkedin = String(fd.get("linkedin") ?? "").trim();
    const project = String(fd.get("project") ?? "").trim();
    const jobTitle = String(fd.get("jobTitle") ?? "").trim();
    const jobSlug = String(fd.get("jobSlug") ?? "").trim();
    const website = String(fd.get("website") ?? "").trim(); // honeypot
    const resume = fd.get("resume");

    if (website) return NextResponse.json({ ok: true }); // silently pass bots
    if (!name) return NextResponse.json({ ok: false, error: "Please add your name" }, { status: 400 });
    if (!isEmail(email)) return NextResponse.json({ ok: false, error: "Please enter a valid email" }, { status: 400 });
    if (!(resume instanceof File) || resume.size === 0) {
      return NextResponse.json({ ok: false, error: "Please attach your resume" }, { status: 400 });
    }

    // TODO: store the resume + deliver the application (S3 / Resend / ATS). For now, log + ack.
    console.log("[apply]", { jobSlug, jobTitle, name, email, linkedin, project, resume: resume.name, size: resume.size });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Something went wrong";
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
