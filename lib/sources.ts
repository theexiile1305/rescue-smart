/**
 * Sources cited on the service pages. Every entry was opened and read before
 * it was added; claims in lib/services.ts paraphrase these sources only.
 * Cite in text with the marker [[id]].
 */
export interface Source {
  label: string;
  url: string;
}

export const sources = {
  dguvErsthelfer: {
    label:
      "DGUV, Fachbereich Erste Hilfe: Betrieblicher Ersthelfer (Mindestanzahl nach § 26 DGUV Vorschrift 1, Ausbildung, Fortbildung, Kosten)",
    url: "https://dguv.de/fb-erstehilfe/themenfelder/betrieblicher-ersthelfer/index.jsp",
  },
  dguvFaq: {
    label:
      "DGUV, Fachbereich Erste Hilfe: Fragen und Antworten (FAQ) zur Ersten Hilfe im Betrieb",
    url: "https://dguv.de/fb-erstehilfe/faq/index.jsp",
  },
  dguvAusbildung: {
    label:
      "DGUV, Fachbereich Erste Hilfe: Fragen und Antworten für Ausbildungsstellen",
    url: "https://dguv.de/fb-erstehilfe/ausbildungsstellen/fragen-und-antworten/index.jsp",
  },
  dguvKurse: {
    label:
      "DGUV, Fachbereich Erste Hilfe (2025): Erste-Hilfe-Kurse: Hierauf sollten Betriebe achten",
    url: "https://dguv.de/fb-erstehilfe/nachrichten/meldungen-2025/erste-hilfe-kurse/index.jsp",
  },
  dguvFuehrerschein: {
    label:
      "DGUV, Fachbereich Erste Hilfe (2015): Erste Hilfe für den Erwerb des Führerscheins, Änderung der Fahrerlaubnis-Verordnung",
    url: "https://dguv.de/fb-erstehilfe/nachrichten/meldungen-2015/fuehrerschein/index.jsp",
  },
  fev19: {
    label: "§ 19 FeV (Fahrerlaubnis-Verordnung): Schulung in Erster Hilfe",
    url: "https://www.gesetze-im-internet.de/fev_2010/__19.html",
  },
  erc2021: {
    label:
      "Olasveengen TM et al.: European Resuscitation Council Guidelines 2021: Basic Life Support. Resuscitation 2021;161:98-114",
    url: "https://doi.org/10.1016/j.resuscitation.2021.02.009",
  },
  hasselqvist2015: {
    label:
      "Hasselqvist-Ax I et al.: Early cardiopulmonary resuscitation in out-of-hospital cardiac arrest. N Engl J Med 2015;372:2307-2315",
    url: "https://doi.org/10.1056/NEJMoa1405796",
  },
  holmberg2017: {
    label:
      "Holmberg MJ et al.: Bystander automated external defibrillator use and clinical outcomes after out-of-hospital cardiac arrest: a systematic review and meta-analysis. Resuscitation 2017;120:77-87",
    url: "https://doi.org/10.1016/j.resuscitation.2017.09.003",
  },
  hubar2023: {
    label:
      "Hubar I et al.: Development of the epidemiology and outcomes of out-of-hospital cardiac arrest using data from the German Resuscitation Register over a 15-year period (EpiCPR study). Resuscitation 2023;182:109648",
    url: "https://doi.org/10.1016/j.resuscitation.2022.11.014",
  },
} satisfies Record<string, Source>;

export type SourceId = keyof typeof sources;

const MARKER = /\[\[(\w+)\]\]/g;

/** Removes citation markers, e.g. for meta descriptions and JSON-LD. */
export function stripRefs(text: string): string {
  return text.replace(MARKER, "").replace(/\s+([.,;:])/g, "$1");
}

/** Source ids in order of first appearance across the given texts. */
export function collectRefs(texts: string[]): SourceId[] {
  const order: SourceId[] = [];
  for (const text of texts) {
    for (const m of text.matchAll(MARKER)) {
      const id = m[1] as SourceId;
      if (!(id in sources)) throw new Error(`Unknown source marker: ${id}`);
      if (!order.includes(id)) order.push(id);
    }
  }
  return order;
}
