import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every doctrinal claim on the page is carried by an entry here (R2, R9).
// `text` is the verbatim official English text — quoted, never paraphrased.
// `url` links the original document online when one exists.
const quotes = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/quotes' }),
  schema: z.object({
    text: z.string().min(1),
    source: z.string().min(1),
    ref: z.string().min(1),
    url: z.string().url().optional(),
  }),
});

// One entry per artwork (KTD4). `alt` describes the painted scene for
// screen readers — distinct from the visible attribution caption.
// Classic paintings must carry full attribution and a license note;
// a generated image (R11 fallback) records its generator instead.
const art = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/art' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(1),
        image: image(),
        alt: z.string().min(1),
        artist: z.string().min(1).optional(),
        year: z.string().min(1).optional(),
        museum: z.string().min(1).optional(),
        source_url: z.string().url().optional(),
        license: z.string().min(1).optional(),
        generated: z.boolean().optional(),
        generator: z.string().min(1).optional(),
      })
      .superRefine((entry, ctx) => {
        if (entry.generated) {
          if (!entry.generator) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: ['generator'],
              message: 'Generated artwork must record its generator.',
            });
          }
          return;
        }
        for (const field of ['artist', 'year', 'museum', 'source_url', 'license'] as const) {
          if (!entry[field]) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: [field],
              message: `Classic painting entries require \`${field}\`.`,
            });
          }
        }
      }),
});

export const collections = { quotes, art };
