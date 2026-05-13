import { story } from "@/lib/content";
import { PageHero } from "@/components/sections/page-hero";
import { StoryChapters } from "@/components/sections/story-chapters";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = {
  title: story.meta.title,
  description: story.meta.description,
};

export default function StoryPage() {
  return (
    <>
      <PageHero
        eyebrow={story.hero.eyebrow}
        title={story.hero.title}
        subtitle={story.hero.subtitle}
        image={story.hero.image}
        bg="cream"
      />
      <StoryChapters chapters={story.chapters} />
      <FinalCta data={story.finalCta} bg="yellow" />
    </>
  );
}
