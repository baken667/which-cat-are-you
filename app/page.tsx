import type { Metadata } from "next";
import { Suspense } from "react";
import NameForm from "@/components/NameForm";
import QuizProvider from "@/components/QuizProvider";
import ResultCard from "@/components/ResultCard";
import ResultSkeleton from "@/components/ResultSkeleton";
import { loadGif } from "@/lib/giphy";
import { SAMPLE_NAME, reading, tidy } from "@/lib/reading";

type SearchParams = PageProps<"/">["searchParams"];

/** Имя из ?name=… — пустая строка, если его нет. */
async function nameFrom(searchParams: SearchParams) {
  const { name } = await searchParams;
  return tidy(Array.isArray(name) ? name[0] : name);
}

/** Для ссылки с именем: заголовок и превью с гифкой, чтобы ссылка красиво разворачивалась в мессенджерах. */
export async function generateMetadata({ searchParams }: PageProps<"/">): Promise<Metadata> {
  const name = await nameFrom(searchParams);
  if (!name) return {};

  const title = `${name} — вот этот котик`;
  const description = "Введи своё имя и узнай, какая гифка с котом достанется тебе.";
  const { gif } = await loadGif(reading(name).seed);
  const image = gif?.images?.original;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "ru_RU",
      images: image?.url ? [{ url: image.url, width: image.width, height: image.height }] : undefined,
    },
  };
}

export default function Page({ searchParams }: PageProps<"/">) {
  return (
    <main className="wrap">
      <QuizProvider>
        <div className="top">
          <section className="ask">
            <h1>
              Какой ты <em>котик</em> из мемов?
            </h1>
            <p className="lead">Введи имя. Буквы решат, какая гифка с котом достанется именно тебе.</p>
            <NameForm />
            <p className="note">
              Одно имя — один котик. Спорить с результатом можно, изменить нельзя. Разве что GIPHY обновит выдачу.
            </p>
          </section>
          <Suspense fallback={<ResultSkeleton />}>
            <Result searchParams={searchParams} />
          </Suspense>
        </div>
      </QuizProvider>
      <footer className="foot">
        <span>Гифки приходят из GIPHY.</span>
        <a href="https://github.com/baken667/which-cat-are-you" target="_blank" rel="noopener noreferrer">
          Код на GitHub
        </a>
      </footer>
    </main>
  );
}

/** Результат рендерится на сервере при запросе: имя берём из адреса, гифку — из закешированной выдачи. */
async function Result({ searchParams }: { searchParams: SearchParams }) {
  const urlName = await nameFrom(searchParams);
  const name = urlName || SAMPLE_NAME;
  const { seed, stats, color } = reading(name);
  const result = await loadGif(seed);
  return <ResultCard name={name} isSample={!urlName} stats={stats} color={color} result={result} />;
}
