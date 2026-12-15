import { CourseCard } from "@/components/icons/CourseCard";
import { FaqSection } from "@/components/FaqSection";
import Link from "next/link";
import HardHatIcon from "@/components/icons/HardHatIcon";
import RefreshIcon from "@/components/icons/RefreshIcon";
import BoltIcon from "@/components/icons/BoltIcon";
import CarIcon from "@/components/icons/CarIcon";
import { services as serviceDetails } from "@/lib/services";

const services = [
  {
    title: "Ausbildung betriebliche Ersthelfende",
    href: `/leistungen/${serviceDetails[0].slug}`,
    description:
      "DGUV-konforme Grundausbildung für Ersthelfende in Unternehmen. Vermittelt alle notwendigen Kenntnisse zur Erstversorgung bei Arbeitsunfällen.",
    features: [
      "DGUV Vorschrift 1 konform",
      "9 Unterrichtseinheiten",
      "Zertifikat am selben Tag",
      "Inhouse-Schulung möglich",
    ],
    icon: <HardHatIcon />,
  },
  {
    title: "Fortbildung betriebliche Ersthelfende",
    href: `/leistungen/${serviceDetails[1].slug}`,
    description:
      "Auffrischung und Vertiefung der Kenntnisse für bereits ausgebildete betriebliche Ersthelfende. Pflicht alle 2 Jahre gemäß DGUV.",
    features: [
      "Alle 2 Jahre erforderlich",
      "9 Unterrichtseinheiten",
      "Aktuelle Richtlinien",
      "Flexible Termine",
    ],
    icon: <RefreshIcon />,
  },
  {
    title: "Erste Hilfe für Führerschein",
    href: `/leistungen/${serviceDetails[2].slug}`,
    description:
      "Pflicht-Kurs für alle Führerscheinklassen gemäß § 19 FeV. Vermittelt grundlegende Kenntnisse für Notfälle im Straßenverkehr und Alltag.",
    features: [
      "Für alle Führerscheinklassen",
      "9 Unterrichtseinheiten",
      "Sofortige Bescheinigung",
      "Wochenendtermine verfügbar",
    ],
    icon: <CarIcon />,
  },
  {
    title: "AED-Simulation & Notfalltraining",
    href: `/leistungen/${serviceDetails[3].slug}`,
    description:
      "Spezialisierte Schulungen für medizinische Einrichtungen, Feuerwehr und Organisationen mit besonderen Anforderungen.",
    features: [
      "AED-Bedienung praxisnah",
      "Für medizinische Einrichtungen",
      "Notfallszenarien-Training",
      "Individuelle Inhalte",
    ],
    icon: <BoltIcon />,
  },
];

const whyRescueSmart = [
  {
    title: "Praxiserprobte Trainer",
    description:
      "Unsere Ausbilder arbeiten hauptberuflich in der Gesundheitsbranche und bringen jahrelange Einsatzerfahrung im Rettungsdienst mit.",
  },
  {
    title: "Realistische Szenarien",
    description:
      "Wir trainieren mit realistischen Fallbeispielen, damit Sie im Ernstfall sicher handeln können.",
  },
  {
    title: "Flexible Termine",
    description:
      "Ob Wochentag oder Wochenende. Wir passen uns Ihrem Zeitplan an.",
  },
  {
    title: "Anerkennung nach DGUV und FeV",
    description:
      "Alle unsere betrieblichen Kurse sind von der DGUV sowie FeV anerkannt und erfüllen die gesetzlichen Anforderungen.",
  },
  {
    title: "Zertifikat am selben Tag",
    description:
      "Nach erfolgreichem Abschluss erhalten Sie Ihr Zertifikat direkt vor Ort - ohne Wartezeit.",
  },
  {
    title: "Individuelle Betreuung",
    description:
      "Kleine Kursgruppen ermöglichen persönliche Betreuung und intensives Üben für jeden Teilnehmer.",
  },
];

const testimonials = [
  {
    quote:
      "Die Inhouse-Schulung von RescueSmart war hervorragend. Unsere Mitarbeiter fühlen sich jetzt deutlich sicherer bei der Erstversorgung.",
    author: "K. Meier",
    role: "Personalleitung, Fertigungsindustrie, München",
  },
  {
    quote:
      "Dank der DGUV-konformen Ausbildung sind wir als Unternehmen bestens aufgestellt. Sehr professionelle Trainerin!",
    author: "T. Wagner",
    role: "Geschäftsführer, Logistikbranche, München",
  },
  {
    quote:
      "Praxisnahe Inhalte und flexible Terminplanung. Die Schulung hat unser Team nachhaltig gestärkt. Wir buchen jedes Jahr aufs Neue.",
    author: "S. Becker",
    role: "Sicherheitsbeauftragter, Baugewerbe, München",
  },
  {
    quote:
      "Unsere Pflegekräfte sind nach der Schulung deutlich sicherer im Umgang mit Notfallsituationen. Absolut empfehlenswert!",
    author: "M. Huber",
    role: "Pflegedienstleitung, Gesundheitswesen, Augsburg",
  },
  {
    quote:
      "Endlich eine Erste-Hilfe-Schulung, die wirklich auf unsere Branche eingeht. Realitätsnah, kompetent und sehr gut organisiert.",
    author: "A. Köhler",
    role: "Betriebsleitung, Gastronomie, Rosenheim",
  },
  {
    quote:
      "Unsere Lehrkräfte haben sich sehr sicher gefühlt nach dem Kurs. Die Vermittlung war verständlich und motivierend.",
    author: "J. Schneider",
    role: "Schulleitung, Bildungswesen, Landsberg am Lech",
  },
  {
    quote:
      "Hervorragende Trainerin mit echter Einsatzerfahrung. Die Mitarbeiter waren begeistert und die Inhalte blieben hängen.",
    author: "F. Wolf",
    role: "Personalreferent, Fertigungsindustrie, Kaufbeuren",
  },
  {
    quote:
      "Sehr empfehlenswert! Die Schulung war genau auf unsere Bedürfnisse zugeschnitten und ließ sich perfekt in den Alltag integrieren.",
    author: "L. Maier",
    role: "Filialleitung, Einzelhandel, Ingolstadt",
  },
  {
    quote:
      "Kompetente und einfühlsame Trainerin - das macht den Unterschied. Unser Team fühlt sich jetzt wirklich gut vorbereitet.",
    author: "C. Braun",
    role: "Teamleitung, Sozialwesen, Starnberg",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-800 via-primary-700 to-primary-900 px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Schnell handeln.{" "}
            <span className="text-accent-400">Leben retten.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-100">
            Exzellente Erste-Hilfe-Ausbildung für Unternehmen &amp;
            Organisationen. Konforme Kurse nach DGUV sowie FeV aus der Praxis
            für die Praxis.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-block rounded-lg bg-accent-600 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-accent-700 hover:shadow-xl"
            >
              Anfrage senden
            </Link>
            <a
              href="#leistungen"
              className="inline-block rounded-lg border-2 border-white/30 px-8 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-white hover:bg-white/10"
            >
              Unsere Leistungen
            </a>
          </div>
        </div>
      </section>

      {/* Unsere Leistungen */}
      <section id="leistungen" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Unsere Leistungen
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Von der betrieblichen Ersthelfer-Ausbildung bis zum
              Führerschein-Kurs. Wir bieten innovative Schulungen auf hohen
              Qualitätsstandard für jeden Bedarf.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((kurs) => (
              <CourseCard
                key={kurs.title}
                title={kurs.title}
                description={kurs.description}
                features={kurs.features}
                icon={kurs.icon}
                href={kurs.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Warum Rescue Smart? */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Warum Rescue Smart?
            </h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {whyRescueSmart.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Das sagen unsere Kunden
            </h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote
                key={t.author}
                className="rounded-2xl bg-slate-50 p-6"
              >
                <p className="text-sm leading-relaxed text-slate-600">
                  &ldquo;<i>{t.quote}</i>&rdquo;
                </p>
                <footer className="mt-4">
                  <p className="text-sm font-semibold text-slate-900">
                    {t.author}
                  </p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />

      {/* CTA */}
      <section className="bg-primary-800 px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Bereit für Ihre Erste-Hilfe-Ausbildung?
          </h2>
          <p className="mt-4 text-primary-100">
            Kontaktieren Sie uns für ein individuelles Angebot. Egal ob
            Inhouse-Schulung, offener Kurs oder Ihrenn individullen
            Anforderungen.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-accent-600 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-accent-700 hover:shadow-xl"
          >
            Jetzt anfragen
          </Link>
        </div>
      </section>
    </>
  );
}
