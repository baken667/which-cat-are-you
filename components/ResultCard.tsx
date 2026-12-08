"use client";

import { Gif } from "@giphy/react-components";
import { useState } from "react";
import { useQuiz } from "./QuizProvider";
import type { GifResponse } from "@/lib/giphy";
import { STAT_NAMES, resultPath } from "@/lib/reading";

const EMPTY_TEXT = {
  "no-key": "Нет ключа GIPHY. Добавь GIPHY_SDK_KEY в .env.local и перезапусти сервер.",
  "giphy-error": "GIPHY не ответил.",
  none: "Гифок не нашлось.",
} as const;

type Props = {
  name: string;
  isSample: boolean;
  stats: number[];
  color: string;
  result: GifResponse;
};

/** Результат для имени. Данные приходят с сервера, так что карточка есть уже в HTML страницы. */
export default function ResultCard({ name, isSample, stats, color, result }: Props) {
  const { busy, retry } = useQuiz();
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");

  const gif = busy ? null : result.gif;
  const author = gif?.user?.display_name || gif?.username;
  const original = gif?.images?.original;
  // Панель подстраивается под пропорции гифки, но не вытягивается слишком сильно.
  const ratio =
    original?.width && original?.height ? Math.min(1.78, Math.max(0.75, original.width / original.height)) : 1;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.origin + resultPath(name));
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    setTimeout(() => setCopied("idle"), 1800);
  }

  return (
    <section className="card" aria-live="polite" aria-busy={busy} aria-label="Результат">
      <div className={busy ? "panel busy" : "panel"} style={{ backgroundColor: color, aspectRatio: String(ratio) }}>
        {busy && <p className="status rolling">Подбираем котика…</p>}
        {!busy && !gif && (
          <div className="status">
            <p>{EMPTY_TEXT[result.reason ?? "none"]}</p>
            {result.reason !== "no-key" && (
              <button className="retry" type="button" onClick={retry}>
                Попробовать ещё раз
              </button>
            )}
          </div>
        )}
        {gif && (
          <Gif
            key={gif.id}
            gif={gif}
            width={560}
            percentWidth="100%"
            percentHeight="100%"
            borderRadius={0}
            backgroundColor="transparent"
            className="gif"
            lazyLoad={false}
            noLink
            hideAttribution
          />
        )}
      </div>
      <p className="credit">
        <span>{author ? `Гифка от ${author}` : " "}</span>
        <b>Powered by GIPHY</b>
      </p>
      <div>
        {isSample && <span className="stamp">Пример</span>}
        <h2 className="who">
          <span>{name}</span> — вот этот котик
        </h2>
      </div>
      <div className="stats">
        {STAT_NAMES.map((label, k) => (
          <div className="stat" key={label}>
            <span>{label}</span>
            <div className="bar">
              <i style={{ width: busy ? 0 : `${stats[k]}%` }} />
            </div>
            <output>{busy ? "··" : stats[k]}</output>
          </div>
        ))}
      </div>
      <div className="actions">
        <button className="copy" type="button" onClick={copyLink}>
          {copied === "ok" ? "Ссылка скопирована" : copied === "fail" ? "Не получилось скопировать" : "Скопировать ссылку"}
        </button>
        {gif && (
          <a className="orig" href={gif.url} target="_blank" rel="noopener noreferrer">
            Открыть на GIPHY ↗
          </a>
        )}
      </div>
    </section>
  );
}
