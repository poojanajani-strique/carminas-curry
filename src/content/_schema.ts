import { z } from "zod";

const meta = z.object({
  title: z.string(),
  description: z.string(),
  ogImage: z.string().optional(),
});

const cta = z.object({
  label: z.string(),
  href: z.string(),
  variant: z.enum(["primary", "ghost"]).optional(),
});

const image = z.object({
  src: z.string(),
  alt: z.string(),
  credit: z.string().optional(),
});

/* ── HOME ────────────────────────────────────────────────────────────── */
export const homeSchema = z.object({
  meta,
  hero: z.object({
    eyebrow: z.string(),
    title: z.string(),
    subtitle: z.string(),
    primaryCta: cta,
    secondaryCta: cta,
    image: image,
  }),
  marquee: z.object({
    items: z.array(z.string()).min(6),
  }),
  whatWeDo: z.object({
    eyebrow: z.string(),
    title: z.string(),
    body: z.string(),
    cards: z
      .array(
        z.object({
          icon: z.enum(["pot", "leaf", "fire", "clock", "rupee", "spoon"]),
          title: z.string(),
          body: z.string(),
          color: z.enum(["saffron", "yellow", "forest", "cream-deep"]),
        })
      )
      .length(6),
  }),
  featuredDishes: z.object({
    eyebrow: z.string(),
    title: z.string(),
    body: z.string(),
    items: z
      .array(
        z.object({
          name: z.string(),
          price: z.string(),
          spice: z.enum(["mild", "medium", "hot"]),
          description: z.string(),
          image: image,
          tag: z.string().optional(),
          veg: z.boolean().optional(),
        })
      )
      .min(4),
    cta: cta,
  }),
  howItWorks: z.object({
    eyebrow: z.string(),
    title: z.string(),
    steps: z
      .array(
        z.object({
          number: z.string(),
          title: z.string(),
          body: z.string(),
        })
      )
      .length(4),
  }),
  story: z.object({
    eyebrow: z.string(),
    title: z.string(),
    body: z.string(),
    pullQuote: z.string(),
    image: image,
    cta: cta,
  }),
  testimonials: z.object({
    eyebrow: z.string(),
    title: z.string(),
    items: z
      .array(
        z.object({
          quote: z.string(),
          name: z.string(),
          role: z.string(),
          avatar: image,
        })
      )
      .length(3),
  }),
  visit: z.object({
    eyebrow: z.string(),
    title: z.string(),
    body: z.string(),
    address: z.string(),
    phone: z.string(),
    hours: z.array(z.object({ day: z.string(), time: z.string() })),
    image: image,
  }),
  faq: z.object({
    eyebrow: z.string(),
    title: z.string(),
    items: z.array(z.object({ q: z.string(), a: z.string() })).min(5),
  }),
  finalCta: z.object({
    title: z.string(),
    body: z.string(),
    primaryCta: cta,
    secondaryCta: cta,
  }),
});

/* ── MENU ────────────────────────────────────────────────────────────── */
export const menuSchema = z.object({
  meta,
  hero: z.object({
    eyebrow: z.string(),
    title: z.string(),
    subtitle: z.string(),
    image: image,
  }),
  cacuBowl: z.object({
    eyebrow: z.string(),
    title: z.string(),
    body: z.string(),
    callout: z.string(),
    columns: z
      .array(
        z.object({
          heading: z.string(),
          color: z.enum(["saffron", "yellow", "forest", "cream-deep"]),
          options: z
            .array(
              z.object({
                name: z.string(),
                note: z.string().optional(),
                veg: z.boolean(),
              })
            )
            .min(2),
        })
      )
      .length(3),
    curryDetails: z
      .array(
        z.object({
          name: z.string(),
          spice: z.enum(["mild", "medium", "hot"]),
          flavor: z.string(),
        })
      )
      .min(4),
  }),
  categories: z
    .array(
      z.object({
        slug: z.string(),
        name: z.string(),
        color: z.enum(["saffron", "yellow", "forest", "cream-deep"]),
        body: z.string(),
        items: z
          .array(
            z.object({
              name: z.string(),
              price: z.string(),
              description: z.string(),
              spice: z.enum(["none", "mild", "medium", "hot"]),
              tag: z.string().optional(),
              image: image.optional(),
              veg: z.boolean().optional(),
            })
          )
          .min(3),
      })
    )
    .min(4),
  finalCta: z.object({
    title: z.string(),
    body: z.string(),
    primaryCta: cta.optional(),
    secondaryCta: cta.optional(),
  }),
});

/* ── ABOUT ───────────────────────────────────────────────────────────── */
export const aboutSchema = z.object({
  meta,
  hero: z.object({
    eyebrow: z.string(),
    title: z.string(),
    subtitle: z.string(),
    image: image,
  }),
  values: z.object({
    title: z.string(),
    items: z
      .array(z.object({ title: z.string(), body: z.string(), color: z.string() }))
      .length(4),
  }),
  team: z.object({
    title: z.string(),
    body: z.string(),
    members: z
      .array(z.object({ name: z.string(), role: z.string(), bio: z.string(), avatar: image, photoCaption: z.string().optional() }))
      .min(3),
  }),
  pressQuote: z.object({ quote: z.string(), source: z.string() }),
  finalCta: z.object({
    title: z.string(),
    body: z.string(),
    primaryCta: cta,
    secondaryCta: cta,
  }),
});

/* ── STORY ───────────────────────────────────────────────────────────── */
export const storySchema = z.object({
  meta,
  hero: z.object({
    eyebrow: z.string(),
    title: z.string(),
    subtitle: z.string(),
    image: image,
  }),
  chapters: z
    .array(
      z.object({
        year: z.string(),
        title: z.string(),
        body: z.string(),
        image: image,
      })
    )
    .min(3),
  ingredients: z
    .object({
      title: z.string(),
      body: z.string(),
      items: z.array(z.object({ name: z.string(), where: z.string() })).min(4),
    })
    .optional(),
  finalCta: z.object({
    title: z.string(),
    body: z.string(),
    primaryCta: cta,
    secondaryCta: cta,
  }),
});

/* ── FRANCHISE ───────────────────────────────────────────────────────── */
export const franchiseSchema = z.object({
  meta,
  hero: z.object({
    eyebrow: z.string(),
    title: z.string(),
    subtitle: z.string(),
    image: image,
  }),
  why: z.object({
    eyebrow: z.string(),
    title: z.string(),
    body: z.string(),
    cards: z
      .array(
        z.object({
          title: z.string(),
          body: z.string(),
          color: z.enum(["saffron", "yellow", "forest", "cream-deep"]),
        })
      )
      .length(4),
  }),
  numbers: z.object({
    title: z.string(),
    items: z
      .array(
        z.object({
          stat: z.string(),
          label: z.string(),
        })
      )
      .length(4),
  }),
  steps: z.object({
    eyebrow: z.string(),
    title: z.string(),
    items: z
      .array(
        z.object({
          number: z.string(),
          title: z.string(),
          body: z.string(),
        })
      )
      .length(5),
  }),
  expectations: z.object({
    title: z.string(),
    body: z.string(),
    items: z.array(z.object({ title: z.string(), body: z.string() })).min(4),
  }),
  faq: z.object({
    eyebrow: z.string(),
    title: z.string(),
    items: z.array(z.object({ q: z.string(), a: z.string() })).min(4),
  }),
  finalCta: z.object({
    title: z.string(),
    body: z.string(),
    primaryCta: cta,
    secondaryCta: cta,
  }),
});

/* ── CONTACT ─────────────────────────────────────────────────────────── */
export const contactSchema = z.object({
  meta,
  hero: z.object({
    eyebrow: z.string(),
    title: z.string(),
    subtitle: z.string(),
  }),
  locations: z
    .array(
      z.object({
        status: z.enum(["open", "coming-soon"]),
        name: z.string(),
        city: z.string(),
        country: z.string().optional(),
        address: z.string().optional(),
        addressLine2: z.string().optional(),
        phone: z.string().optional(),
        email: z.string().optional(),
        hours: z.array(z.object({ day: z.string(), time: z.string() })).optional(),
        mapEmbedQuery: z.string().optional(),
        directionsUrl: z.string().optional(),
        eta: z.string().optional(),
      })
    )
    .min(1),
  faq: z.object({
    title: z.string(),
    items: z.array(z.object({ q: z.string(), a: z.string() })).min(4),
  }),
});

/* ── GLOBAL (shared nav, footer) ─────────────────────────────────────── */
export const globalSchema = z.object({
  brand: z.object({ name: z.string(), tagline: z.string() }),
  nav: z.array(z.object({ label: z.string(), href: z.string() })),
  cta: cta,
  footer: z.object({
    about: z.string(),
    address: z.string(),
    phone: z.string(),
    whatsapp: z.string(),
    email: z.string(),
    socials: z.array(z.object({ label: z.string(), href: z.string() })),
    columns: z.array(
      z.object({
        title: z.string(),
        links: z.array(z.object({ label: z.string(), href: z.string() })),
      })
    ),
    legal: z.string(),
  }),
});
