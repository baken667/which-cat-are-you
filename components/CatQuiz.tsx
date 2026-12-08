"use client";

import type { IGif } from "@giphy/js-types";
import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { CATS, STAT_NAMES, searchUrl } from "@/lib/cats";
import type { GifResponse, PreviewResponse } from "@/lib/giphy";
import { MAX_NAME, reading, tidy } from "@/lib/reading";

// Компонент GIPHY SDK нужен только в браузере: грузим его отдельным чанком.
const Gif = dynamic(() => import("@giphy/react-components").then((sdk) => sdk.Gif), { ssr: false });

const SAMPLE = "Барсик";
const FRIENDS = ["Алия", "Тимур", "Даша"];
const STORAGE_KEY = "memecat:name";

const EMPTY_TEXT: Record<NonNullable<GifResponse["reason"]> | "none", string> = {
  "no-key": "Нет ключа GIPHY. Добавь GIPHY_SDK_KEY в .env.local и перезапусти сервер.",
  "giphy-error": "GIPHY не ответил. Попробуй ещё раз чуть позже.",
  none: "Для этого кота гифок не нашлось.",
};

/* Последнее введённое имя живёт в localStorage; на сервере его нет, поэтому снапшот пустой. */
const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};
const readSaved = () => {
  try {
    return tidy(localStorage.getItem(STORAGE_KEY));
  } catch {
    return "";
  }
};
const readSavedOnServer = () => "";

const getJson = <T,>(url: string, fallback: T) =>
  fetch(url)
    .then((res) => (res.ok ? (res.json() as Promise<T>) : fallback))
    .catch(() => fallback);

export default function CatQuiz() {
  const saved = useSyncExternalStore(subscribe, readSaved, readSavedOnServer);
  const [chosen, setChosen] = useState<string | null>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const [results, setResults] = useState<Record<string, GifResponse>>({});
  const [previews, setPreviews] = useState<Record<string, IGif>>({});
  const [loadedGif, setLoadedGif] = useState<string | null>(null);

  const name = chosen ?? (saved || SAMPLE);
  const isSample = chosen === null && !saved;
  const { cat, stats, buddy, pick } = reading(name);
  const caption = cat.caption(name);

  // Гифки для выпавшего кота подгружаем один раз.
  const result = results[cat.id];
  const requested = result !== undefined;
  useEffect(() => {
    if (requested) return;
    let alive = true;
    getJson<GifResponse>(`/api/gif/${cat.id}`, { gifs: [], reason: "giphy-error" }).then((data) => {
      if (alive) setResults((prev) => ({ ...prev, [cat.id]: data }));
    });
    return () => {
      alive = false;
    };
  }, [cat.id, requested]);

  // Миниатюры для галереи: один запрос на всех котов.
  useEffect(() => {
    let alive = true;
    getJson<PreviewResponse>("/api/previews", { previews: {} }).then((data) => {
      if (alive) setPreviews(data.previews ?? {});
    });
    return () => {
      alive = false;
    };
  }, []);

  const found = result?.gifs ?? [];
  const gif = found.length ? found[pick % found.length] : null;
  // Подпись GIPHY показываем, когда картинка реально загрузилась.
  const gifShown = gif !== null && loadedGif === String(gif.id);
  const author = gif?.user?.display_name || gif?.username;
  const status = !result ? "Ищем гифку…" : gif ? "" : EMPTY_TEXT[result.reason ?? "none"];
  const hasPreviews = Object.keys(previews).length > 0;

  function show(value: string) {
    setChosen(value);
    setDraft(value);
    setError("");
    setCopied("idle");
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* приватный режим: просто не запоминаем */
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = tidy(draft ?? saved);
    if (!value) {
      setError("Введи имя, хватит и одной буквы.");
      return;
    }
    show(value);
  }

  async function copy() {
    const text =
      `${name} — это ${cat.name}. «${caption}». ` +
      STAT_NAMES.map((label, k) => `${label} ${stats[k]}`).join(", ") +
      `. Суперсила: ${cat.power}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    setTimeout(() => setCopied("idle"), 1800);
  }

  return (
    <>
      <div className="top">
        <section className="ask">
          <h1>
            Какой ты <em>котик</em> из мемов?
          </h1>
          <p className="lead">
            Введи имя. Сервис посмотрит на буквы и скажет, какой мемный кот живёт у тебя внутри.
          </p>
          <form onSubmit={onSubmit} noValidate>
            <label htmlFor="name">Твоё имя</label>
            <div className="row">
              <input
                id="name"
                name="name"
                type="text"
                maxLength={MAX_NAME}
                autoComplete="given-name"
                placeholder={`Например, ${SAMPLE}`}
                aria-describedby="name-error"
                value={draft ?? saved}
                onChange={(event) => setDraft(event.target.value)}
              />
              <button className="go" type="submit">
                Показать котика
              </button>
            </div>
            <div className="err" id="name-error" role="alert">
              {error}
            </div>
          </form>
          <div className="try">
            <span>Или проверь друзей:</span>
            {FRIENDS.map((friend) => (
              <button key={friend} className="chip" type="button" onClick={() => show(friend)}>
                {friend}
              </button>
            ))}
          </div>
          <p className="note">
            Одно имя всегда даёт одного и того же котика. Спорить с результатом можно, изменить нельзя.
          </p>
        </section>

        <section className="card" aria-live="polite" aria-label="Результат">
          <div className="panel" style={{ background: cat.color }}>
            {status && <p className="status">{status}</p>}
            {gif && (
              <Gif
                key={gif.id}
                gif={gif}
                width={520}
                percentWidth="100%"
                percentHeight="100%"
                borderRadius={0}
                backgroundColor="transparent"
                className="gif"
                noLink
                hideAttribution
                onGifVisible={(shown) => setLoadedGif(String(shown.id))}
              />
            )}
          </div>
          {gif && gifShown && (
            <p className="credit">
              <a href={gif.url} target="_blank" rel="noopener noreferrer">
                {author ? `Гифка от ${author} на GIPHY` : "Открыть гифку на GIPHY"}
              </a>
              <span>Powered by GIPHY</span>
            </p>
          )}
          <div>
            {isSample && <span className="stamp">Пример</span>}
            <h2 className="who">
              {name} — это <span>{cat.name}</span>
            </h2>
            <p className="tagline">«{caption}»</p>
            <p className="meme">{cat.meme}</p>
          </div>
          <p className="about">{cat.about}</p>
          <div className="facts">
            <div className="fact">
              <b>Суперсила</b>
              {cat.power}
            </div>
            <div className="fact">
              <b>Лучший напарник</b>
              {buddy.name}
            </div>
          </div>
          <div className="stats">
            {STAT_NAMES.map((label, k) => (
              <div className="stat" key={label}>
                <span>{label}</span>
                <div className="bar">
                  <i style={{ width: `${stats[k]}%` }} />
                </div>
                <output>{stats[k]}</output>
              </div>
            ))}
          </div>
          <div className="actions">
            <button className="copy" type="button" onClick={copy}>
              {copied === "ok" ? "Скопировано" : copied === "fail" ? "Не получилось скопировать" : "Скопировать результат"}
            </button>
            <a className="orig" href={searchUrl(cat)} target="_blank" rel="noopener noreferrer">
              Найти оригинал мема ↗
            </a>
          </div>
        </section>
      </div>

      <section className="all">
        <h2>Все {CATS.length} котиков</h2>
        <p>
          Твой обведён. Нажми на имя, чтобы открыть настоящие картинки в поиске.
          {hasPreviews && <span className="powered"> Powered by GIPHY</span>}
        </p>
        <ul className="grid">
          {CATS.map((item) => {
            const preview = previews[item.id];
            return (
              <li key={item.id} className={item.id === cat.id ? "me" : undefined}>
                <div className="mini" style={{ background: item.color }}>
                  {preview && (
                    <Gif
                      gif={preview}
                      width={200}
                      percentWidth="100%"
                      percentHeight="100%"
                      borderRadius={0}
                      backgroundColor="transparent"
                      className="gif"
                      noLink
                      hideAttribution
                    />
                  )}
                </div>
                <a href={searchUrl(item)} target="_blank" rel="noopener noreferrer">
                  {item.name}
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
