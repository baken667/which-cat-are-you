export const MAX_NAME = 30;

/** Имя для примера на главной без параметров. */
export const SAMPLE_NAME = "Барсик";

/** Адрес результата: им можно поделиться. */
export const resultPath = (name: string) => `/?name=${encodeURIComponent(name)}`;

export const STAT_NAMES = ["Наглость", "Хаос", "Милота", "Усталость"] as const;

/** Цвет панели, пока гифка грузится. */
const PANEL_COLORS = ["#9BE3B0", "#FF9EC4", "#8FD3FF", "#C4B5FF", "#FFAA6B", "#FFD84A"];

/** Обрезает пробелы и длину: то, что мы показываем и хешируем. */
export const tidy = (value: string | null | undefined) =>
  String(value ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, MAX_NAME);

/** FNV-1a по кодпоинтам: имя → 32-битное число. */
function hash(text: string) {
  let h = 2166136261;
  for (const ch of text) {
    h ^= ch.codePointAt(0)!;
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** mulberry32: маленький детерминированный генератор. */
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Reading = {
  /** Число, по которому выбирается гифка. */
  seed: number;
  stats: number[];
  color: string;
};

/** Всё, что зависит от имени. Регистр и «ё/е» не важны. */
export function reading(name: string): Reading {
  const seed = hash(name.toLowerCase().replace(/ё/g, "е"));
  const next = rng(seed);
  const stats = STAT_NAMES.map(() => 5 + Math.floor(next() * 96));
  const color = PANEL_COLORS[Math.floor(next() * PANEL_COLORS.length)];
  return { seed, stats, color };
}
