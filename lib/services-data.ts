export interface Service {
  slug: string;
  title: string;
  shortDesc: string;
  tag: string;
  image: string;
  heroImage: string;
  metaDescription: string;
  intro: string;
  sections: { heading: string; body: string }[];
  benefits: string[];
  faq: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: "pelna-ksiegowosc",
    title: "Pełna Księgowość",
    shortDesc:
      "Kompleksowa obsługa ksiąg rachunkowych, rozliczenia podatkowe CIT i VAT, sprawozdania finansowe.",
    tag: "Spółki",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=400&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
    metaDescription:
      "Pełna księgowość dla spółek w Warszawie. Obsługa ksiąg rachunkowych, CIT, VAT, sprawozdania finansowe. TaxLimit — 15 lat doświadczenia.",
    intro:
      "Pełna księgowość to obowiązek dla spółek z o.o., akcyjnych i firm przekraczających ustawowe limity przychodów. Wymaga prowadzenia ksiąg rachunkowych zgodnie z ustawą o rachunkowości — i jest znacznie bardziej rozbudowana niż KPiR. Dlatego warto powierzyć ją specjalistom.",
    sections: [
      {
        heading: "Co obejmuje usługa?",
        body: "Prowadzimy pełne księgi rachunkowe zgodnie z ustawą o rachunkowości i Krajowymi Standardami Rachunkowości. W zakres usługi wchodzą: ewidencja wszystkich operacji gospodarczych, rozliczenia podatku VAT (deklaracje miesięczne lub kwartalne, JPK_V7), rozliczenia podatku CIT wraz z zaliczkami miesięcznymi, sporządzanie bilansu, rachunku zysków i strat oraz informacji dodatkowej, a także przygotowanie i złożenie sprawozdania finansowego do KRS i urzędu skarbowego.",
      },
      {
        heading: "Raportowanie i transparentność",
        body: "Każdy klient otrzymuje dostęp do bieżących danych finansowych swojej firmy. Regularnie informujemy o zbliżających się terminach podatkowych, wysokości zaliczek i ewentualnych ryzykach. Żadnych niespodzianek przy rozliczeniu rocznym.",
      },
      {
        heading: "Kto potrzebuje pełnej księgowości?",
        body: "Obowiązek pełnej księgowości dotyczy spółek handlowych (sp. z o.o., S.A., spółka komandytowa) niezależnie od wielkości, a także osób fizycznych i spółek cywilnych, gdy przychody netto za poprzedni rok przekroczyły równowartość 2 000 000 euro.",
      },
    ],
    benefits: [
      "Terminowe składanie wszystkich deklaracji — bez kar i odsetek",
      "Bieżący wgląd w sytuację finansową firmy",
      "Wsparcie przy kontroli skarbowej",
      "Przygotowanie danych do wniosków kredytowych i leasingowych",
      "Dedykowany opiekun księgowy dostępny na bieżąco",
    ],
    faq: [
      {
        q: "Jak wygląda przekazywanie dokumentów?",
        a: "Przyjmujemy dokumenty elektronicznie (skan, zdjęcie, e-mail) lub osobiście w biurze. Wdrażamy też rozwiązania chmurowe, które automatyzują obieg faktur.",
      },
      {
        q: "Czy przejmiecie księgowość od innego biura rachunkowego?",
        a: "Tak, regularnie przejmujemy klientów od innych biur. Zajmujemy się całością formalności związanych ze zmianą — nie musisz nic robić.",
      },
      {
        q: "Ile kosztuje pełna księgowość?",
        a: "Cena zależy od liczby dokumentów, branży i potrzeb firmy. Pierwsza konsultacja i wycena są bezpłatne.",
      },
    ],
  },
  {
    slug: "kpir-i-ryczalt",
    title: "KPiR i Ryczałt",
    shortDesc:
      "Prowadzenie podatkowej księgi przychodów i rozchodów oraz ewidencji ryczałtu dla jednoosobowych działalności.",
    tag: "JDG",
    image:
      "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=400&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1200&q=80",
    metaDescription:
      "KPiR i ryczałt dla jednoosobowych działalności w Warszawie. Księgowość dla JDG, rozliczenia PIT, VAT. TaxLimit — biuro rachunkowe.",
    intro:
      "Jeśli prowadzisz jednoosobową działalność gospodarczą lub spółkę cywilną osób fizycznych, możesz wybrać uproszczoną formę ewidencji: podatkową księgę przychodów i rozchodów (KPiR) lub ewidencję ryczałtu. Obie formy mają swoje zalety — pomożemy Ci wybrać optymalną.",
    sections: [
      {
        heading: "Podatkowa księga przychodów i rozchodów (KPiR)",
        body: "KPiR pozwala odliczać wszystkie koszty uzyskania przychodu — sprzęt, samochód, biuro, szkolenia. Podatek liczysz od dochodu, czyli przychodu pomniejszonego o koszty. To korzystne rozwiązanie, gdy koszty stanowią ponad 20–30% przychodów. Obsługujemy opodatkowanie na skali podatkowej (12%/32%) oraz podatkiem liniowym (19%).",
      },
      {
        heading: "Ewidencja ryczałtu",
        body: "Ryczałt to podatek od przychodu — bez kosztów. Stawki wahają się od 2% (np. sprzedaż surowców) do 17% (wolne zawody). Dla wielu branż (usługi IT: 12%, najem: 8,5%) ryczałt jest korzystniejszy od KPiR, szczególnie gdy koszty są niskie. Upraszcza też dokumentację do minimum.",
      },
      {
        heading: "Rozliczenia VAT",
        body: "Zajmujemy się pełną obsługą VAT — rejestracja, deklaracje miesięczne lub kwartalne, JPK_V7, rejestr zakupów i sprzedaży. Pilnujemy limitów zwolnienia z VAT i terminów rejestracji.",
      },
    ],
    benefits: [
      "Dobór optymalnej formy opodatkowania przed rozpoczęciem lub zmianą roku",
      "Terminowe deklaracje PIT i VAT",
      "Rozliczenie roczne PIT i ewentualnych ulg podatkowych",
      "Pomoc przy wyborze między podatkiem liniowym a skalą",
      "Obsługa klientów z całej Polski — w pełni zdalnie",
    ],
    faq: [
      {
        q: "Czy mogę zmienić formę opodatkowania w trakcie roku?",
        a: "Co do zasady zmiana możliwa jest od 1 stycznia każdego roku. Wyjątkiem jest zmiana z ryczałtu na KPiR przy przekroczeniu limitu przychodów. Doradzamy, kiedy i jak zmienić formę, żeby nie stracić na terminie.",
      },
      {
        q: "Ile wynosi limit przychodów dla ryczałtu?",
        a: "Limit wynosi 2 000 000 euro rocznie. Po jego przekroczeniu konieczne jest przejście na pełne księgi rachunkowe.",
      },
    ],
  },
  {
    slug: "kadry-i-place",
    title: "Kadry i Płace",
    shortDesc:
      "Naliczanie wynagrodzeń, rozliczenia ZUS i PPK, umowy o pracę i cywilnoprawne, PFRON.",
    tag: "Zatrudniający",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=400&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80",
    metaDescription:
      "Kadry i płace dla firm w Warszawie. Naliczanie wynagrodzeń, ZUS, PPK, umowy o pracę. TaxLimit obsługuje 67 polskich firm.",
    intro:
      "Zatrudnienie pierwszego pracownika to moment, gdy dokumentacja kadrowo-płacowa staje się osobnym obszarem wymagającym stałej uwagi. Zmieniające się przepisy prawa pracy, ZUS, PPK i PFRON sprawiają, że wiele firm decyduje się na outsourcing kadr i płac.",
    sections: [
      {
        heading: "Naliczanie wynagrodzeń",
        body: "Co miesiąc naliczamy wynagrodzenia dla wszystkich pracowników i zleceniobiorców — listy płac, paski wynagrodzeń, przelewy do ZUS i urzędu skarbowego. Obsługujemy umowy o pracę, umowy zlecenia, umowy o dzieło oraz kontrakty B2B w zakresie ZUS.",
      },
      {
        heading: "Obsługa ZUS",
        body: "Zajmujemy się pełną obsługą ZUS: rejestracja i wyrejestrowanie pracowników (ZUS ZUA, ZUS ZWUA), comiesięczne deklaracje rozliczeniowe (DRA, RCA, RSA), rozliczenie zasiłków chorobowych i macierzyńskich, a także weryfikacja poprawności zgłoszeń.",
      },
      {
        heading: "Dokumentacja kadrowa",
        body: "Przygotowujemy umowy o pracę, aneksy, regulaminy pracy i wynagradzania, zakresy obowiązków, świadectwa pracy. Pilnujemy terminów badań lekarskich, szkoleń BHP i archiwizacji dokumentacji pracowniczej zgodnie z obowiązującymi przepisami.",
      },
    ],
    benefits: [
      "Terminowe i bezbłędne rozliczenia — koniec ze stresem przed 15. każdego miesiąca",
      "Bieżące śledzenie zmian w przepisach prawa pracy i ZUS",
      "Pełna poufność danych wynagrodzeń",
      "Pomoc przy kontroli PIP i ZUS",
      "Obsługa firm od 1 do 200+ pracowników",
    ],
    faq: [
      {
        q: "Czy przejmiecie kadry od poprzedniego biura?",
        a: "Tak. Przejęcie dokumentacji kadrowej to rutynowy proces, który przeprowadzamy regularnie. Dbamy o ciągłość obsługi bez przerw w wypłatach.",
      },
      {
        q: "Czy obsługujecie firmy z pracownikami zdalnymi?",
        a: "Tak, pracujemy w pełni zdalnie i obsługujemy firmy z całej Polski oraz firmy zatrudniające pracowników zagranicznych.",
      },
    ],
  },
  {
    slug: "doradztwo-podatkowe",
    title: "Doradztwo Podatkowe",
    shortDesc:
      "Optymalizacja podatkowa dopasowana do Twojej działalności. Analiza i wybór najkorzystniejszej formy opodatkowania.",
    tag: "Oszczędności",
    image:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=400&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80",
    metaDescription:
      "Doradztwo podatkowe Warszawa. Optymalizacja podatkowa, ulga IP Box, ulga B+R, wybór formy opodatkowania. TaxLimit — 84% klientów obniżyło podatki.",
    intro:
      "Doradztwo podatkowe to nie tylko pomoc przy rozliczeniach — to aktywne poszukiwanie legalnych sposobów na zmniejszenie obciążeń fiskalnych. 84% naszych klientów obniżyło wysokość płaconych podatków po wdrożeniu naszych rekomendacji.",
    sections: [
      {
        heading: "Optymalizacja formy opodatkowania",
        body: "Podatek liniowy (19%), skala podatkowa (12%/32%), ryczałt — każda forma ma inne konsekwencje dla podatku dochodowego i składki zdrowotnej ZUS. Analizujemy Twoją sytuację całościowo i wskazujemy, która kombinacja da najniższe łączne obciążenie. Analizę robimy co roku, bo przepisy i Twoje przychody się zmieniają.",
      },
      {
        heading: "Ulgi podatkowe",
        body: "Pomagamy wdrożyć ulgi, z których korzysta zbyt mało przedsiębiorców: ulga B+R (odliczenie do 200% kosztów badań i rozwoju), ulga IP Box (5% podatku od dochodów z praw własności intelektualnej, idealna dla programistów i firm IT), ulga na robotyzację, ulga na ekspansję, a także rozliczenie straty podatkowej.",
      },
      {
        heading: "Planowanie podatkowe",
        body: "Przed końcem roku pomagamy zaplanować ostatnie ruchy: zakupy, inwestycje, rozliczenia między podmiotami powiązanymi — tak, żeby zamknąć rok z jak najniższym podatkiem. Nie czekamy do marca, bo wtedy jest już za późno na większość działań optymalizacyjnych.",
      },
    ],
    benefits: [
      "Oszczędności często pokrywają koszt całorocznej obsługi księgowej",
      "Legalne metody optymalizacji — bez ryzyka zakwestionowania przez urząd",
      "Pisemne uzasadnienie każdej rekomendacji (ochrona w razie kontroli)",
      "Stały monitoring zmian podatkowych wpływających na Twój biznes",
      "Reprezentacja przed organami podatkowymi",
    ],
    faq: [
      {
        q: "Czy optymalizacja podatkowa jest legalna?",
        a: "Absolutnie tak. Stosujemy wyłącznie rozwiązania wprost przewidziane przez ustawodawcę — ulgi, odliczenia i wybór najkorzystniejszej formy opodatkowania. Nie ma nic nielegalnego w płaceniu dokładnie tyle, ile przewiduje prawo — ani złotówki więcej.",
      },
      {
        q: "Kiedy warto skonsultować się z doradcą podatkowym?",
        a: "Najlepiej przed założeniem firmy, zmianą formy działalności, zatrudnieniem pierwszego pracownika, dużą inwestycją lub gdy podatki zaczynają boleć. Pierwsza konsultacja jest bezpłatna.",
      },
    ],
  },
  {
    slug: "uslugi-prawne",
    title: "Usługi Prawne",
    shortDesc:
      "Wsparcie prawne w sprawach podatkowych, korporacyjnych i z zakresu prawa pracy.",
    tag: "Ochrona",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
    metaDescription:
      "Usługi prawne dla firm — prawo podatkowe, korporacyjne, prawo pracy. TaxLimit Warszawa. Obsługa prawna małych i średnich przedsiębiorstw.",
    intro:
      "Połączenie obsługi księgowej z doradztwem prawnym to komfort, który doceniają nasi klienci. Nie musisz szukać oddzielnie prawnika i księgowego — w TaxLimit oba obszary są ze sobą zintegrowane, co przekłada się na spójność i szybkość działania.",
    sections: [
      {
        heading: "Prawo podatkowe",
        body: "Wspieramy klientów w postępowaniach podatkowych przed urzędami skarbowymi i izbami administracji skarbowej. Przygotowujemy odwołania od decyzji, wnioski o interpretacje indywidualne (WIS, WIA), a także reprezentujemy klientów przed WSA i NSA.",
      },
      {
        heading: "Prawo korporacyjne",
        body: "Pomagamy przy zakładaniu i przekształcaniu spółek, sporządzaniu i zmianie umów spółek, protokołach ze zgromadzeń wspólników, uchwałach zarządu, a także przy transakcjach sprzedaży udziałów i fuzjach.",
      },
      {
        heading: "Prawo pracy",
        body: "Przygotowujemy umowy o pracę, regulaminy pracy i wynagradzania, porozumienia zbiorowe, a także wspieramy przy rozwiązywaniu stosunków pracy — w tym w spornych sytuacjach z pracownikami.",
      },
    ],
    benefits: [
      "Jeden kontakt dla spraw księgowych i prawnych",
      "Szybka reakcja — nie czekasz tygodniami na opinię prawną",
      "Praktyczne, nie akademickie podejście — konkretne rekomendacje",
      "Znajomość realiów biznesowych małych i średnich firm",
      "Stałe wsparcie bez konieczności angażowania zewnętrznej kancelarii",
    ],
    faq: [
      {
        q: "Czy obsługujecie sprawy sądowe?",
        a: "W zakresie prawa podatkowego i administracyjnego — tak, reprezentujemy klientów przed sądami administracyjnymi. Sprawy cywilne i gospodarcze kierujemy do partnerskich kancelarii.",
      },
      {
        q: "Jak szybko mogę uzyskać opinię prawną?",
        a: "W standardowych sprawach w ciągu 2–3 dni roboczych. W pilnych przypadkach — tego samego lub następnego dnia.",
      },
    ],
  },
  {
    slug: "rejestracja-spolek",
    title: "Rejestracja Spółek",
    shortDesc:
      "Założenie spółki z o.o., jawnej lub jednoosobowej działalności — od A do Z, bez zbędnej biurokracji.",
    tag: "Nowe firmy",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
    metaDescription:
      "Rejestracja spółki z o.o. i JDG w Warszawie. Zakładanie spółek przez S24 i KRS. TaxLimit — szybko, bez błędów, z pełnym wsparciem.",
    intro:
      "Zakładanie firmy to ekscytujący moment — nie powinien jednak zamieniać się w biurokratyczny maraton. Zajmiemy się całą procedurą rejestracyjną, dobierzemy optymalną formę prawną i zadamy Ci pytania, o których istnieniu nie wiedziałeś, a które mogą zaoszczędzić poważne pieniądze w przyszłości.",
    sections: [
      {
        heading: "Spółka z ograniczoną odpowiedzialnością",
        body: "Sp. z o.o. to najczęściej wybierana forma dla rozwijających się firm. Oferuje ograniczenie odpowiedzialności wspólników do wniesionych wkładów, elastyczność w strukturze własności i możliwość optymalizacji podatkowej. Rejestrujemy przez system S24 (nawet w 24h) lub w formie aktu notarialnego. Zajmujemy się przygotowaniem umowy spółki, rejestracją w KRS, NIP, REGON, VAT i ZUS.",
      },
      {
        heading: "Jednoosobowa działalność gospodarcza",
        body: "JDG to najprostsza forma prowadzenia biznesu — rejestracja przez CEIDG jest bezpłatna i trwa kilka minut. Jednak przed rejestracją warto podjąć kilka kluczowych decyzji: forma opodatkowania, kody PKD, VAT od pierwszego dnia czy zwolnienie. Pomożemy Ci podjąć je świadomie.",
      },
      {
        heading: "Inne formy prawne",
        body: "Rejestrujemy również spółki jawne, komandytowe i partnerskie. Doradzamy też przy przekształceniach — np. JDG w sp. z o.o. lub spółki cywilnej w spółkę handlową — gdy dotychczasowa forma przestaje być optymalna.",
      },
    ],
    benefits: [
      "Kompleksowa rejestracja — od wyboru formy do pierwszej faktury",
      "Doradztwo przy wyborze formy opodatkowania już na starcie",
      "Rejestracja VAT i ZUS w komplecie",
      "Umowa spółki dopasowana do Twoich potrzeb (nie szablon z internetu)",
      "Bezpłatne pierwsze spotkanie i wycena",
    ],
    faq: [
      {
        q: "Ile trwa rejestracja spółki z o.o.?",
        a: "Przez system S24 — zazwyczaj 1–3 dni robocze. W formie aktu notarialnego — do 7 dni. Do tego czas oczekiwania na nadanie NIP (do 3 dni roboczych).",
      },
      {
        q: "Jaki jest minimalny kapitał zakładowy sp. z o.o.?",
        a: "5000 zł. Może być wniesiony w formie pieniężnej lub aportu (np. sprzęt, oprogramowanie, know-how).",
      },
      {
        q: "Czy pomagacie też po rejestracji?",
        a: "Tak — większość klientów, którym zakładamy spółki, zostaje u nas na stałej obsłudze księgowej. To logiczne: znamy historię firmy od początku.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
