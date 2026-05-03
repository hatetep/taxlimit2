"use client";

import { useState } from "react";

const tabs = [
  {
    id: "doradztwo",
    label: "Aktywne doradztwo",
    heading: "Szukamy oszczędności, zanim Ty o nie zapytasz",
    points: [
      "Analiza formy opodatkowania co roku",
      "Identyfikacja ulg (IP Box, B+R, na ekspansję)",
      "Planowanie podatkowe przed końcem roku",
      "Pisemne uzasadnienie każdej rekomendacji",
    ],
    highlight: {
      value: "10 115 PLN",
      label: "średnich oszczędności rocznie",
    },
  },
  {
    id: "technologia",
    label: "Nowoczesna technologia",
    heading: "Obsługa w 100% online, bez papierów",
    points: [
      "Aplikacja Saldeo do obiegu dokumentów",
      "Pełna integracja z KSeF",
      "Elektroniczne podpisywanie umów",
      "Dostęp do danych przez całą dobę",
    ],
    highlight: {
      value: "100%",
      label: "procesów online",
    },
  },
  {
    id: "ochrona",
    label: "Pełna ochrona",
    heading: "Twoja firma w bezpiecznych rękach",
    points: [
      "Odpowiadamy za wszelkie błędy rachunkowe",
      "Obsługa kontroli skarbowej w zakresie naszej pracy",
      "Ubezpieczenie OC biura rachunkowego",
      "Stały monitoring zmian przepisów",
    ],
    highlight: {
      value: "OC",
      label: "ubezpieczenie biura rachunkowego",
    },
  },
];

export default function BenefitsTabs() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active)!;

  return (
    <section className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark mb-4">
            Dlaczego TaxLimit?
          </h2>
          <p className="text-lg text-body max-w-xl mx-auto">
            Więcej niż biuro rachunkowe — partner, który dba o Twoje finanse.
          </p>
        </div>

        {/* Tab buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                active === tab.id
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white text-body hover:text-dark border border-border"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center bg-white rounded-2xl p-8 lg:p-12 shadow-sm border border-border">
          <div>
            <h3 className="text-2xl font-bold text-dark mb-6">{current.heading}</h3>
            <ul className="space-y-4">
              {current.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 flex-shrink-0 bg-primary-light rounded-full flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-primary"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <span className="text-body leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-10 text-white text-center w-64">
              <p className="text-5xl font-extrabold mb-2">{current.highlight.value}</p>
              <p className="text-sm opacity-80 leading-snug">{current.highlight.label}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
