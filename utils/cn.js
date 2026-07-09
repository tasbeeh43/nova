/**
 * Merges class names, filtering falsy values.
 * Lightweight alternative until clsx/tailwind-merge are added.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
