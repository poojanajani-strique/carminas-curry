"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { AnimatedHeadline } from "@/components/motion/animated-headline";
import type { z } from "zod";
import type { homeSchema } from "@/content/_schema";

type Hero = z.infer<typeof homeSchema>["hero"];

export function Hero({ data }: { data: Hero }) {
  return (
    <section
      className="relative"
      style={{
        background: "var(--color-cream)",
        paddingTop: 140,
        paddingBottom: 80,
        overflow: "hidden",
      }}
    >
      {/* Decorative blob — single yellow accent */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          top: -140,
          right: -140,
          width: 480,
          height: 480,
          borderRadius: "50%",
          background: "var(--color-yellow)",
          opacity: 0.55,
          filter: "blur(2px)",
        }}
      />

      <Container>
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            {data.eyebrow && <Eyebrow>{data.eyebrow}</Eyebrow>}
            <div style={{ marginTop: data.eyebrow ? 18 : 0 }}>
              <AnimatedHeadline
                text={data.title}
                className="font-display"
                style={{
                  fontSize: "clamp(56px, 9vw, 112px)",
                  lineHeight: 0.96,
                  letterSpacing: "0.005em",
                  color: "var(--color-ink)",
                }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-2xl"
              style={{
                fontSize: "clamp(17px, 1.6vw, 21px)",
                lineHeight: 1.55,
                color: "var(--color-ink-soft)",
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
              <Button href={data.primaryCta.href} variant="primary" showArrow>
                {data.primaryCta.label}
              </Button>
              <Button href={data.secondaryCta.href} variant="ghost" external={data.secondaryCta.href.startsWith("http")}>
                {data.secondaryCta.label}
              </Button>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative">
            {/* Main photo card — 4:5 ingredient close-up */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden"
              style={{
                borderRadius: 28,
                aspectRatio: "4 / 5",
                background: "var(--color-paper)",
                boxShadow:
                  "0 40px 80px -24px rgba(18,58,20,0.22), 0 8px 24px -6px rgba(18,58,20,0.10)",
              }}
            >
              <Image
                src={data.image.src}
                alt={data.image.alt}
                fill
                sizes="(max-width: 1024px) 90vw, 540px"
                style={{ objectFit: "cover" }}
                priority
              />
              {/* Subtle vignette so the badge stays readable on bright photos */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(18,58,20,0.20) 0%, rgba(18,58,20,0) 22%, rgba(18,58,20,0) 78%, rgba(18,58,20,0.18) 100%)",
                }}
              />

            </motion.div>

            {/* Saffron seal — top-right, overlapping the main card */}
            <motion.div
              initial={{ rotate: 8, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 8, opacity: 1, scale: 1 }}
              transition={{ delay: 1.0, duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
              className="absolute font-secondary hidden sm:flex"
              style={{
                top: -32,
                right: -28,
                width: 148,
                height: 148,
                background: "var(--color-saffron)",
                color: "var(--color-cream)",
                borderRadius: 999,
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                fontSize: 13,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                lineHeight: 1.45,
                padding: 18,
                boxShadow: "0 18px 32px -10px rgba(252,97,45,0.55)",
                border: "3px solid var(--color-cream)",
              }}
            >
              <span>
                Open<br/>
                10 to 10<br/>
                Every Day
              </span>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
