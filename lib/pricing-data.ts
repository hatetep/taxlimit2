export interface PricingPlan {
  slug: string;
  name: string;
  price: string;
  tag: string;
  tagline: string;
  metaDescription: string;
  heroImage: string;
  intro: string;
  forWhom: string[];
  includes: { title: string; items: string[] }[];
  process: { step: string; title: string; desc: string }[];
  extras: string[];
  faq: { q: string; a: string }[];
  highlight: boolean;
}

export const plans: PricingPlan[] = [
  {
    slug: "ryczalt",
    name: "Ryczałt",
    price: "249",
    tag: "JDG",
    tagline: "Prosta księgowość dla jednoosobowych działalności na ryczałcie",
    metaDescription:
      "Obsługa księgowa ryczałtu od 249 zł miesięcznie. Ewidencja przychodów, PIT-28, VAT, JPK, doradztwo podatkowe i prawne. TaxLimit Warszawa.",
    heroImage:
      "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1200&q=80",
    intro:
      "Ryczałt od przychodów ewidencjonowanych to najprostsza forma rozliczenia podatkowego dla jednoosobowych działalności. Płacisz podatek od przychodu, bez konieczności rozliczania kosztów. W TaxLimit zajmujemy się całą biurokracją — Ty skupiasz się na zarabianiu.",
    forWhom: [
      "Freelancerzy i specjaliści usługowi (marketing, grafika, copywriting)",
      "Programiści i specjaliści IT (stawka 12%)",
      "Osoby wynajmujące nieruchomości prywatnie (8,5% / 12,5%)",
      "Przedsiębiorcy z niskimi kosztami firmowymi",
      "Działalności usługowe z przychodami do 2 mln EUR",
    ],
    includes: [
      {
        title: "Ewidencja i rozliczenia",
        items: [
          "Prowadzenie ewidencji przychodów ryczałtowych",
          "Deklaracje PIT-28 (miesięczne lub kwartalne)",
          "Obsługa rejestru sprzedaży VAT i JPK_V7 (jeśli VAT-owiec)",
          "Rozliczenie roczne PIT-28 wraz z ewentualnymi ulgami",
          "Obsługa do 5 dokumentów miesięcznie (dodatkowe w cenie 5 zł/szt.)",
        ],
      },
      {
        title: "Doradztwo w cenie pakietu",
        items: [
          "Dobór optymalnej stawki ryczałtu dla Twojej działalności",
          "Weryfikacja kodu PKD pod kątem stawki ryczałtu",
          "Podstawowe doradztwo prawne bez dodatkowych opłat",
          "Informowanie o zmianach przepisów dotyczących ryczałtu",
          "Dostęp do aplikacji Saldeo Smart do obiegu dokumentów",
        ],
      },
      {
        title: "Obsługa ZUS",
        items: [
          "Weryfikacja prawidłowości składek ZUS",
          "Doradztwo w zakresie ulgi na start i Małego ZUS Plus",
          "Pomoc przy wyborze formy składki zdrowotnej",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Bezpłatna konsultacja",
        desc: "Analizujemy Twoją działalność i potwierdzamy, że ryczałt to dla Ciebie optymalna forma. Dobieramy właściwą stawkę i omawiamy warunki współpracy.",
      },
      {
        step: "02",
        title: "Przejęcie formalności",
        desc: "Przejmujemy dokumentację, konfigurujemy dostęp do Saldeo i ustawiamy przepływ dokumentów. Jeśli przenosisz się od innego biura — zajmujemy się tym za Ciebie.",
      },
      {
        step: "03",
        title: "Bieżąca obsługa",
        desc: "Co miesiąc przetwarzamy dokumenty, składamy deklaracje i informujemy Cię o wszelkich terminach. Masz pytanie — odpisujemy tego samego dnia.",
      },
    ],
    extras: [
      "Rejestracja do VAT i zgłoszenie VAT-R — bezpłatnie przy podpisaniu umowy",
      "Zmiana formy opodatkowania (analiza i przygotowanie dokumentów)",
      "Jednorazowe konsultacje podatkowe — wycena indywidualna",
      "Kadry i płace — dostępne jako rozszerzenie pakietu",
    ],
    faq: [
      {
        q: "Czy mogę zmienić z ryczałtu na KPiR w trakcie roku?",
        a: "Co do zasady forma opodatkowania zmienia się od 1 stycznia. Wyjątek: utrata prawa do ryczałtu (np. przekroczenie limitu lub wykonanie usługi wykluczonej z ryczałtu) — wtedy zmiana następuje w trakcie roku. Zawsze informujemy klientów z wyprzedzeniem.",
      },
      {
        q: "Co jeśli w ciągu roku przekroczę limit 200 000 zł dla VAT?",
        a: "Informujemy Cię z wyprzedzeniem o zbliżaniu się do limitu i pomagamy w rejestracji jako podatnik VAT. Przejmujemy obsługę VAT bez zmiany ceny pakietu (w zakresie standardowego wolumenu dokumentów).",
      },
      {
        q: "Czy obsługujecie najem prywatny rozliczany ryczałtem?",
        a: "Tak, obsługujemy najem prywatny jako oddzielną usługę lub w ramach pakietu, jeśli równolegle prowadzisz działalność gospodarczą.",
      },
      {
        q: "Jak przesyłać dokumenty?",
        a: "Przez aplikację Saldeo (skan lub zdjęcie dokumentu), e-mail lub osobiście. Większość klientów obsługujemy w 100% zdalnie.",
      },
    ],
    highlight: false,
  },
  {
    slug: "kpir",
    name: "KPiR",
    price: "299",
    tag: "Najpopularniejszy",
    tagline: "Pełna ewidencja kosztów i przychodów dla wymagających JDG",
    metaDescription:
      "KPiR dla jednoosobowych działalności od 299 zł miesięcznie. Pełna ewidencja kosztów, PIT-36/36L, VAT, optymalizacja podatkowa. TaxLimit Warszawa.",
    heroImage:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80",
    intro:
      "Podatkowa księga przychodów i rozchodów (KPiR) to forma ewidencji, która pozwala odliczać wszystkie koszty uzyskania przychodu. Płacisz podatek od dochodu, a nie od przychodu. To kluczowa różnica, gdy Twoje wydatki firmowe są wysokie. W TaxLimit nie tylko prowadzimy Twoją KPiR — aktywnie szukamy możliwości obniżenia podatku.",
    forWhom: [
      "JDG z wysokimi kosztami firmowymi (powyżej 25–30% przychodu)",
      "Przedsiębiorcy na podatku liniowym 19% lub skali 12%/32%",
      "Firmy zatrudniające pracowników lub zleceniobiorców",
      "Działalności inwestujące w sprzęt, samochody, wyposażenie",
      "Przedsiębiorcy korzystający z ulgi B+R, IP Box lub innych odliczeń",
    ],
    includes: [
      {
        title: "Ewidencja i rozliczenia",
        items: [
          "Prowadzenie podatkowej księgi przychodów i rozchodów",
          "Miesięczne lub kwartalne zaliczki na podatek dochodowy (PIT-36 lub PIT-36L)",
          "Obsługa VAT: rejestr zakupów i sprzedaży, JPK_V7, deklaracje",
          "Rozliczenie roczne PIT z uwzględnieniem ulg i odliczeń",
          "Obsługa do 5 dokumentów miesięcznie (dodatkowe w cenie 5 zł/szt.)",
        ],
      },
      {
        title: "Optymalizacja podatkowa w cenie",
        items: [
          "Analiza i wybór formy opodatkowania (liniowy vs. skala) — co roku",
          "Weryfikacja kosztów uzyskania przychodu i poprawności ich kwalifikacji",
          "Doradztwo w zakresie amortyzacji środków trwałych",
          "Identyfikacja dostępnych ulg (B+R, IP Box, na ekspansję, na robotyzację)",
          "Planowanie podatkowe przed końcem roku",
        ],
      },
      {
        title: "Wsparcie i dostępność",
        items: [
          "Dedykowany opiekun — odpowiedź tego samego dnia roboczego",
          "Podstawowe doradztwo prawne bez dodatkowych opłat",
          "Dostęp do aplikacji Saldeo Smart",
          "Obsługa kontroli skarbowej w zakresie prowadzonej dokumentacji",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Analiza i optymalizacja",
        desc: "Na bezpłatnej konsultacji analizujemy Twoje przychody, koszty i stosowane ulgi. Wskazujemy konkretne możliwości obniżenia podatku jeszcze przed podpisaniem umowy.",
      },
      {
        step: "02",
        title: "Płynne przejęcie",
        desc: "Przejmujemy dokumentację od poprzedniego biura lub organizujemy ją od zera. Konfigurujemy Saldeo i ustalamy optymalny przepływ dokumentów.",
      },
      {
        step: "03",
        title: "Obsługa i monitoring",
        desc: "Prowadzimy KPiR, pilnujemy terminów i proaktywnie informujemy o ryzykach i szansach. Każdą zmianę przepisów filtrujemy przez pryzmat Twojej sytuacji.",
      },
    ],
    extras: [
      "Rejestracja do VAT — bezpłatnie przy podpisaniu umowy",
      "Kadry i płace dla pierwszego pracownika — rabat 20% przez pierwsze 3 miesiące",
      "Przygotowanie wniosku o Mały ZUS Plus",
      "Analiza i wdrożenie ulgi IP Box lub B+R — wycena indywidualna",
    ],
    faq: [
      {
        q: "Czym różni się podatek liniowy od skali — i jak wybrać?",
        a: "Podatek liniowy (19%) opłaca się, gdy dochód przekracza ok. 120 000 zł rocznie — bo powyżej tej kwoty skala podatkowa wchodzi w stawkę 32%. Przy niższych dochodach skala jest zazwyczaj korzystniejsza ze względu na kwotę wolną i niższą stawkę 12%. Liczymy to konkretnie dla każdego klienta na początku współpracy i aktualizujemy co roku.",
      },
      {
        q: "Czy mogę wliczyć w koszty sprzęt kupiony przed założeniem firmy?",
        a: "Tak, ale z ograniczeniami. Sprzęt wprowadzony do ewidencji środków trwałych może być amortyzowany od momentu rejestracji działalności. Warunkiem jest udokumentowanie zakupu i potwierdzenie, że sprzęt będzie używany do celów firmowych.",
      },
      {
        q: "Ile wynosi zaliczka na podatek przy KPiR?",
        a: "Zaliczkę liczymy co miesiąc (lub kwartalnie) na podstawie dochodu z KPiR po odjęciu kosztów. Informujemy Cię o kwocie do zapłaty z odprzednim wyprzedzeniem przed terminem 20. następnego miesiąca.",
      },
    ],
    highlight: true,
  },
  {
    slug: "spolki",
    name: "Pełna Księgowość",
    price: "799",
    tag: "Spółki",
    tagline: "Kompleksowa obsługa rachunkowa dla spółek i większych firm",
    metaDescription:
      "Pełna księgowość dla spółek od 799 zł miesięcznie. Księgi rachunkowe, CIT, VAT, sprawozdania finansowe. TaxLimit Warszawa — 15 lat doświadczenia.",
    heroImage:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
    intro:
      "Spółki z o.o., akcyjne, komandytowe i inne podmioty zobowiązane do prowadzenia ksiąg rachunkowych potrzebują innego poziomu obsługi niż JDG. W TaxLimit zapewniamy pełną obsługę rachunkową zgodną z ustawą o rachunkowości, Krajowymi Standardami Rachunkowości i przepisami podatkowymi — z dedykowanym opiekunem i transparentnym raportowaniem.",
    forWhom: [
      "Spółki z o.o., spółki akcyjne i komandytowe",
      "JDG i spółki cywilne przekraczające limit 2 mln EUR przychodów",
      "Firmy poszukujące pełnej transparentności finansowej",
      "Spółki planujące pozyskanie inwestora lub finansowania",
      "Podmioty objęte obowiązkiem badania sprawozdań finansowych",
    ],
    includes: [
      {
        title: "Pełne księgi rachunkowe",
        items: [
          "Prowadzenie ksiąg rachunkowych zgodnie z ustawą o rachunkowości",
          "Ewidencja wszystkich operacji gospodarczych na kontach syntetycznych i analitycznych",
          "Miesięczne zestawienia obrotów i sald",
          "Obsługa do 10 dokumentów miesięcznie (dodatkowe w cenie 8 zł/szt.)",
          "Inwentaryzacja roczna i weryfikacja sald",
        ],
      },
      {
        title: "Podatki i sprawozdawczość",
        items: [
          "Deklaracje CIT (zaliczki miesięczne i zeznanie roczne CIT-8)",
          "Pełna obsługa VAT: rejestr, JPK_V7, deklaracje",
          "Sporządzenie bilansu, rachunku zysków i strat oraz informacji dodatkowej",
          "Przygotowanie i złożenie sprawozdania finansowego do KRS i US",
          "Obsługa minimalnego podatku CIT (analiza i ewentualna optymalizacja)",
        ],
      },
      {
        title: "Wsparcie zarządcze",
        items: [
          "Dedykowany opiekun księgowy — stały punkt kontaktu",
          "Miesięczne raporty finansowe dla zarządu",
          "Przygotowanie danych do wniosków kredytowych i leasingowych",
          "Wsparcie przy audycie zewnętrznym",
          "Obsługa kontroli skarbowej i ZUS",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Audyt wstępny",
        desc: "Przed podpisaniem umowy przeprowadzamy bezpłatny przegląd stanu ksiąg, zaległości i ryzyk podatkowych. Masz pełny obraz sytuacji przed przejęciem.",
      },
      {
        step: "02",
        title: "Płynne przejęcie",
        desc: "Przejmujemy dokumentację od poprzedniego biura, weryfikujemy poprawność ksiąg i uzgadniamy salda. Ciągłość obsługi jest zachowana.",
      },
      {
        step: "03",
        title: "Bieżąca obsługa i raportowanie",
        desc: "Prowadzimy księgi, składamy deklaracje i co miesiąc dostarczamy raporty finansowe. Zarząd ma zawsze aktualne dane do podejmowania decyzji.",
      },
    ],
    extras: [
      "Konsolidacja sprawozdań finansowych dla grup kapitałowych — wycena indywidualna",
      "Przygotowanie danych do due diligence — wycena indywidualna",
      "Wdrożenie systemu obiegu dokumentów (Saldeo, iFirma, Symfonia) — bezpłatna konfiguracja",
      "Kadry i płace — dostępne jako pełny pakiet z rabatem 15%",
    ],
    faq: [
      {
        q: "Kiedy spółka musi prowadzić pełne księgi rachunkowe?",
        a: "Spółki handlowe (sp. z o.o., S.A., komandytowe) zawsze — niezależnie od wielkości. Osoby fizyczne i spółki cywilne — gdy przychody netto za poprzedni rok przekroczyły równowartość 2 000 000 euro.",
      },
      {
        q: "Czy przejmiecie księgowość od innego biura w trakcie roku?",
        a: "Tak. Przejęcia w trakcie roku są możliwe i przeprowadzamy je regularnie. Audyt wstępny pozwala nam ocenić stan ksiąg i wycenić ewentualne prace naprawcze.",
      },
      {
        q: "Jak wygląda przekazywanie danych do zarządu?",
        a: "Co miesiąc przesyłamy zestawienie wyników finansowych (przychody, koszty, wynik netto, płynność). Na życzenie przygotowujemy też budżet vs. wykonanie lub analizę odchyleń.",
      },
      {
        q: "Czy obsługujecie spółki z udziałem zagranicznym?",
        a: "Tak, obsługujemy spółki z udziałem zagranicznych wspólników, w tym przygotowanie dokumentacji dla zagranicznych udziałowców i raportowanie zgodne z wymogami grupy.",
      },
    ],
    highlight: false,
  },
];

export function getPlan(slug: string): PricingPlan | undefined {
  return plans.find((p) => p.slug === slug);
}
