import {
  homeSchema,
  menuSchema,
  aboutSchema,
  storySchema,
  contactSchema,
  franchiseSchema,
  globalSchema,
} from "@/content/_schema";

import homeJson from "@/content/home.json";
import menuJson from "@/content/menu.json";
import aboutJson from "@/content/about.json";
import storyJson from "@/content/story.json";
import contactJson from "@/content/contact.json";
import franchiseJson from "@/content/franchise.json";
import globalJson from "@/content/global.json";

export const home = homeSchema.parse(homeJson);
export const menu = menuSchema.parse(menuJson);
export const about = aboutSchema.parse(aboutJson);
export const story = storySchema.parse(storyJson);
export const contact = contactSchema.parse(contactJson);
export const franchise = franchiseSchema.parse(franchiseJson);
export const global = globalSchema.parse(globalJson);
