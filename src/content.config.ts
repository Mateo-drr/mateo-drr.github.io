import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Files whose name starts with "_" are templates and are never published.
const pattern = '**/[^_]*.{md,mdx}';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern }),
  schema: z.strictObject({
    title: z.string(),
    summary: z.string(), // one or two sentences, used on the Projects page and in link previews
    status: z.string(), // "In development" is shown as a tag. Others, e.g. "Released" or "Bachelor’s coursework, with Ana Silva", as text
    started: z.coerce.date().optional(), // leave out if the date isn't known
    links: z.array(z.strictObject({ label: z.string(), url: z.url() })).default([]),
    // Link text for the PDF in public/reports with the same file name as this page, e.g. "Report in Portuguese".
    // For other or several PDFs, one line for each, e.g. "box-sorter: Report" for box-sorter.pdf.
    report: z.union([z.string(), z.record(z.string(), z.string())]).optional(),
    linksNote: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern }),
  schema: z.strictObject({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern }),
  schema: z.strictObject({
    title: z.string(),
    description: z.string(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, notes, pages };
