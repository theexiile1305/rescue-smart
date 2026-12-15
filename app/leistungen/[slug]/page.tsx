import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/lib/services";
import { collectRefs, sources, stripRefs } from "@/lib/sources";

/** Renders text with [[id]] markers as numbered superscript links to #quelle-n. */
function CitedText({ text, order }: { text: string; order: string[] }) {
  const parts = text.split(/(\[\[\w+\]\])/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[\[(\w+)\]\]$/);
        if (!m) return part;
        const n = order.indexOf(m[1]) + 1;
        return (
          <sup key={i}>
            <a
              href={`#quelle-${n}`}
              className="px-0.5 text-primary-700 hover:underline"
              aria-label={`Quelle ${n}`}
            >
              [{n}]
            </a>
          </sup>
        );
      })}
    </>
  );
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/leistungen/${service.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const refOrder = collectRefs([
    service.intro,
    ...service.sections.map((sec) => sec.text),
  ]);

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: service.title,
    description: stripRefs(service.intro),
    url: `https://www.rescuesmart.de/leistungen/${service.slug}`,
    inLanguage: "de",
    courseMode: "onsite",
    teaches: service.curriculum,
    provider: {
      "@id": "https://www.rescuesmart.de/#organization",
      name: "Rescue Smart",
      url: "https://www.rescuesmart.de/",
    },
  };

  const pageUrl = `https://www.rescuesmart.de/leistungen/${service.slug}`;
  const modified = new Date(`${service.lastModified}T00:00:00Z`);
  const modifiedLabel = modified.toLocaleDateString("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: service.title,
    inLanguage: "de",
    dateModified: service.lastModified,
    isPartOf: { "@id": "https://www.rescuesmart.de/#website" },
    about: { "@id": "https://www.rescuesmart.de/#organization" },
    author: { "@id": "https://www.rescuesmart.de/#anabelle-hofner" },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Startseite",
        item: "https://www.rescuesmart.de/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: service.title,
        item: `https://www.rescuesmart.de/leistungen/${service.slug}`,
      },
    ],
  };

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      {[webPageJsonLd, courseJsonLd, breadcrumbJsonLd].map((jsonLd) => (
        <script
          key={jsonLd["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <Link href="/" className="hover:text-primary-700">
            Startseite
          </Link>{" "}
          /{" "}
          <Link href="/#leistungen" className="hover:text-primary-700">
            Leistungen
          </Link>
        </nav>
        <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
          {service.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          <CitedText text={service.intro} order={refOrder} />
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">
          {service.audience}
        </p>
        <p className="mt-4 text-sm text-slate-500">
          Kursleitung:{" "}
          <Link href="/about" className="text-primary-700 hover:underline">
            Anabelle Hofner
          </Link>
          {" · "}Stand:{" "}
          <time dateTime={service.lastModified}>{modifiedLabel}</time>
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-slate-900">
            Auf einen Blick
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {service.facts.map((fact) => (
              <li
                key={fact}
                className="rounded-xl bg-primary-50 px-5 py-4 text-sm font-medium text-primary-700"
              >
                {fact}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-slate-900">
            Kursinhalte im Überblick
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
            {service.curriculum.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </section>

        {service.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-xl font-semibold text-slate-900">
              {section.heading}
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              <CitedText text={section.text} order={refOrder} />
            </p>
            {section.table && (
              <table className="mt-4 w-full border-collapse text-left text-sm text-slate-600">
                <caption className="pb-2 text-left text-slate-500">
                  <CitedText text={section.table.caption} order={refOrder} />
                </caption>
                <thead>
                  <tr className="bg-primary-50 text-primary-700">
                    {section.table.head.map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="px-4 py-2 font-semibold"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr key={row[0]} className="border-b border-slate-200">
                      {row.map((cell, i) =>
                        i === 0 ? (
                          <th
                            key={cell}
                            scope="row"
                            className="px-4 py-2 font-medium"
                          >
                            {cell}
                          </th>
                        ) : (
                          <td key={cell} className="px-4 py-2">
                            {cell}
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        ))}

        <section className="mt-12" aria-labelledby="quellen">
          <h2 id="quellen" className="text-lg font-semibold text-slate-900">
            Quellen
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-slate-600">
            {refOrder.map((id, i) => {
              const src = sources[id as keyof typeof sources];
              return (
                <li key={id} id={`quelle-${i + 1}`}>
                  {src.label}.{" "}
                  <a
                    href={src.url}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="break-all text-primary-700 hover:underline"
                  >
                    {src.url}
                  </a>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="mt-12 rounded-2xl bg-primary-800 p-8 text-white">
          <h2 className="text-xl font-semibold">Jetzt anfragen</h2>
          <p className="mt-2 text-primary-100">
            Kontaktieren Sie uns für Termine und ein individuelles Angebot. Wir
            kommen auch zu Ihnen: Details finden Sie unter{" "}
            <Link href="/einzugsgebiet" className="underline">
              Einzugsgebiet
            </Link>
            .
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-lg bg-accent-600 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-accent-700"
          >
            Anfrage senden
          </Link>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold text-slate-900">
            Weitere Leistungen
          </h2>
          <ul className="mt-4 space-y-2">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((s) => (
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
