"use client";

import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";

import { ProductCard } from "@/components/product-card";
import { collectionFilters, products } from "@/data/products";

const layoutClasses = [
  {
    image: "md:min-h-[24rem] lg:min-h-[27rem]",
  },
  {
    image: "md:min-h-[18rem] lg:min-h-[19rem]",
  },
  {
    image: "md:min-h-[16rem] lg:min-h-[17rem]",
  },
  {
    image: "md:min-h-[22rem] lg:min-h-[24rem]",
  },
  {
    image: "md:min-h-[18rem] lg:min-h-[18rem]",
  },
  {
    image: "md:min-h-[15rem] lg:min-h-[16rem]",
  },
  {
    image: "md:min-h-[19rem] lg:min-h-[20rem]",
  },
  {
    image: "md:min-h-[21rem] lg:min-h-[23rem]",
  },
  {
    image: "md:min-h-[17rem] lg:min-h-[18rem]",
  },
];

export function CollectionsShowcase() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof collectionFilters)[number]>("All");

  const filteredProducts = products.filter((product) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "New Arrivals") return product.newArrival;

    return product.category === activeFilter;
  });

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-10">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="surface-card overflow-hidden p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-accent/10 p-3 text-accent">
              <SlidersHorizontal className="h-5 w-5" />
            </span>
            <div>
              <p className="eyebrow">Refine Edit</p>
              <p className="mt-1 text-sm leading-6 text-ink/65">
                Browse category-led looks and boutique favorites.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {collectionFilters.map((filter) => {
              const isActive = filter === activeFilter;

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={[
                    "min-w-0 rounded-full border px-3 py-3 text-center text-[0.65rem] font-semibold uppercase tracking-[0.16em] transition-colors sm:px-4 sm:text-left sm:text-xs sm:tracking-[0.25em] lg:w-full",
                    isActive
                      ? "border-accent bg-accent text-white"
                      : "border-ink/10 bg-white text-ink/65 hover:border-ink/20 hover:text-ink",
                  ].join(" ")}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-[1.5rem] bg-ink px-5 py-6 text-white">
            <p className="eyebrow !text-white/45">In-Store Styling</p>
            <p className="mt-3 font-display text-3xl leading-none">
              Build a look with a stylist.
            </p>
            <p className="mt-3 text-sm leading-7 text-white/70">
              Visit the Wuse boutique for assisted fittings, pairings, and event-focused edits.
            </p>
          </div>
        </div>
      </aside>

      <div className="masonry-layout">
        {filteredProducts.map((product, index) => {
          const layout = layoutClasses[index % layoutClasses.length];

          return (
            <ProductCard
              key={product.id}
              product={product}
              className="masonry-item"
              imageClassName={layout.image}
            />
          );
        })}
      </div>
    </div>
  );
}
