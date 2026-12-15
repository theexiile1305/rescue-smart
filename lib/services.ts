export interface ServiceDetail {
  slug: string;
  /** Page title without the " | Rescue Smart" suffix added by the template. */
  metaTitle: string;
  metaDescription: string;
  title: string;
  /** May contain citation markers [[sourceId]], see lib/sources.ts. */
  intro: string;
  audience: string;
  facts: string[];
  /** Section texts may contain citation markers [[sourceId]]. */
  sections: {
    heading: string;
    text: string;
    /** Optional table shown after the text. Caption may contain [[sourceId]]. */
    table?: { caption: string; head: string[]; rows: string[][] };
  }[];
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
      "Ausbildung betrieblicher Ersthelfender nach DGUV Vorschrift 1 bei einer ermächtigten Stelle: 9 Unterrichtseinheiten, Zertifikat am selben Tag, auch inhouse.",
    title: "Ausbildung betriebliche Ersthelfende",
    intro:
      "Die Grundausbildung für Ersthelfende in Unternehmen nach DGUV Vorschrift 1 vermittelt alle notwendigen Kenntnisse zur Erstversorgung bei Arbeitsunfällen und Notfällen im Betrieb. Rescue Smart ist eine ermächtigte Stelle für die Erste-Hilfe-Ausbildung.",
    audience:
      "Für Beschäftigte, die in Ihrem Unternehmen als betriebliche Ersthelfende eingesetzt werden sollen.",
    facts: [
      "Ausbildung nach DGUV Vorschrift 1 durch eine ermächtigte Stelle",
      "9 Unterrichtseinheiten à 45 Minuten an einem Tag",
      "Zertifikat am selben Tag direkt vor Ort",
      "Fortbildung in der Regel alle 2 Jahre",
      "Inhouse-Schulung möglich",
      ...COMMON_FACTS,
    ],
    sections: [
      {
        heading: "Wie viele Ersthelfende braucht mein Betrieb?",
        text: "Nach § 26 DGUV Vorschrift 1 müssen Unternehmen eine Mindestanzahl ausgebildeter Ersthelfender stellen. Bei 2 bis 20 anwesenden Versicherten genügt eine Person. Darüber sind es in Verwaltungs- und Handelsbetrieben 5 % und in sonstigen Betrieben 10 % der anwesenden Versicherten.[[dguvErsthelfer]] Die Ausbildung dürfen nur dazu ermächtigte Stellen durchführen.[[dguvErsthelfer]]",
        table: {
          caption:
            "Mindestanzahl Ersthelfender nach § 26 DGUV Vorschrift 1.[[dguvErsthelfer]]",
          head: ["Betrieb", "Mindestanzahl Ersthelfende"],
          rows: [
            ["2 bis 20 anwesende Versicherte", "1 Ersthelfer"],
            [
              "Mehr als 20 Versicherte, Verwaltungs- und Handelsbetriebe",
              "5 % der anwesenden Versicherten",
            ],
            [
              "Mehr als 20 Versicherte, sonstige Betriebe",
              "10 % der anwesenden Versicherten",
            ],
            ["Kindertageseinrichtungen", "1 Ersthelfer je Kindergruppe"],
            ["Hochschulen", "10 % der Beschäftigten"],
          ],
        },
      },
      {
        heading: "Wie läuft die Ausbildung ab?",
        text: "Der Lehrgang umfasst 9 Unterrichtseinheiten zu je 45 Minuten, also 405 Minuten Unterricht zuzüglich Pausen.[[dguvFaq]] Er muss als Präsenzveranstaltung stattfinden.[[dguvAusbildung]] Die reguläre Kursgröße liegt bei 10 bis 15 Personen und darf mit Unterstützung eines Ausbildungshelfers auf höchstens 20 steigen.[[dguvAusbildung]] Der Inhalt richtet sich nach dem genehmigten Leitfaden.[[dguvFaq]] Bei uns üben Sie anhand realistischer Fallbeispiele. Vorkenntnisse sind nicht nötig.",
      },
      {
        heading: "Warum Wiederbelebung durch Laien zählt",
        text: "In einer schwedischen Auswertung von 30.381 beobachteten Herz-Kreislauf-Stillständen außerhalb des Krankenhauses lag die 30-Tage-Überlebensrate bei 10,5 %, wenn vor Eintreffen des Rettungsdienstes reanimiert wurde, und bei 4,0 %, wenn nicht.[[hasselqvist2015]] Daten des Deutschen Reanimationsregisters nennen die Laienreanimation unter den Faktoren, die mit einem günstigen neurologischen Ergebnis zusammenhingen.[[hubar2023]] Die ERC-Leitlinien behandeln unter anderem Erkennen des Herz-Kreislauf-Stillstands, Notruf, Herzdruckmassage, Beatmung und Defibrillation.[[erc2021]]",
      },
      {
        heading: "Inhouse oder offener Kurs",
        text: "Die Ausbildung kann in Ihrem Unternehmen stattfinden oder als offener Kurs in Berg besucht werden. Termine stimmen wir flexibel mit Ihnen ab, auch am Wochenende.",
      },
      {
        heading: "Was kostet die Ausbildung?",
        text: "Für den Standard-Lehrgang tragen die Unfallversicherungsträger die Lehrgangsgebühren als Pauschale. Eine direkte Abrechnung zwischen Unternehmen und Unfallversicherungsträger ist nicht möglich.[[dguvErsthelfer]] Kosten wie Entgeltfortzahlung und Fahrtkosten trägt das Unternehmen.[[dguvFaq]] Fragen Sie vorab Ihren zuständigen Unfallversicherungsträger. Für ein individuelles Angebot kontaktieren Sie uns.",
      },
      {
        heading: "Woran erkenne ich eine ermächtigte Stelle?",
        text: "Prüfen Sie bei Angeboten, ob die ausbildende Stelle ermächtigt ist. Die DGUV führt dazu eine aktuelle Datenbank. Bei nicht ermächtigten Anbietern ist auch keine Kostenübernahme durch den Unfallversicherungsträger möglich.[[dguvKurse]]",
      },
      {
        heading: "Nachweis und danach",
        text: "Die Teilnahmebescheinigung nennt Name und Kennziffer der ermächtigten Stelle.[[dguvKurse]] Als Ersthelfende bleiben Ihre Beschäftigten, wenn sie in der Regel alle zwei Jahre fortgebildet werden.[[dguvFaq]]",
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
      "Fortbildung für betriebliche Ersthelfende nach DGUV Vorschrift 1: in der Regel alle 2 Jahre, 9 Unterrichtseinheiten, ermächtigte Stelle, flexible Termine.",
    title: "Fortbildung betriebliche Ersthelfende",
    intro:
      "Auffrischung und Vertiefung der Kenntnisse für bereits ausgebildete betriebliche Ersthelfende. Unternehmen müssen dafür sorgen, dass Ersthelfende in der Regel im Abstand von zwei Jahren fortgebildet werden.[[dguvFaq]]",
    audience:
      "Für betriebliche Ersthelfende, deren Ausbildung oder letzte Fortbildung rund 2 Jahre zurückliegt.",
    facts: [
      "In der Regel alle 2 Jahre erforderlich",
      "9 Unterrichtseinheiten à 45 Minuten an einem Tag",
      "Durchführung durch eine ermächtigte Stelle",
      "Flexible Termine",
      ...COMMON_FACTS,
    ],
    sections: [
      {
        heading: "Wie oft müssen Ersthelfende fortgebildet werden?",
        text: "Grundlage ist § 26 Absatz 3 DGUV Vorschrift 1.[[dguvFaq]] Die DGUV beschreibt die Fortbildung als Erste-Hilfe-Training mit 9 Unterrichtseinheiten.[[dguvErsthelfer]] Wird der Zweijahresabstand überschritten, muss die Fortbildung zum nächstmöglichen Zeitpunkt erfolgen. Bis dahin kann die Person zunächst weiter als Ersthelfende eingesetzt werden.[[dguvFaq]]",
      },
      {
        heading: "Ablauf",
        text: "Der Kurs umfasst 9 Unterrichtseinheiten an einem Tag und findet in Präsenz statt, denn Online-Formate erfüllen die Anforderungen der DGUV Vorschrift 1 nicht.[[dguvAusbildung]] Er enthält viel Praxis anhand realistischer Fallbeispiele. Die Kursgröße ist auf höchstens 20 Teilnehmende begrenzt.[[dguvAusbildung]] So bleibt Zeit zum intensiven Üben.",
      },
      {
        heading: "Was die Forschung zeigt",
        text: "Die Wiederholung der Herz-Lungen-Wiederbelebung und des AED-Einsatzes ist kein Selbstzweck. In einer schwedischen Studie mit über 30.000 beobachteten Herz-Kreislauf-Stillständen war die Wiederbelebung vor Eintreffen des Rettungsdienstes mit einer mehr als doppelt so hohen 30-Tage-Überlebensrate verbunden.[[hasselqvist2015]] Eine Metaanalyse fand einen Zusammenhang zwischen dem AED-Einsatz durch Laien und dem Überleben bis zur Klinikentlassung, wobei die Autoren die Qualität der Evidenz als niedrig bis sehr niedrig einstuften.[[holmberg2017]]",
      },
      {
        heading: "Mindestanzahl und Nachweis",
        text: "Wie viele Ersthelfende Ihr Unternehmen mindestens braucht, richtet sich nach der Zahl der anwesenden Versicherten: eine Person bei 2 bis 20, darüber 5 % in Verwaltungs- und Handelsbetrieben und 10 % in sonstigen Betrieben.[[dguvErsthelfer]] Prüfen Sie bei Anbietern, ob die Stelle ermächtigt ist. Die Bescheinigung nennt Name und Kennziffer der ermächtigten Stelle, und bei nicht ermächtigten Anbietern ist keine Kostenübernahme möglich.[[dguvKurse]]",
      },
      {
        heading: "Pausen, Unterlagen und Teilnahmebescheinigung",
        text: "Im Standard-Lehrgang sind mindestens drei Pausen von jeweils mindestens 45 Minuten vorgesehen.[[dguvFaq]] Alle Teilnehmenden erhalten eine Informationsschrift über die Lehrinhalte.[[dguvFaq]] Die Bescheinigung darf nur ausgestellt werden, wenn die Ausbildenden überzeugt sind, dass die Teilnehmenden nach regelmäßigem Besuch die erforderlichen Kenntnisse und Fähigkeiten besitzen.[[dguvAusbildung]] Die Kostenübernahme gilt nur für Personen, die tatsächlich anwesend waren.[[dguvFaq]]",
      },
      {
        heading: "Besondere Qualifikationen",
        text: "Auch Personen mit sanitäts- oder rettungsdienstlicher Ausbildung oder einem Gesundheitsberuf können unter bestimmten Bedingungen als Ersthelfende eingesetzt werden. Das Unternehmen lässt sich dann Nachweise über die Fortbildung vorlegen.[[dguvFaq]] Fragen Sie uns, wenn Sie unsicher sind, welcher Weg zu Ihren Beschäftigten passt.",
      },
      {
        heading: "Termine und Kosten",
        text: "Ob Wochentag oder Wochenende, wir passen uns Ihrem Zeitplan an. Die Gebühren des Standard-Lehrgangs tragen die Unfallversicherungsträger als Pauschale, und zwar nur für Personen, die tatsächlich teilgenommen haben.[[dguvFaq]] Entgeltfortzahlung und Fahrtkosten trägt das Unternehmen.[[dguvFaq]] Fragen Sie uns nach einem individuellen Angebot.",
      },
    ],
    curriculum: [
      "Wiederholung der Rettungskette und des Notrufs",
      "Auffrischung Herz-Lungen-Wiederbelebung (HLW) und AED-Einsatz",
      "Vertiefung: Blutungen, Wunden, Schock und Verbrennungen",
      "Praktische Übungen anhand betriebsnaher Fallbeispiele",
    ],
    lastModified: "2026-12-15",
  },
  {
    slug: "erste-hilfe-kurs-fuehrerschein",
    metaTitle: "Erste-Hilfe-Kurs für den Führerschein",
    metaDescription:
      "Erste-Hilfe-Kurs für den Führerschein nach § 19 FeV bei einer ermächtigten Stelle: 9 Unterrichtseinheiten, Bescheinigung direkt nach dem Kurs, Wochenendtermine.",
    title: "Erste Hilfe für den Führerschein",
    intro:
      "Wer eine Fahrerlaubnis beantragt, muss nach § 19 FeV an einer Schulung in Erster Hilfe teilnehmen.[[fev19]] Der Kurs vermittelt grundlegende Kenntnisse für Notfälle im Straßenverkehr und im Alltag.",
    audience:
      "Für alle, die den Führerschein machen und die Bescheinigung für die Fahrerlaubnis benötigen.",
    facts: [
      "Für Führerscheinbewerbende nach § 19 FeV",
      "9 Unterrichtseinheiten à 45 Minuten an einem Tag",
      "Bescheinigung direkt nach dem Kurs",
      "Durchführung durch eine ermächtigte Stelle",
      "Wochenendtermine verfügbar",
      ...COMMON_FACTS,
    ],
    sections: [
      {
        heading: "Was verlangt § 19 FeV?",
        text: "Die Schulung umfasst mindestens neun Unterrichtseinheiten zu je 45 Minuten, mit theoretischem Unterricht und praktischen Übungen.[[fev19]] Die Bescheinigung muss von einer amtlich anerkannten Stelle stammen.[[fev19]] Ermächtigte Stellen der Unfallversicherungsträger gelten dafür als amtlich anerkannt und dürfen sowohl betriebliche Ersthelfende als auch Führerscheinbewerbende schulen.[[dguvFuehrerschein]]",
      },
      {
        heading: "Das lernen Sie",
        text: "Der Kurs ist inhaltlich identisch mit der betrieblichen Erste-Hilfe-Ausbildung.[[dguvFuehrerschein]] Sie brauchen keine Vorkenntnisse. Wir erklären alles von Grund auf und üben die wichtigsten Maßnahmen praktisch, damit Sie bei einem Notfall im Straßenverkehr oder im Alltag sicher helfen können.",
      },
      {
        heading: "Warum sich das lohnt",
        text: "In einer Auswertung von 30.381 beobachteten Herz-Kreislauf-Stillständen in Schweden lag die 30-Tage-Überlebensrate bei 10,5 %, wenn vor Eintreffen des Rettungsdienstes wiederbelebt wurde, und bei 4,0 %, wenn nicht.[[hasselqvist2015]] Im Deutschen Reanimationsregister stieg die Rate der Laienreanimation über 15 Jahre, doch die 30-Tage-Überlebensrate blieb insgesamt unverändert.[[hubar2023]]",
      },
      {
        heading: "Ein Kurs für alle Klassen",
        text: "Früher gab es für Pkw eine eintägige Unterweisung in lebensrettenden Sofortmaßnahmen und für Lkw einen zweitägigen Erste-Hilfe-Lehrgang. Seit der Änderung der Fahrerlaubnis-Verordnung, die der Bundesrat am 25. September 2015 beschloss, gilt für alle Bewerbenden eine Schulung in Erster Hilfe mit neun Unterrichtseinheiten.[[dguvFuehrerschein]] Das betrifft die Pkw-Klassen ebenso wie Lkw- und Bus-Klassen.[[dguvFuehrerschein]] Die Kurse sind auf höchstens 20 Teilnehmende begrenzt.[[dguvAusbildung]]",
      },
      {
        heading: "Termin und Bescheinigung",
        text: "Der Kurs findet an einem Tag statt, auch am Wochenende. Die Bescheinigung für die Fahrerlaubnis erhalten Sie direkt nach dem Kurs. Wenn Sie später eine Fahrerlaubnis erweitern oder neu erteilen lassen, ist nach § 19 Absatz 2 FeV kein neuer Nachweis nötig, sofern Sie die Schulung schon einmal absolviert haben.[[fev19]]",
      },
      {
        heading: "Ausnahmen und Nutzen im Betrieb",
        text: "Keinen Nachweis brauchen unter anderem Personen mit bestimmten Gesundheitsberufen, mit Sanitäter-Ausbildung oder mit dem Deutschen Rettungsschwimmabzeichen in Silber oder Gold.[[fev19]] Wer später im Betrieb als Ersthelfende eingesetzt wird, kann den Führerscheinkurs anrechnen lassen, falls er nicht länger als zwei Jahre zurückliegt.[[dguvFuehrerschein]]",
      },
      {
        heading: "Anwesenheit und Bescheinigung",
        text: "Der Kurs ist nur in Präsenz möglich, ein Online-Format genügt nicht.[[dguvAusbildung]] Die Bescheinigung stellen wir aus, wenn wir nach regelmäßigem Besuch überzeugt sind, dass Sie die erforderlichen Kenntnisse und Fähigkeiten besitzen.[[dguvAusbildung]] Sie erhalten außerdem eine Informationsschrift über die Lehrinhalte zum Nachlesen.[[dguvFaq]] Beides ist Teil der DGUV-Vorgaben für ermächtigte Stellen.",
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
        text: "Das Training setzt auf realistische Szenarien und die praktische Bedienung des AED. Unsere Trainerin Anabelle Hofner bringt aktive Einsatzerfahrung als ehrenamtliche Rettungssanitäterin mit.",
      },
      {
        heading: "Was die Forschung zum AED zeigt",
        text: "Eine systematische Übersichtsarbeit mit Metaanalyse wertete 44 Beobachtungsstudien, 3 randomisierte Studien und 13 Kosteneffektivitätsstudien aus. Der AED-Einsatz durch Umstehende war mit dem Überleben bis zur Klinikentlassung verbunden (Odds Ratio 1,73 bei allen Rhythmen, 1,66 bei defibrillierbaren Rhythmen). Die Autoren stuften die Qualität der Evidenz allerdings als niedrig bis sehr niedrig ein.[[holmberg2017]] Auch die ERC-Leitlinien zur Basisreanimation behandeln die automatisierte Defibrillation.[[erc2021]]",
      },
      {
        heading: "Frühe Wiederbelebung als Grundlage",
        text: "Der AED ersetzt die Herzdruckmassage nicht. In einer schwedischen Studie mit 30.381 beobachteten Herz-Kreislauf-Stillständen lag die 30-Tage-Überlebensrate bei 10,5 %, wenn vor Eintreffen des Rettungsdienstes wiederbelebt wurde, und bei 4,0 %, wenn nicht.[[hasselqvist2015]] Im Deutschen Reanimationsregister gehörten der Anfangsrhythmus (Kammerflimmern oder -tachykardie) und die Laienreanimation zu den Faktoren, die mit einem günstigen neurologischen Ergebnis zusammenhingen.[[hubar2023]]",
      },
      {
        heading: "Entscheidungshilfe für Organisationen",
        text: "Die Übersichtsarbeit nennt auch Zahlen zur Wirtschaftlichkeit: AEDs waren in Umgebungen mit hoher Häufigkeit von Herz-Kreislauf-Stillständen kosteneffektiv, die meisten Studien nannten Werte unter 100.000 US-Dollar je qualitätskorrigiertem Lebensjahr. Von den randomisierten Studien fand die Public-Access-Defibrillation-Studie höhere Überlebensraten, wenn Freiwillige mit AEDs ausgestattet waren, die anderen Studien fanden keinen Unterschied.[[holmberg2017]] Ein AED nützt also nur, wenn Menschen ihn schnell und sicher bedienen können. Genau das trainieren wir in Ihrer Einrichtung.",
      },
      {
        heading: "Daten aus Deutschland",
        text: "Das Deutsche Reanimationsregister wertete 42.997 Fälle aus den Jahren 2006 bis 2020 aus. Die Rate der Laienreanimation und der telefonisch angeleiteten Reanimation stieg im Beobachtungszeitraum. Die 30-Tage-Überlebensrate insgesamt blieb unverändert.[[hubar2023]] Die schwedische Studie fand zudem einen Zusammenhang zwischen der Zeit vom Kollaps bis zum Beginn der Wiederbelebung und der Überlebensrate.[[hasselqvist2015]] Für Teams heißt das: Entscheidend ist, dass alle im Ernstfall ohne Zögern handeln. Dafür üben wir Abläufe und Rollen.",
      },
      {
        heading: "Individuell abgestimmt",
        text: "Inhalte und Umfang richten sich nach den Anforderungen Ihrer Einrichtung oder Organisation. Beschreiben Sie uns Ihren Bedarf, wir erstellen Ihnen ein individuelles Angebot.",
      },
      {
        heading: "So läuft ein Training ab",
        text: "Zuerst klären wir mit Ihnen, welche Situationen in Ihrer Einrichtung vorkommen können und wer geschult werden soll. Im Training üben die Teilnehmenden die Bedienung des AED und die Wiederbelebung im Team anhand von Notfallszenarien. Zum Schluss folgt eine Nachbesprechung, in der wir Schwerpunkte für Ihre Einrichtung festhalten.",
      },
      {
        heading: "Abgrenzung zur betrieblichen Ersthelfer-Ausbildung",
        text: "Dieses Training ist kein Standard-Lehrgang nach DGUV Vorschrift 1. Die Kostenübernahme durch die Unfallversicherungsträger gilt nur für den Standard-Lehrgang.[[dguvFaq]] Wenn Sie betriebliche Ersthelfende ausbilden oder fortbilden möchten, finden Sie die passenden Kurse unter „Weitere Leistungen“.",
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
