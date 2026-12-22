import results from '../data/bit.json';

export type Answer = 'yes' | 'no' | 'idk';
export type SetId = 'boolq' | 'ace' | 'instructions';
type Matrix = number[][]; // rows: right answer, columns: Bit's answer, both in the order of `answers`

export const answers: Answer[] = ['yes', 'no', 'idk'];

export const sets: Record<SetId, { label: string; about: string }> = {
  boolq: { label: 'BoolQ_3L', about: 'held-out questions like the training data' },
  ace: { label: 'ACE', about: 'short news texts, never trained on' },
  instructions: { label: 'INSTRUCTIONS', about: 'spreadsheet instructions, never trained on' },
};

export const models = results.models.map((m) => ({
  id: m.id,
  label: m.label,
  confusion: m.confusion as Partial<Record<SetId, Matrix>>,
}));

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
export const percent = (value: number) => `${(value * 100).toFixed(1)}%`;

export function accuracy(matrix: Matrix): number {
  return sum(matrix.map((row, i) => row[i]!)) / sum(matrix.map(sum));
}

/** Score of always giving the most common right answer, the bar any model has to clear. */
export function baseline(set: SetId): { answer: Answer; score: number } {
  const totals = models.find((m) => m.confusion[set])!.confusion[set]!.map(sum);
  const top = Math.max(...totals);
  return { answer: answers[totals.indexOf(top)]!, score: top / sum(totals) };
}

export function view(modelId: string, set: SetId) {
  const model = models.find((m) => m.id === modelId)!;
  const matrix = model.confusion[set]!;
  const total = sum(matrix.map(sum));
  const unit = total > 1500 ? 5 : 1; // questions per dot
  const rows = total < 300 ? 8 : 18;
  const blocks = answers.map((truth, i) => {
    const counts = matrix[i]!;
    // Right answers first, so the mistakes form one visible band.
    const order = [truth, ...answers.filter((a) => a !== truth)];
    const parts = order.map((answer) => {
      const count = counts[answers.indexOf(answer)]!;
      return { answer, count, dots: Math.round(count / unit), right: answer === truth };
    });
    const dots = parts.flatMap((p) => Array<Answer>(p.dots).fill(p.answer));
    return { truth, total: sum(counts), parts, dots, columns: Math.ceil(dots.length / rows) };
  });
  const idk = blocks[2]!;
  return {
    model, set, total, unit, rows, blocks,
    columns: sum(blocks.map((b) => b.columns)),
    accuracy: accuracy(matrix),
    familiar: accuracy(model.confusion.boolq!),
    baseline: baseline(set),
    unanswerable: idk.total,
    overreach: idk.total - idk.parts[0]!.count,
  };
}

/** The sentence above the dots. Built here so the page and the live switch always agree. */
export function sentence(v: ReturnType<typeof view>): string {
  const b = (text: string) => `<strong>${text}</strong>`;
  const lead =
    v.set === 'boolq'
      ? `${v.model.label} gets ${b(percent(v.accuracy))} of these right.`
      : `${v.model.label} gets ${b(percent(v.familiar))} right on questions like its training data, and ${b(percent(v.accuracy))} here.`;
  return (
    `${lead} Always saying ${v.baseline.answer} would get ${percent(v.baseline.score)}. ` +
    `Of the ${v.unanswerable.toLocaleString('en')} questions the text can’t settle, it answered ` +
    `${b(v.overreach.toLocaleString('en'))} anyway.`
  );
}
