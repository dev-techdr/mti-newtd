import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AnswerBox } from "@/components/seo/AnswerBox";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { costColumns } from "@/data/treatment-nav";
import { absoluteUrl, pageKeywords, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const answer =
  "Treatment costs in India are planning ranges in US dollars for 2026, not a hospital bill. Each page names what should be written on the quote: the operation, the device, the drug, and the nights. A second problem found after admission changes the price.";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata({
    locale,
    path: "/cost",
    title: "Treatment costs in India 2026 | TechDr",
    description: answer,
    keywords: pageKeywords("treatment cost in India", [
      "cardiac surgery cost",
      "bone marrow transplant cost",
      "neurosurgery cost",
      "spine surgery cost",
      "cancer treatment cost",
      "transplant cost in India",
    ]),
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "MedicalWebPage",
              name: "Treatment costs in India",
              url: absoluteUrl(locale, "/cost"),
              description: answer,
              speakable: { "@type": "SpeakableSpecification", cssSelector: ["#quick-answer"] },
              publisher: { "@id": `${site.url}/#organization` },
            },
            {
              "@type": "ItemList",
              itemListElement: costColumns.flatMap((column) => column.links).map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.label,
                url: absoluteUrl(locale, item.href),
              })),
            },
          ],
        }}
      />
      <Breadcrumbs locale={locale} items={[{ name: "Costs", path: "/cost" }]} />
      <article className="mx-auto w-full max-w-6xl px-4 py-10">
        <h1>Treatment costs in India</h1>
        <div className="mt-6 max-w-3xl">
          <AnswerBox>{answer}</AnswerBox>
        </div>
        <p className="mt-4 max-w-3xl">
          Compare a line that names the implant, the valve, the drug or the donor pathway. Flights, the visa fee and treatment of a second illness sit outside these bands. Send reports for a written quote.
        </p>
        <div className="mt-10 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {costColumns.map((column) => (
            <section key={column.title} className="rounded-2xl border border-border bg-card p-5">
              <h2 className="text-lg">{column.title}</h2>
              <ul className="mt-2 divide-y divide-border">
                {column.links.map((item) => (
                  <li key={item.href + item.label}>
                    <Link className="flex min-h-11 items-center text-sm font-medium text-primary-ink hover:underline" href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
