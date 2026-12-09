import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Restored pages are the repository's own docs/ tree (the pre-Astro MkDocs
// source), rendered by Astro. Internal status notes stay excluded,
// matching the old mkdocs.yml exclude_docs.
const docs = defineCollection({
  loader: glob({
    pattern: ['**/*.md', '!status/blockers.md', '!status/handoff.md', '!overrides/**/*.md', '!assets/**/*.md'],
    base: './docs',
  }),
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    category: z.string().optional(),
    updatedAt: z.union([z.string(), z.date()]).optional(),
    last_updated: z.union([z.string(), z.date()]).optional(),
  }).passthrough(),
});
export const collections = { docs };
