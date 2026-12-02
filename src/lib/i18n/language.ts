import french from "./fr.json";
import fundFrench from "./fund-fr.json";
import insuranceFrench from "./insurance-fr.json";
import loanFrench from "./loan-fr.json";

export type Language = "en" | "fr";
export const LANGUAGE_PREFERENCE_KEY = "awg-language";
const translations: Readonly<Record<string, string>> = { ...french, ...fundFrench, ...insuranceFrench, ...loanFrench };

/** A valid explicit choice always takes priority over browser preferences. */
export function resolveLanguage(preference: string | null, languages: readonly string[]): Language {
  return preference === "en" || preference === "fr" ? preference : detectLanguage(languages);
}

/** Use the browser's highest-priority language; unsupported languages use English. */
export function detectLanguage(languages: readonly string[]): Language {
  const preferred = languages.find((language) => language.trim().length > 0);
  return preferred?.trim().toLowerCase().split(/[-_]/)[0] === "fr" ? "fr" : "en";
}

/** English text is the stable translation key, including the unchanged legal originals. */
export function translate(text: string, language: Language): string {
  if (language === "en" || !text.trim()) return text;
  const key = text.replace(/\s+/g, " ").trim();
  let result = translations[key];
  if (!result) {
    const statement = /^Show statement (\d+)$/.exec(key);
    const explore = /^Explore (.+)$/.exec(key);
    const risk = /^Risk level (\d+) of (\d+)$/.exec(key);
    const title = /^(.*) — Alpha Wolf Goals$/.exec(key);
    const maximum = /^Too big: expected string to have <=(\d+) characters$/.exec(key);
    if (statement) result = `Afficher le message ${statement[1]}`;
    else if (explore?.[1]) result = `Découvrir ${translate(explore[1], language)}`;
    else if (risk) result = `Niveau de risque ${risk[1]} sur ${risk[2]}`;
    else if (title?.[1]) result = `${translate(title[1], language)} — Alpha Wolf Goals`;
    else if (maximum) result = `Maximum ${maximum[1]} caractères`;
  }
  if (!result) return text;
  const leading = /^\s*/.exec(text)?.[0] ?? "";
  const trailing = /\s*$/.exec(text)?.[0] ?? "";
  return `${leading}${result}${trailing}`;
}