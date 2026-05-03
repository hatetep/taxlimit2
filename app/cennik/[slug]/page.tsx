import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { plans, getPlan } from "@/lib/pricing-data";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import ScrollReveal from "@/components/ScrollReveal";

export async function generateStaticParams() {
  return plans.map((p) => ({ slug: p.slug }));
}

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const plan = getPlan(params.slug);
  if (!plan) return {};
  return {
    title: `${plan.name} — TaxLimit | ${plan.tagline}`,
    description: plan.metaDescription,
    openGraph: {
      title: `${plan.name} — TaxLimit`,
      description: plan.metaDescription,
      url: `https://taxlimit.pl/cennik/${plan.slug}`,
    },
    alternates: { canonical: `https://taxlimit.pl/cennik/${plan.slug}` },
  };
}

export default function PlanPage({ params }: Props) {
  const plan = getPlan(params.slug);
  if (!plan) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://taxlimit.pl" },
      { "@type": "ListItem", position: 2, name: "Cennik", item: "https://taxlimit.pl/cennik" },
      { "@type": "ListItem", position: 3, name: plan.name, item: `https://taxlimit.pl/cennik/${plan.slug}` },
    ],
  };

  const offerSchema = {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: plan.name,
    description: plan.tagline,
    price: plan.price,
    priceCurrency: "PLN",
    priceSpecification: { "@type": "UnitPriceSpecification", price: plan.price, priceCurrency: "PLN", unitText: "MONTH" },
    seller: { "@type": "AccountingService", name: "TaxLimit", url: "https://taxlimit.pl" },
  };

  const faqSchema = plan.faq.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: plan.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  } : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-light-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-body mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Strona główna</Link>
            <span className="mx-2">/</span>
            <Link href="/cennik" className="hover:text-primary transition-colors">Cennik</Link>
            <span className="mx-2">/</span>
            <span className="text-dark font-medium">{plan.name}</span>
          </nav>
          <span className="text-xs font-semibold text-primary bg-primary-light px-3 py-1.5 rounded-full mb-4 inline-block">
            {plan.tag}
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-dark mb-3">
            {plan.name}
          </h1>
          <p className="text-xl text-body mb-6">{plan.tagline}</p>
          <div className="mb-8">
            <span className="text-5xl font-extrabold text-dark">od {plan.price} zł</span>
            <span className="text-body ml-2">/mies. netto</span>
          </div>
          <p className="text-body leading-relaxed max-w-2xl mb-8">{plan.intro}</p>
          <Link
            href="/kontakt"
            className="inline-flex items-center px-6 py-3.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-full transition-colors"
          >
            Umów bezpłatną konsultację
          </Link>
        </div>
      </section>

      {/* For whom */}
      <ScrollReveal>
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-dark mb-8">Dla kogo jest ten pakiet?</h2>
            <ul className="space-y-3">
              {plan.forWhom.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 w-6 h-6 flex-shrink-0 bg-primary-light rounded-full flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-body leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </ScrollReveal>

      {/* Includes */}
      <ScrollReveal>
        <section className="py-20 bg-light-bg">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-dark mb-10">Co zawiera pakiet?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {plan.includes.map((group) => (
                <div key={group.title} className="bg-white rounded-2xl p-6 border border-border shadow-sm">
                  <h3 className="font-bold text-dark mb-4">{group.title}</h3>
                  <ul className="space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <span className="mt-0.5 w-4 h-4 flex-shrink-0 bg-primary-light rounded-full flex items-center justify-center">
                          <svg className="w-2.5 h-2.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <span className="text-body">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Process */}
      <ScrollReveal>
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-dark mb-10 text-center">
              Jak przebiega wdrożenie?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {plan.process.map((s) => (
                <div key={s.step} className="text-center">
                  <div className="w-16 h-16 bg-white border-2 border-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl font-extrabold text-primary">{s.step}</span>
                  </div>
                  <h3 className="font-bold text-dark mb-2">{s.title}</h3>
                  <p className="text-sm text-body leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Extras */}
      <ScrollReveal>
        <section className="py-20 bg-light-bg">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-dark mb-6">Dostępne rozszerzenia</h2>
            <ul className="space-y-3">
              {plan.extras.map((extra) => (
                <li key={extra} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-border">
                  <span className="text-primary mt-0.5">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                  <span className="text-body text-sm leading-relaxed">{extra}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </ScrollReveal>

      {/* FAQ */}
      {plan.faq.length > 0 && (
        <ScrollReveal>
          <FaqSection items={plan.faq} title={`FAQ — pakiet ${plan.name}`} />
        </ScrollReveal>
      )}

      <CtaSection />
    </>
  );
}
