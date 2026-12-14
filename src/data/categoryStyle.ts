import type { Category } from "../types";

// Used when a product photo is missing, so the site never shows a broken image.
export const CATEGORY_STYLE: Record<Category, { emoji: string; bg: string }> = {
  "Dog Food": { emoji: "🦴", bg: "bg-amber-100" },
  "Cat Food": { emoji: "🐟", bg: "bg-sky-100" },
  "Pet Toys": { emoji: "🎾", bg: "bg-lime-100" },
  "Pet Accessories": { emoji: "🎀", bg: "bg-rose-100" },
  "Grooming Products": { emoji: "🧴", bg: "bg-violet-100" },
  "Pet Cages": { emoji: "🏠", bg: "bg-orange-100" },
};
