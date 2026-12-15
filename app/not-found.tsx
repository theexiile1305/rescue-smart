import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  description:
    "Diese Seite existiert nicht oder wurde verschoben. Zur Startseite von Rescue Smart oder direkt zu unseren Erste-Hilfe-Kursen.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="px-4 py-24 text-center sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900">
        Seite nicht gefunden
      </h1>
      <p className="mt-4 text-slate-600">
        Die gesuchte Seite existiert nicht oder wurde verschoben.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-lg bg-accent-600 px-8 py-3 text-sm font-semibold text-white hover:bg-accent-700"
      >
        Zur Startseite
      </Link>
    </div>
  );
}
