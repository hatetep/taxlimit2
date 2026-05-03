import CountUp from "./CountUp";

const stats = [
  {
    end: 15,
    suffix: "+",
    label: "lat doświadczenia",
    sublabel: "Na rynku od 2009 roku",
  },
  {
    end: 117,
    suffix: "",
    label: "obsłużonych firm",
    sublabel: "Aktywnych klientów",
  },
  {
    end: 10115,
    suffix: " PLN",
    label: "średnich oszczędności/rok",
    sublabel: "Na optymalizacji podatków",
  },
  {
    end: 84,
    suffix: "%",
    label: "klientów obniżyło podatki",
    sublabel: "Po przejściu do TaxLimit",
  },
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl lg:text-5xl font-extrabold text-primary mb-2">
                <CountUp end={stat.end} suffix={stat.suffix} />
              </p>
              <p className="text-base font-semibold text-dark mb-1">{stat.label}</p>
              <p className="text-sm text-body">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
