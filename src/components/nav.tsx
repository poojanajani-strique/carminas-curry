"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import type { z } from "zod";
import type { globalSchema } from "@/content/_schema";

type Global = z.infer<typeof globalSchema>;

export function Nav({ data }: { data: Global }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    let lastState = window.scrollY > 8;
    setScrolled(lastState);
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const next = window.scrollY > 8;
        if (next !== lastState) {
          lastState = next;
          setScrolled(next);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock body scroll when mobile open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled ? "bg-[var(--color-cream)] border-b border-[var(--color-rule)]" : "bg-transparent"
      )}
      style={{ paddingTop: 14, paddingBottom: 14 }}
    >
      <div
        className="mx-auto flex w-full items-center justify-between px-5 sm:px-7 md:px-10"
        style={{ maxWidth: 1320 }}
      >
        <Link
          href="/"
          aria-label="Carmina's Curry, home"
          className="block"
          onClick={() => setOpen(false)}
          style={{ width: 168, height: 56, position: "relative" }}
        >
          <Image
            src="/images/carminas-black-cropped.png"
            alt="Carmina's Curry"
            fill
            sizes="200px"
            style={{ objectFit: "contain", objectPosition: "left center" }}
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {data.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] font-semibold hover:opacity-60 transition-opacity"
              style={{ color: "var(--color-ink)" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex items-center justify-center"
          onClick={() => setOpen((o) => !o)}
          style={{
            width: 44,
            height: 44,
            borderRadius: 999,
            background: open ? "var(--color-ink)" : "var(--color-saffron)",
            color: "var(--color-cream)",
          }}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div
          className="md:hidden fixed inset-0 top-[68px] bg-[var(--color-cream)]"
          style={{ zIndex: 30 }}
        >
          <div className="px-6 pt-10 pb-12 flex flex-col gap-6 h-full">
            {data.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-[40px] leading-tight"
                style={{ color: "var(--color-ink)" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
