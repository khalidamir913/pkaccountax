import Button from "./Button";
import Reveal from "./Reveal";

type CTABandProps = {
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export default function CTABand({
  title,
  description = "Book a free consultation and we'll map out exactly what your books need.",
  ctaLabel = "Book a free consultation",
  ctaHref = "/contact",
}: CTABandProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #22C55E 0%, transparent 70%)" }}
      />
      <div className="container-px relative mx-auto max-w-7xl py-20 sm:py-24">
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-2xl text-h2 font-bold">{title}</h2>
          <p className="max-w-xl text-[17px] leading-relaxed text-white/70">{description}</p>
          <Button href={ctaHref} variant="primary" className="mt-2">
            {ctaLabel}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
