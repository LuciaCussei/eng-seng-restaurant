import type { LanguageCode } from "./languages";

/**
 * Multilingual lookup for Eng Seng Restaurant's 15 menu categories across Singapore's 4 official languages.
 * Dish names, descriptions, and prices stay verbatim as shown on the attached Google Maps screenshots.
 */

export const CATEGORY_LABELS: Record<string, Record<LanguageCode, string>> = {
  all: {
    en: "All",
    zh: "全部",
    ms: "Semua",
    ta: "அனைத்தும்",
  },
  sides: {
    en: "Sides",
    zh: "Sides 小吃",
    ms: "Sides",
    ta: "Sides",
  },
  "live-crabs": {
    en: "Live Crabs",
    zh: "Live Crabs 螃蟹",
    ms: "Live Crabs",
    ta: "Live Crabs",
  },
  fish: {
    en: "Fish",
    zh: "Fish 鱼类",
    ms: "Fish",
    ta: "Fish",
  },
  clams: {
    en: "Clams",
    zh: "Clams 啦啦",
    ms: "Clams",
    ta: "Clams",
  },
  prawns: {
    en: "Prawns",
    zh: "Prawns 虾类",
    ms: "Prawns",
    ta: "Prawns",
  },
  "fried-rice": {
    en: "Fried Rice",
    zh: "Fried Rice 炒饭类",
    ms: "Fried Rice",
    ta: "Fried Rice",
  },
  "mini-wok-rice": {
    en: "Mini Wok Rice (With Egg)",
    zh: "Mini Wok Rice (With Egg) 煲仔饭(配鸡蛋)",
    ms: "Mini Wok Rice (With Egg)",
    ta: "Mini Wok Rice (With Egg)",
  },
  chicken: {
    en: "Chicken",
    zh: "Chicken 鸡肉",
    ms: "Chicken",
    ta: "Chicken",
  },
  pork: {
    en: "Pork",
    zh: "Pork 猪肉",
    ms: "Pork",
    ta: "Pork",
  },
  beef: {
    en: "Beef",
    zh: "Beef 牛肉",
    ms: "Beef",
    ta: "Beef",
  },
  venison: {
    en: "Venison",
    zh: "Venison 鹿肉",
    ms: "Venison",
    ta: "Venison",
  },
  eggs: {
    en: "Eggs",
    zh: "Eggs 蛋类",
    ms: "Eggs",
    ta: "Eggs",
  },
  vegetables: {
    en: "Vegetables",
    zh: "Vegetables 蔬菜",
    ms: "Vegetables",
    ta: "Vegetables",
  },
  noodles: {
    en: "Noodles",
    zh: "Noodles 面食",
    ms: "Noodles",
    ta: "Noodles",
  },
  others: {
    en: "Others",
    zh: "Others 其他",
    ms: "Others",
    ta: "Others",
  },
};

export interface DishTranslation {
  name: string;
  description?: string;
}

export const DISH_TRANSLATIONS: Record<string, Partial<Record<LanguageCode, DishTranslation>>> = {};

export function getCategoryLabel(categoryId: string, langCode: LanguageCode): string {
  const entry = CATEGORY_LABELS[categoryId];
  if (!entry) return categoryId;
  return entry[langCode] ?? entry.en;
}

export function getLocalizedDish(
  dish: { id: string; name: string; description: string },
  langCode: LanguageCode
): { name: string; description: string } {
  if (langCode === "en") {
    return { name: dish.name, description: dish.description };
  }
  const translated = DISH_TRANSLATIONS[dish.id]?.[langCode];
  if (!translated) {
    return { name: dish.name, description: dish.description };
  }
  return {
    name: translated.name,
    description: translated.description ?? dish.description,
  };
}
