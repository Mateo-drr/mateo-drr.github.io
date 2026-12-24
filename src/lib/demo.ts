// Small helpers shared by the figures in src/components/demos.

type Find = <T extends Element = HTMLElement>(selector: string) => T;

/** Runs `start` for every figure on the page with this class. */
export function demo(name: string, start: (figure: HTMLElement, find: Find) => void) {
  for (const figure of document.querySelectorAll<HTMLElement>(`figure.${name}`)) {
    start(figure, <T extends Element>(selector: string) => figure.querySelector<T>(selector)!);
  }
}

/** The value of the chosen radio button in the group with this name. */
export const chosen = (figure: HTMLElement, name: string) =>
  figure.querySelector<HTMLInputElement>(`input[name$="-${name}"]:checked`)!.value;

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Calls `step` at a steady rate, as long as the figure is on screen. Nothing runs until `start`. */
export function clock(figure: HTMLElement, perSecond: number, step: () => void, draw: () => void) {
  let running = false;
  let seen = true;
  let last = 0;
  let owed = 0;
  let speed = 1;
  new IntersectionObserver(([entry]) => {
    seen = entry!.isIntersecting;
    if (seen && running) begin();
  }).observe(figure);
  const begin = () => {
    last = 0;
    requestAnimationFrame(frame);
  };
  const frame = (now: number) => {
    if (!running || !seen) return;
    owed += last ? Math.min((now - last) / 1000, 0.1) * perSecond * speed : 0;
    last = now;
    for (; owed >= 1 && running; owed--) step();
    draw();
    requestAnimationFrame(frame);
  };
  return {
    start() { if (!running) { running = true; begin(); } },
    stop() { running = false; },
    speed(times: number) { speed = times; },
    get running() { return running; },
  };
}
