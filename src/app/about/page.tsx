import { about } from "@/lib/content";
import { PageHero } from "@/components/sections/page-hero";
import { AboutValues } from "@/components/sections/about-values";
import { AboutTeam } from "@/components/sections/about-team";
import { PressQuote } from "@/components/sections/press-quote";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = {
  title: about.meta.title,
  description: about.meta.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        subtitle={about.hero.subtitle}
        image={about.hero.image}
        bg="cream"
      />
      <AboutValues data={about.values} />
      <AboutTeam data={about.team} />
      <PressQuote quote={about.pressQuote.quote} source={about.pressQuote.source} />
      <FinalCta data={about.finalCta} bg="saffron" />
    </>
  );
}
