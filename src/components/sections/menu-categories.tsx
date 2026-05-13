import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FadeIn } from "@/components/motion/fade-in";
import type { z } from "zod";
import type { menuSchema } from "@/content/_schema";

type Categories = z.infer<typeof menuSchema>["categories"];

const sectionBg: Record<string, { bg: string; text: string }> = {
  saffron:      { bg: "var(--color-saffron)",    text: "var(--color-cream)" },
  yellow:       { bg: "var(--color-yellow)",     text: "var(--color-ink)" },
  forest:       { bg: "var(--color-forest)",     text: "var(--color-cream)" },
  "cream-deep": { bg: "var(--color-cream-deep)", text: "var(--color-ink)" },
};

function Chilli({ active, size = 18 }: { active: boolean; size?: number }) {
  return (
    <span
      className="relative inline-block"
      style={{
        width: size,
        height: size,
        opacity: active ? 1 : 0.25,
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

function SpiceMeter({ level }: { level: "none" | "mild" | "medium" | "hot" }) {
  if (level === "none") return null;
  const count = level === "mild" ? 1 : level === "medium" ? 2 : 3;
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`Spice level: ${level}`}>
      {[0, 1, 2].map((i) => (
        <Chilli key={i} active={i < count} />
      ))}
    </span>
  );
}

export function MenuCategories({ categories }: { categories: Categories }) {
  return (
    <>
      {categories.map((cat, i) => {
        const c = sectionBg[cat.color];
        return (
          <section
            key={cat.slug}
            id={cat.slug}
            style={{
              background: c.bg,
              color: c.text,
              paddingTop: 96,
              paddingBottom: 96,
              borderTop: i === 0 ? "none" : "1px solid rgba(0,0,0,0.06)",
            }}
          >
            <Container>
              <FadeIn>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
                  <div className="lg:col-span-7">
                    <h2
                      className="font-display"
                      style={{
                        fontSize: "clamp(40px, 5.6vw, 72px)",
                        lineHeight: 1.02,
                        color: c.text,
                      }}
                    >
                      {cat.name}
                    </h2>
                  </div>
                  {cat.body && (
                    <div className="lg:col-span-5 lg:flex lg:items-end">
                      <p
                        className="lg:whitespace-nowrap"
                        style={{
                          fontSize: "clamp(13px, 1.05vw, 15px)",
                          lineHeight: 1.55,
                          color: c.text,
                          opacity: 0.9,
                        }}
                      >
                        {cat.body}
                      </p>
                    </div>
                  )}
                </div>
              </FadeIn>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {cat.items.map((item, j) => (
                  <article
                    key={item.name}
                    className="animate-fade-in-up relative"
                    style={{
                      background: "var(--color-cream)",
                      color: "var(--color-ink)",
                      borderRadius: 24,
                      overflow: "hidden",
                      animationDelay: `${j * 0.05}s`,
                      animationFillMode: "both",
                      opacity: 0,
                    }}
                  >
                    {item.veg === false && (
                      <span
                        aria-label="Non-vegetarian"
                        title="Non-vegetarian"
                        style={{
                          position: "absolute",
                          top: 16,
                          right: 16,
                          width: 16,
                          height: 16,
                          border: "1.5px solid #c1272d",
                          background: "var(--color-cream)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          zIndex: 2,
                        }}
                      >
                        <span
                          aria-hidden
                          style={{
                            width: 0,
                            height: 0,
                            borderLeft: "4px solid transparent",
                            borderRight: "4px solid transparent",
                            borderBottom: "6px solid #c1272d",
                          }}
                        />
                      </span>
                    )}
                    {item.image && (
                      <div
                        className="relative"
                        style={{
                          aspectRatio: "4 / 3",
                          background: "var(--color-cream-deep)",
                        }}
                      >
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          fill
                          sizes="(max-width: 640px) 92vw, 360px"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    )}

                    <div style={{ padding: 24 }}>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3
                          className="font-display"
                          style={{ fontSize: 26, lineHeight: 1.1 }}
                        >
                          {item.name}
                        </h3>
                        <span
                          style={{
                            fontSize: 14,
                            fontWeight: 700,
                            color: "var(--color-saffron)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {item.price}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 mt-2">
                        {cat.slug !== "small-plates" && <SpiceMeter level={item.spice} />}
                        {item.tag && (
                          <span
                            style={{
                              fontSize: 11,
                              fontWeight: 700,
                              letterSpacing: "0.1em",
                              color: "var(--color-saffron)",
                              textTransform: "uppercase",
                            }}
                          >
                            {item.tag}
                          </span>
                        )}
                      </div>

                      <p
                        className="mt-3"
                        style={{
                          fontSize: 14,
                          lineHeight: 1.55,
                          color: "var(--color-ink-soft)",
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </Container>
          </section>
        );
      })}
    </>
  );
}
