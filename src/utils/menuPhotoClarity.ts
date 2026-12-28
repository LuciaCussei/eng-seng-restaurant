/**
 * Studio food-photography clarity profile for Eng Seng Restaurant menu dishes.
 */
const DARK_MENU_PHOTO_IDS = new Set<string>([]);
const BRIGHT_MENU_PHOTO_IDS = new Set<string>([]);
const MASTERED_MENU_PHOTO_IDS = new Set<string>([]);

export function getMenuPhotoClarityClass(id: string): string {
  if (MASTERED_MENU_PHOTO_IDS.has(id)) return "karam-menu-vivid--mastered";
  if (DARK_MENU_PHOTO_IDS.has(id)) return "karam-menu-vivid--deep";
  if (BRIGHT_MENU_PHOTO_IDS.has(id)) return "karam-menu-vivid--soft";
  return "karam-menu-vivid";
}
