const steps = [
  {
    number: "01",
    title: "Bezpłatna konsultacja",
    desc: "Analizujemy Twoją sytuację i wskazujemy konkretne oszczędności. Bez zobowiązań.",
  },
  {
    number: "02",
    title: "Płynne przejście",
    desc: "Przejmujemy całą dokumentację i formalności. Nie tracisz ani jednego terminu.",
  },
  {
    number: "03",
    title: "Bieżąca obsługa",
    desc: "Prowadzimy księgowość i aktywnie informujemy o możliwościach oszczędności.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark mb-4">
            Jak wygląda współpraca?
          </h2>
          <p className="text-lg text-body max-w-xl mx-auto">
            Trzy proste kroki do spokojnej księgowości i niższych podatków.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line on desktop */}
          <div className="hidden md:block absolute top-10 left-[calc(16.67%+1.5rem)] right-[calc(16.67%+1.5rem)] h-0.5 bg-border" />

          {steps.map((step, idx) => (
            <div key={step.number} className="relative text-center">
              {/* Number badge */}
              <div className="relative z-10 w-20 h-20 bg-white border-2 border-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <span className="text-2xl font-extrabold text-primary">{step.number}</span>
              </div>

              <h3 className="text-xl font-bold text-dark mb-3">{step.title}</h3>
              <p className="text-body leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
