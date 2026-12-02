import { Link } from "@tanstack/react-router";
import logo from "@/assets/awg-logo.png.asset.json";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function Logo({ light = false }: { light?: boolean }) {
  const { t } = useLanguage();
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label={t("Alpha Wolf Goals home")}>
      <img src={logo.url} alt="" width={36} height={36} className="size-9 shrink-0 rounded-[10px]" />
      <span className="awm-display text-[1.2rem] leading-none" style={{ color: light ? "#f7f3ec" : "#0b1721", fontFamily: "var(--awm-font-display)" }}>
        Alpha Wolf <span className="awm-italic" style={light ? { color: "#f0c660" } : undefined}>Goals</span>
      </span>
    </Link>
  );
}
