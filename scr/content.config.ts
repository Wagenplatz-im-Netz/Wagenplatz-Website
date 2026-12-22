import { defineCollection, z } from 'astro:content';
const posts = defineCollection({
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    slug: z.string().optional(),
    categories: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    excerpt: z.string().optional(),
  }),
});
export const collections = { posts };
