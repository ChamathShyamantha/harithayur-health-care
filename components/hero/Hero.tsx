import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Enter } from "@/components/motion/Enter";

/**
 * The aperture. Arriving on the site opens a circle onto the workbench, which is
 * the round motif doing actual work rather than being a shape applied to a photo.
 * A ring of type turns around it, slowly enough to read as breathing.
 *
 * The hero asset is a 4:5 portrait with the mortar centred, so a circular crop
 * loses nothing.
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-6 pb-10 md:pt-10 md:pb-14">
      <Container>
        <div className="grid items-center gap-y-14 lg:grid-cols-12 lg:gap-x-12">
          <div className="flex flex-col items-start gap-7 lg:col-span-6">
            <Enter>
              <h1 className="display text-[clamp(2.5rem,4.6vw,4.25rem)] text-forest-deep">
                Two thousand years
                <br />
                of Ayurveda,{" "}
                <em className="pb-1 whitespace-nowrap italic text-botanical">read for you</em>
              </h1>
            </Enter>

            <Enter delay={140}>
              <p className="max-w-[40ch] text-base leading-relaxed text-text-muted md:text-[1.0625rem]">
                Tell Dr. Rasanjana what is going on. She reads every message
                herself, then matches remedies and skin care to you, ground by
                hand in Sri Lanka.
              </p>
            </Enter>

            <Enter delay={260}>
              <div className="flex flex-wrap items-center gap-4">
                {/* The consultation is the product; the remedies follow from it.
                    So the primary action opens the conversation, and the shelf is
                    the second choice rather than the first. */}
                <WhatsAppButton
                  label="Consult Dr. Rasanjana"
                  className="px-7 py-3.5"
                  message="Hello Dr. Rasanjana, I would like advice about: "
                />
                <Button href="/products" variant="secondary">
                  See the remedies
                  <ArrowRight size={15} aria-hidden />
                </Button>
              </div>
            </Enter>
          </div>

          <div className="relative lg:col-span-6">
            {/* Sized against the viewport, not the column: 58vh keeps the aperture, the
                  headline and the credential row inside one screen together. */}
              <div className="relative mx-auto aspect-square w-full max-w-[min(46rem,64vh)] lg:mr-0 lg:ml-auto lg:w-[118%] lg:max-w-[min(52rem,66vh)]">
              {/* Turning rings. Two speeds in opposite directions so the motion
                  reads as depth rather than a single spinning object. */}
              <svg
                viewBox="0 0 400 400"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden
              >
                <defs>
                  <path
                    id="ring-path"
                    d="M200,200 m-171,0 a171,171 0 1,1 342,0 a171,171 0 1,1 -342,0"
                    fill="none"
                  />
                </defs>
                <circle
                  cx="200"
                  cy="200"
                  r="192"
                  fill="none"
                  stroke="var(--color-sage-line)"
                  strokeWidth="1"
                />
                <circle
                  className="ring-spin-slow"
                  cx="200"
                  cy="200"
                  r="178"
                  fill="none"
                  stroke="var(--color-botanical)"
                  strokeWidth="1"
                  strokeDasharray="2 12"
                  opacity="0.5"
                />
                <g className="ring-spin">
                  <text
                    fill="var(--color-botanical-ink)"
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.34em",
                      textTransform: "uppercase",
                    }}
                  >
                    <textPath href="#ring-path" startOffset="0%">
                      Ayurveda · ground by hand · Sri Lanka · read by one doctor ·
                    </textPath>
                  </text>
                </g>
              </svg>

              {/* The aperture itself.
                  A view through a doorway into the dispensary rather than a still
                  life of one object: the aperture opens on load, so what it opens
                  onto should be somewhere you could walk into. The source arrived
                  with its own arch mask baked into the pixels, tangent to this
                  circle to within a pixel, so it is cropped 26px to keep the pale
                  mask from showing as a rim inside the crop. */}
              <div className="absolute inset-[9%] overflow-hidden rounded-full bg-sage-deep shadow-[0_30px_70px_rgba(14,47,20,0.22)]">
                <Image
                  src="/assets/hero-threshold.webp"
                  alt="Looking through an archway into an Ayurvedic dispensary: herbs drying overhead, rows of amber jars on wooden shelves, and a stone mortar of freshly ground herbs on the bench"
                  fill
                  priority
                  sizes="(min-width: 1024px) 52vw, 92vw"
                  className="aperture object-cover"
                />
              </div>

              {/* The practitioner riding the rim. A second, smaller circle on the
                  edge of the first: the dispensary through the aperture, and the
                  person who works in it at its threshold. The name plate tucks
                  behind the portrait so the two read as one object. */}
              <Link
                href="/about#practitioner"
                className="focus-ring group absolute bottom-[3%] left-0 flex items-center rounded-pill"
              >
                <span className="relative z-10 block h-24 w-24 shrink-0 overflow-hidden rounded-full bg-sage-deep ring-4 ring-cream shadow-[0_14px_36px_rgba(8,33,12,0.3)] md:h-28 md:w-28">
                  <Image
                    src="/assets/dr-rasanjana-portrait.png"
                    alt=""
                    fill
                    priority
                    /* Rendered 2.5x so the crop lands on the face; request enough
                       pixels for that zoom or it reads soft. */
                    sizes="280px"
                    className="origin-[50%_34%] scale-[2.5] object-cover object-[50%_34%] transition-transform duration-500 ease-out group-hover:scale-[2.6]"
                  />
                </span>
                <span className="-ml-5 flex flex-col rounded-r-pill bg-forest py-2.5 pr-5 pl-8 text-warm-white shadow-[0_14px_36px_rgba(8,33,12,0.25)] md:py-3 md:pr-6">
                  <span className="display text-lg leading-tight md:text-xl">
                    Dr. Rasanjana Ilangkoon
                  </span>
                  <span className="text-xs leading-snug text-warm-white/80">
                    BAMS, University of Kelaniya
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
