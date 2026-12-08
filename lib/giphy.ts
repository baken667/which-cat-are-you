import { cacheLife } from "next/cache";

export type Gif = {
  id: string;
  /** Прямая ссылка на файл на серверах GIPHY */
  url: string;
  width: number;
  height: number;
  title: string;
  /** Страница гифки на giphy.com (для атрибуции) */
  page: string;
};

export type GifResponse = {
  gifs: Gif[];
  /** Почему список пуст: нет ключа или GIPHY недоступен */
  reason?: "no-key" | "giphy-error";
};

type GiphyRendition = { url?: string; width?: string; height?: string };
type GiphyItem = {
  id: string;
  title?: string;
  url?: string;
  images?: { downsized?: GiphyRendition; original?: GiphyRendition; fixed_height?: GiphyRendition };
};

export const giphyConfigured = () => Boolean(process.env.GIPHY_API_KEY);

const isGiphyUrl = (value: string | undefined): value is string => {
  if (!value) return false;
  try {
    const { protocol, hostname } = new URL(value);
    return protocol === "https:" && (hostname === "giphy.com" || hostname.endsWith(".giphy.com"));
  } catch {
    return false;
  }
};

/**
 * Поиск гифок в GIPHY. Результат кешируется на сутки: у бесплатного ключа лимит
 * 100 запросов в час, а запросов у нас всего по одному на кота.
 * Ошибка не кешируется: функция бросает исключение, следующий вызов попробует снова.
 */
export async function searchGifs(query: string): Promise<Gif[]> {
  "use cache";
  cacheLife("days");

  const params = new URLSearchParams({
    api_key: process.env.GIPHY_API_KEY ?? "",
    q: query,
    limit: "12",
    rating: "g",
    lang: "en",
  });
  const res = await fetch(`https://api.giphy.com/v1/gifs/search?${params}`);
  if (!res.ok) throw new Error(`GIPHY ответил ${res.status}`);

  const body = (await res.json()) as { data?: GiphyItem[] };
  const gifs: Gif[] = [];
  for (const item of body.data ?? []) {
    const file = item.images?.downsized?.url ? item.images.downsized : item.images?.original;
    if (!isGiphyUrl(file?.url) || !isGiphyUrl(item.url)) continue;
    gifs.push({
      id: item.id,
      url: file.url,
      width: Number(file.width) || 0,
      height: Number(file.height) || 0,
      title: item.title ?? "",
      page: item.url,
    });
  }
  return gifs;
}
