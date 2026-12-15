import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "qualityLab" });

  return {
    title: t("title"),
    description: t("subtitle"),
  };
}

const TEST_KEYS = [
  "mfr",
  "ash",
  "moisture",
  "dispersion",
  "tensile",
  "density",
  "color",
  "thermal",
];

const CERT_KEYS = ["iso", "okcompost", "rohs"];

const PROCESS_KEYS = ["iqc", "ipqc", "oqc", "traceability"];

export default async function QualityLabPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("qualityLab");

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            {t("title")}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        {/* Laboratory intro */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                {t("lab.title")}
              </h2>
              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  {t("lab.p1")}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {t("lab.p2")}
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {["point1", "point2", "point3", "point4"].map((key) => (
                  <li key={key} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-[#C8102E]" />
                    <span className="text-gray-700">{t(`lab.${key}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <Image
                src="/story_lab.jpg"
                alt={t("lab.imageAlt")}
                width={1280}
                height={1280}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </section>

        {/* Test items */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-2 text-center">
            {t("tests.title")}
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            {t("tests.subtitle")}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEST_KEYS.map((key) => (
              <div
                key={key}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
              >
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {t(`tests.items.${key}.name`)}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {t(`tests.items.${key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Quality control process */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-2 text-center">
            {t("process.title")}
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            {t("process.subtitle")}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_KEYS.map((key, idx) => (
              <div
                key={key}
                className="relative bg-white p-6 rounded-lg shadow-sm border border-gray-200"
              >
                <div className="text-3xl font-bold text-[#C8102E] mb-3">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {t(`process.steps.${key}.title`)}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {t(`process.steps.${key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            {t("certs.title")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CERT_KEYS.map((key) => (
              <div
                key={key}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center"
              >
                <h3 className="text-lg font-bold text-[#C8102E] mb-3">
                  {t(`certs.items.${key}.name`)}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {t(`certs.items.${key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mb-8">
          <div className="bg-[#1a2744] rounded-xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {t("cta.title")}
            </h2>
            <p className="text-gray-300 max-w-3xl mx-auto mb-8">
              {t("cta.desc")}
            </p>
            <Link
              href={`/${locale}/contact`}
              className="inline-block px-6 py-3 bg-white text-[#1a2744] rounded-lg hover:bg-gray-100 transition-colors font-medium"
            >
              {t("cta.button")}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
