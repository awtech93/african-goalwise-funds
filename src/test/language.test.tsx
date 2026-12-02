import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { detectLanguage, resolveLanguage, translate } from "@/lib/i18n/language";
import { localizeTree } from "@/lib/i18n/LanguageProvider";

describe("Browser language selection", () => {
  it.each(["fr", "fr-FR", "fr-CM", "fr-CA", "FR_be"])("uses French for %s", (language) => {
    expect(detectLanguage([language, "en-US"])).toBe("fr");
  });
  it("uses English for an English-first browser even when French is secondary", () => {
    expect(detectLanguage(["en-GB", "fr-FR"])).toBe("en");
  });
  it("uses English for an unsupported browser language", () => {
    expect(detectLanguage(["de-DE", "fr-FR"])).toBe("en");
  });
  it("uses English when browser language is unavailable", () => {
    expect(detectLanguage([])).toBe("en");
  });
});

describe("Translation boundaries", () => {
  it("preserves the original English legal wording exactly", () => {
    const text = "  We never sell your personal data to advertisers or data brokers.\n";
    expect(translate(text, "en")).toBe(text);
  });
  it("keeps service names, contact addresses and user-entered values unchanged", () => {
    const markup = renderToStaticMarkup(localizeTree(<a href="mailto:support@alphawolfgoals.com"><input name="name" value="Home" readOnly />Alpha Wolf Goals</a>, "fr"));
    expect(markup).toContain('href="mailto:support@alphawolfgoals.com"');
    expect(markup).toContain('value="Home"');
    expect(markup).toContain("Alpha Wolf Goals");
  });
  it("preserves the four goal-card destinations", () => {
    for (const slug of ["project", "children", "retirement", "emergency"]) {
      const markup = renderToStaticMarkup(localizeTree(<a href={`/goals/${slug}`}>Home</a>, "fr"));
      expect(markup).toContain(`href="/goals/${slug}"`);
    }
  });
});

describe("Manual language preference", () => {
  it("uses English when manually selected in a French browser", () => {
    expect(resolveLanguage("en", ["fr-FR"])).toBe("en");
  });
  it("uses French when manually selected in an English browser", () => {
    expect(resolveLanguage("fr", ["en-US"])).toBe("fr");
  });
  it("uses browser detection until the visitor makes a choice", () => {
    expect(resolveLanguage(null, ["fr-CM"])).toBe("fr");
  });
  it("ignores invalid saved preferences", () => {
    expect(resolveLanguage("de", ["fr-FR"])).toBe("fr");
  });
});