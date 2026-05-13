import { menu } from "@/lib/content";
import { PageHero } from "@/components/sections/page-hero";
import { MenuCacuBowl } from "@/components/sections/menu-cacu-bowl";
import { MenuCategories } from "@/components/sections/menu-categories";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = {
  title: menu.meta.title,
  description: menu.meta.description,
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow={menu.hero.eyebrow}
        title={menu.hero.title}
        subtitle={menu.hero.subtitle}
        image={menu.hero.image}
        bg="cream"
      />
      <MenuCacuBowl data={menu.cacuBowl} />
      <MenuCategories categories={menu.categories} />
      <FinalCta data={menu.finalCta} bg="yellow" />
    </>
  );
}
