import LogoCarousel from "./LogoCarousel";

const trustBadges = [
  { icon: "🏅", label: "15 lat na rynku" },
  { icon: "🛡️", label: "Ubezpieczeni OC" },
  { icon: "🎓", label: "Certyfikowani specjaliści" },
  { icon: "💻", label: "100% online" },
];

export default function TrustSection() {
  return (
    <section className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {trustBadges.map((badge) => (
            <div
              key={badge.label}
              className="bg-white rounded-2xl p-6 text-center border border-border shadow-sm"
            >
              <span className="text-3xl mb-3 block" aria-hidden="true">
                {badge.icon}
              </span>
              <p className="text-sm font-semibold text-dark">{badge.label}</p>
            </div>
          ))}
        </div>

        {/* Logo carousel */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-dark mb-2">
            Używamy nowoczesnych narzędzi
          </h2>
          <p className="text-body text-sm">
            Pełna integracja z systemami, które znasz
          </p>
        </div>
        <LogoCarousel />
      </div>
    </section>
  );
}
