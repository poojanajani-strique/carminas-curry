import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { AnimatedHeadline } from "@/components/motion/animated-headline";
import { FadeIn } from "@/components/motion/fade-in";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  bg = "cream",
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  image?: { src: string; alt: string };
  bg?: "cream" | "yellow" | "lime" | "pink" | "forest" | "saffron";
}) {
  const bgMap = {
    cream: { bg: "var(--color-cream)", text: "var(--color-ink)" },
    yellow: { bg: "var(--color-yellow)", text: "var(--color-ink)" },
    lime: { bg: "var(--color-lime)", text: "var(--color-forest)" },
    pink: { bg: "var(--color-pink)", text: "var(--color-ink)" },
    forest: { bg: "var(--color-forest)", text: "var(--color-cream)" },
    saffron: { bg: "var(--color-saffron)", text: "var(--color-cream)" },
  };
  const c = bgMap[bg];

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: c.bg,
        color: c.text,
        paddingTop: 144,
        paddingBottom: 96,
      }}
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className={image ? "lg:col-span-6" : "lg:col-span-12"}>
            <Eyebrow>{eyebrow}</Eyebrow>
            <div style={{ marginTop: 16 }}>
              <AnimatedHeadline
                text={title}
                className="font-display"
                style={{
                  fontSize: image
                    ? "clamp(40px, 6.5vw, 80px)"
                    : "clamp(48px, 8vw, 104px)",
                  lineHeight: 0.98,
                  color: c.text,
                }}
              />
            </div>
            <FadeIn delay={0.4}>
              <p
                className="mt-7"
                style={{
                  fontSize: "clamp(17px, 1.5vw, 21px)",
                  lineHeight: 1.55,
                  color: c.text,
                  opacity: 0.86,
                  maxWidth: 600,
                }}
              >
                {subtitle}
              </p>
            </FadeIn>
          </div>

          {image && (
            <FadeIn delay={0.3} className="lg:col-span-6">
              <div
                className="relative"
                style={{
                  aspectRatio: "4 / 3",
                  borderRadius: 24,
                  overflow: "hidden",
                  background: "var(--color-paper)",
                  boxShadow: "0 30px 60px -28px rgba(18,58,20,0.18)",
                }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 600px"
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>
            </FadeIn>
          )}
        </div>
      </Container>
    </section>
  );
}
