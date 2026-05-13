import { NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Contact-form endpoint — placeholder.
 *
 * In production, replace this with the Cloudflare Worker pattern from
 * _strique-feature/skills/form-submissions.md (Postgres + RLS + reCAPTCHA v3).
 * This handler simply validates payload shape and logs server-side so the
 * form is end-to-end wired before the real backend lands.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const required = ["name", "phone", "email", "message"];
    for (const key of required) {
      if (!body[key] || typeof body[key] !== "string") {
        return NextResponse.json(
          { ok: false, error: `Missing field: ${key}` },
          { status: 400 }
        );
      }
    }

    // TODO(form-submissions): swap this for a real submission to the Cloudflare
    // Worker that writes to Strique Postgres with RLS — see skills/form-submissions.md
    // For now, just log so the wire-up is testable.
    console.log("[contact] new submission:", {
      name: body.name,
      phone: body.phone,
      email: body.email,
      topic: body.topic ?? "(unset)",
      messagePreview: String(body.message).slice(0, 80),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
