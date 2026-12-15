import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Über uns: Trainer aus dem Rettungsdienst",
  description:
    "Erfahren Sie mehr über Rescue Smart - Ihr Partner für konforme Erste-Hilfe-Ausbildung nach DGUV sowie FeV in Deutschland.",
};

export default function AboutPage() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          Über uns
        </h1>

        <section className="mt-8">
          <h2 className="text-xl font-semibold text-slate-900">Wer wir sind</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Rescue Smart steht für fundierte Erste-Hilfe-Ausbildung aus einer
            Hand - getragen von echter Einsatzerfahrung und interdisziplinärer
            Fachkompetenz. Hinter Rescue Smart steht Anabelle Hofner:
            hauptberuflich Physiotherapeutin, staatlich geprüfte Kinderpflegerin
            und ehrenamtliche Rettungssanitäterin bei verschiedenen
            Hilfsorganisationen im Rettungsdienst. Als zertifizierte MHFA- und
            MHFA-Youth-Ersthelferin verbindet sie körperliche und psychische
            Gesundheit in ihrer Arbeit und befähigt Menschen, in
            Notfallsituationen kompetent und sicher zu handeln. Rescue Smart ist
            eine ermächtigte Stelle für die Erste-Hilfe-Ausbildung.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-slate-900">
            Unsere Mission
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Erste Hilfe bedeutet mehr als das Beherrschen von Handgriffen. Die
            Mission von Rescue Smart ist es, lebensrettendes Wissen - physisch
            als auch psychisch - ganzheitlich zu vermitteln. Durch den
            interdisziplinären Hintergrund als Physiotherapeutin,
            Kinderpflegerin, Rettungssanitäterin und MHFA- sowie
            MHFA-Youth-Ersthelferin entsteht ein einzigartiger Ansatz, der
            medizinisches Fachwissen, praktische Einsatzerfahrung und
            einfühlsame Pädagogik vereint.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-slate-900">
            Unsere Erfahrung
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              "Physiotherapeutin (staatlich anerkannt)",
              "Staatlich geprüfte Kinderpflegerin",
              "Ehrenamtliche Rettungssanitäterin",
              "MHFA-Ersthelferin (Erwachsene)",
              "Rettungsschwimmerin",
              "MHFA-Youth-Ersthelferin (Jugendliche)",
            ].map((qual) => (
              <div
                key={qual}
                className="rounded-xl bg-primary-50 px-5 py-4 text-sm font-medium text-primary-700"
              >
                {qual}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-slate-900">
            Warum Rescue Smart?
          </h2>
          <ul className="mt-4 space-y-3">
            {[
              "Aktive Einsatzerfahrung im Rettungsdienst - kein reines Theoriewissen",
              "Interdisziplinäre Kompetenz: Physiotherapie, Pädagogik und Notfallmedizin in einer Person",
              "Zertifizierte MHFA-Ersthelferin für Erwachsene und Jugendliche",
              "Einfühlsame Wissensvermittlung dank pädagogischer Ausbildung als Kinderpflegerin",
              "DGUV sowie FeV konforme Kurse, die alle gesetzlichen Anforderungen erfüllen",
              "Flexible Termine und individuelle Inhouse-Schulungen",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate-600">
                <svg
                  className="mt-1 h-5 w-5 shrink-0 text-accent-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-slate-900">Unsere Kurse</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Wir bieten die Ausbildung und Fortbildung betrieblicher
            Ersthelfender, den Erste-Hilfe-Kurs für den Führerschein sowie AED-
            und Notfalltraining an. Die Kurse nach DGUV und FeV umfassen 9
            Unterrichtseinheiten und finden an einem Tag statt, entweder als
            Inhouse-Schulung in Ihrem Betrieb oder als offener Kurs.
          </p>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/leistungen/${s.slug}`}
                  className="text-primary-700 hover:underline"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
