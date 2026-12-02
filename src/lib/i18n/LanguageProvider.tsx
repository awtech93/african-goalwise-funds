import { Children, cloneElement, createContext, isValidElement, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { detectLanguage, translate, type Language } from "./language";

const LanguageContext = createContext<Language>("en");

export function useLanguage() {
  const language = useContext(LanguageContext);
  return { language, t: (text: string) => translate(text, language) };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Match the English SSR output on the first render; detection happens after hydration.
  const [language, setLanguage] = useState<Language>("en");
  const originals = useRef(new WeakMap<Element, { source: string; displayed: string }>());
  useEffect(() => {
    const detect = () => setLanguage(detectLanguage(navigator.languages.length ? navigator.languages : [navigator.language]));
    detect();
    window.addEventListener("languagechange", detect);
    return () => window.removeEventListener("languagechange", detect);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    // TanStack owns the per-page tags. Keep their display text localized as navigation updates them.
    const syncHead = () => {
      document.head.querySelectorAll('title, meta[name="description"], meta[property="og:title"], meta[property="og:description"]').forEach((element) => {
        const isTitle = element.tagName === "TITLE";
        const current = isTitle ? element.textContent ?? "" : element.getAttribute("content") ?? "";
        const previous = originals.current.get(element);
        const source = previous && previous.displayed === current ? previous.source : current;
        const displayed = translate(source, language);
        originals.current.set(element, { source, displayed });
        if (current === displayed) return;
        if (isTitle) element.textContent = displayed;
        else element.setAttribute("content", displayed);
      });
    };
    syncHead();
    const observer = new MutationObserver(syncHead);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["content"] });
    return () => observer.disconnect();
  }, [language]);

  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
}

type TextProps = { children?: ReactNode; alt?: string; title?: string; placeholder?: string; "aria-label"?: string };

/** Translate rendered text and accessible labels, never keys, events, URLs, or form values. */
export function localizeTree(node: ReactNode, language: Language): ReactNode {
  if (language === "en") return node;
  if (typeof node === "string") return translate(node, language);
  if (Array.isArray(node)) return Children.map(node, (child) => localizeTree(child, language));
  if (!isValidElement<TextProps>(node) || node.type === "style" || node.type === "script") return node;
  const props: TextProps = {};
  if (node.props.children !== undefined) props.children = localizeTree(node.props.children, language);
  for (const attribute of ["alt", "title", "placeholder", "aria-label"] as const) {
    const value = node.props[attribute];
    if (typeof value === "string") props[attribute] = translate(value, language);
  }
  return cloneElement(node, props);
}

/** A React boundary keeps the exact English copy, layout, state and interactions intact. */
export function Localized({ children }: { children: ReactNode }) {
  const language = useContext(LanguageContext);
  return localizeTree(children, language);
}