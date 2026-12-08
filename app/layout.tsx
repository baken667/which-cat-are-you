import type { Metadata } from "next";
// Шрифты лежат в зависимостях и раздаются с нашего же домена:
// сборка не ходит в Google Fonts и работает офлайн и в CI.
import "@fontsource/dela-gothic-one/cyrillic-400.css";
import "@fontsource/dela-gothic-one/latin-400.css";
import "@fontsource-variable/golos-text/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Какой ты котик из мемов",
  description: "Введи имя и узнай, какой мемный кот живёт у тебя внутри: Шлёпа, Вжух, Максвелл и ещё тринадцать.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
