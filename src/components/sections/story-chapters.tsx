import Image from "next/image";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion/fade-in";

type Chapters = {
  year: string;
  title: string;
  body: string;
  image: { src: string; alt: string };
}[];

export function StoryChapters({ chapters }: { chapters: Chapters }) {
  return (
    <section
      style={{
        background: "var(--color-cream)",
        paddingTop: 128,
        paddingBottom: 128,
      }}
    >
      <Container>
        <FadeIn>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(40px, 5.6vw, 72px)",
              lineHeight: 1.02,
              maxWidth: 720,
            }}
          >
            How we cook, where the food comes from, and why we&apos;re here.
          </h2>
        </FadeIn>

        <div className="mt-20 flex flex-col gap-28">
          {chapters.map((ch, i) => {
            const reverse = i % 2 === 1;
            return (
              <FadeIn key={ch.year}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div
                    className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}
                  >
                    <h3
                      className="font-display"
                      style={{
                        fontSize: "clamp(28px, 3.6vw, 44px)",
                        lineHeight: 1.1,
                      }}
                    >
                      {ch.title}
                    </h3>
                    <p
                      className="mt-5"
                      style={{
                        fontSize: 17,
                        lineHeight: 1.65,
                        color: "var(--color-ink-soft)",
                        maxWidth: 540,
                      }}
                    >
                      {ch.body}
                    </p>
                  </div>

                  <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
                    <div
                      className="relative"
                      style={{
                        aspectRatio: "4 / 3",
                        borderRadius: 24,
                        overflow: "hidden",
                        background: "var(--color-paper)",
                      }}
                    >
                      <Image
                        src={ch.image.src}
                        alt={ch.image.alt}
                        fill
                        sizes="(max-width: 1024px) 90vw, 540px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
