import Link from "next/link";
import Logo from "./Logo";

const serviceLinks = [
  { href: "/uslugi/pelna-ksiegowosc", label: "Pełna Księgowość" },
  { href: "/uslugi/kpir-i-ryczalt", label: "KPiR i Ryczałt" },
  { href: "/uslugi/kadry-i-place", label: "Kadry i Płace" },
  { href: "/uslugi/doradztwo-podatkowe", label: "Doradztwo Podatkowe" },
  { href: "/uslugi/uslugi-prawne", label: "Usługi Prawne" },
  { href: "/uslugi/rejestracja-spolek", label: "Rejestracja Spółek" },
];

const companyLinks = [
  { href: "/o-nas", label: "O nas" },
  { href: "/cennik", label: "Cennik" },
  { href: "/blog", label: "Blog" },
  { href: "/#faq", label: "FAQ" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/polityka-prywatnosci", label: "Polityka prywatności" },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1 — Logo + info */}
          <div className="space-y-5">
            <Logo size="sm" variant="light" />
            <p className="text-sm text-gray-400 leading-relaxed">
              Biuro rachunkowe, które aktywnie szuka sposobów na obniżenie Twoich podatków.
            </p>
            <address className="not-italic space-y-2 text-sm text-gray-400">
              <p>ul. Grażyny 15/lok. 228</p>
              <p>02-548 Warszawa</p>
              <p>
                <a href="tel:+48508404504" className="hover:text-primary transition-colors">
                  +48 508 404 504
                </a>
              </p>
              <p>
                <a href="mailto:biuro@taxlimit.pl" className="hover:text-primary transition-colors">
                  biuro@taxlimit.pl
                </a>
              </p>
            </address>
          </div>

          {/* Col 2 — Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Usługi
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Firma
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact + social */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Godziny pracy
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Poniedziałek – Piątek<br />
              <span className="font-medium text-white">8:00 – 16:00</span>
            </p>
            <p className="text-sm text-gray-400 mb-6">
              Odpowiadamy na e-maile tego samego dnia roboczego.
            </p>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-primary transition-colors"
              aria-label="Facebook TaxLimit"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} TaxLimit — Orzechowski &amp; Zawadzki Biuro Rachunkowe
          </p>
          <p>
            NIP: [000-000-00-00] &bull; REGON: [000000000]
          </p>
        </div>
      </div>
    </footer>
  );
}
