import type { Metadata } from "next";
import Link from "next/link";
import { plans } from "@/lib/pricing-data";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Cennik — TaxLimit | Ceny obsługi księgowej od 249 zł/mies.",
  description:
    "Przejrzyste ceny obsługi księgowej. Ryczałt od 249 zł, KPiR od 299 zł, pełna księgowość dla spółek od 799 zł miesięcznie netto. Bez ukrytych opłat.",
  openGraph: {
    title: "Cennik — TaxLimit",
    description: "Obsługa księgowa od 249 zł/mies. netto. Bez niespodzianek.",
    url: "https://taxlimit.pl/cennik",
  },
  alternates: { canonical: "https://taxlimit.pl/cennik" },
};

const pricingFaq = [
  {
    q: "Czy cena jest stała przez cały rok?",
    a: "Tak, cena ustalona w umowie jest stała. Możemy ją zmienić tylko w przypadku istotnej zmiany zakresu usług lub znacznego wzrostu liczby dokumentów powyżej uzgodnionego limitu.",
  },
  {
    q: "Czy mogę zmienić pakiet w trakcie roku?",
    a: "Tak, możesz zmienić pakiet w dowolnym momencie — zazwyczaj od początku kolejnego miesiąca. Przejście na wyższy pakiet jest możliwe natychmiast.",
  },
  {
    q: "Co jeśli mam więcej dokumentów niż w pakiecie?",
    a: "Każdy dodatkowy dokument powyżej limitu jest rozliczany indywidualnie (5–8 zł/szt. w zależności od pakietu). Na bieżąco informujemy o przekraczaniu limitów.",
  },
  {
    q: "Czy kadry i płace są w cenie pakietu?",
    a: "Obsługa kadr i płac jest dostępna jako osobne rozszerzenie. Cena zależy od liczby pracowników — skontaktuj się z nami po indywidualną wycenę.",
  },
  {
    q: "Kiedy następuje pierwsza płatność?",
    a: "Fakturujemy z góry za dany miesiąc, zazwyczaj do 5. dnia miesiąca. Przy pierwszym miesiącu wystawiamy fakturę po podpisaniu umowy.",
  },
  {
    q: "Jakie są warunki rozwiązania umowy?",
    a: "Standardowy okres wypowiedzenia wynosi 1 miesiąc. Po zakończeniu umowy przekazujemy całą dokumentację i pomagamy w przejściu do nowego biura.",
  },
];

const comparisonFeatures = [
  { feature: "Ewidencja przychodów/KPiR", ryczalt: true, kpir: true, spolki: true },
  { feature: "Deklaracje PIT/CIT", ryczalt: true, kpir: true, spolki: true },
  { feature: "Obsługa VAT i JPK_V7", ryczalt: true, kpir: true, spolki: true },
  { feature: "Rozliczenie roczne PIT", ryczalt: true, kpir: true, spolki: true },
  { feature: "Optymalizacja formy opodatkowania", ryczalt: false, kpir: true, spolki: true },
  { feature: "Identyfikacja ulg (IP Box, B+R)", ryczalt: false, kpir: true, spolki: true },
  { feature: "Planowanie podatkowe przed końcem roku", ryczalt: false, kpir: true, spolki: true },
  { feature: "Pełne księgi rachunkowe (ustawa)", ryczalt: false, kpir: false, spolki: true },
  { feature: "Bilans i sprawozdanie finansowe", ryczalt: false, kpir: false, spolki: true },
  { feature: "Miesięczne raporty finansowe", ryczalt: false, kpir: false, spolki: true },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-light-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="text-sm text-body mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Strona główna</Link>
            <span className="mx-2">/</span>
            <span className="text-dark font-medium">Cennik</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-dark mb-6">
            Przejrzyste ceny, bez niespodzianek
          </h1>
          <p className="text-xl text-body leading-relaxed max-w-2xl mx-auto">
            Pierwsza konsultacja i wycena zawsze bezpłatne. Podane ceny to kwoty
            netto — do wynegocjowania przy większym zakresie usług.
          </p>
        </div>
      </section>

      {/* Cards */}
      <ScrollReveal>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {plans.map((plan) => (
                <Link
                  key={plan.slug}
                  href={`/cennik/${plan.slug}`}
                  className={`group relative bg-white rounded-2xl p-8 flex flex-col cursor-pointer block
                              transition-all duration-300 ease-out
                              hover:-translate-y-2 hover:shadow-xl
                              ${
                                plan.highlight
                                  ? "border-2 border-primary shadow-lg hover:border-primary"
                                  : "border border-border shadow-sm hover:border-primary/40"
                              }`}
                >
                  {plan.highlight && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full">
                        {plan.tag}
                      </span>
                    </div>
                  )}

                  {!plan.highlight && (
                    <span className="text-xs font-semibold text-primary bg-primary-light px-3 py-1 rounded-full self-start mb-4">
                      {plan.tag}
                    </span>
                  )}

                  {plan.highlight && <div className="mt-2" />}

                  <h2 className="text-2xl font-bold text-dark mb-1 group-hover:text-primary transition-colors duration-300">
                    {plan.name}
                  </h2>
                  <p className="text-sm text-body mb-5">{plan.tagline}</p>

                  <div className="mb-6">
                    <span className="text-4xl font-extrabold text-dark">od {plan.price} zł</span>
                    <span className="text-body text-sm">/mies. netto</span>
                  </div>

                  <div className="space-y-6 flex-grow mb-8">
                    {plan.includes.map((group) => (
                      <div key={group.title}>
                        <p className="text-xs font-semibold uppercase tracking-wider text-body mb-3">
                          {group.title}
                        </p>
                        <ul className="space-y-2">
                          {group.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm">
                              <span className="mt-0.5 w-4 h-4 flex-shrink-0 bg-primary-light rounded-full flex items-center justify-center">
                                <svg className="w-2.5 h-2.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </span>
                              <span className="text-body">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div
                    className={`mt-auto text-center py-3 rounded-full text-sm font-semibold transition-colors duration-300 ${
                      plan.highlight
                        ? "bg-primary group-hover:bg-primary-dark text-white"
                        : "border-2 border-primary text-primary group-hover:bg-primary group-hover:text-white"
                    }`}
                  >
                    Sprawdź szczegóły
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Comparison table */}
      <ScrollReveal>
        <section className="py-20 bg-light-bg">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-dark text-center mb-10">
              Porównanie pakietów
            </h2>
            <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left px-6 py-4 text-sm font-semibold text-dark">
                        Funkcja
                      </th>
                      <th className="text-center px-4 py-4 text-sm font-semibold text-dark w-28">
                        Ryczałt
                      </th>
                      <th className="text-center px-4 py-4 text-sm font-semibold text-primary w-28">
                        KPiR
                      </th>
                      <th className="text-center px-4 py-4 text-sm font-semibold text-dark w-28">
                        Spółki
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures.map((row, idx) => (
                      <tr
                        key={row.feature}
                        className={idx % 2 === 0 ? "bg-white" : "bg-light-bg/50"}
                      >
                        <td className="px-6 py-3.5 text-sm text-body">{row.feature}</td>
                        <td className="text-center px-4 py-3.5">
                          {row.ryczalt ? (
                            <svg className="w-5 h-5 text-primary mx-auto" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <span className="text-border text-lg">—</span>
                          )}
                        </td>
                        <td className="text-center px-4 py-3.5">
                          {row.kpir ? (
                            <svg className="w-5 h-5 text-primary mx-auto" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <span className="text-border text-lg">—</span>
                          )}
                        </td>
                        <td className="text-center px-4 py-3.5">
                          {row.spolki ? (
                            <svg className="w-5 h-5 text-primary mx-auto" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <span className="text-border text-lg">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-light-bg border-t border-border">
                      <td className="px-6 py-4 font-semibold text-dark">Cena od</td>
                      <td className="text-center px-4 py-4 font-bold text-dark">249 zł</td>
                      <td className="text-center px-4 py-4 font-bold text-primary">299 zł</td>
                      <td className="text-center px-4 py-4 font-bold text-dark">799 zł</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <FaqSection items={pricingFaq} title="Pytania o cennik" />
      </ScrollReveal>

      <CtaSection />
    </>
  );
}
