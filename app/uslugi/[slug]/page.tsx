import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getService } from "@/lib/services-data";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import ScrollReveal from "@/components/ScrollReveal";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService(params.slug);
  if (!service) return {};
  return {
    title: `${service.title} — TaxLimit Warszawa`,
    description: service.metaDescription,
    openGraph: {
      title: `${service.title} — TaxLimit`,
      description: service.metaDescription,
      url: `https://taxlimit.pl/uslugi/${service.slug}`,
    },
    alternates: { canonical: `https://taxlimit.pl/uslugi/${service.slug}` },
  };
}

export default function ServicePage({ params }: Props) {
  const service = getService(params.slug);
  if (!service) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://taxlimit.pl" },
      { "@type": "ListItem", position: 2, name: "Usługi", item: "https://taxlimit.pl/uslugi" },
      { "@type": "ListItem", position: 3, name: service.title, item: `https://taxlimit.pl/uslugi/${service.slug}` },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    provider: {
      "@type": "AccountingService",
      name: "TaxLimit",
      url: "https://taxlimit.pl",
    },
  };

  const faqSchema = service.faq.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  } : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-light-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-body mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Strona główna</Link>
            <span className="mx-2">/</span>
            <Link href="/uslugi" className="hover:text-primary transition-colors">Usługi</Link>
            <span className="mx-2">/</span>
            <span className="text-dark font-medium">{service.title}</span>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold text-primary bg-primary-light px-3 py-1.5 rounded-full">
              {service.tag}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-dark mb-6">
            {service.title}
          </h1>
          <p className="text-xl text-body leading-relaxed max-w-2xl">
            {service.intro}
          </p>
          <div className="mt-8">
            <Link
              href="/kontakt"
              className="inline-flex items-center px-6 py-3.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-full transition-colors"
            >
              Umów bezpłatną konsultację
            </Link>
          </div>
        </div>
      </section>

      {/* Sections */}
      <ScrollReveal>
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {service.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-2xl font-bold text-dark mb-4">{section.heading}</h2>
                <p className="text-body leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Benefits */}
      <ScrollReveal>
        <section className="py-20 bg-light-bg">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-dark mb-8">Korzyści dla Twojej firmy</h2>
            <ul className="space-y-4">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 w-6 h-6 flex-shrink-0 bg-primary-light rounded-full flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-body leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </ScrollReveal>

      {/* Process */}
      <ScrollReveal>
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-dark mb-10 text-center">
              Jak zacząć współpracę?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: "01", title: "Bezpłatna konsultacja", desc: "Analizujemy Twoją sytuację i przedstawiamy konkretne korzyści. Bez zobowiązań." },
                { step: "02", title: "Przejęcie dokumentacji", desc: "Przejmujemy całą dokumentację od poprzedniego biura lub organizujemy od zera." },
                { step: "03", title: "Bieżąca obsługa", desc: "Prowadzimy bieżącą obsługę i proaktywnie informujemy o możliwościach oszczędności." },
              ].map((s) => (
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

      {/* FAQ */}
      {service.faq.length > 0 && (
        <ScrollReveal>
          <FaqSection items={service.faq} title={`FAQ — ${service.title}`} />
        </ScrollReveal>
      )}

      {/* Pricing reference */}
      <ScrollReveal>
        <section className="py-16 bg-primary-light">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-dark mb-3">
              Ile kosztuje {service.title.toLowerCase()}?
            </h2>
            <p className="text-body mb-6">
              Cena zależy od liczby dokumentów, formy działalności i zakresu usług.
              Pierwsza konsultacja i wycena są zawsze bezpłatne.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/kontakt"
                className="px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-full transition-colors"
              >
                Zapytaj o cenę
              </Link>
              <Link
                href="/cennik"
                className="px-6 py-3 border-2 border-primary text-primary hover:bg-white font-semibold rounded-full transition-colors"
              >
                Zobacz cennik
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <CtaSection />
    </>
  );
}
