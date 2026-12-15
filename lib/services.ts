export interface ServiceDetail {
  slug: string;
  /** Page title without the " | Rescue Smart" suffix added by the template. */
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  audience: string;
  facts: string[];
  sections: { heading: string; text: string }[];
  /** Typical course topics. DRAFT from the public DGUV/FeV outline: owner must review. */
  curriculum: string[];
  /** Last meaningful content change (YYYY-MM-DD), used for the sitemap. */
  lastModified: string;
}

const COMMON_FACTS = [
  "Kurse maximal 20 Teilnehmende",
  "Auf Anfrage auch auf Englisch",
  "Barrierefreie Kursräume",
  "Kostenlose Stornierung oder Umbuchung bis 7 Tage vor Kursbeginn",
];

export const services: ServiceDetail[] = [
  {
    slug: "erste-hilfe-ausbildung-betriebe",
    metaTitle: "Erste-Hilfe-Ausbildung für betriebliche Ersthelfer",
    metaDescription:
      "DGUV-konforme Ausbildung betrieblicher Ersthelfender: 9 Unterrichtseinheiten, Zertifikat am selben Tag, auch als Inhouse-Schulung in Ihrem Betrieb.",
    title: "Ausbildung betriebliche Ersthelfende",
    intro:
      "Die DGUV-konforme Grundausbildung für Ersthelfende in Unternehmen vermittelt alle notwendigen Kenntnisse zur Erstversorgung bei Arbeitsunfällen.",
    audience:
      "Für Beschäftigte, die in Ihrem Unternehmen als betriebliche Ersthelfende eingesetzt werden sollen.",
    facts: [
      "Konform nach DGUV Vorschrift 1",
      "9 Unterrichtseinheiten à 45 Minuten an einem Tag",
      "Zertifikat am selben Tag direkt vor Ort",
      "Zertifikat 2 Jahre gültig",
      "Inhouse-Schulung möglich",
      ...COMMON_FACTS,
    ],
    sections: [
      {
        heading: "Inhalt und Ablauf",
        text: "Alles wird von Grund auf verständlich erklärt und praktisch geübt. Vorkenntnisse sind nicht nötig. Wir trainieren mit realistischen Fallbeispielen, damit Ihre Beschäftigten im Ernstfall sicher handeln können. Der Kurs umfasst 9 Unterrichtseinheiten und findet an einem Tag statt.",
      },
      {
        heading: "Inhouse oder offener Kurs",
        text: "Die Ausbildung kann in Ihrem Unternehmen stattfinden oder als offener Kurs besucht werden. Termine stimmen wir flexibel mit Ihnen ab, auch am Wochenende.",
      },
      {
        heading: "Kosten",
        text: "Die Kosten hängen von Kursart und Teilnehmerzahl ab. Für betriebliche Ersthelfende werden sie in der Regel von der zuständigen Berufsgenossenschaft übernommen. Für ein individuelles Angebot kontaktieren Sie uns.",
      },
      {
        heading: "Danach",
        text: "Das Zertifikat ist 2 Jahre gültig. Danach ist eine Fortbildung erforderlich.",
      },
    ],
    curriculum: [
      "Absichern der Unfallstelle, Notruf und Rettungskette",
      "Beurteilen von Bewusstsein und Atmung, stabile Seitenlage",
      "Herz-Lungen-Wiederbelebung (HLW) und Einsatz eines AED",
      "Versorgung von Blutungen, Wunden und Verbänden",
      "Maßnahmen bei Schock, Verbrennungen und Verätzungen",
      "Knochenbrüche, Gelenk- und Kopfverletzungen",
      "Erste Hilfe bei akuten Erkrankungen (z. B. Herzinfarkt, Schlaganfall, Krampfanfall)",
      "Betriebliche Besonderheiten: Meldewege, Verbandbuch, Verhalten bei Arbeitsunfällen",
    ],
    lastModified: "2026-12-15",
  },
  {
    slug: "erste-hilfe-fortbildung-betriebe",
    metaTitle: "Erste-Hilfe-Fortbildung für betriebliche Ersthelfer",
    metaDescription:
      "Fortbildung für betriebliche Ersthelfende nach DGUV: Pflicht alle 2 Jahre, 9 Unterrichtseinheiten, aktuelle Richtlinien und flexible Termine.",
    title: "Fortbildung betriebliche Ersthelfende",
    intro:
      "Auffrischung und Vertiefung der Kenntnisse für bereits ausgebildete betriebliche Ersthelfende. Die Fortbildung ist gemäß DGUV alle 2 Jahre Pflicht.",
    audience:
      "Für betriebliche Ersthelfende, deren Ausbildung oder letzte Fortbildung rund 2 Jahre zurückliegt.",
    facts: [
      "Alle 2 Jahre erforderlich",
      "9 Unterrichtseinheiten à 45 Minuten an einem Tag",
      "Nach aktuellen Richtlinien",
      "Flexible Termine",
      ...COMMON_FACTS,
    ],
    sections: [
      {
        heading: "Warum alle 2 Jahre?",
        text: "Erste-Hilfe-Wissen verblasst ohne Übung. Die Fortbildung frischt die Handgriffe auf, vertieft die Kenntnisse und berücksichtigt aktuelle Richtlinien.",
      },
      {
        heading: "Ablauf",
        text: "Der Kurs umfasst 9 Unterrichtseinheiten an einem Tag und enthält viel Praxis anhand realistischer Fallbeispiele. In kleinen Gruppen mit maximal 20 Teilnehmenden bleibt Zeit zum intensiven Üben.",
      },
      {
        heading: "Termine und Kosten",
        text: "Ob Wochentag oder Wochenende, wir passen uns Ihrem Zeitplan an. Die Kosten variieren je nach Teilnehmerzahl. Für betriebliche Ersthelfende werden sie in der Regel von der zuständigen Berufsgenossenschaft übernommen. Fragen Sie uns nach einem individuellen Angebot.",
      },
    ],
    curriculum: [
      "Wiederholung der Rettungskette und des Notrufs",
      "Auffrischung Herz-Lungen-Wiederbelebung (HLW) und AED-Einsatz",
      "Vertiefung: Blutungen, Wunden, Schock und Verbrennungen",
      "Aktuelle Richtlinien und Änderungen seit der letzten Schulung",
      "Praktische Übungen anhand betriebsnaher Fallbeispiele",
    ],
    lastModified: "2026-12-15",
  },
  {
    slug: "erste-hilfe-kurs-fuehrerschein",
    metaTitle: "Erste-Hilfe-Kurs für den Führerschein",
    metaDescription:
      "Erste-Hilfe-Kurs für alle Führerscheinklassen nach § 19 FeV: 9 Unterrichtseinheiten, sofortige Bescheinigung, Wochenendtermine, unbegrenzt gültig.",
    title: "Erste Hilfe für den Führerschein",
    intro:
      "Der Pflichtkurs für alle Führerscheinklassen gemäß § 19 FeV vermittelt grundlegende Kenntnisse für Notfälle im Straßenverkehr und Alltag.",
    audience:
      "Für alle, die den Führerschein machen und die Bescheinigung für die Fahrerlaubnis benötigen. Mindestalter 15 Jahre.",
    facts: [
      "Für alle Führerscheinklassen",
      "Konform nach § 19 FeV",
      "9 Unterrichtseinheiten à 45 Minuten an einem Tag",
      "Bescheinigung sofort nach dem Kurs",
      "Bescheinigung unbegrenzt gültig",
      "Wochenendtermine verfügbar",
      ...COMMON_FACTS,
    ],
    sections: [
      {
        heading: "Das lernen Sie",
        text: "Sie brauchen keine Vorkenntnisse. Wir erklären alles von Grund auf und üben die wichtigsten Maßnahmen praktisch, damit Sie bei einem Notfall im Straßenverkehr oder im Alltag sicher helfen können.",
      },
      {
        heading: "Termin und Bescheinigung",
        text: "Der Kurs findet an einem Tag statt, auch am Wochenende. Die Bescheinigung für die Fahrerlaubnis erhalten Sie direkt nach dem Kurs. Sie ist unbegrenzt gültig.",
      },
      {
        heading: "Anmeldung und Kosten",
        text: "Die Kosten variieren je nach Kursart und Teilnehmerzahl. Schreiben Sie uns über das Kontaktformular oder rufen Sie an, wir nennen Ihnen Termine und Preis.",
      },
    ],
    curriculum: [
      "Absichern der Unfallstelle und Notruf im Straßenverkehr",
      "Rettung aus dem Fahrzeug und Beurteilen von Bewusstsein und Atmung",
      "Stabile Seitenlage und Herz-Lungen-Wiederbelebung (HLW)",
      "Versorgung von Blutungen, Wunden und Verbänden",
      "Schock, Verbrennungen und Knochenbrüche",
      "Erste Hilfe bei akuten Erkrankungen und Notfällen im Alltag",
    ],
    lastModified: "2026-12-15",
  },
  {
    slug: "aed-training-notfalltraining",
    metaTitle: "AED-Training und Notfalltraining für Organisationen",
    metaDescription:
      "Praxisnahes AED-Training und Notfallszenarien-Training für medizinische Einrichtungen, Feuerwehr und Organisationen, mit individuell abgestimmten Inhalten.",
    title: "AED-Simulation & Notfalltraining",
    intro:
      "Spezialisierte Schulungen für medizinische Einrichtungen, Feuerwehr und Organisationen mit besonderen Anforderungen.",
    audience:
      "Für Teams, die den Umgang mit dem AED und Notfallsituationen unter realistischen Bedingungen trainieren möchten.",
    facts: [
      "AED-Bedienung praxisnah",
      "Für medizinische Einrichtungen und Organisationen",
      "Training mit Notfallszenarien",
      "Individuelle Inhalte",
      ...COMMON_FACTS,
    ],
    sections: [
      {
        heading: "Praxis statt Theorie",
        text: "Das Training setzt auf realistische Szenarien und die praktische Bedienung des AED. Unsere Trainerin bringt aktive Einsatzerfahrung aus dem Rettungsdienst mit.",
      },
      {
        heading: "Individuell abgestimmt",
        text: "Inhalte und Umfang richten sich nach den Anforderungen Ihrer Einrichtung oder Organisation. Beschreiben Sie uns Ihren Bedarf, wir erstellen Ihnen ein individuelles Angebot.",
      },
    ],
    curriculum: [
      "Sicherer Umgang mit dem AED: Einschalten, Elektroden, Analyse, Schock",
      "Herz-Lungen-Wiederbelebung im Team",
      "Notfallszenarien unter realistischen Bedingungen",
      "Kommunikation und Rollenverteilung im Notfall",
      "Nachbesprechung und individuelle Schwerpunkte Ihrer Einrichtung",
    ],
    lastModified: "2026-12-15",
  },
];

export function getService(slug: string): ServiceDetail | undefined {
  return services.find((s) => s.slug === slug);
}
