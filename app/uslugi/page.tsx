import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services-data";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Usługi — TaxLimit | Księgowość, Kadry, Doradztwo Podatkowe Warszawa",
  description:
    "Pełna księgowość, KPiR, ryczałt, kadry i płace, doradztwo podatkowe, usługi prawne, rejestracja spółek. Kompleksowa obsługa księgowa dla firm z całej Polski.",
  openGraph: {
    title: "Usługi — TaxLimit",
    description: "Kompleksowa obsługa Twojego biznesu — księgowość, doradztwo, prawo.",
    url: "https://taxlimit.pl/uslugi",
  },
  alternates: { canonical: "https://taxlimit.pl/uslugi" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://taxlimit.pl" },
    { "@type": "ListItem", position: 2, name: "Usługi", item: "https://taxlimit.pl/uslugi" },
  ],
};

const servicesFaq = [
  {
    q: "Czy możecie prowadzić księgowość dla firmy z całej Polski?",
    a: "Tak, pracujemy w 100% zdalnie i obsługujemy firmy z całej Polski. Dokumenty przekazujemy przez aplikację Saldeo lub e-mail — bez potrzeby wizyty w biurze.",
  },
  {
    q: "Co to jest ryczałt i dla kogo jest odpowiedni?",
    a: "Ryczałt to uproszczona forma opodatkowania, gdzie podatek płacisz od przychodu, bez odliczania kosztów. Jest korzystny dla freelancerów i specjalistów z niskimi kosztami firmowymi.",
  },
  {
    q: "Kiedy firma musi prowadzić pełną księgowość?",
    a: "Pełne księgi rachunkowe są obowiązkowe dla spółek handlowych (sp. z o.o., S.A., komandytowe) oraz dla firm, których przychody netto przekroczyły 2 mln euro.",
  },
  {
    q: "Czy obsługujecie start-upy i nowe firmy?",
    a: "Tak, pomagamy zarówno przy rejestracji firmy, jak i w bieżącej obsłudze od pierwszego dnia. Doradzimy optymalną formę prawną i podatkową jeszcze przed rejestracją.",
  },
  {
    q: "Czy możecie przejąć klientów od innego biura rachunkowego?",
    a: "Tak, regularnie przejmujemy klientów od innych biur. Zajmujemy się całością formalności i dbamy o ciągłość obsługi — nie tracisz ani jednego terminu podatkowego.",
  },
  {
    q: "Jak długo trwa wdrożenie do obsługi?",
    a: "Pierwsze dokumenty możemy zacząć przetwarzać już w tygodniu po podpisaniu umowy. Konfiguracja Saldeo i przejęcie dokumentacji od poprzedniego biura zajmuje zazwyczaj 1–2 tygodnie.",
  },
];

const serviceIcons: Record<string, string> = {
  "pelna-ksiegowosc": "📊",
  "kpir-i-ryczalt": "📋",
  "kadry-i-place": "👥",
  "doradztwo-podatkowe": "💡",
  "uslugi-prawne": "⚖️",
  "rejestracja-spolek": "🏢",
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-light-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="text-sm text-body mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Strona główna</Link>
            <span className="mx-2">/</span>
            <span className="text-dark font-medium">Usługi</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-dark mb-6">
            Kompleksowa obsługa Twojego biznesu
          </h1>
          <p className="text-xl text-body leading-relaxed max-w-2xl mx-auto">
            Od prostej ewidencji ryczałtu po pełną księgowość dla spółek.
            Doradztwo podatkowe, kadry, prawo — wszystko pod jednym dachem.
          </p>
        </div>
      </section>

      {/* Services */}
      <ScrollReveal>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/uslugi/${service.slug}`}
                  className="group bg-white rounded-2xl border border-border p-8 flex flex-col
                             transition-all duration-300 ease-out
                             hover:-translate-y-2 hover:shadow-xl hover:border-primary/40
                             cursor-pointer block"
                >
                  <div className="flex items-start gap-5 mb-4">
                    <div className="w-14 h-14 flex-shrink-0 bg-primary-light rounded-xl flex items-center justify-center text-3xl
                                    transition-colors duration-300 group-hover:bg-primary" aria-hidden="true">
                      {serviceIcons[service.slug]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h2 className="text-xl font-bold text-dark group-hover:text-primary transition-colors duration-300">
                          {service.title}
                        </h2>
                        <span className="text-xs font-semibold text-primary bg-primary-light px-2.5 py-1 rounded-full">
                          {service.tag}
                        </span>
                      </div>
                      <p className="text-body leading-relaxed">{service.shortDesc}</p>
                    </div>
                  </div>

                  <ul className="space-y-2 flex-grow">
                    {service.benefits.slice(0, 3).map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm">
                        <span className="mt-0.5 w-5 h-5 flex-shrink-0 bg-primary-light rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <span className="text-body">{b}</span>
                      </li>
                    ))}
                  </ul>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <FaqSection items={servicesFaq} title="Pytania o usługi" />
      </ScrollReveal>

      <CtaSection />
    </>
  );
}
