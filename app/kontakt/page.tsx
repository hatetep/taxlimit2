import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import FaqSection from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Kontakt — TaxLimit Biuro Rachunkowe | Warszawa +48 508 404 504",
  description:
    "Skontaktuj się z TaxLimit. Biuro rachunkowe w Warszawie. Tel: +48 508 404 504. E-mail: biuro@taxlimit.pl. Pierwsze konsultacja bezpłatna, odpowiedź tego samego dnia.",
  openGraph: {
    title: "Kontakt — TaxLimit",
    description: "Skontaktuj się z nami. Pierwsza konsultacja bezpłatna.",
    url: "https://taxlimit.pl/kontakt",
  },
  alternates: { canonical: "https://taxlimit.pl/kontakt" },
};

const contactFaq = [
  {
    q: "Jak szybko otrzymam odpowiedź?",
    a: "Gwarantujemy odpowiedź tego samego dnia roboczego. Ważne sprawy staramy się rozwiązywać w ciągu kilku godzin.",
  },
  {
    q: "Czy pierwsza konsultacja jest naprawdę bezpłatna?",
    a: "Tak, w 100%. Nie ma żadnych ukrytych opłat. Podczas konsultacji analizujemy Twoją sytuację i wskazujemy konkretne możliwości oszczędności — bez zobowiązań.",
  },
  {
    q: "Jak przebiega onboarding nowego klienta?",
    a: "Po podpisaniu umowy konfigurujemy dostęp do Saldeo, przejmujemy dokumentację od poprzedniego biura (jeśli dotyczy) i ustawiamy przepływ dokumentów. Pierwsze dokumenty możemy przetwarzać już w tygodniu po podpisaniu umowy.",
  },
  {
    q: "Czy mogę odwiedzić biuro osobiście?",
    a: "Tak, przyjmujemy klientów po wcześniejszym umówieniu. Większość spraw możemy jednak załatwić zdalnie — bez konieczności wizyty.",
  },
];

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Kontakt — TaxLimit",
  url: "https://taxlimit.pl/kontakt",
  mainEntity: {
    "@type": "AccountingService",
    name: "TaxLimit",
    telephone: "+48508404504",
    email: "biuro@taxlimit.pl",
    address: {
      "@type": "PostalAddress",
      streetAddress: "ul. Grażyny 15/lok. 228",
      addressLocality: "Warszawa",
      postalCode: "02-548",
      addressCountry: "PL",
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-white to-light-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="text-sm text-body mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Strona główna</Link>
            <span className="mx-2">/</span>
            <span className="text-dark font-medium">Kontakt</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-dark mb-4">
            Skontaktuj się z nami
          </h1>
          <p className="text-xl text-body max-w-xl mx-auto">
            Pierwsza konsultacja bezpłatna. Odpowiadamy tego samego dnia roboczego.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold text-dark mb-6">Napisz do nas</h2>
              <ContactForm />
            </div>

            {/* Contact details */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-dark mb-6">Dane kontaktowe</h2>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary-light rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-dark mb-1">Telefon</p>
                      <a href="tel:+48508404504" className="text-primary font-medium hover:text-primary-dark transition-colors">
                        +48 508 404 504
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary-light rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-dark mb-1">E-mail</p>
                      <a href="mailto:biuro@taxlimit.pl" className="text-primary font-medium hover:text-primary-dark transition-colors">
                        biuro@taxlimit.pl
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary-light rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-dark mb-1">Adres</p>
                      <address className="not-italic text-body text-sm">
                        ul. Grażyny 15/lok. 228<br />
                        02-548 Warszawa
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary-light rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-dark mb-1">Godziny pracy</p>
                      <p className="text-body text-sm">
                        Poniedziałek – Piątek: <span className="font-medium text-dark">8:00 – 16:00</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div
                className="rounded-2xl bg-light-bg border border-border flex items-center justify-center h-56"
                aria-label="Mapa lokalizacji biura TaxLimit, ul. Grażyny 15/lok. 228, Warszawa"
              >
                <div className="text-center text-body">
                  <span className="text-4xl block mb-2">📍</span>
                  <p className="font-medium text-dark text-sm">ul. Grażyny 15/lok. 228</p>
                  <p className="text-sm">02-548 Warszawa</p>
                  <a
                    href="https://maps.google.com/?q=ul.+Grażyny+15+Warszawa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:text-primary-dark mt-2 inline-block transition-colors"
                  >
                    Otwórz w Google Maps →
                  </a>
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: "✅", text: "Bezpłatna konsultacja" },
                  { icon: "⚡", text: "Odpowiedź tego samego dnia" },
                  { icon: "🔒", text: "Bez zobowiązań" },
                  { icon: "🌍", text: "Obsługujemy całą Polskę" },
                ].map((badge) => (
                  <div key={badge.text} className="flex items-center gap-2 bg-light-bg rounded-xl p-3">
                    <span className="text-lg">{badge.icon}</span>
                    <span className="text-xs font-medium text-dark">{badge.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection items={contactFaq} title="Najczęstsze pytania o kontakt" />
    </>
  );
}
