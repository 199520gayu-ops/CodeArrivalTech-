import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
export type Lang = "en" | "ta" | "hi";
type Theme = "light" | "dark";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; theme: Theme; toggle: () => void };
const PrefsCtx = createContext<Ctx>(null!);
export function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("lang") as Lang) || "en");
  const [theme, setTheme] = useState<Theme>(() =>
    (localStorage.getItem("theme") as Theme) || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  useEffect(() => { document.documentElement.classList.toggle("dark", theme === "dark"); localStorage.setItem("theme", theme); }, [theme]);
  useEffect(() => { document.documentElement.lang = lang; localStorage.setItem("lang", lang); }, [lang]);
  return <PrefsCtx.Provider value={{ lang, setLang, theme, toggle: () => setTheme((t) => (t === "dark" ? "light" : "dark")) }}>{children}</PrefsCtx.Provider>;
}
export const usePrefs = () => useContext(PrefsCtx);
