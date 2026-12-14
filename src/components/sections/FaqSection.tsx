import { faqData } from "@/assets";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  return (
    <section id="faq" className="bg-light-blue py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Everything You Need to Know Before Booking"
          subtitle="Clear answers about water & power requirements, basement parking, and subscription flexibility."
        />

        <div className="mx-auto mt-10 max-w-3xl">
          <Accordion items={faqData} />
        </div>
      </Container>
    </section>
  );
}
