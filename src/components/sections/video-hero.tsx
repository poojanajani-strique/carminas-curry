"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { AnimatedHeadline } from "@/components/motion/animated-headline";
import type { z } from "zod";
import type { homeSchema } from "@/content/_schema";

type Hero = z.infer<typeof homeSchema>["hero"];

export function VideoHero({ data }: { data: Hero }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [canPlay, setCanPlay] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    setIsMobile(mobile);
    // On mobile or reduced-motion, keep the poster — autoplaying HD video
    // burns battery and hurts the LCP
    if (reduced || mobile) return;
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
  }, []);

  return (
    <section
      className="relative"
      style={{
        height: "min(720px, 88vh)",
        minHeight: 600,
        overflow: "hidden",
        background: "var(--color-forest)",
        color: "var(--color-cream)",
      }}
    >
      {/* Background: video on desktop, poster on mobile */}
      {!isMobile && (
        <video
          ref={videoRef}
          src="/videos/hero-bg.mp4"
          poster="/images/hero-bg-poster.jpg"
          muted
          playsInline
          loop
          autoPlay
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setCanPlay(true)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: canPlay ? 1 : 0,
            transition: "opacity 800ms ease",
          }}
        />
      )}
      {/* Poster fallback — shown on mobile + while video loads */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url(/images/hero-bg-poster.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: canPlay && !isMobile ? 0 : 1,
          transition: "opacity 600ms ease",
        }}
      />

      {/* Atmospheric overlay — darkened bottom + warm tint to push the
          cream text forward on whatever the video happens to show */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(18,58,20,0.55) 0%, rgba(18,58,20,0.42) 35%, rgba(18,58,20,0.78) 100%)",
        }}
      />
      {/* Saffron color wash — gives the video a brand feel */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(60% 80% at 70% 25%, rgba(252,97,45,0.18), transparent 70%)",
          mixBlendMode: "screen",
        }}
      />

      {/* Content */}
      <Container>
        <div
          className="relative h-full flex flex-col justify-center"
          style={{ height: "min(720px, 88vh)", minHeight: 600, paddingTop: 96 }}
        >
          <div style={{ maxWidth: 920 }}>
            <Eyebrow style={{ color: "var(--color-yellow)", opacity: 1 }}>
              {data.eyebrow}
            </Eyebrow>
            <div style={{ marginTop: 18 }}>
              <AnimatedHeadline
                text={data.title}
                className="font-display"
                style={{
                  fontSize: "clamp(56px, 9vw, 120px)",
                  lineHeight: 0.96,
                  letterSpacing: "-0.005em",
                  color: "var(--color-cream)",
                  textShadow: "0 2px 20px rgba(0,0,0,0.4)",
                }}
              />
            </div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6"
              style={{
                fontSize: "clamp(17px, 1.5vw, 21px)",
                lineHeight: 1.55,
                color: "var(--color-cream)",
                opacity: 0.94,
                maxWidth: 640,
                textShadow: "0 1px 12px rgba(0,0,0,0.3)",
              }}
            >
              {data.subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Button href={data.primaryCta.href} variant="yellow" showArrow>
                {data.primaryCta.label}
              </Button>
              <Button
                href={data.secondaryCta.href}
                variant="ghost"
                className="!border-[var(--color-cream)] !text-[var(--color-cream)] hover:!bg-[var(--color-cream)] hover:!text-[var(--color-ink)]"
              >
                {data.secondaryCta.label}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.05, duration: 0.7 }}
              className="mt-10 flex flex-wrap gap-x-7 gap-y-2 text-[14px]"
              style={{ color: "var(--color-cream)", opacity: 0.86 }}
            >
              <span>Open every day · 10 AM to 10 PM</span>
            </motion.div>
          </div>
        </div>
      </Container>

      {/* Tiny scroll hint at the bottom */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 11,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--color-cream)",
          opacity: 0.7,
        }}
      >
        Scroll for the menu
      </div>
    </section>
  );
}
