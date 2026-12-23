import type { Category, CategoryId } from "@/types";

export const categories: Category[] = [
  {
    id: "smartphones",
    name: "Smartphones",
    tagline: "Light, held in one hand.",
    description: "Titanium frames, long-range cameras and displays you can read at noon.",
    keywords: ["phone", "mobile"],
    heroSlug: "nexora-n1-pro",
  },
  {
    id: "laptops",
    name: "Laptops",
    tagline: "A studio that closes flat.",
    description: "Machined workstations for editing, compiling and everything after midnight.",
    keywords: ["notebook", "computer"],
    heroSlug: "meridian-16",
  },
  {
    id: "audio",
    name: "Audio",
    tagline: "Hear the room disappear.",
    description: "Headphones and earbuds tuned by ear, then checked by instrument.",
    keywords: ["headphones", "earbuds", "earphones"],
    heroSlug: "halo-max",
  },
  {
    id: "wearables",
    name: "Wearables",
    tagline: "Time, and what you did with it.",
    description: "Sapphire-faced watches with batteries measured in days.",
    keywords: ["smartwatch", "watch", "fitness"],
    heroSlug: "orbit",
  },
  {
    id: "gaming",
    name: "Gaming",
    tagline: "Input at the speed of thought.",
    description: "Keyboards, mice and controllers with hall-effect sensing throughout.",
    keywords: ["keyboard", "mouse", "controller", "gamepad"],
    heroSlug: "vector-75",
  },
  {
    id: "cameras",
    name: "Cameras",
    tagline: "Glass first. Everything else second.",
    description: "Full-frame and pocket cameras built around fast, quiet lenses.",
    keywords: ["photography", "mirrorless"],
    heroSlug: "lumen-r",
  },
  {
    id: "speakers",
    name: "Speakers",
    tagline: "Fill the room, not the shelf.",
    description: "Wireless speakers that measure your space and tune themselves to it.",
    keywords: ["wireless speaker", "bluetooth speaker"],
    heroSlug: "monolith",
  },
  {
    id: "tablets",
    name: "Tablets",
    tagline: "A blank page with a processor.",
    description: "Thin, bright slates with a stylus that keeps up with your hand.",
    keywords: ["stylus", "drawing"],
    heroSlug: "canvas-12",
  },
];

export const getCategory = (id: CategoryId) =>
  categories.find((category) => category.id === id)!;
