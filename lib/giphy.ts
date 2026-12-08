import { GiphyFetch } from "@giphy/js-fetch-api";
import type { IGif } from "@giphy/js-types";
import { cacheLife } from "next/cache";

type EmptyReason = "no-key" | "giphy-error";

/** Гифки одного кота. Объекты GIPHY отдаём как есть: их рисует <Gif> из @giphy/react-components. */
export type GifResponse = { gifs: IGif[]; reason?: EmptyReason };

/** Web SDK key из дашборда GIPHY. GIPHY_API_KEY читаем для совместимости со старым .env.local. */
const sdkKey = () => process.env.GIPHY_SDK_KEY || process.env.GIPHY_API_KEY || "";

export const giphyConfigured = () => Boolean(sdkKey());

/**
 * Поиск гифок через GIPHY JS SDK. Результат кешируется на сутки: у beta-ключа лимит
 * 100 запросов в час, а запросов у нас всего по одному на кота.
 * Ошибка не кешируется: SDK бросает исключение, следующий вызов попробует снова.
 */
export async function searchGifs(query: string): Promise<IGif[]> {
  "use cache";
  cacheLife("days");

  const giphy = new GiphyFetch(sdkKey());
  const { data } = await giphy.search(query, { limit: 10, rating: "g", lang: "en", sort: "relevant" });
  return data;
}
