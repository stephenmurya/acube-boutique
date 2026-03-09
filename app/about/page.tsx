import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Gem, MapPinned, Scissors, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
};

const pillars = [
  {
    icon: Gem,
    title: "Quality First",
    copy:
      "ACube Boutique prioritizes tactile finishes, strong fabrication, and pieces that hold their own beyond a single occasion.",
  },
  {
    icon: MapPinned,
    title: "Rooted In Abuja",
    copy:
      "The boutique speaks to the rhythm of Abuja dressing: polished enough for events, effortless enough for real city movement.",
  },
  {
    icon: Scissors,
    title: "Styling As Service",
    copy:
      "Appointments and in-store guidance help clients shape full looks, refine fit, and discover new ways to wear familiar silhouettes.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#111111] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(167,93,67,0.32),transparent_28%)]" />
        <div className="page-shell relative section-space pb-12 pt-28 sm:pt-32">
          <div className="max-w-4xl">
            <p className="text-[0.72rem] uppercase tracking-[0.38em] text-white/55">
              Brand Story
            </p>
            <h1 className="mt-5 font-display text-6xl leading-[0.9] sm:text-7xl lg:text-[6.8rem]">
              A boutique built for women who want refinement without stiffness.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
              ACube Boutique exists at the intersection of contemporary fashion,
              strong personal taste, and Abuja's appetite for dressing that feels
              elevated from the first glance.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-shell grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="surface-card p-6 sm:p-8 lg:p-10">
            <p className="eyebrow">Our Perspective</p>
            <blockquote className="mt-5 max-w-2xl font-display text-4xl leading-none text-ink sm:text-5xl">
              "Fashion should feel considered, tactile, and personal, never generic."
            </blockquote>
            <div className="mt-8 space-y-5 text-sm leading-8 text-ink/72">
              <p>
                The boutique curates clothing and accessories that balance international
                fashion energy with the warmth, confidence, and social rhythm of Nigeria.
                The result is a sharper, calmer kind of luxury: edited, wearable, and
                emotionally resonant.
              </p>
              <p>
                From fluid dresses to tailored sets and finishing accessories, each item
                is selected to work within a wardrobe rather than compete for attention.
                ACube is less about excess and more about impact.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] bg-[linear-gradient(155deg,rgba(167,93,67,0.92),rgba(53,35,28,1))] p-6 text-white sm:p-8 lg:p-10">
            <p className="eyebrow !text-white/45">Abuja Scene</p>
            <h2 className="mt-4 font-display text-5xl leading-none sm:text-6xl">
              Positioned for women who dress for meetings, events, and memorable arrivals.
            </h2>
            <p className="mt-6 text-sm leading-8 text-white/78">
              Wuse is part destination, part pace-setter. ACube Boutique responds with
              pieces that can move from intimate dinners to larger social moments while
              still feeling edited and modern.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="page-shell grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <article key={pillar.title} className="surface-card p-6 sm:p-7">
                <div className="inline-flex rounded-full bg-accent/10 p-3 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-3xl leading-none text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-ink/68">{pillar.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="page-shell">
          <div className="overflow-hidden rounded-[2.5rem] border border-ink/10 bg-white/80">
            <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="border-b border-ink/10 bg-ink p-6 text-white sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[0.68rem] uppercase tracking-[0.3em] text-white/72">
                  <Sparkles className="h-3.5 w-3.5" />
                  Personalized Styling
                </div>
                <h2 className="mt-5 font-display text-5xl leading-none sm:text-6xl">
                  The boutique experience is collaborative by design.
                </h2>
              </div>

              <div className="p-6 sm:p-8 lg:p-10">
                <div className="grid gap-5 sm:grid-cols-2">
                  {[
                    "Wardrobe building for everyday polish",
                    "Event-focused styling with full-look suggestions",
                    "Accessory pairings and finishing advice",
                    "Fitting-led guidance for confidence and comfort",
                  ].map((item) => (
                    <div key={item} className="rounded-[1.5rem] border border-ink/10 bg-cream/55 p-5">
                      <div className="flex items-start gap-3">
                        <BadgeCheck className="mt-1 h-5 w-5 text-accent" />
                        <p className="text-sm leading-7 text-ink/72">{item}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  href="/visit"
                  className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-accent"
                >
                  Book your boutique visit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
