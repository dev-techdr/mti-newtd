import type { Procedure } from "./types";
import { priorityBriefs, type PriorityBrief } from "./priority-data";

const updated = "2026-12-16";

function articles(item: PriorityBrief) {
  if (item.shape === "drug" || item.specialty === "oncology" || item.specialty === "haematology") {
    return ["cancer-treatment-in-india", "is-medical-treatment-in-india-safe"];
  }
  if (item.specialty === "organ-transplant" || item.specialty === "haematology") {
    return ["liver-transplant-donor-rules", "is-medical-treatment-in-india-safe"];
  }
  return ["is-medical-treatment-in-india-safe", "flying-home-after-surgery"];
}

function build(item: PriorityBrief): Procedure {
  const support = item.shape === "support";
  const drug = item.shape === "drug";
  const plan = item.shape === "plan";
  return {
    slug: item.slug,
    costId: item.slug,
    specialty: item.specialty,
    name: item.name,
    card: item.card,
    kind: item.kind ?? (support || plan ? "condition" : "procedure"),
    alsoKnownAs: item.also,
    description: item.description,
    answer: item.answer,
    hospitalStay: item.stayH,
    totalStay: item.stayT,
    success: item.success,
    recovery: item.recovery,
    anaesthesia: item.anaesthesia ?? (support || drug || plan ? "Usually none for the plan on this page. A procedure, if advised, is a separate quote." : "General anaesthesia"),
    whatIs: item.what,
    whoNeeds: item.who,
    types: item.types.map(([title, text]) => ({ title, text })),
    included: support
      ? ["The consultations and therapies named in the written quote", "An English summary for the doctor at home", "A written line that says what this stay will not treat"]
      : drug
        ? ["The drug names and the cycle count written in the quote", "The infusion or admission days named in that quote", "An English summary for the oncologist at home"]
        : plan
          ? ["The consultation and the tests named in the quote", "A written next step: medicines, a separate operation, or no travel", "An English summary for the doctor at home"]
          : ["The operation or device named in the written quote", "Standard anaesthesia, in-hospital medicines and the bed days written in the quote", "An English discharge summary for the doctor at home"],
    excluded: support
      ? ["Surgery, chemotherapy, radiotherapy or a hospital procedure, unless it is a separate quote", "A promise to cure, reverse or stop the disease named on this page", "Medicines for an unrelated illness"]
      : drug
        ? ["Surgery, radiotherapy or a transplant unless each is its own quote", "A drug that is not named on the quote", "Care after you fly home unless a cycle count is written down"]
        : plan
          ? ["An operation, unless it is quoted on its own page", "A cure, or a promise that tablets will stop", "Treatment of a second disease found on the tests"]
          : ["A second operation found only after admission", "The next stage, such as radiotherapy, programming or a later battery change, unless it is a line", "Rehabilitation and medicines after the flight home unless a count is written down"],
    factors: item.watch,
    preparation: ["Send the scans and reports before any flight is booked", "List blood thinners, allergies and previous operations", ...(item.prep ?? [])],
    extraDocuments: item.docs ?? ["The latest report that already names this problem"],
    risks: item.risks,
    timeline: [
      { when: "Before travel", text: `${item.what} A date is offered only after the team accepts the case.` },
      { when: "In hospital", text: `The usual stay is ${item.stayH}. The quote states what those days include.` },
      { when: "Before flying", text: `Plan ${item.stayT} in India. Fly only with a fitness letter.` },
    ],
    whyIndia: support
      ? ["The stay is described as support, not as a cure", "Hospital treatment stays on its own page when an operation is the right plan", "The therapies in the quote are named"]
      : ["The operation, test or drug is named before a price is treated as final", "English notes your doctor at home can follow", "A written quote after the reports, with separate lines for devices, drugs and extra days"],
    faqs: item.faqs.map(([question, answer]) => ({ question, answer })),
    related: item.related,
    articles: articles(item),
    howPerformed: item.how,
    followup: support
      ? "Send the summary to the doctor at home. New weakness, chest pain, bleeding, a very low mood, or a child who stops feeding needs local urgent care, not another package."
      : "Send the discharge summary to the doctor at home. Fever, bleeding, sudden weakness, chest pain or breathlessness needs urgent local care.",
    procedureType: item.procedureType ?? (support || drug || plan ? "NoninvasiveProcedure" : item.shape === "device" ? "PercutaneousProcedure" : "SurgicalProcedure"),
    updated,
  };
}

export const priorityProcedures: Procedure[] = priorityBriefs.map(build);

export const priorityCostRecords = priorityBriefs.map((item) => ({
  id: item.slug,
  name: item.name,
  india: item.india,
  usa: item.usa,
  uk: item.uk,
  guide: false as const,
  unit: item.unit,
}));

for (const item of priorityProcedures) {
  const words = item.answer.trim().split(/\s+/).filter(Boolean).length;
  if (words < 40 || words > 60) throw new Error(`${item.slug} answer is ${words} words; keep it between 40 and 60 so the quick answer is not cut`);
}
