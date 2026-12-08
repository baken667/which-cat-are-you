"use client";

import { useState, type FormEvent } from "react";
import { useQuiz } from "./QuizProvider";
import { MAX_NAME, SAMPLE_NAME, tidy } from "@/lib/reading";

const FRIENDS = ["Алия", "Тимур", "Даша"];
const RANDOM_NAMES = [
  "Айгерим", "Данияр", "Мадина", "Ерлан", "Асель", "Нурлан", "Диана", "Арман", "Камила", "Санжар",
  "Алина", "Руслан", "Жанна", "Марат", "Лейла", "Олжас", "Вика", "Саша", "Зарина", "Бекзат",
];

/**
 * Форма живёт в статической оболочке страницы и про адрес ничего не знает:
 * по чужой ссылке поле пустое — сюда вводят своё имя.
 */
export default function NameForm() {
  const { go } = useQuiz();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  function show(name: string) {
    setError("");
    setValue(name);
    go(name);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = tidy(value);
    if (!name) {
      setError("Введи имя, хватит и одной буквы.");
      return;
    }
    show(name);
  }

  function showRandom() {
    const others = RANDOM_NAMES.filter((item) => item !== tidy(value));
    show(others[Math.floor(Math.random() * others.length)]);
  }

  return (
    <>
      <form onSubmit={onSubmit} noValidate>
        <label htmlFor="name">Твоё имя</label>
        <div className="row">
          <input
            id="name"
            name="name"
            type="text"
            maxLength={MAX_NAME}
            autoComplete="given-name"
            enterKeyHint="go"
            placeholder={`Например, ${SAMPLE_NAME}`}
            aria-describedby="name-error"
            value={value}
            onChange={(event) => setValue(event.target.value)}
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
        <button className="chip dice" type="button" onClick={showRandom}>
          Случайное имя
        </button>
      </div>
    </>
  );
}
