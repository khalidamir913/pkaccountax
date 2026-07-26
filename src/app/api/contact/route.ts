import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid submission." },
      { status: 400 },
    );
  }

  const { name, company, email, phone, serviceInterest, message } = parsed.data;

  // TODO: Wire up Resend before launch. Set RESEND_API_KEY and CONTACT_TO_EMAIL
  // in your environment (see README), then this block sends the notification email
  // via Resend's HTTP API directly (no SDK dependency required).
  // Without a key set, submissions are accepted and logged so the form works in dev.
  if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "PKAccountax Website <onboarding@resend.dev>",
          to: process.env.CONTACT_TO_EMAIL,
          reply_to: email,
          subject: `New inquiry from ${name} (${company})`,
          text: [
            `Name: ${name}`,
            `Company: ${company}`,
            `Email: ${email}`,
            `Phone: ${phone || "Not provided"}`,
            `Service interest: ${serviceInterest}`,
            "",
            "Message:",
            message,
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        throw new Error(`Resend API responded with ${res.status}`);
      }
    } catch (error) {
      console.error("Failed to send contact email via Resend:", error);
      return NextResponse.json(
        { ok: false, error: "Could not send your message. Please email info@pkaccountax.com directly." },
        { status: 502 },
      );
    }
  } else {
    console.log("[contact] Resend not configured — logging submission instead:", {
      name,
      company,
      email,
      phone,
      serviceInterest,
      message,
    });
  }

  return NextResponse.json({ ok: true });
}
