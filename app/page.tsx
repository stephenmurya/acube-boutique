import Link from "next/link";
import { ArrowRight, MapPin, MoveRight, Play, Sparkles, Star } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";

const highlightProducts = products.filter((product) => product.featured).slice(0, 3);

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#111111] text-white">
        <div className="absolute inset-0 bg-editorial-grid bg-[size:4.5rem_4.5rem] opacity-[0.08]" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_top,rgba(167,93,67,0.38),transparent_42%)]" />

        <div className="page-shell relative grid min-h-screen items-end gap-10 pb-14 pt-28 sm:pb-16 sm:pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:pb-20">
          <div className="max-w-3xl animate-rise">
            <p className="text-[0.72rem] uppercase tracking-[0.38em] text-white/55">
              Wuse, Abuja | Curated Fashion & Accessories
            </p>
            <h1 className="mt-6 font-display text-6xl leading-[0.9] sm:text-7xl lg:text-[7.75rem]">
              Dress with presence. Arrive with intent.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
              ACube Boutique pairs contemporary global silhouettes with warm local
              sensibility, delivering pieces that feel high-fashion yet entirely
              wearable inside Abuja.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/collections"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-white transition-transform duration-300 hover:-translate-y-0.5"
              >
                Shop The Edit
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/visit"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/80 transition-colors hover:border-white/30 hover:text-white"
              >
                Visit Wuse Storefront
                <MapPin className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Seasonal Edits", value: "New Arrivals Weekly" },
                { label: "Styling", value: "One-on-One In Store" },
                { label: "Hours", value: "Mon-Sat | 9 AM-8 PM" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.75rem] border border-white/10 bg-white/5 px-5 py-5 backdrop-blur-sm"
                >
                  <p className="text-[0.68rem] uppercase tracking-[0.3em] text-white/45">
                    {item.label}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-white/85">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-rise lg:justify-self-end">
            <div className="absolute -left-4 top-8 hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.7rem] uppercase tracking-[0.3em] text-white/70 backdrop-blur-sm sm:inline-flex lg:-left-14">
              Campaign Reel
            </div>
            <div className="group relative min-h-[24rem] overflow-hidden rounded-[2.5rem] border border-white/10 bg-[linear-gradient(160deg,rgba(244,239,232,0.16),rgba(167,93,67,0.32),rgba(17,17,17,0.95))] p-4 shadow-soft sm:min-h-[31rem] sm:p-5 lg:min-h-[38rem] lg:w-[34rem]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.2),transparent_28%),linear-gradient(to_top,rgba(17,17,17,0.6),transparent_38%)]" />
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/25 px-4 py-2 text-[0.68rem] uppercase tracking-[0.32em] text-white/75 backdrop-blur-sm">
                <Play className="h-3.5 w-3.5" />
                Full-Bleed Film Placeholder
              </div>
              <div className="absolute inset-x-6 bottom-6 rounded-[2rem] border border-white/10 bg-black/25 p-5 backdrop-blur-md">
                <p className="text-[0.68rem] uppercase tracking-[0.3em] text-white/45">
                  New Season Focus
                </p>
                <p className="mt-3 max-w-sm font-display text-3xl leading-none">
                  Clean tailoring, tactile fabrics, and an evening glow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Editorial Highlight</p>
              <h2 className="mt-4 font-display text-5xl leading-none text-ink sm:text-6xl">
                New arrivals styled like a lookbook, not a template.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-ink/65">
              Sculptural accessories, fluid dresses, and elevated separates arranged
              in an asymmetrical edit that mirrors the in-store experience.
            </p>
          </div>

          <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
            <div className="grid gap-6">
              <ProductCard
                product={highlightProducts[0]}
                imageClassName="lg:min-h-[30rem]"
              />
              <div className="surface-card flex flex-col justify-between p-6 lg:min-h-[16rem]">
                <div className="flex items-center gap-3 text-accent">
                  <Sparkles className="h-5 w-5" />
                  <p className="eyebrow !text-ink/55">Curated Perspective</p>
                </div>
                <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <p className="max-w-2xl font-display text-3xl leading-none text-ink sm:text-4xl">
                    Each rack is edited for real wardrobes, event dressing, and confident repeats.
                  </p>
                  <Link
                    href="/collections"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-accent"
                  >
                    Browse full collections
                    <MoveRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:pt-10">
              <ProductCard
                product={highlightProducts[1]}
                imageClassName="lg:min-h-[18rem]"
                showStory={false}
              />
              <ProductCard
                product={highlightProducts[2]}
                imageClassName="lg:min-h-[21rem]"
                showStory={false}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="page-shell">
          <div className="overflow-hidden rounded-[2.5rem] bg-[#161616] text-white">
            <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-6 sm:p-8 lg:p-12">
                <p className="eyebrow !text-white/45">Visit The Store</p>
                <h2 className="mt-4 max-w-xl font-display text-5xl leading-none sm:text-6xl">
                  Feel the fabrics, fit the look, and refine it on the spot.
                </h2>
                <p className="mt-6 max-w-xl text-sm leading-7 text-white/72">
                  The Wuse space is designed for appointments, walk-ins, and styling
                  conversations that turn browsing into fully considered dressing.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link
                    href="/visit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-white"
                  >
                    Get Directions
                    <MapPin className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/80"
                  >
                    Read The Story
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[22rem] border-t border-white/10 bg-[linear-gradient(150deg,rgba(167,93,67,0.5),rgba(33,33,33,0.95))] p-6 sm:p-8 lg:min-h-full lg:border-l lg:border-t-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_28%)]" />
                <div className="relative flex h-full flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[0.68rem] uppercase tracking-[0.32em] text-white/72 backdrop-blur-sm">
                      <Star className="h-3.5 w-3.5" />
                      Foot Traffic CTA
                    </div>
                    <div className="mt-8 grid gap-5 sm:grid-cols-2">
                      {[
                        ["Address", "5a Lingu Cres, Wuse, Abuja"],
                        ["Hours", "Mon-Sat | 9 AM - 8 PM"],
                        ["Styling", "Private and walk-in consultations"],
                        ["Atmosphere", "High-touch boutique service"],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-[1.5rem] border border-white/10 bg-black/15 p-5 backdrop-blur-sm">
                          <p className="text-[0.65rem] uppercase tracking-[0.3em] text-white/45">
                            {label}
                          </p>
                          <p className="mt-3 text-sm leading-7 text-white/82">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
