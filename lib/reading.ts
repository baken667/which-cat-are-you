import { CATS, type Cat } from "./cats";

export const MAX_NAME = 30;

/** Обрезает пробелы и длину: то, что мы показываем и хешируем. */
export const tidy = (value: string | null | undefined) =>
  String(value ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, MAX_NAME);

/** FNV-1a по кодпоинтам. */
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
  cat: Cat;
  stats: number[];
  buddy: Cat;
  /** Число для выбора гифки из выдачи: одно имя — одна гифка. */
  pick: number;
};

/** Одно имя всегда даёт один и тот же результат (регистр и «ё/е» не важны). */
export function reading(name: string): Reading {
  const next = rng(hash(name.toLowerCase().replace(/ё/g, "е")));
  const index = Math.floor(next() * CATS.length);
  const cat = CATS[index];
  const stats = cat.stats.map((base) =>
    Math.max(3, Math.min(100, base + Math.round((next() - 0.5) * 24))),
  );
  const others = CATS.filter((_, k) => k !== index);
  const buddy = others[Math.floor(next() * others.length)];
  const pick = Math.floor(next() * 1_000_000);
  return { cat, stats, buddy, pick };
}
