import type { NextRequest } from "next/server";
import { CAT_BY_ID } from "@/lib/cats";
import { giphyConfigured, searchGifs, type GifResponse } from "@/lib/giphy";

/**
 * GET /api/gif/:cat — гифки для одного из котов.
 * Принимает только id из lib/cats.ts, так что маршрут нельзя использовать
 * как открытый прокси к GIPHY. Ключ остаётся на сервере.
 */
export async function GET(_request: NextRequest, ctx: RouteContext<"/api/gif/[cat]">) {
  const { cat: id } = await ctx.params;
  const cat = CAT_BY_ID.get(id);
  if (!cat) {
    return Response.json({ error: "Такого кота нет" }, { status: 404 });
  }
  if (!giphyConfigured()) {
    return Response.json({ gifs: [], reason: "no-key" } satisfies GifResponse);
  }
  try {
    const gifs = await searchGifs(cat.giphy);
    return Response.json({ gifs } satisfies GifResponse);
  } catch (error) {
    console.error(`[gif] ${cat.id}:`, error);
    return Response.json({ gifs: [], reason: "giphy-error" } satisfies GifResponse);
  }
}
