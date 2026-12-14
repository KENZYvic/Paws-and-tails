import { Link } from "react-router-dom";
import { Mail, MapPin, PawPrint, Phone } from "lucide-react";
import { SITE, SOCIAL_LINKS } from "../data/siteInfo";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-16 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sun text-ink">
              <PawPrint size={22} />
            </span>
            <span className="font-display text-xl font-semibold">Paws &amp; Tails</span>
          </div>
          <p className="mt-4 max-w-xs text-white/80">
            Quality food, toys and care products for dogs, cats and small pets, delivered to your door.
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg font-semibold">Quick links</h2>
          <ul className="mt-4 space-y-2 text-white/80">
            <li><Link to="/" className="hover:text-sun">Home</Link></li>
            <li><Link to="/shop" className="hover:text-sun">Shop</Link></li>
            <li><Link to="/about" className="hover:text-sun">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-sun">Contact</Link></li>
            <li><Link to="/cart" className="hover:text-sun">Your cart</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg font-semibold">Contact us</h2>
          <ul className="mt-4 space-y-3 text-white/80">
            <li className="flex items-center gap-3">
              <Mail size={18} />
              <a href={`mailto:${SITE.email}`} className="hover:text-sun">{SITE.email}</a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} />
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-sun">{SITE.phone}</a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={18} />
              <span>{SITE.address}</span>
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full px-4 py-1.5 text-sm ring-1 ring-white/30 transition hover:bg-sun hover:text-ink"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm text-white/60">
        © {CURRENT_YEAR} Paws &amp; Tails. All rights reserved.
      </div>
    </footer>
  );
}
