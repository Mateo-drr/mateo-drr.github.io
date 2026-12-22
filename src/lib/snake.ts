/** Same formula as torch_omni_tool/activations/snake.py. */
export const snake = (x: number, a: number) => x + (1 / (a + 1e-6)) * Math.sin(a * x) ** 2;

export const range = { x: [-6, 6], y: [-6.6, 10.8] } as const;
export const size = { width: 600, height: 440 };

export const toX = (x: number) => ((x - range.x[0]) / (range.x[1] - range.x[0])) * size.width;
export const toY = (y: number) => (1 - (y - range.y[0]) / (range.y[1] - range.y[0])) * size.height;

export function curve(a: number): string {
  const steps = 360;
  let path = '';
  for (let i = 0; i <= steps; i++) {
    const x = range.x[0] + ((range.x[1] - range.x[0]) * i) / steps;
    path += `${i ? 'L' : 'M'}${toX(x).toFixed(1)} ${toY(snake(x, a)).toFixed(1)}`;
  }
  return path;
}
