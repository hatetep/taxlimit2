import Link from "next/link";

const plans = [
  {
    slug: "ryczalt",
    name: "Ryczałt",
    tag: "JDG",
    price: "249",
    tagline: "Prosta księgowość dla JDG na ryczałcie",
    includes: [
      "Ewidencja przychodów ryczałtowych",
      "Deklaracje PIT-28 i JPK_V7",
      "Obsługa ZUS i Mały ZUS Plus",
    ],
    highlight: false,
  },
  {
    slug: "kpir",
    name: "KPiR",
    tag: "Najpopularniejszy",
    price: "299",
    tagline: "Pełna ewidencja kosztów i optymalizacja podatkowa",
    includes: [
      "Prowadzenie KPiR i rozliczenia PIT",
      "Optymalizacja formy opodatkowania co roku",
      "Identyfikacja ulg (IP Box, B+R)",
    ],
    highlight: true,
  },
  {
    slug: "spolki",
    name: "Pełna Księgowość",
    tag: "Spółki",
    price: "799",
    tagline: "Kompleksowa obsługa rachunkowa dla spółek",
    includes: [
      "Pełne księgi rachunkowe",
      "CIT, VAT, sprawozdania do KRS",
      "Miesięczne raporty dla zarządu",
    ],
    highlight: false,
  },
];

export default function PricingCards() {
  return (
    <section className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark mb-4">
            Przejrzyste ceny, bez niespodzianek
          </h2>
          <p className="text-lg text-body max-w-xl mx-auto">
            Pierwsza konsultacja i wycena zawsze bezpłatne.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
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

              <h3 className="text-xl font-bold text-dark mb-1 group-hover:text-primary transition-colors duration-300">
                {plan.name}
              </h3>
              <p className="text-sm text-body mb-4">{plan.tagline}</p>

              <div className="mb-6">
                <span className="text-4xl font-extrabold text-dark">
                  od {plan.price} zł
                </span>
                <span className="text-body text-sm">/mies. netto</span>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {plan.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-5 h-5 flex-shrink-0 bg-primary-light rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="text-sm text-body">{item}</span>
                  </li>
                ))}
              </ul>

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
  );
}
