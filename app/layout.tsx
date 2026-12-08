import type { Metadata, Viewport } from "next";
// Шрифты лежат в зависимостях и раздаются с нашего же домена:
// сборка не ходит в Google Fonts и работает офлайн и в CI.
import "@fontsource/dela-gothic-one/cyrillic-400.css";
import "@fontsource/dela-gothic-one/latin-400.css";
import "@fontsource-variable/golos-text/wght.css";
import StyledComponentsRegistry from "@/lib/registry";
import "./globals.css";

const title = "Какой ты котик из мемов";
const description = "Введи имя — буквы решат, какая гифка с котом достанется именно тебе. Результатом можно поделиться ссылкой.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "ru_RU" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e9e7f5" },
    { media: "(prefers-color-scheme: dark)", color: "#141127" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru">
      <body>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
