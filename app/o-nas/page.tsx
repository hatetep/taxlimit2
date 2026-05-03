import type { Metadata } from "next";
import Link from "next/link";
import StatsSection from "@/components/StatsSection";
import CtaSection from "@/components/CtaSection";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "O nas — TaxLimit Biuro Rachunkowe Warszawa | Poznaj nasz zespół",
  description:
    "Poznaj zespół TaxLimit. Kamil Orzechowski, Sylwester Zawadzki i Monika Golat — doświadczeni specjaliści z 15 lat praktyki w rachunkowości i doradztwie podatkowym.",
  openGraph: {
    title: "O nas — TaxLimit Biuro Rachunkowe",
    description: "Poznaj zespół TaxLimit — specjalistów z 15 lat doświadczenia.",
    url: "https://taxlimit.pl/o-nas",
  },
  alternates: { canonical: "https://taxlimit.pl/o-nas" },
};

const teamMembers = [
  {
    initials: "KO",
    name: "Kamil Orzechowski",
    role: "Główny Księgowy, Współzałożyciel",
    color: "#0EA5E9",
    description:
      "11 lat doświadczenia w rachunkowości i doradztwie podatkowym. Specjalizuje się w optymalizacji podatkowej dla JDG i małych firm. W trakcie egzaminu na doradcę podatkowego.",
  },
  {
    initials: "SZ",
    name: "Sylwester Zawadzki",
    role: "Audytor, Współzałożyciel",
    color: "#0284C7",
    description:
      "19 lat doświadczenia. Specjalizuje się w badaniu sprawozdań finansowych i pełnej księgowości dla spółek.",
  },
  {
    initials: "MG",
    name: "Monika Golat",
    role: "Radca Prawny, Doradca Podatkowy",
    color: "#7C3AED",
    description:
      "Obsługa prawno-podatkowa firm. Specjalizuje się w sporach podatkowych przed organami i sądami administracyjnymi.",
  },
];

const values = [
  {
    icon: "📞",
    title: "Sprawny kontakt",
    desc: "Odpowiadamy tego samego dnia roboczego. Masz stały dostęp do swojego opiekuna.",
  },
  {
    icon: "🧘",
    title: "Zero stresu",
    desc: "Przejmujemy całą biurokrację. Ty skupiasz się na prowadzeniu biznesu.",
  },
  {
    icon: "💰",
    title: "Mniejsze koszty",
    desc: "84% klientów obniżyło podatki po przejściu do nas. Aktywnie szukamy oszczędności.",
  },
  {
    icon: "💻",
    title: "Nowocześnie",
    desc: "Saldeo, KSeF, e-podpisy. Obsługa w 100% online z całej Polski.",
  },
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "TaxLimit — Orzechowski & Zawadzki Biuro Rachunkowe",
  url: "https://taxlimit.pl",
  foundingDate: "2009",
  employee: teamMembers.map((m) => ({
    "@type": "Person",
    name: m.name,
    jobTitle: m.role,
  })),
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-light-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-dark mb-6">
            Twój biznes w bezpiecznych rękach
          </h1>
          <p className="text-xl text-body leading-relaxed max-w-2xl mx-auto">
            TaxLimit to biuro rachunkowe założone w 2009 roku przez dwóch
            pasjonatów rachunkowości. Przez 15 lat zbudowaliśmy zespół
            specjalistów, który aktywnie pomaga klientom płacić mniej podatków.
          </p>
        </div>
      </section>

      {/* Story */}
      <ScrollReveal>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-extrabold text-dark mb-6">
                  Nasza historia
                </h2>
                <div className="space-y-4 text-body leading-relaxed">
                  <p>
                    TaxLimit powstał w 2009 roku z przekonania, że biuro
                    rachunkowe może robić więcej niż tylko pilnować terminów
                    składania deklaracji. Kamil Orzechowski i Sylwester Zawadzki
                    połączyli swoje kompetencje — księgowość codzienną z
                    audytem — żeby dać klientom coś, czego większość biur nie
                    oferuje: aktywne doradztwo podatkowe włączone w cenę obsługi.
                  </p>
                  <p>
                    Przez lata rozszerzyliśmy zespół o radcę prawnego i
                    doradcę podatkowego. Dziś obsługujemy ponad 117 firm z
                    całej Polski — od freelancerów rozliczających ryczałt po
                    spółki z o.o. z kilkudziesięcioosobowymi zespołami.
                  </p>
                  <p>
                    Nasza misja jest prosta: każdy klient powinien płacić
                    dokładnie tyle podatku, ile wynika z prawa — ani złotówki
                    więcej. 84% naszych klientów obniżyło podatki po przejściu
                    do TaxLimit.
                  </p>
                </div>
              </div>
              <div className="bg-light-bg rounded-2xl p-8 border border-border">
                <div className="space-y-6">
                  {[
                    { year: "2009", event: "Założenie TaxLimit przez Kamila Orzechowskiego i Sylwestra Zawadzkiego" },
                    { year: "2014", event: "Rozszerzenie o dział kadr i płac" },
                    { year: "2018", event: "Dołączenie Moniki Golat — radcy prawnego i doradcy podatkowego" },
                    { year: "2023", event: "Pełna integracja z KSeF i Saldeo Smart" },
                    { year: "2026", event: "Ponad 117 aktywnych klientów z całej Polski" },
                  ].map((item) => (
                    <div key={item.year} className="flex gap-4">
                      <span className="text-primary font-extrabold text-sm w-12 flex-shrink-0 mt-0.5">
                        {item.year}
                      </span>
                      <p className="text-body text-sm leading-relaxed">{item.event}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Stats */}
      <ScrollReveal>
        <StatsSection />
      </ScrollReveal>

      {/* Team */}
      <ScrollReveal>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-dark mb-4">
                Nasz zespół
              </h2>
              <p className="text-lg text-body max-w-xl mx-auto">
                Doświadczeni specjaliści, którzy łączą wiedzę techniczną z
                praktycznym podejściem do biznesu.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="bg-white rounded-2xl border border-border p-8 text-center hover:shadow-md transition-shadow"
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-extrabold text-white mx-auto mb-5"
                    style={{ backgroundColor: member.color }}
                  >
                    {member.initials}
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-1">{member.name}</h3>
                  <p className="text-sm text-primary font-semibold mb-4">{member.role}</p>
                  <p className="text-sm text-body leading-relaxed">{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Values */}
      <ScrollReveal>
        <section className="py-20 bg-light-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-dark mb-4">
                Nasze wartości
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="bg-white rounded-2xl p-6 border border-border shadow-sm"
                >
                  <span className="text-3xl mb-3 block">{v.icon}</span>
                  <h3 className="font-bold text-dark mb-2">{v.title}</h3>
                  <p className="text-sm text-body leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <CtaSection />
    </>
  );
}
