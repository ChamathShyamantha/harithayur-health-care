import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Highlighter } from "@/components/ui/Highlighter";
import { NotThis } from "@/components/about/NotThis";
import { Practitioner } from "@/components/about/Practitioner";

export const metadata: Metadata = {
  title: { absolute: "About Harithayur | Rooted in Ayurvedic Tradition" },
  description:
    "Harithayur is dedicated to reviving ancient Ayurvedic knowledge through carefully crafted natural wellness solutions.",
};

const stats = [
  { value: "BAMS", label: "University of Kelaniya" },
  { value: "100%", label: "Natural Ayurvedic approach" },
  { value: "Zero", label: "Synthetic fillers" },
  { value: "1:1", label: "Every remedy matched to a person" },
];

const values = [
  "Integrity",
  "Sustainability",
  "Authenticity",
  "Care",
  "Well-being",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Harithayur"
        heading="One practitioner, one workshop, herbs ground by stone."
        description="One way of working: identify the imbalance, then treat the person rather than the symptom."
      />

      <section className="pb-4">
        <Container>
          <div className="shape-capsule relative aspect-16/9 w-full overflow-hidden bg-sage-deep md:aspect-21/9">
            <Image
              src="/assets/about-heritage.webp"
              alt="Traditional Ayurvedic preparations arranged on a wooden apothecary shelf"
              fill
              priority
              sizes="100vw"
              className="img-settle-load object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="border-b border-sage-line py-20 md:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <h2 className="display text-[clamp(2rem,3.6vw,3rem)] text-forest-deep">
                Reviving ancient wisdom for modern life
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col gap-5 lg:col-span-6">
              <p className="text-[0.9375rem] leading-relaxed text-text-muted">
                Harithayur is dedicated to reviving ancient Ayurvedic knowledge
                through remedies and skin care prepared by hand, carrying a
                two-thousand-year-old tradition into the way people live now.
              </p>
              <p className="text-[0.9375rem] leading-relaxed text-text-muted">
                Nothing leaves our workshop that a practitioner has not put their
                name to. That is the whole of our quality process, and it has not
                changed in the time we have been doing this.
              </p>
            </Reveal>
          </div>

          <dl className="mt-16 grid grid-cols-2 lg:mt-24 lg:grid-cols-4">
            {stats.map((item, index) => (
              <Reveal
                key={item.label}
                delay={index * 0.06}
                className={`flex flex-col gap-2 border-t border-sage-line py-8 ${
                  index % 2 === 1 ? "border-l pl-6" : "pr-6"
                } ${index === 2 ? "lg:border-l lg:pl-6" : ""}`}
              >
                <dt className="display text-[1.75rem] leading-none text-botanical md:text-[2.25rem]">
                  {item.value}
                </dt>
                <dd className="text-[0.8125rem] leading-snug text-text-muted">
                  {item.label}
                </dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* Placed after the introduction and before the heritage: a reader wants to
          know what this is, then who is behind it, then where it came from. */}
      <Practitioner />

      <section
        id="heritage"
        className="scroll-mt-24 border-b border-sage-line py-20 md:py-28"
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="relative shape-leaf aspect-4/3 w-full overflow-hidden bg-sage-deep">
                <Image
                  src="/assets/blog-hela-wedakama.webp"
                  alt="Rain-wet tropical foliage and a traditional clay vessel"
                  fill
                  sizes="(min-width: 1024px) 48vw, 92vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal
              delay={0.1}
              className="flex flex-col items-start gap-5 lg:col-span-6"
            >
              <span className="eyebrow">Our Heritage</span>
              <h2 className="display text-[clamp(2rem,3.6vw,3rem)] text-forest-deep">
                Two thousand years of written Ayurveda
              </h2>
              <p className="max-w-[46ch] text-[0.9375rem] leading-relaxed text-text-muted">
                The Charaka Samhita set Ayurveda down in writing around two
                thousand years ago, and it was practised long before that. Its
                method has not changed: read the person, find what has slipped
                out of balance, and restore it with food, routine and plants.
              </p>
              <p className="max-w-[46ch] text-[0.9375rem] leading-relaxed text-text-muted">
                We practise it as it is taught today, with the herbs that grow
                around us in Sri Lanka.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-b border-sage-line py-20 md:py-28">
        <Container>
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <Reveal className="flex flex-col gap-4 border-t border-sage-line pt-8">
              <h2 className="display text-[clamp(1.75rem,2.8vw,2.25rem)] text-forest-deep">
                To be a trusted leader in natural healthcare
              </h2>
              <p className="max-w-[42ch] text-[0.9375rem] leading-relaxed text-text-muted">
                Through authentic Ayurvedic experience, practised properly rather
                than borrowed as a marketing language.
              </p>
            </Reveal>
            <Reveal
              delay={0.1}
              className="flex flex-col gap-4 border-t border-sage-line pt-8"
            >
              <h2 className="display text-[clamp(1.75rem,2.8vw,2.25rem)] text-forest-deep">
                Every ingredient accounted for
              </h2>
              <p className="max-w-[42ch] text-[0.9375rem] leading-relaxed text-text-muted">
                Remedies rooted in authentic Ayurvedic knowledge, with a record
                of what went into every batch.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* The values used to be a forest panel of five words. Every wellness brand
          publishes those five words, so the panel now carries the refusals behind
          them instead, and the words themselves sit quietly under the closing
          statement where they read as a summary rather than as a claim. */}
      <NotThis />

      <section className="pt-4 pb-24 md:pb-32">
        <Container className="flex flex-col gap-12">
          <Reveal>
            <p className="display max-w-[20ch] text-[clamp(2.25rem,5vw,4rem)] text-forest-deep">
              Honest products. Transparent practices.{" "}
              <Highlighter padding={6}>Better lives naturally.</Highlighter>
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="flex flex-wrap items-baseline gap-x-8 gap-y-2 border-t border-sage-line pt-8">
              {values.map((value) => (
                <li key={value} className="eyebrow text-botanical-ink">
                  {value}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
