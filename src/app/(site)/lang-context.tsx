"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { Lang } from "./home-content";

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
}

const LangContext = createContext<LangContextValue>({
  lang: "en",
  setLang: () => {},
});

const STORAGE_KEY = "sga-lang";

export function LangProvider({ children }: { children: React.ReactNode }) {
  // /es is the Spanish homepage search engines can index, so it always starts in Spanish.
  const isSpanishUrl = usePathname() === "/es";
  const [lang, setLangState] = useState<Lang>(isSpanishUrl ? "es" : "en");

  useEffect(() => {
    if (isSpanishUrl) {
      window.localStorage.setItem(STORAGE_KEY, "es");
      return;
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "es" || stored === "en") setLangState(stored);
    // Only on first load: the visitor can switch language afterwards.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function setLang(l: Lang) {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
