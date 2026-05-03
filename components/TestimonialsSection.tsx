const testimonials = [
  {
    quote:
      `Dzięki TaxLimit odkryłem ulgę IP Box i obniżyłem podatki o 14 000 zł rocznie. Oszczędność pokryła koszt obsługi na kilka lat do przodu.`,
    author: "Maciej Kowalski",
    role: "CEO, Agencja Digitalna",
    initials: "MK",
    color: "#0EA5E9",
  },
  {
    quote:
      `Przejście z ryczałtu na KPiR zaoszczędziło mi 8 tysięcy rocznie. Zespół wytłumaczył wszystko krok po kroku — zero stresu.`,
    author: "Anna Nowak",
    role: "Freelancer IT",
    initials: "AN",
    color: "#7C3AED",
  },
  {
    quote:
      `Pełna księgowość prowadzona rzetelnie, raporty co miesiąc, stały kontakt. Przez trzy lata ani razu nie miałem niespodzianki przy rozliczeniu.`,
    author: "Piotr Wiśniewski",
    role: `Właściciel Sp. z o.o.`,
    initials: "PW",
    color: "#059669",
  },
];

function StarRating() {
  return (
    <div className="flex gap-1 mb-4" aria-label="Ocena 5 gwiazdek">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark mb-4">
            Co mówią nasi klienci?
          </h2>
          <p className="text-lg text-body max-w-xl mx-auto">
            Prawdziwe wyniki, prawdziwi przedsiębiorcy.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="bg-white rounded-2xl border border-border p-8 shadow-sm"
            >
              <StarRating />
              <blockquote className="text-body leading-relaxed mb-6 italic">
                {`„${t.quote}"`}
              </blockquote>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-dark">{t.author}</p>
                  <p className="text-xs text-body">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
