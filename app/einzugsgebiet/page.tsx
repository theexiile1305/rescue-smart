import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title:
    "Einzugsgebiet: Erste-Hilfe-Kurse in Starnberg, Wolfratshausen, Weilheim & München",
  description:
    "Rescue Smart aus Berg bietet Erste-Hilfe-Kurse und Inhouse-Schulungen in den Landkreisen Starnberg, Bad Tölz-Wolfratshausen, Weilheim-Schongau und in München.",
};

const areas = [
  {
    name: "Landkreis Starnberg",
    note: "Unser Standort Berg liegt im Landkreis Starnberg.",
  },
  {
    name: "Landkreis Bad Tölz-Wolfratshausen",
    note: "Inklusive Wolfratshausen und Bad Tölz.",
  },
  { name: "Landkreis Weilheim-Schongau", note: "Inklusive Weilheim." },
  { name: "München", note: "Auf Anfrage, vor allem als Inhouse-Schulung." },
];

export default function ServiceAreaPage() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          Einzugsgebiet
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Rescue Smart sitzt in Berg am Starnberger See (Wolfratshauser Str. 15,
          82335 Berg). Unsere Erste-Hilfe-Kurse finden als offener Kurs statt
          oder als Inhouse-Schulung direkt in Ihrem Betrieb.
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-slate-900">
            Hier sind wir für Sie da
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {areas.map((area) => (
              <li
                key={area.name}
                className="rounded-xl bg-primary-50 px-5 py-4"
              >
                <p className="font-semibold text-primary-700">{area.name}</p>
                <p className="mt-1 text-sm text-slate-600">{area.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-slate-900">
            Inhouse-Schulung in Ihrem Betrieb
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Die Ausbildung und Fortbildung betrieblicher Ersthelfender sowie das
            AED- und Notfalltraining können wir in Ihren Räumen durchführen.
            Termine stimmen wir flexibel mit Ihnen ab, auch am Wochenende. Liegt
            Ihr Standort außerhalb der genannten Gebiete, fragen Sie uns einfach
            an.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-slate-900">Unsere Kurse</h2>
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
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-accent-600 px-8 py-3 text-sm font-semibold text-white hover:bg-accent-700"
          >
            Anfrage senden
          </Link>
        </section>
      </div>
    </div>
  );
}
