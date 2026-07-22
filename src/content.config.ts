import { defineCollection, z } from "astro:content";
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/blog' }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    date: z.string(),
    description: z.string(),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    time: z.string(),
    description: z.string(),
    image: z.string(),
    prizePool: z.string().optional(),
    participants: z.string().optional(),
  }),
});

export const collections = {
  blog,
  events,
};