import Image from "next/image";
import { MapPin, Phone, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import type { z } from "zod";
import type { homeSchema } from "@/content/_schema";

type Visit = z.infer<typeof homeSchema>["visit"];

export function Visit({ data }: { data: Visit }) {
  return (
    <Section bg="forest" py="lg" id="visit">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <FadeIn className="lg:col-span-7">
            <Eyebrow className="!opacity-80" >{data.eyebrow}</Eyebrow>
            <h2
              className="font-display mt-4"
              style={{
                fontSize: "clamp(40px, 5.6vw, 72px)",
                lineHeight: 1.02,
                color: "var(--color-cream)",
              }}
            >
              {data.title}
            </h2>
            <p
              className="mt-5"
              style={{
                fontSize: 19,
                lineHeight: 1.55,
                color: "var(--color-cream)",
                opacity: 0.86,
                maxWidth: 540,
              }}
            >
              {data.body}
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div
                style={{
                  background: "rgba(255,242,230,0.08)",
                  border: "1px solid rgba(255,242,230,0.18)",
                  borderRadius: 24,
                  padding: 24,
                }}
              >
                <div
                  className="inline-flex items-center justify-center"
                  style={{
                    width: 44,
                    height: 44,
                    background: "var(--color-yellow)",
                    color: "var(--color-forest)",
                    borderRadius: 999,
                  }}
                >
                  <MapPin size={20} />
                </div>
                <h3 className="mt-4 font-display" style={{ fontSize: 22, color: "var(--color-cream)" }}>
                  Address
                </h3>
                <p className="mt-2" style={{ fontSize: 15, color: "var(--color-cream)", opacity: 0.85, lineHeight: 1.55 }}>
                  {data.address}
                </p>
              </div>

              <div
                style={{
                  background: "rgba(255,242,230,0.08)",
                  border: "1px solid rgba(255,242,230,0.18)",
                  borderRadius: 24,
                  padding: 24,
                }}
              >
                <div
                  className="inline-flex items-center justify-center"
                  style={{
                    width: 44,
                    height: 44,
                    background: "var(--color-saffron)",
                    color: "var(--color-cream)",
                    borderRadius: 999,
                  }}
                >
                  <Phone size={20} />
                </div>
                <h3 className="mt-4 font-display" style={{ fontSize: 22, color: "var(--color-cream)" }}>
                  Phone
                </h3>
                <a
                  href={`tel:${data.phone.replace(/\s/g, "")}`}
                  className="mt-2 block underline-offset-4 hover:underline"
                  style={{ fontSize: 15, color: "var(--color-cream)", opacity: 0.85, lineHeight: 1.55 }}
                >
                  {data.phone}
                </a>
              </div>
            </div>

            <div
              className="mt-6"
              style={{
                background: "rgba(255,242,230,0.08)",
                border: "1px solid rgba(255,242,230,0.18)",
                borderRadius: 24,
                padding: 24,
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="inline-flex items-center justify-center"
                  style={{
                    width: 44,
                    height: 44,
                    background: "var(--color-yellow)",
                    color: "var(--color-ink)",
                    borderRadius: 999,
                  }}
                >
                  <Clock size={20} />
                </div>
                <h3 className="font-display" style={{ fontSize: 22, color: "var(--color-cream)" }}>
                  Open Hours
                </h3>
              </div>

              <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-8">
                {data.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-3">
                    <dt style={{ fontSize: 14, color: "var(--color-cream)", opacity: 0.85 }}>{h.day}</dt>
                    <dd style={{ fontSize: 14, color: "var(--color-cream)" }}>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={`tel:${data.phone.replace(/\s/g, "")}`} variant="yellow" showArrow>
                Call us
              </Button>
              <Button
                href="https://share.google/OqOzWwzDB8rVPqHCr"
                variant="lime"
                external
              >
                Open in Maps
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="lg:col-span-5">
            <div
              className="relative"
              style={{
                aspectRatio: "4 / 5",
                borderRadius: 24,
                overflow: "hidden",
                background: "var(--color-cream-deep)",
                boxShadow: "0 30px 60px -28px rgba(0,0,0,0.4)",
              }}
            >
              <Image
                src={data.image.src}
                alt={data.image.alt}
                fill
                sizes="(max-width: 1024px) 90vw, 480px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
