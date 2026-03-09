import { ArrowUpRight, Sparkles } from "lucide-react";

import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
  className?: string;
  imageClassName?: string;
  showStory?: boolean;
};

export function ProductCard({
  product,
  className = "",
  imageClassName = "",
  showStory = true,
}: ProductCardProps) {
  const [toneA, toneB] = product.palette;

  return (
    <article
      className={[
        "group flex flex-col rounded-[2rem] border border-ink/10 bg-white/80 p-3 shadow-soft transition-transform duration-300 hover:-translate-y-1",
        className,
      ].join(" ")}
    >
      <div
        className={[
          "relative flex min-h-[17rem] flex-col justify-between overflow-hidden rounded-[1.5rem] p-5 sm:min-h-[20rem] sm:p-6",
          imageClassName,
        ].join(" ")}
        style={{
          backgroundImage: `linear-gradient(135deg, ${toneA}, ${toneB})`,
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.38),transparent_32%)]" />
        <div className="relative flex items-start justify-between gap-4">
          <span className="rounded-full border border-white/20 bg-black/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.25em] text-white/90 backdrop-blur-sm">
            {product.category}
          </span>
          {product.newArrival ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.25em] text-white/85 backdrop-blur-sm">
              <Sparkles className="h-3 w-3" />
              New
            </span>
          ) : null}
        </div>

        <div className="relative">
          <p className="text-[0.7rem] uppercase tracking-[0.35em] text-white/65">
            {product.mood}
          </p>
          <h3 className="mt-3 max-w-[10ch] font-display text-4xl leading-[0.9] text-white sm:text-5xl">
            {product.name}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-6 px-2 pb-2 pt-5">
        <div>
          <div className="flex items-start justify-between gap-4">
            <p className="text-lg font-semibold text-ink">{product.price}</p>
            <ArrowUpRight className="h-5 w-5 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
          <p className="mt-3 text-sm leading-7 text-ink/70">{product.description}</p>
        </div>

        {showStory ? (
          <div className="border-t border-ink/10 pt-4 text-xs uppercase tracking-[0.25em] text-ink/50">
            {product.material}
          </div>
        ) : null}
      </div>
    </article>
  );
}
