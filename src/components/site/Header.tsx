import { Localized } from "@/lib/i18n/LanguageProvider";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return <Localized>{(
    <header className="awm-header" data-scrolled={scrolled || open}>
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-2 px-5 md:px-5 lg:gap-3 lg:px-10">
        <Logo />
        <nav className="hidden shrink-0 items-center gap-2 md:flex lg:gap-8">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
              className="whitespace-nowrap text-xs text-muted-foreground transition-colors hover:text-primary data-[status=active]:text-primary data-[status=active]:font-medium lg:text-[14.5px]">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden shrink-0 items-center gap-2 md:flex lg:gap-3">
          <Button asChild variant="outline" className="awm-insurance-menu px-2 text-xs lg:px-4 lg:text-sm"><Link to="/insurance"><ShieldCheck />Insurance</Link></Button>
          <LanguageSwitcher compact />
          <Link to="/" hash="download" className="awm-btn awm-btn-primary !py-2.5 !px-3 !text-xs lg:!px-5 lg:!text-[14.5px]">Download App</Link>
        </div>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</Button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 px-5 pb-6 md:hidden">
          {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2.5 text-[15px]">{n.label}</Link>)}
          <Button asChild variant="outline" className="awm-insurance-menu mt-2 w-fit"><Link to="/insurance" onClick={() => setOpen(false)}><ShieldCheck />Insurance</Link></Button>
          <div className="awm-language-mobile mt-3 flex items-center justify-between gap-3 pt-4">
            <span className="text-sm">Language</span>
            <LanguageSwitcher />
          </div>
        </nav>
      )}
    </header>
  )}</Localized>;
}

