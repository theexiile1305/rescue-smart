import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/lib/services";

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

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: service.title,
    description: service.intro,
    url: `https://www.rescuesmart.de/leistungen/${service.slug}`,
    inLanguage: "de",
    provider: {
      "@type": "EducationalOrganization",
      name: "Rescue Smart",
      url: "https://www.rescuesmart.de/",
    },
  };

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(courseJsonLd).replace(/</g, "\\u003c"),
        }}
      />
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
          {service.intro}
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">
          {service.audience}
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

        {service.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-xl font-semibold text-slate-900">
              {section.heading}
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              {section.text}
            </p>
          </section>
        ))}

        <section className="mt-12 rounded-2xl bg-primary-800 p-8 text-white">
          <h2 className="text-xl font-semibold">Jetzt anfragen</h2>
          <p className="mt-2 text-primary-100">
            Kontaktieren Sie uns für Termine und ein individuelles Angebot.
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
