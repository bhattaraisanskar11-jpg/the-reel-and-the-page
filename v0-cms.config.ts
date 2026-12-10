import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    movies: defineCollection({
      label: 'Movie reviews',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        creator: z.string().min(1),
        year: z.number().int(),
        rating: z.number().min(0).max(5),
        excerpt: fields.textarea(),
        coverImage: fields.image(),
        backdropImage: fields.image().optional(),
        cast: z.array(z.object({ actor: z.string(), character: z.string() })).optional(),
        publishedAt: fields.date(),
        status: z.enum(['draft', 'published']),
      }),
    }),
  },
})
