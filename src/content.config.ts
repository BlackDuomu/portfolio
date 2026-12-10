import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const media = z.object({
  src: z.string().regex(/^\/media\/[a-z0-9-]+\.webp$/),
  alt: z.string().min(1),
  caption: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const stage = z.object({ title: z.string(), details: z.string() });

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['Machine learning', 'Software engineering', 'Game development']),
    summary: z.string(),
    order: z.number().int().positive(),
    featured: z.boolean().default(false),
    stack: z.array(z.string()).min(1),
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    cover: media.optional(),
    gallery: z.array(media).default([]),
    workflow: z.array(stage).default([]),
    architecture: z.array(z.object({
      title: z.string(),
      stages: z.array(stage).length(3),
    })).default([]),
    results: z.object({
      context: z.string(),
      metrics: z.array(z.object({ label: z.string(), value: z.string() })).min(1),
    }).optional(),
  }),
});

export const collections = { projects };
