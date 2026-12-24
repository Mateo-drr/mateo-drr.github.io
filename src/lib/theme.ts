import site from '../../site.config';
import { contrast, oklch, toOklch, type Hex } from './color';
import type { Palette } from './site-schema';

type Tokens = Record<
  | 'bg' | 'surface' | 'sunken' | 'line' | 'control'
  | 'text' | 'muted' | 'ink' | 'on-ink' | 'ink-soft' | 'yes' | 'no'
  | 'glow',
  Hex
>;

// "yes" and "no" keep the same colours in every palette, so the figures always read the same.
// Both pairs were checked for colour blindness; their marks also differ in shape.
function tokens(p: Palette, mode: 'light' | 'dark'): Tokens {
  const { l, c, h } = toOklch(p.light);
  // The room is the same blue-black (or blue-white) whatever the light. Only the light changes.
  const grey = (l: number, k: number) => oklch(l, k, 238);
  return mode === 'dark'
    ? {
        bg: grey(0.145, 0.014), surface: grey(0.19, 0.018), sunken: grey(0.2, 0.02),
        line: grey(0.31, 0.03), control: grey(0.58, 0.03),
        text: grey(0.94, 0.012), muted: grey(0.73, 0.025),
        // Text needs more light than the city does, so a deep colour is lifted for it.
        ink: l < 0.71 ? oklch(0.71, c, h) : p.light, 'on-ink': grey(0.145, 0.014), 'ink-soft': grey(0.27, 0.04),
        yes: '#5b8dff', no: '#f0743c', glow: p.light,
      }
    : {
        bg: grey(0.985, 0.003), surface: '#ffffff', sunken: grey(0.95, 0.008),
        line: grey(0.86, 0.012), control: grey(0.6, 0.02),
        text: grey(0.2, 0.02), muted: grey(0.46, 0.025),
        ink: oklch(0.42, Math.min(c, 0.13), h), 'on-ink': '#ffffff', 'ink-soft': grey(0.94, 0.025),
        yes: '#2a5fd8', no: '#e2571f', glow: oklch(0.62, Math.min(c * 1.3, 0.16), h),
      };
}

// [foreground, background, minimum contrast]
const rules: [keyof Tokens, keyof Tokens, number][] = [
  ...(['bg', 'surface', 'sunken', 'ink-soft'] as const).flatMap(
    (back): [keyof Tokens, keyof Tokens, number][] => [
      ['text', back, 7],
      ['muted', back, 4.5],
      ['ink', back, 4.5],
    ],
  ),
  ['on-ink', 'ink', 4.5],
  ['glow', 'bg', 3],
  ['control', 'bg', 3],
  ['control', 'surface', 3],
  ['yes', 'bg', 3],
  ['yes', 'surface', 3],
  ['no', 'bg', 3],
  ['no', 'surface', 3],
];

function check(id: string, mode: string, t: Tokens): string[] {
  return rules.flatMap(([front, back, minimum]) => {
    const ratio = contrast(t[front], t[back]);
    return ratio >= minimum
      ? []
      : [`  - ${id} (${mode}): ${front} on ${back} is ${ratio.toFixed(2)}:1, needs ${minimum}:1`];
  });
}

const built = Object.entries(site.palettes).map(([id, palette]) => ({
  id,
  light: tokens(palette, 'light'),
  dark: tokens(palette, 'dark'),
}));

const problems = built.flatMap((p) => [...check(p.id, 'light', p.light), ...check(p.id, 'dark', p.dark)]);
if (problems.length > 0) {
  throw new Error(
    `\n\nA palette in site.config.ts would be hard to read:\n${problems.join('\n')}\n` +
      'Make its light brighter, or pick another hue.\n',
  );
}

const declarations = ({ light, dark }: { light: Tokens; dark: Tokens }) =>
  (Object.keys(light) as (keyof Tokens)[])
    .map((name) => `--${name}:${light[name] === dark[name] ? light[name] : `light-dark(${light[name]},${dark[name]})`}`)
    .join(';');

const fallback = built.find((p) => p.id === site.theme.palette)!;

export const themeCss = [
  `:root{color-scheme:light dark;${declarations(fallback)}}`,
  ':root[data-mode=light]{color-scheme:light}',
  ':root[data-mode=dark]{color-scheme:dark}',
  ...built.map((p) => `[data-palette=${p.id}]{${declarations(p)}}`),
].join('');

/** The palettes to choose from in the Appearance panel. */
export const swatches = built.map((p) => ({
  id: p.id,
  label: site.palettes[p.id]!.label,
}));

export const modes = [
  { id: 'system', label: 'System' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
];
