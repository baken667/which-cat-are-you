import type { Cat } from "@/lib/cats";
import { catSvg } from "@/lib/catArt";

/** Рисованный кот. Разметка собирается из констант проекта, не из ввода пользователя. */
export default function CatArt({ cat, live = false, className }: { cat: Cat; live?: boolean; className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: catSvg(cat, live) }} />;
}
