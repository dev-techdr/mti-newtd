import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AnswerBox } from "@/components/seo/AnswerBox";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqList } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faqList } from "@/lib/schema";
import { absoluteUrl, pageKeywords, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const title = "Best hospitals in India for international patients";
const answer =
  "The useful hospital in India is the accredited unit whose written plan matches your scans. TechDr does not publish a ranking of individual doctors. Ask for NABH or JCI accreditation, the implant or drug by name, and English notes your doctor at home can use.";

const checks = [
  "The hospital on the quote is NABH or JCI accredited. Accreditation is a safety system, not a promise about your result.",
  "The operation, implant, valve, stent or drug is named. An unnamed imported device is not a specification.",
  "Your actual scans were reviewed. A package price sent before the MRI arrives is a guess.",
  "The city fits the flight and the stay. Delhi NCR, Mumbai, Chennai, Hyderabad, Bengaluru and Kolkata are the cities we plan around.",
  "A transplant file has a lawful donor. A cancer file separates surgery, drugs and radiotherapy.",
];

const faqs = [
  {
    question: "Who is the best doctor in India for my operation?",
    answer: "TechDr does not rank or name individual surgeons. A useful file names the operation, the hospital accreditation, and the experience of that unit with your specific problem. A webpage list of top doctors is not a medical opinion.",
  },
  {
    question: "Which is the best hospital for bypass surgery in India?",
    answer: "The right unit is the one whose heart team has read your angiogram and written the graft plan. Delhi NCR, Mumbai, Chennai, Hyderabad, Bengaluru and Kolkata all have accredited cardiac centres. The city follows the plan.",
  },
  {
    question: "Which is the best kidney transplant hospital?",
    answer: "Start with a lawful donor and authorisation-committee approval. A famous hospital name does not replace that. Paid donation is refused. Read the kidney transplant guide before anyone looks for a donor.",
  },
  {
    question: "A relative told me to go to a named hospital in Gurugram. Should I?",
    answer: "Patients often arrive with a hospital name from Gurugram or another city. Confirm that the quote is from an accredited hospital, that it names the operation, and that your reports were actually reviewed. A brand on a webpage is not a personal plan.",
  },
  {
    question: "Where should I go for spine surgery or a knee replacement?",
    answer: "Send the MRI or the X-rays first. Many people do not need fusion or a joint replacement. Bengaluru, Delhi NCR, Mumbai, Chennai and Hyderabad can all do this work. The written reason for surgery matters more than a city slogan.",
  },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata({
    locale,
    path: "/best-hospitals-in-india",
    title: "Best hospitals in India | How TechDr chooses | TechDr",
    description: answer,
    keywords: pageKeywords("best hospitals in India", [
      "top doctors in India",
      "best hospital for bypass surgery in India",
      "best kidney transplant hospital in India",
      "best hospital for neurosurgery in India",
      "best spine surgery hospital in India",
      "best orthopedic hospital in Bangalore",
      "how to choose a hospital in India",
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
              name: title,
              url: absoluteUrl(locale, "/best-hospitals-in-india"),
              description: answer,
              speakable: { "@type": "SpeakableSpecification", cssSelector: ["#quick-answer"] },
              publisher: { "@id": `${site.url}/#organization` },
            },
            faqList(faqs),
          ],
        }}
      />
      <Breadcrumbs locale={locale} items={[{ name: "Choosing a hospital", path: "/best-hospitals-in-india" }]} />
      <article className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0">
            <h1 className="max-w-3xl">{title}</h1>
            <div className="mt-6 max-w-3xl">
              <AnswerBox>{answer}</AnswerBox>
            </div>
            <p className="mt-4 max-w-3xl">
              People search for the best bypass surgeon, the best spine hospital, the best orthopaedic doctor in Bengaluru, and the best neurosurgery unit. Those phrases describe a wish for safety. They do not describe a league table TechDr can honestly publish. We coordinate care at accredited partner hospitals. We do not sell a celebrity name.
            </p>
            <h2 className="mt-10">What to check before you fly</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {checks.map((item) => (
                <li key={item} className="rounded-2xl border border-border bg-card p-4 text-sm">{item}</li>
              ))}
            </ul>
            <p className="mt-4 max-w-3xl">
              Read <Link className="text-primary-ink underline" href="/blog/how-to-choose-a-hospital-abroad">how to choose a hospital abroad</Link> and the <Link className="text-primary-ink underline" href="/blog/nabh-vs-jci-hospital-accreditation">NABH and JCI note</Link>. Then send the reports for a written opinion.
            </p>
            <h2 className="mt-10">Questions people ask</h2>
            <div className="mt-4">
              <FaqList items={faqs} />
            </div>
          </div>
          <aside className="h-max rounded-2xl bg-secondary p-6 text-background lg:sticky lg:top-24">
            <h2 className="text-inherit">Send the reports</h2>
            <p className="mt-2 text-sm text-background/80">A written opinion names the operation, the hospital accreditation, and the estimate. A ranking on a webpage does not.</p>
            <Button className="mt-4 w-full" href="/get-a-free-quote">Get a free quote</Button>
          </aside>
        </div>
      </article>
    </>
  );
}
