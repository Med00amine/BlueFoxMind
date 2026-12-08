import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const TAGS = ['RAG', 'MLOps', 'Speech', 'Research', 'Tools'] as const;

/**
 * One case study = one Markdown file per language:
 *   src/content/projects/en/<slug>.md   (required)
 *   src/content/projects/fr/<slug>.md   (optional; falls back to English)
 * The Markdown body is the "What I built" section.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One line, client-facing: what it does for whom. */
      tagline: z.string(),
      kind: z.enum(['client', 'personal', 'research']),
      status: z.enum(['live', 'in-progress', 'completed']).default('completed'),
      year: z.number(),
      tags: z.array(z.enum(TAGS)).min(1),
      featured: z.boolean().default(false),
      /** Lower comes first. */
      order: z.number().default(100),
      /** Drafts are built in dev only, never in production. */
      draft: z.boolean().default(false),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      problem: z.string(),
      /** Short "what I built" summary for cards; the Markdown body has the detail. */
      solution: z.string(),
      results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      stack: z.array(z.string()).default([]),
      architecture: z
        .array(
          z.object({
            title: z.string().optional(),
            steps: z.array(z.object({ label: z.string(), note: z.string().optional() })),
          }),
        )
        .optional(),
      links: z
        .object({
          github: z.url().optional(),
          demo: z.url().optional(),
          video: z.url().optional(),
          paper: z.url().optional(),
        })
        .default({}),
      gallery: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
    }),
});

export const collections = { projects };
