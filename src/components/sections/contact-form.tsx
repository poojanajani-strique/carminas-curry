"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Send } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      // TODO: replace with the production form endpoint per skills/form-submissions.md
      // (Cloudflare Worker + Strique Postgres + RLS + reCAPTCHA v3).
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Network error");
      setStatus("success");
      form.reset();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      setErrorMsg(msg);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="card-paper"
        style={{
          padding: 48,
          textAlign: "center",
          borderRadius: 24,
          background: "var(--color-cream-deep)",
          color: "var(--color-forest)",
          border: "none",
        }}
      >
        <span
          className="inline-flex items-center justify-center"
          style={{
            width: 64,
            height: 64,
            borderRadius: 999,
            background: "var(--color-forest)",
            color: "var(--color-yellow)",
          }}
        >
          <Check size={28} strokeWidth={2.5} />
        </span>
        <h3 className="font-display mt-5" style={{ fontSize: 36, lineHeight: 1.05 }}>
          Got it. Thanks.
        </h3>
        <p className="mt-3" style={{ fontSize: 16, lineHeight: 1.55, maxWidth: 420, margin: "12px auto 0" }}>
          Marisa or Jude will read this in the evening after the dinner rush. We&apos;ll write
          back the same night unless it&apos;s a Sunday.
        </p>
      </div>
    );
  }

  return (
    <form
      id="form"
      onSubmit={onSubmit}
      className="card-paper"
      style={{
        background: "var(--color-paper)",
        borderRadius: 24,
        border: "1px solid var(--color-rule)",
        padding: 32,
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Your name" name="name" required />
        <Field label="Phone or WhatsApp" name="phone" type="tel" required />
      </div>
      <div className="mt-4">
        <Field label="Email" name="email" type="email" required />
      </div>
      <div className="mt-4">
        <Field
          label="What can we help with?"
          name="topic"
          as="select"
          options={["Large takeaway order", "Group booking (5 or more people)", "Press / media", "Just saying hello", "Other"]}
        />
      </div>
      <div className="mt-4">
        <Field label="Your message" name="message" as="textarea" rows={5} required />
      </div>

      <AnimatePresence>
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{ color: "var(--color-saffron)", fontSize: 14, marginTop: 16 }}
          >
            Couldn&apos;t send. {errorMsg}. Try again, or call us directly.
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p style={{ fontSize: 13, color: "var(--color-mute)", maxWidth: 360 }}>
          We won&apos;t share your details. We just want to write back about your message.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-pill"
          style={{
            background: "var(--color-ink)",
            color: "var(--color-cream)",
            opacity: status === "submitting" ? 0.6 : 1,
            cursor: status === "submitting" ? "wait" : "pointer",
          }}
        >
          {status === "submitting" ? "Sending..." : "Send message"}
          <Send size={16} strokeWidth={2.5} />
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  as = "input",
  rows,
  options,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  as?: "input" | "textarea" | "select";
  rows?: number;
  options?: string[];
}) {
  const sharedStyle = {
    width: "100%",
    fontFamily: "var(--font-body)",
    fontSize: 16,
    background: "var(--color-cream)",
    color: "var(--color-ink)",
    border: "1.5px solid var(--color-rule)",
    borderRadius: 16,
    padding: "14px 16px",
    outline: "none",
  } as const;

  return (
    <label className="block">
      <span
        style={{
          display: "block",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--color-ink-soft)",
          marginBottom: 8,
        }}
      >
        {label}
        {required && <span style={{ color: "var(--color-saffron)", marginLeft: 4 }}>*</span>}
      </span>
      {as === "textarea" ? (
        <textarea name={name} required={required} rows={rows ?? 4} style={sharedStyle} />
      ) : as === "select" ? (
        <select name={name} required={required} style={sharedStyle} defaultValue="">
          <option value="" disabled>
            Pick one
          </option>
          {options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input name={name} type={type} required={required} style={sharedStyle} autoComplete="on" />
      )}
    </label>
  );
}
