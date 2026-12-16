import { NextResponse } from "next/server";

/**
 * Quote requests are emailed through Resend (https://resend.com).
 * Set these environment variables in Vercel to switch it on:
 *   RESEND_API_KEY   - your Resend API key
 *   QUOTE_TO_EMAIL   - where quote requests should arrive (e.g. your business inbox)
 *   QUOTE_FROM_EMAIL - a sender on a domain verified in Resend (defaults to Resend's test sender)
 * Without them the endpoint answers 503 and the form falls back to opening the visitor's email app.
 */

const ALLOWED = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILES = 5;
const MAX_BYTES = 5 * 1024 * 1024;

const limits: Record<string, [min: number, max: number]> = {
  name: [1, 120],
  phone: [5, 40],
  email: [3, 200],
  postcode: [0, 20],
  service: [0, 100],
  message: [0, 3000],
  page: [0, 200],
};

function escape(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  if (!apiKey || !to) {
    return NextResponse.json({ error: "Email is not configured." }, { status: 503 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Please check your details and photos before sending." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "website" field.
  if (String(form.get("website") ?? "").trim()) {
    return NextResponse.json({ ok: true });
  }

  const fields: Record<string, string> = {};
  for (const [key, [min, max]] of Object.entries(limits)) {
    const value = String(form.get(key) ?? "").trim();
    if (value.length < min || value.length > max) {
      return NextResponse.json({ error: "Please check your details and photos before sending." }, { status: 400 });
    }
    fields[key] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const photos = form.getAll("photos").filter((p): p is File => p instanceof File);
  if (photos.length > MAX_FILES || photos.some((p) => !ALLOWED.includes(p.type) || p.size === 0 || p.size > MAX_BYTES)) {
    return NextResponse.json({ error: "Please check your details and photos before sending." }, { status: 400 });
  }

  const attachments = await Promise.all(
    photos.map(async (p) => ({ filename: p.name, content: Buffer.from(await p.arrayBuffer()).toString("base64") })),
  );

  const rows = [
    ["Name", fields.name],
    ["Phone", fields.phone],
    ["Email", fields.email],
    ["Postcode", fields.postcode || "-"],
    ["Service", fields.service || "-"],
    ["Page", fields.page || "-"],
  ]
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0"><b>${k}</b></td><td>${escape(v)}</td></tr>`)
    .join("");
  const html = `<h2>New quote request</h2><table>${rows}</table><p>${escape(fields.message || "(no details)").replace(/\n/g, "<br>")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.QUOTE_FROM_EMAIL || "Washzilla website <onboarding@resend.dev>",
      to: [to],
      reply_to: fields.email,
      subject: `Quote request from ${fields.name}${fields.service ? ` (${fields.service})` : ""}`,
      html,
      attachments,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return NextResponse.json({ error: "Sorry, that didn't send. Please try again or call 07745 424130." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
