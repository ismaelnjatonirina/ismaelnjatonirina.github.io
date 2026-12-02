import { defineCollection, z } from 'astro:content';

// Astro 2 discovers content collections from src/content/config.ts.
// Markdown files in src/content/work are loaded automatically.
const work = defineCollection({
	schema: z.object({
		title: z.string(),
		description: z.string(),
		publishDate: z.coerce.date(),
		tags: z.array(z.string()),
		liveUrl: z.string().optional(),
		img: z.string(),
		img_alt: z.string().optional(),
	}),
});

export const collections = { work };
