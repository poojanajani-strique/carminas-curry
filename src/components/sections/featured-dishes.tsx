import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import type { z } from "zod";
import type { homeSchema } from "@/content/_schema";

type Featured = z.infer<typeof homeSchema>["featuredDishes"];

function Chilli({ active, size = 18 }: { active: boolean; size?: number }) {
  return (
    <span
      className="relative inline-block"
      style={{
        width: size,
        height: size,
        opacity: active ? 1 : 0.3,
        filter: active ? "none" : "grayscale(1)",
      }}
    >
      <Image
        src="/images/chilli-image.png"
        alt=""
        fill
        sizes="18px"
        style={{ objectFit: "contain" }}
        aria-hidden
      />
    </span>
  );
}

function SpiceMeter({ level }: { level: "mild" | "medium" | "hot" }) {
  const count = level === "mild" ? 1 : level === "medium" ? 2 : 3;
  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`Spice level: ${level}`}
    >
      {[0, 1, 2].map((i) => (
        <Chilli key={i} active={i < count} />
      ))}
    </span>
  );
}

export function FeaturedDishes({ data }: { data: Featured }) {
  return (
    <Section bg="paper" py="lg" id="dishes">
      <Container>
        <FadeIn>
          <div className="max-w-3xl">
            <Eyebrow>{data.eyebrow}</Eyebrow>
            <h2
              className="font-display mt-4"
              style={{
                fontSize: "clamp(40px, 5.6vw, 72px)",
                lineHeight: 1.02,
              }}
            >
              {data.title}
            </h2>
            <p
              className="mt-5"
              style={{
                fontSize: "clamp(17px, 1.5vw, 20px)",
                lineHeight: 1.55,
                color: "var(--color-ink-soft)",
                maxWidth: 620,
              }}
            >
              {data.body}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {data.items.map((dish, i) => (
            <article
              key={dish.name}
              className="animate-fade-in-up overflow-hidden"
              style={{
                background: "var(--color-cream)",
                borderRadius: 24,
                animationDelay: `${i * 0.06}s`,
                animationFillMode: "both",
                opacity: 0,
                border: "1px solid var(--color-rule)",
              }}
            >
              <div
                className="relative"
                style={{
                  aspectRatio: "4 / 3",
                  background: "var(--color-cream-deep)",
                }}
              >
                <Image
                  src={dish.image.src}
                  alt={dish.image.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 360px"
                  style={{ objectFit: "cover" }}
                />
                <span
                  className="absolute"
                  style={{
                    top: 14,
                    left: 14,
                    background: "var(--color-cream)",
                    padding: "6px 10px",
                    borderRadius: 100,
                    display: "inline-flex",
                    alignItems: "center",
                  }}
                >
                  <SpiceMeter level={dish.spice} />
                </span>
                {typeof dish.veg === "boolean" && (
                  <span
                    aria-label={dish.veg ? "Vegetarian" : "Non-vegetarian"}
                    title={dish.veg ? "Vegetarian" : "Non-vegetarian"}
                    style={{
                      position: "absolute",
                      top: 14,
                      right: 14,
                      width: 22,
                      height: 22,
                      border: `2px solid ${dish.veg ? "#0a8a3a" : "#c1272d"}`,
                      background: "var(--color-cream)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 2,
                    }}
                  >
                    {dish.veg ? (
                      <span
                        aria-hidden
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          background: "#0a8a3a",
                        }}
                      />
                    ) : (
                      <span
                        aria-hidden
                        style={{
                          width: 0,
                          height: 0,
                          borderLeft: "6px solid transparent",
                          borderRight: "6px solid transparent",
                          borderBottom: "9px solid #c1272d",
                        }}
                      />
                    )}
                  </span>
                )}
                {dish.price && (
                  <span
                    className="absolute"
                    style={{
                      bottom: 14,
                      right: 14,
                      background: "var(--color-ink)",
                      color: "var(--color-cream)",
                      padding: "6px 12px",
                      borderRadius: 100,
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {dish.price}
                  </span>
                )}
              </div>

              <div style={{ padding: 24 }}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display" style={{ fontSize: 30, lineHeight: 1.05 }}>
                    {dish.name}
                  </h3>
                </div>
                <p
                  className="mt-3"
                  style={{
                    fontSize: 15,
                    lineHeight: 1.55,
                    color: "var(--color-ink-soft)",
                  }}
                >
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-center mt-14">
          <Button href={data.cta.href} variant="primary" showArrow>
            {data.cta.label}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
