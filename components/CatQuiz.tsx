"use client";

import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import CatArt from "./CatArt";
import { CATS, STAT_NAMES, searchUrl } from "@/lib/cats";
import type { Gif, GifResponse } from "@/lib/giphy";
import { MAX_NAME, reading, tidy } from "@/lib/reading";

const SAMPLE = "Барсик";
const FRIENDS = ["Алия", "Тимур", "Даша"];
const STORAGE_KEY = "memecat:name";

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

export default function CatQuiz() {
  const saved = useSyncExternalStore(subscribe, readSaved, readSavedOnServer);
  const [chosen, setChosen] = useState<string | null>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const [gifs, setGifs] = useState<Record<string, Gif[]>>({});
  const [broken, setBroken] = useState<string[]>([]);

  const name = chosen ?? (saved || SAMPLE);
  const isSample = chosen === null && !saved;
  const { cat, stats, buddy, pick } = reading(name);
  const caption = cat.caption(name);

  // Гифки для кота подгружаем один раз; пока их нет, показываем рисунок.
  const loaded = cat.id in gifs;
  useEffect(() => {
    if (loaded) return;
    let alive = true;
    const store = (list: Gif[]) => {
      if (alive) setGifs((prev) => ({ ...prev, [cat.id]: list }));
    };
    fetch(`/api/gif/${cat.id}`)
      .then((res) => (res.ok ? (res.json() as Promise<GifResponse>) : { gifs: [] }))
      .then((data) => store(data.gifs ?? []))
      .catch(() => store([]));
    return () => {
      alive = false;
    };
  }, [cat.id, loaded]);

  const usable = (gifs[cat.id] ?? []).filter((gif) => !broken.includes(gif.id));
  const gif = usable.length ? usable[pick % usable.length] : null;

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
      `${name} — это ${cat.name}. «${caption.toLocaleUpperCase("ru")}». ` +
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
          <div className="panel" style={{ background: cat.art.bg }}>
            <CatArt cat={cat} live className="art" />
            {gif && (
              // Файл грузится напрямую с GIPHY: их условия не разрешают проксировать и пережимать гифки.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={gif.id}
                className="gif"
                src={gif.url}
                alt={gif.title || cat.name}
                onError={() => setBroken((prev) => [...prev, gif.id])}
              />
            )}
            {isSample && <div className="stamp">Пример</div>}
            <div className="caption">{caption}</div>
          </div>
          {gif && (
            <p className="credit">
              <a href={gif.page} target="_blank" rel="noopener noreferrer">
                Открыть гифку на GIPHY
              </a>
              <span>Powered by GIPHY</span>
            </p>
          )}
          <div>
            <h2 className="who">
              {name} — это <span>{cat.name}</span>
            </h2>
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
        <p>Твой обведён. Нажми на имя, чтобы открыть настоящие картинки в поиске.</p>
        <ul className="grid">
          {CATS.map((item) => (
            <li key={item.id} className={item.id === cat.id ? "me" : undefined}>
              <CatArt cat={item} className="mini" />
              <a href={searchUrl(item)} target="_blank" rel="noopener noreferrer">
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
