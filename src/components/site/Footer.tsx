import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Logo } from "./Logo";
import { StoreButtons } from "./StoreButtons";
import { SITE } from "./config";

export function Footer() {
  return (
    <footer className="bg-midnight text-midnight-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo dark />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-midnight-foreground/70">
            Goal-based investing exclusively in regulated mutual funds from licensed asset management companies across Africa.
          </p>
          <StoreButtons dark className="mt-6" />
        </div>
        <div>
          <h3 className="font-display font-semibold">Quick links</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-midnight-foreground/70">
            <li><Link to="/" className="hover:text-emerald">Home</Link></li>
            <li><Link to="/mutual-funds" className="hover:text-emerald">Regulated Mutual Funds</Link></li>
            <li><Link to="/about" className="hover:text-emerald">About Us</Link></li>
            <li><Link to="/how-it-works" className="hover:text-emerald">How It Works</Link></li>
            <li><Link to="/contact" className="hover:text-emerald">Contact</Link></li>
            <li><a href={SITE.webPortal} className="hover:text-emerald">Web Portal Sign In</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display font-semibold">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-midnight-foreground/70">
            <li className="flex gap-2"><Phone className="size-4 shrink-0 text-emerald" /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
            <li className="flex gap-2"><Mail className="size-4 shrink-0 text-emerald" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li className="flex gap-2"><MapPin className="size-4 shrink-0 text-emerald" />{SITE.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-midnight-foreground/10">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="glass-dark flex gap-3 rounded-2xl p-5 text-xs leading-relaxed text-midnight-foreground/70">
            <ShieldCheck className="size-5 shrink-0 text-emerald" />
            <p>
              Alpha Wolf Goals is a service of Alpha Wolf Technologies Inc., a licensed investment advisor. Alpha Wolf Goals is not a separate company.
              We recommend and facilitate investments exclusively in regulated mutual funds managed by licensed asset management companies across Africa.
              Client assets are held by independent custodians. All investments carry risk, including possible loss of capital; past performance does not guarantee future results.
            </p>
          </div>
          <div className="mt-6 flex flex-col justify-between gap-4 text-sm text-midnight-foreground/60 md:flex-row">
            <p>© {new Date().getFullYear()} Alpha Wolf Technologies Inc. All rights reserved.</p>
            <nav className="flex flex-wrap gap-5">
              <Link to="/privacy-policy" className="hover:text-emerald">Privacy Policy</Link>
              <Link to="/terms-of-service" className="hover:text-emerald">Terms of Service</Link>
              <Link to="/cookie-policy" className="hover:text-emerald">Cookie Policy</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
