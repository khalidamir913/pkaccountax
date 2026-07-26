import Section from "../Section";
import Reveal from "../Reveal";

export default function FounderSection() {
  return (
    <Section background="white">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[380px_1fr]">
        <Reveal>
          {/*
            Portrait placeholder — swap in the real photo by dropping a file at
            /public/mehmood-khan.jpg and replacing this block with:

            <Image
              src="/mehmood-khan.jpg"
              alt="Mehmood Khan, Founder & Principal of PKAccountax"
              width={480}
              height={560}
              className="h-full w-full rounded-2xl object-cover"
            />
          */}
          <div className="flex aspect-[4/5] w-full max-w-sm items-center justify-center rounded-2xl bg-ink">
            <span className="text-6xl font-bold text-green">MK</span>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-6">
          <div>
            <span className="text-sm font-bold uppercase tracking-wide text-green-dark">
              Founder &amp; Principal
            </span>
            <h2 className="mt-2 text-h2 font-bold text-ink">Mehmood Khan</h2>
            <p className="mt-1 text-sm font-medium text-ink/50">Managing Director, PKAccountax</p>
          </div>

          <p className="text-[17px] leading-relaxed text-ink/70">
            Mehmood founded PKAccountax to give growing businesses the same standard of financial
            discipline that large corporations take for granted &mdash; without the overhead of building
            an in-house finance department. He leads every engagement personally at the outset, setting
            the reporting standard each client&apos;s team works to from day one.
          </p>
          <p className="text-[17px] leading-relaxed text-ink/70">
            His focus is simple: books that close on schedule, numbers that hold up under scrutiny, and
            a team that treats a client&apos;s cash the way it treats its own. That standard is what
            PKAccountax is built around today.
          </p>

          <blockquote className="border-l-2 border-green pl-5 text-lg font-medium italic text-ink/80">
            &ldquo;A business shouldn&apos;t have to guess at its own numbers. Our job is to make sure it
            never has to.&rdquo;
          </blockquote>
        </Reveal>
      </div>
    </Section>
  );
}
