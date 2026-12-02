import { Localized } from "@/lib/i18n/LanguageProvider";
import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { StoreButtons } from "./StoreButtons";
import { SITE } from "./config";

export function Footer() {
  return <Localized>{(
    <footer className="px-5 pb-8 md:px-10">
      <div className="awm-glass-dark mx-auto max-w-6xl p-6 sm:p-8 md:p-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-[#f7f3ec]/65">
              A service of Alpha Wolf Technologies Inc., a licensed investment advisor. Regulated mutual funds from licensed asset managers across Africa.
            </p>
            <StoreButtons variant="gold" className="mt-6" />
          </div>
          <div>
            <div className="awm-eyebrow !text-[#d6a93a] !text-[11px]">Explore</div>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#f7f3ec]/75">
              <li><Link to="/" className="hover:text-[#f7f3ec]">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#f7f3ec]">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[#f7f3ec]">Contact</Link></li>
            </ul>
          </div>
          <div>
            <div className="awm-eyebrow !text-[#d6a93a] !text-[11px]">Contact</div>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#f7f3ec]/75">
              <li><a href={SITE.phoneHref} className="hover:text-[#f7f3ec]">{SITE.phone}</a></li>
              <li><a href={`mailto:${SITE.email}`} className="hover:text-[#f7f3ec]">{SITE.email}</a></li>
              <li>{SITE.address}</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-[#f7f3ec]/10 pt-6 text-[12.5px] text-[#f7f3ec]/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Alpha Wolf Technologies Inc. Investing involves risk.</p>
          <nav className="flex flex-wrap gap-5">
            <Link to="/privacy-policy" className="hover:text-[#f7f3ec]">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-[#f7f3ec]">Terms of Service</Link>
            <Link to="/cookie-policy" className="hover:text-[#f7f3ec]">Cookie Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  )}</Localized>;
}
