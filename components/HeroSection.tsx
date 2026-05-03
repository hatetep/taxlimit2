import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative flex items-center bg-gradient-to-b from-white to-[#F0F9FF] pt-24 pb-20 min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — content */}
          <div>
            <div className="hero-anim hero-anim-1 inline-flex items-center gap-2 bg-primary-light text-primary text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span>✓</span>
              Zaufało nam ponad 117 firm
            </div>

            <h1 className="hero-anim hero-anim-2 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark leading-tight mb-6">
              Księgowość, która naprawdę{" "}
              <span className="text-primary">obniża Twoje podatki</span>
            </h1>

            <p className="hero-anim hero-anim-3 text-lg text-body leading-relaxed mb-8 max-w-lg">
              TaxLimit to biuro rachunkowe, które nie tylko prowadzi Twoją
              księgowość — aktywnie szuka sposobów na obniżenie Twoich
              podatków. 84% klientów płaci mniej po przejściu do nas.
            </p>

            <div className="hero-anim hero-anim-4 flex flex-wrap gap-4 mb-8">
              <Link
                href="/kontakt"
                className="inline-flex items-center px-7 py-3.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-full transition-colors shadow-sm"
              >
                Umów bezpłatną konsultację
              </Link>
              <Link
                href="/uslugi"
                className="inline-flex items-center px-7 py-3.5 border-2 border-primary text-primary hover:bg-primary-light font-semibold rounded-full transition-colors"
              >
                Sprawdź ofertę
              </Link>
            </div>

            <p className="hero-anim hero-anim-5 text-sm text-body">
              <span className="text-dark font-medium">Bezpłatna konsultacja</span>
              {" · "}
              <span className="text-dark font-medium">Bez zobowiązań</span>
              {" · "}
              <span className="text-dark font-medium">Odpowiedź tego samego dnia</span>
            </p>
          </div>

          {/* Right — decorative card mockup */}
          <div className="hero-anim hero-anim-3 hidden lg:flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-border">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-body">Roczne oszczędności</p>
                    <p className="text-3xl font-extrabold text-dark">10 115 zł</p>
                  </div>
                  <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center text-2xl">
                    📉
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {[
                    { label: "Ulga IP Box", value: "−14 000 zł" },
                    { label: "Optymalizacja formy", value: "−4 800 zł" },
                    { label: "Ulga B+R", value: "−3 200 zł" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between p-3 bg-light-bg rounded-xl"
                    >
                      <span className="text-sm text-body">{item.label}</span>
                      <span className="text-sm font-semibold text-green-600">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[
                      { initials: "KO", bg: "#0EA5E9" },
                      { initials: "SZ", bg: "#0284C7" },
                      { initials: "MG", bg: "#7C3AED" },
                    ].map((m) => (
                      <div
                        key={m.initials}
                        className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white"
                        style={{ backgroundColor: m.bg }}
                      >
                        {m.initials}
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-body">Twój dedykowany zespół</p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-primary text-white rounded-2xl px-4 py-3 shadow-lg">
                <p className="text-xs font-medium opacity-80">Klientów z niższym podatkiem</p>
                <p className="text-2xl font-extrabold">84%</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
