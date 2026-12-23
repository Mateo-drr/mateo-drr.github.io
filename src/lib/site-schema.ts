import { z } from 'astro/zod';

const url = z.union([z.literal(''), z.url()]);
const hex = z.string().regex(/^#[0-9a-f]{6}$/i, 'must be a colour like #8be9ff').transform((s) => s as `#${string}`);

const palette = z.strictObject({
  label: z.string().min(1),
  light: hex,
});

const schema = z
  .strictObject({
    name: z.string().min(1),
    job: z.strictObject({
      title: z.string().min(1),
      company: z.string().min(1),
      url: z.url(),
      place: z.string().min(1),
      focus: z.string().min(1),
    }),
    education: z.array(
      z.strictObject({ degree: z.string().min(1), school: z.string().min(1), now: z.string().min(1).optional(), url: z.url() }),
    ),
    description: z.string().min(1).max(200),
    url: z.url(),
    language: z.string().min(2),
    links: z.strictObject({
      linkedin: url,
      github: url,
      scholar: url,
      huggingface: url,
      email: z.union([z.literal(''), z.email()]),
      cv: z.string(),
    }),
    extraLinks: z.array(z.strictObject({ label: z.string().min(1), url: z.url() })),
    theme: z.strictObject({
      mode: z.enum(['system', 'light', 'dark']),
      palette: z.string(),
      corners: z.enum(['sharp', 'soft', 'round']),
      width: z.enum(['narrow', 'normal', 'wide']),
      textSize: z.enum(['small', 'normal', 'large']),
    }),
    palettes: z.record(z.string().regex(/^[a-z][a-z0-9-]*$/), palette),
    visitorControls: z.array(z.enum(['mode', 'palette'])),
    nav: z.array(z.enum(['projects', 'papers', 'notes', 'pages'])),
    featured: z.array(z.string()),
    sourceUrl: url,
  })
  .refine((site) => site.theme.palette in site.palettes, {
    path: ['theme', 'palette'],
    message: 'must be the id of one of the entries in `palettes`',
  });

export type SiteConfig = z.infer<typeof schema>;
export type Palette = z.infer<typeof palette>;

/** Check the config and stop the build with a message that names the option at fault. */
export function defineSite(input: z.input<typeof schema>): SiteConfig {
  const result = schema.safeParse(input);
  if (result.success) return result.data;
  const problems = result.error.issues
    .map((issue) => `  - ${issue.path.join('.') || '(top level)'}: ${issue.message}`)
    .join('\n');
  throw new Error(`\n\nsite.config.ts has a problem:\n${problems}\n`);
}
