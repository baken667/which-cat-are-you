import { GiphyFetch } from "@giphy/js-fetch-api";
import type { IGif } from "@giphy/js-types";
import { cacheLife } from "next/cache";

/** Одна гифка. Объект GIPHY отдаём как есть: его рисует <Gif> из @giphy/react-components. */
export type GifResponse = { gif: IGif | null; reason?: "no-key" | "giphy-error" };

/**
 * Из этих поисковых запросов складывается набор гифок, из которого выбирает имя.
 * Чем больше запросов, тем разнообразнее результаты; каждый запрос — один вызов GIPHY в сутки.
 */
const QUERIES = [
  "cat meme",
  "funny cat",
  "cat reaction",
  "silly cat",
  "sad cat",
  "happy cat",
  "angry cat",
  "cat dance",
];

/** Сколько гифок берём по каждому запросу (максимум GIPHY за один вызов — 50). */
const PER_QUERY = 50;

/** Web SDK key из дашборда GIPHY. GIPHY_API_KEY читаем для совместимости со старым .env.local. */
const sdkKey = () => process.env.GIPHY_SDK_KEY || process.env.GIPHY_API_KEY || "";

/**
 * Поиск гифок через GIPHY JS SDK. Результат кешируется на сутки: у beta-ключа лимит
 * 100 запросов в час, а нам хватает одного вызова на запрос из QUERIES.
 * Ошибка не кешируется: SDK бросает исключение, следующий вызов попробует снова.
 */
async function searchGifs(query: string): Promise<IGif[]> {
  "use cache";
  cacheLife("days");

  const giphy = new GiphyFetch(sdkKey());
  const { data } = await giphy.search(query, { limit: PER_QUERY, rating: "g", lang: "en", sort: "relevant" });
  return data;
}

/**
 * Число из имени → гифка: младшая часть выбирает запрос, старшая — место в его выдаче.
 * Пока выдача GIPHY не поменялась, одно и то же число даёт одну и ту же гифку.
 * Не бросает исключений: страница рендерится и без гифки.
 */
export async function loadGif(seed: number): Promise<GifResponse> {
  if (!sdkKey()) return { gif: null, reason: "no-key" };
  try {
    const gifs = await searchGifs(QUERIES[seed % QUERIES.length]);
    return { gif: gifs.length ? gifs[Math.floor(seed / QUERIES.length) % gifs.length] : null };
  } catch (error) {
    console.error(`[gif] ${seed}:`, error);
    return { gif: null, reason: "giphy-error" };
  }
}
