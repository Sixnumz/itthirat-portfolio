import { NextResponse } from "next/server";

const field = (value: unknown, limit = 700) => typeof value === "string" ? value.trim().slice(0, limit) || "-" : "-";

export async function POST(request: Request) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) return NextResponse.json({ error: "Webhook is not configured" }, { status: 503 });

  try {
    const body = await request.json();
    const name = field(body.name, 120);
    const reference = field(body.reference, 64);
    const company = field(body.company, 120);
    const contact = field(body.contact, 180);
    const projectType = field(body.projectType, 100);
    const budget = field(body.budget, 100);
    const timeline = field(body.timeline, 100);
    const branding = field(body.branding, 100);
    const contentReady = field(body.contentReady, 100);
    const inspiration = field(body.inspiration, 300);
    const details = field(body.details, 700);

    const content = [
      "╭─────────────────────────────╮",
      "│  ✦  **ITTHIRAT.DEV / NEW BRIEF**  │",
      "╰─────────────────────────────╯",
      "",
      `**BRIEF REF**  \`${reference}\``,
      `> **CONTACT**  ${name}`,
      `> **COMPANY**  ${company}`,
      `> **CHANNEL**  ${contact}`,
      "",
      `**PROJECT TYPE**  ${projectType}`,
      `**BUDGET**  ${budget}`,
      `**TIMELINE**  ${timeline}`,
      `**BRAND ASSETS**  ${branding}`,
      `**CONTENT STATUS**  ${contentReady}`,
      `**INSPIRATION**  ${inspiration}`,
      "",
      "**PROJECT NOTES**",
      `>>> ${details}`,
      "",
      "`Website Frontend Developer / Itthirat Dev`",
    ].join("\n").slice(0, 1900);

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        allowed_mentions: { parse: [] },
        content,
      }),
    });

    if (!response.ok) throw new Error("Discord webhook request failed");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to send project brief" }, { status: 500 });
  }
}
