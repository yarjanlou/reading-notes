import { basename, dirname } from 'node:path';
import { pageSchema } from 'fumadocs-core/source/schema';
import { defineConfig, defineDocs } from 'fumadocs-mdx/config';
import { z } from 'zod';

const text = z.string().trim().min(1);
const page = pageSchema.extend({ title: text, description: text });
const range = z.string().regex(/^\d+(-\d+)?$/);

export const docs = defineDocs({
  dir: 'content',
  docs: {
    schema: ({ path }) => z.discriminatedUnion('type', [
      page.extend({
        type: z.literal('book'),
        authors: z.array(text).min(1),
        chapters: z.int().positive(),
      }),
      page.extend({
        type: z.literal('chapter'),
        book: z.literal(basename(dirname(path))),
        chapter: z.int().positive(),
        pages: range.optional(),
        pdf_pages: range.optional(),
        tags: z.array(text).min(1),
        status: z.enum(['draft', 'reviewed']),
      }),
    ]),
  },
});

export default defineConfig();
