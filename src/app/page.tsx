import { home } from "@/lib/content";
import { Hero } from "@/components/sections/hero";
import { MarqueeStrip } from "@/components/sections/marquee-strip";
import { WhatWeDo } from "@/components/sections/what-we-do";
import { FeaturedDishes } from "@/components/sections/featured-dishes";
import { HowItWorks } from "@/components/sections/how-it-works";
import { StoryBlock } from "@/components/sections/story-block";
import { Testimonials } from "@/components/sections/testimonials";
import { Visit } from "@/components/sections/visit";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = {
  title: home.meta.title,
  description: home.meta.description,
};

export default function HomePage() {
  return (
    <>
      <Hero data={home.hero} />
      <MarqueeStrip items={home.marquee.items} />
      <WhatWeDo data={home.whatWeDo} />
      <FeaturedDishes data={home.featuredDishes} />
      <HowItWorks data={home.howItWorks} />
      <StoryBlock data={home.story} />
      <Testimonials data={home.testimonials} />
      <Visit data={home.visit} />
      <Faq eyebrow={home.faq.eyebrow} title={home.faq.title} items={home.faq.items} bg="cream" />
      <FinalCta data={home.finalCta} bg="saffron" />
    </>
  );
}
