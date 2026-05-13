"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Send } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

export function FranchiseForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    // Tag this submission so /api/contact can route it to the franchise inbox
    (data as Record<string, unknown>).topic = "Franchise enquiry";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Network error");
      setStatus("success");
      form.reset();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        style={{
          padding: 48,
          textAlign: "center",
          borderRadius: 24,
          background: "var(--color-cream-deep)",
          color: "var(--color-forest)",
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
          Got it. Thank you.
        </h3>
        <p className="mt-3" style={{ fontSize: 16, lineHeight: 1.55, maxWidth: 460, margin: "12px auto 0" }}>
          Marisa or Jude will read your application within five working days. If we want
          to take it forward, we&apos;ll call you. If we don&apos;t, you&apos;ll get a short
          note. We won&apos;t leave you hanging.
        </p>
      </div>
    );
  }

  return (
    <form
      id="franchise-form"
      onSubmit={onSubmit}
      style={{
        background: "var(--color-paper)",
        borderRadius: 24,
        border: "1px solid var(--color-rule)",
        padding: 32,
      }}
    >
      <h3 className="font-display" style={{ fontSize: 32, lineHeight: 1.05 }}>
        Apply to run a Carmina&apos;s.
      </h3>
      <p style={{ fontSize: 14, color: "var(--color-mute)", marginTop: 8, lineHeight: 1.5 }}>
        Twelve fields. Should take you eight minutes. Answer honestly. We&apos;ll find out the
        rest in the call.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7">
        <Field label="Your full name" name="name" required />
        <Field label="Phone or WhatsApp" name="phone" type="tel" required />
        <Field label="Email" name="email" type="email" required />
        <Field
          label="City you want to open in"
          name="city"
          required
          placeholder="e.g. Mumbai, Pune, Bengaluru, Delhi"
        />
      </div>

      <div className="mt-4">
        <Field
          label="What do you do today?"
          name="background"
          as="textarea"
          rows={3}
          required
          placeholder="One paragraph. Your job, your business, what you've done with food (or never)."
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        <Field
          label="Investment range you're prepared to commit"
          name="investment"
          as="select"
          required
          options={[
            "Under ₹15 lakhs (we'll chat but it's tight)",
            "₹15 to 20 lakhs",
            "₹20 to 30 lakhs",
            "₹30 lakhs and above",
            "I want to discuss financing options"
          ]}
        />
        <Field
          label="When are you ready to open?"
          name="timeline"
          as="select"
          required
          options={[
            "Within 3 months. I have a location ready",
            "3 to 6 months",
            "6 to 12 months",
            "Just exploring for now"
          ]}
        />
      </div>

      <div className="mt-4">
        <Field
          label="Will you be cooking yourself, six days a week?"
          name="hands_on"
          as="select"
          required
          options={[
            "Yes. I'll be at the outlet every day for the first 18 months",
            "Mostly. I'll be there 4 or 5 days a week",
            "No. I plan to hire a manager (please read our requirements before applying)"
          ]}
        />
      </div>

      <div className="mt-4">
        <Field
          label="Why Carmina's specifically? (Not a sales pitch. Just honest reasoning.)"
          name="why"
          as="textarea"
          rows={4}
          required
          placeholder="Two paragraphs at most."
        />
      </div>

      <div className="mt-4">
        <Field
          label="Anything else we should know?"
          name="message"
          as="textarea"
          rows={3}
          placeholder="Optional. Family circumstances, partner involvement, location specifics, anything."
        />
      </div>

      <AnimatePresence>
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{ color: "var(--color-saffron)", fontSize: 14, marginTop: 16 }}
          >
            Couldn&apos;t send. {errorMsg}. Try again, or write to{" "}
            <a href="mailto:info@carminascurry.com" className="underline">info@carminascurry.com</a>.
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-7 flex items-center justify-between gap-4">
        <p style={{ fontSize: 13, color: "var(--color-mute)", maxWidth: 380, lineHeight: 1.5 }}>
          We won&apos;t share your details with anyone. We read every form ourselves.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-pill"
          style={{
            background: "var(--color-saffron)",
            color: "var(--color-cream)",
            opacity: status === "submitting" ? 0.6 : 1,
            cursor: status === "submitting" ? "wait" : "pointer",
          }}
        >
          {status === "submitting" ? "Sending..." : "Send application"}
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
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  as?: "input" | "textarea" | "select";
  rows?: number;
  options?: string[];
  placeholder?: string;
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
        <textarea
          name={name}
          required={required}
          rows={rows ?? 4}
          placeholder={placeholder}
          style={sharedStyle}
        />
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
        <input
          name={name}
          type={type}
          required={required}
          style={sharedStyle}
          autoComplete="on"
          placeholder={placeholder}
        />
      )}
    </label>
  );
}
