import { connection } from "next/server";
import { giphyConfigured, previewGifs, type PreviewResponse } from "@/lib/giphy";

/** GET /api/previews — по одной гифке на каждого кота, для галереи. */
export async function GET() {
  // Отвечаем во время запроса, а не при сборке: иначе пустой ответ мог бы «запечься» в билд.
  await connection();
  if (!giphyConfigured()) {
    return Response.json({ previews: {}, reason: "no-key" } satisfies PreviewResponse);
  }
  return Response.json(await previewGifs());
}
