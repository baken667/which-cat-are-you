"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useRef, useState, useTransition, type ReactNode } from "react";
import { resultPath } from "@/lib/reading";

/** Сколько минимум длится «подбор», чтобы результат не выскакивал мгновенно. */
const REVEAL_MS = 750;

type Quiz = {
  /** Идёт подбор: сервер ещё рендерит результат или не истекла минимальная пауза. */
  busy: boolean;
  /** Показать котика для имени: меняет адрес страницы, результат рендерит сервер. */
  go: (name: string) => void;
  /** Запросить тот же результат ещё раз (после ошибки GIPHY). */
  retry: () => void;
};

const QuizContext = createContext<Quiz>({ busy: false, go: () => {}, retry: () => {} });

export const useQuiz = () => useContext(QuizContext);

export default function QuizProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [revealing, setRevealing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const reveal = (navigate: () => void) => {
    setRevealing(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setRevealing(false), REVEAL_MS);
    startTransition(navigate);
  };

  const quiz: Quiz = {
    busy: isPending || revealing,
    go: (name) => reveal(() => router.push(resultPath(name), { scroll: false })),
    retry: () => reveal(() => router.refresh()),
  };

  return <QuizContext value={quiz}>{children}</QuizContext>;
}
