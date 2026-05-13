import { franchise } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHero } from "@/components/sections/page-hero";
import { FranchiseWhy } from "@/components/sections/franchise-why";
import { FranchiseNumbers } from "@/components/sections/franchise-numbers";
import { FranchiseSteps } from "@/components/sections/franchise-steps";
import { FranchiseExpectations } from "@/components/sections/franchise-expectations";
import { FranchiseForm } from "@/components/sections/franchise-form";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = {
  title: franchise.meta.title,
  description: franchise.meta.description,
};

export default function FranchisePage() {
  return (
    <>
      <PageHero
        eyebrow={franchise.hero.eyebrow}
        title={franchise.hero.title}
        subtitle={franchise.hero.subtitle}
        image={franchise.hero.image}
        bg="cream"
      />
      <FranchiseWhy data={franchise.why} />
      <FranchiseNumbers data={franchise.numbers} />
      <FranchiseSteps data={franchise.steps} />
      <FranchiseExpectations data={franchise.expectations} />

      {/* Form */}
      <section
        id="franchise-form"
        style={{
          background: "var(--color-cream)",
          paddingTop: 128,
          paddingBottom: 128,
        }}
      >
        <Container width="lg">
          <div className="text-center max-w-2xl mx-auto">
            <Eyebrow>APPLICATION</Eyebrow>
            <h2
              className="font-display mt-4"
              style={{
                fontSize: "clamp(40px, 5.6vw, 72px)",
                lineHeight: 1.02,
              }}
            >
              Apply with this form.
            </h2>
            <p
              className="mt-4"
              style={{
                fontSize: 18,
                lineHeight: 1.55,
                color: "var(--color-ink-soft)",
              }}
            >
              We read every form ourselves, within five working days. If you fit, we&apos;ll call.
              If you don&apos;t, we&apos;ll write back politely.
            </p>
          </div>

          <div className="mt-12">
            <FranchiseForm />
          </div>
        </Container>
      </section>

      <Faq
        eyebrow={franchise.faq.eyebrow}
        title={franchise.faq.title}
        items={franchise.faq.items}
        bg="paper"
      />
      <FinalCta data={franchise.finalCta} bg="saffron" />
    </>
  );
}
