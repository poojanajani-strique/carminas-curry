import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";

type CtaData = {
  title: string;
  body: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export function FinalCta({ data, bg = "saffron" }: { data: CtaData; bg?: "saffron" | "yellow" | "pink" | "lime" }) {
  const palette = {
    saffron: { bg: "var(--color-saffron)", fg: "var(--color-cream)", btn: "yellow" as const, btn2: "ghost" as const },
    yellow: { bg: "var(--color-yellow)", fg: "var(--color-ink)", btn: "saffron" as const, btn2: "ghost" as const },
    pink: { bg: "var(--color-pink)", fg: "var(--color-ink)", btn: "forest" as const, btn2: "ghost" as const },
    lime: { bg: "var(--color-lime)", fg: "var(--color-forest)", btn: "saffron" as const, btn2: "ghost" as const },
  };
  const p = palette[bg];

  return (
    <section
      style={{
        background: p.bg,
        color: p.fg,
        paddingTop: 144,
        paddingBottom: 144,
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Decorative blob */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "20%",
          right: "-8%",
          width: 380,
          height: 380,
          borderRadius: "50%",
          background: bg === "saffron" ? "var(--color-yellow)" : "var(--color-saffron)",
          opacity: 0.3,
          filter: "blur(2px)",
        }}
      />

      <Container width="lg">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto relative">
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(48px, 7vw, 96px)",
                lineHeight: 0.98,
                color: p.fg,
              }}
            >
              {data.title}
            </h2>
            <p
              className="mt-6 mx-auto"
              style={{
                fontSize: "clamp(18px, 1.6vw, 22px)",
                lineHeight: 1.5,
                color: p.fg,
                opacity: 0.92,
                maxWidth: 580,
              }}
            >
              {data.body}
            </p>

            {(data.primaryCta || data.secondaryCta) && (
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                {data.primaryCta && (
                  <Button href={data.primaryCta.href} variant={p.btn} showArrow>
                    {data.primaryCta.label}
                  </Button>
                )}
                {data.secondaryCta && (
                  <Button href={data.secondaryCta.href} variant={p.btn2}>
                    {data.secondaryCta.label}
                  </Button>
                )}
              </div>
            )}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
