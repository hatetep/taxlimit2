import Link from "next/link";

const services = [
  {
    slug: "pelna-ksiegowosc",
    title: "Pełna Księgowość",
    tag: "Spółki",
    shortDesc:
      "Kompleksowa obsługa ksiąg rachunkowych, rozliczenia podatkowe CIT i VAT, sprawozdania finansowe.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    slug: "kpir-i-ryczalt",
    title: "KPiR i Ryczałt",
    tag: "JDG",
    shortDesc:
      "Prowadzenie podatkowej księgi przychodów i rozchodów oraz ewidencji ryczałtu dla jednoosobowych działalności.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    slug: "kadry-i-place",
    title: "Kadry i Płace",
    tag: "Zatrudniający",
    shortDesc:
      "Naliczanie wynagrodzeń, rozliczenia ZUS i PPK, umowy o pracę i cywilnoprawne, PFRON.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    slug: "doradztwo-podatkowe",
    title: "Doradztwo Podatkowe",
    tag: "Oszczędności",
    shortDesc:
      "Optymalizacja podatkowa dopasowana do Twojej działalności. Analiza i wybór najkorzystniejszej formy opodatkowania.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    slug: "uslugi-prawne",
    title: "Usługi Prawne",
    tag: "Ochrona prawna",
    shortDesc:
      "Wsparcie prawne w sprawach podatkowych, korporacyjnych i z zakresu prawa pracy.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
  },
  {
    slug: "rejestracja-spolek",
    title: "Rejestracja Spółek",
    tag: "Nowe firmy",
    shortDesc:
      "Założenie spółki z o.o., jawnej lub jednoosobowej działalności — od A do Z, bez zbędnej biurokracji.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark mb-4">
            Kompleksowa obsługa Twojego biznesu
          </h2>
          <p className="text-lg text-body max-w-2xl mx-auto">
            Od prostej ewidencji ryczałtu po pełną księgowość dla spółek.
            Wszystko pod jednym dachem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/uslugi/${service.slug}`}
              className="group bg-white rounded-2xl border border-border p-6
                         transition-all duration-300 ease-out
                         hover:-translate-y-2 hover:shadow-xl hover:border-primary/40
                         cursor-pointer block"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center text-primary
                                transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  {service.icon}
                </div>
                <span className="text-xs font-semibold text-primary bg-primary-light px-3 py-1 rounded-full">
                  {service.tag}
                </span>
              </div>
              <h3 className="text-lg font-bold text-dark mb-2 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-sm text-body leading-relaxed">
                {service.shortDesc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
