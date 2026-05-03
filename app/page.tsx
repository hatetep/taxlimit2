import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import TrustSection from "@/components/TrustSection";
import StatsSection from "@/components/StatsSection";
import ServicesGrid from "@/components/ServicesGrid";
import BenefitsTabs from "@/components/BenefitsTabs";
import ProcessSection from "@/components/ProcessSection";
import PricingCards from "@/components/PricingCards";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import BlogPreview from "@/components/BlogPreview";
import CtaSection from "@/components/CtaSection";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "TaxLimit — Biuro Rachunkowe Warszawa | Księgowość, która obniża podatki",
  description:
    "TaxLimit to biuro rachunkowe w Warszawie. Księgowość dla JDG i spółek, doradztwo podatkowe, kadry i płace. 15 lat doświadczenia. 84% klientów obniżyło podatki. Pierwsza konsultacja bezpłatna.",
  openGraph: {
    title: "TaxLimit — Biuro Rachunkowe Warszawa",
    description:
      "Księgowość, która naprawdę obniża Twoje podatki. 84% klientów płaci mniej po przejściu do nas.",
    url: "https://taxlimit.pl",
    images: [{ url: "https://taxlimit.pl/og-image.png", width: 1200, height: 630 }],
  },
  alternates: { canonical: "https://taxlimit.pl" },
};

const homepageFaq = [
  {
    q: "Ile kosztuje obsługa biura rachunkowego?",
    a: "Ceny zaczynają się od 249 zł netto miesięcznie za ryczałt dla JDG. Pierwsza konsultacja i wycena są zawsze bezpłatne — cena zależy od formy prowadzonej działalności i liczby dokumentów.",
  },
  {
    q: "Czy pierwsza konsultacja jest bezpłatna?",
    a: "Tak, pierwsza konsultacja jest w 100% bezpłatna i bez zobowiązań. Podczas niej analizujemy Twoją sytuację i wskazujemy konkretne możliwości oszczędności.",
  },
  {
    q: "Jak wygląda przejście z innego biura rachunkowego?",
    a: "Zajmujemy się wszystkimi formalnościami związanymi ze zmianą biura. Przejmujemy dokumentację i dbamy o ciągłość obsługi — nie tracisz ani jednego terminu podatkowego.",
  },
  {
    q: "Czy obsługujecie firmy z całej Polski?",
    a: "Tak, pracujemy w 100% zdalnie i obsługujemy przedsiębiorców z całej Polski. Dokumenty przekazujemy przez aplikację Saldeo lub e-mail.",
  },
  {
    q: "Jak szybko otrzymam odpowiedź na moje pytanie?",
    a: "Gwarantujemy odpowiedź tego samego dnia roboczego. Ważne sprawy staramy się rozwiązywać w ciągu kilku godzin.",
  },
  {
    q: "Czy możecie zarejestrować moją spółkę lub JDG?",
    a: "Tak, świadczymy kompleksową usługę rejestracji firm — od wyboru formy prawnej i przygotowania umowy spółki po rejestrację w KRS, NIP, REGON, VAT i ZUS.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homepageFaq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <HeroSection />

      <ScrollReveal>
        <TrustSection />
      </ScrollReveal>

      <ScrollReveal>
        <StatsSection />
      </ScrollReveal>

      <ScrollReveal>
        <ServicesGrid />
      </ScrollReveal>

      <ScrollReveal>
        <BenefitsTabs />
      </ScrollReveal>

      <ScrollReveal>
        <ProcessSection />
      </ScrollReveal>

      <ScrollReveal>
        <PricingCards />
      </ScrollReveal>

      <ScrollReveal>
        <TestimonialsSection />
      </ScrollReveal>

      <ScrollReveal id="faq">
        <FaqSection items={homepageFaq} />
      </ScrollReveal>

      <ScrollReveal>
        <BlogPreview />
      </ScrollReveal>

      <CtaSection />

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-dark mb-3">Napisz do nas</h2>
            <p className="text-body">Odpowiemy tego samego dnia roboczego.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
