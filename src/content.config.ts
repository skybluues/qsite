import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const site = defineCollection({
	loader: glob({ pattern: 'site.yaml', base: './content' }),
	schema: z.object({
		name: z.string(),
		tagline: z.string(),
		social: z.array(
			z.object({
				label: z.string(),
				url: z.string(),
			}),
		),
	}),
});

const about = defineCollection({
	loader: glob({ pattern: 'about.md', base: './content' }),
	schema: z.object({}),
});

const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './content/projects' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		url: z.string(),
		tags: z.array(z.string()).default([]),
		date: z.coerce.date(),
	}),
});

const posts = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './content/posts' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
	}),
});

export const collections = { site, about, projects, posts };
