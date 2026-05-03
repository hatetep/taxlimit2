import Link from "next/link";

export default function CtaSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-primary-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          Zacznij oszczędzać na podatkach już dziś
        </h2>
        <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
          Pierwsza konsultacja bezpłatna. Bez zobowiązań.
          Odpowiedź tego samego dnia roboczego.
        </p>
        <Link
          href="/kontakt"
          className="inline-flex items-center px-8 py-4 bg-white text-primary font-bold rounded-full hover:bg-primary-light transition-colors shadow-sm text-lg"
        >
          Umów bezpłatną konsultację
        </Link>
      </div>
    </section>
  );
}
