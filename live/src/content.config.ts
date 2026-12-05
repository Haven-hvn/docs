import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

/**
 * THE CODEX — protocol documentation.
 *
 * Structured as a reference work rather than a blog: every entry belongs to a
 * numbered part, carries its own folio, and declares which files in the source
 * repository it was transcribed from. That last field is the point — a reader
 * can always get back to the primary source.
 */
const codex = defineCollection({
  loader: glob({ base: './src/content/codex', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    /** Entry title, as it appears in the running head. */
    title: z.string(),
    /** One sentence. Used in the index, search, and metadata. */
    summary: z.string(),
    /** Section of the docs this guide belongs to. */
    part: z.enum([
      'Overview',
      'Encryption & Access',
      'Storage & Index',
      'Clients & Reference',
    ]),
    /** Sort order string. */
    folio: z.string().optional(),
    /** Sort key inside the section. */
    order: z.number(),
    /** Optional status badge. */
    status: z.enum(['settled', 'revising', 'proposed']).default('settled'),
    /** Optional source references. */
    sources: z.array(z.string()).default([]),
    /** Optional epigraph. */
    epigraph: z.string().optional(),
  }),
})

export const collections = { codex }
