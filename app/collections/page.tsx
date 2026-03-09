import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CollectionsShowcase } from "@/components/collections-showcase";

export const metadata: Metadata = {
  title: "Collections",
};

export default function CollectionsPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#111111] text-white">
        <div className="absolute inset-0 bg-editorial-grid bg-[size:4rem_4rem] opacity-[0.08]" />
        <div className="page-shell relative section-space pb-12 pt-28 sm:pt-32">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="max-w-3xl">
              <p className="text-[0.72rem] uppercase tracking-[0.38em] text-white/55">
                Collections
              </p>
              <h1 className="mt-5 font-display text-6xl leading-[0.9] sm:text-7xl lg:text-[6.5rem]">
                A boutique edit built around shape, texture, and presence.
              </h1>
            </div>
            <div className="max-w-lg justify-self-end rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <p className="text-sm leading-7 text-white/72">
                Browse dresses, accessories, tailoring, and elevated separates in
                an asymmetric gallery designed to feel closer to an editorial spread
                than a standard product grid.
              </p>
              <Link
                href="/visit"
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-accent"
              >
                Plan an in-store fitting
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-shell">
          <CollectionsShowcase />
        </div>
      </section>
    </div>
  );
}
