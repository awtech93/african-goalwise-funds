import { Languages } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { language, selectLanguage } = useLanguage();
  return (
    <div className="awm-language-switcher">
      <Languages className="size-4 shrink-0" aria-hidden="true" />
      <ToggleGroup type="single" value={language} aria-label={language === "fr" ? "Langue du site" : "Website language"}
        className="awm-language-options" onValueChange={(value) => {
          if (value === "en" || value === "fr") selectLanguage(value);
        }}>
        <ToggleGroupItem value="en" lang="en" aria-label="English" title="English" className="awm-language-option">
          {compact ? "EN" : "English"}
        </ToggleGroupItem>
        <ToggleGroupItem value="fr" lang="fr" aria-label="Français" title="Français" className="awm-language-option">
          {compact ? "FR" : "Français"}
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}