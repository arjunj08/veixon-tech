"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { BorderBeam } from "@/components/border-beam";
import { TiltCard } from "@/components/ui/tilt-card";
import { products, type Product } from "@/lib/site-data";

const EASE = [0.16, 1, 0.3, 1] as const;

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: EASE }}
      className="mx-auto w-full max-w-xs"
    >
      <TiltCard max={9} lift={6} className="group">
        <div
          className={
            product.featured
              ? "relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-accent/30 bg-card px-4 py-6 transition-[border-color,box-shadow] duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:border-accent/60 group-hover:shadow-[0_20px_55px_-26px_rgba(59,110,245,0.55)]"
              : "relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-card px-4 py-6 transition-[border-color,box-shadow] duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:border-white/15 group-hover:shadow-[0_18px_44px_-28px_rgba(0,0,0,0.85)]"
          }
        >
          {product.featured && (
            <BorderBeam
              duration={9}
              lightWidth={180}
              lightColor="#3B6EF5"
              borderWidth={1.5}
            />
          )}
          <div className="relative z-10" style={{ transform: "translateZ(40px)" }}>
            <span
              className={
                product.featured
                  ? "inline-flex items-center rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-accent"
                  : "inline-flex items-center rounded-full border border-border px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-muted-foreground"
              }
            >
              {product.badge}
            </span>
            <h3 className="mt-3 text-sm font-semibold tracking-tight text-foreground">
              {product.name}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {product.description}
            </p>
          </div>
          <div className="relative z-10 mt-5 inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
            Learn more
            <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export function Products() {
  return (
    <section id="products" className="relative">
      <ContainerScroll
        titleComponent={
          <div className="mx-auto mb-4 max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Products
            </span>
            <h2 className="text-display mt-4 text-foreground">
              Three products. One mission.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Turning ambition into shipped software.
            </p>
          </div>
        }
      >
        <div className="grid h-full grid-cols-1 items-center gap-4 md:grid-cols-3">
          {products.map((p, i) => (
            <ProductCard key={p.name} product={p} index={i} />
          ))}
        </div>
      </ContainerScroll>
    </section>
  );
}
