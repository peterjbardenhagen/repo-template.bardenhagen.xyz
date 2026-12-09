/** Abstract Unsplash images already used on the site, reused as doc-page heroes.
 * Picked deterministically per slug so each page gets a stable, distinct header. */
export const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1614850715649-1d0106293bd1?auto=format&fit=crop&w=2000&q=80',
  'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?auto=format&fit=crop&w=2000&q=80',
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2000&q=80',
  'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=2000&q=80',
  'https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=2000&q=80',
  'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=2000&q=80',
  'https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&w=2000&q=80',
];

export function heroImageForSlug(slug: string): string {
  let hash = 5381;
  for (const ch of slug) hash = ((hash << 5) + hash + ch.charCodeAt(0)) >>> 0;
  return HERO_IMAGES[hash % HERO_IMAGES.length];
}
