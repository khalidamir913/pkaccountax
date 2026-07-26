import Section from "../Section";
import SectionHeading from "../SectionHeading";
import TestimonialCard from "../TestimonialCard";

const testimonials = [
  {
    quote: "[Client quote — replace with a real, permissioned testimonial]",
    attribution: "[Client name, title & company — pending permission]",
  },
  {
    quote: "[Client quote — replace with a real, permissioned testimonial]",
    attribution: "[Client name, title & company — pending permission]",
  },
  {
    quote: "[Client quote — replace with a real, permissioned testimonial]",
    attribution: "[Client name, title & company — pending permission]",
  },
];

export default function Testimonials() {
  return (
    <Section background="gray">
      <SectionHeading
        eyebrow="Client feedback"
        title="What clients say once their books are handled."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={index}
            quote={testimonial.quote}
            attribution={testimonial.attribution}
            delay={index * 0.08}
          />
        ))}
      </div>
    </Section>
  );
}
