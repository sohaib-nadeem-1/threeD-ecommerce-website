import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Contact us", description: "Ask NEXORA a question." };

const answers = [
  { question: "Where is my order?", answer: "Your most recent demo order is on the order confirmation page, linked at the foot of every page." },
  { question: "Can I return something?", answer: "In a live store you would have 30 days. Nothing ships from this demo, so there is nothing to send back." },
  { question: "Do you repair older products?", answer: "The brand’s promise is seven years of parts. It is part of the story, not a real service." },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Talk to us">
        <p>Tell us what you need. This is a demo, so the form checks your answers but does not send them.</p>
      </PageHeader>
      <div className="shell flex flex-col gap-16 pb-28 lg:flex-row lg:gap-24">
        <div className="lg:w-[56%]"><ContactForm /></div>
        <section aria-labelledby="faq" className="flex-1 border-t border-white/15 pt-10">
          <h2 id="faq" className="type-title mb-6 text-3xl">Common questions</h2>
          {answers.map((entry) => (
            <details key={entry.question} className="group border-b border-white/10 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-white">
                {entry.question}
                <span aria-hidden className="text-2xl font-light text-mute transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="pt-3 leading-relaxed text-silver">{entry.answer}</p>
            </details>
          ))}
        </section>
      </div>
    </>
  );
}
