import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'page',
      source: 'projects/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        image: z.string().optional(),
        stack: z.array(z.string()).optional().default([]),
        featured: z.boolean().optional().default(false),
        order: z.number().optional().default(0),
        accent: z.string().optional().default('#0a55e7'),
        link: z.string().optional(),
        type: z.string().optional(),
      }),
    }),
  },
})
