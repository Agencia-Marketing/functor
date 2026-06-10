"use client";

import { useState } from "react";
import Link from "next/link";
import { services, categories, formatPrice } from "@/lib/catalog";
import { IconArrow } from "./Icons";
import AddToCart from "./AddToCart";

export default function StoreGrid() {
  const [cat, setCat] = useState("Todos");
  const list = cat === "Todos" ? services : services.filter((s) => s.category === cat);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              cat === c
                ? "border-accent bg-accent text-white"
                : "border-line text-ink hover:border-accent"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((svc) => (
          <article key={svc.slug} className="card flex flex-col">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                {svc.category}
              </span>
              <span className="text-xs text-muted">{svc.delivery}</span>
            </div>
            <Link href={`/tienda/${svc.slug}`}>
              <h3 className="display mt-3 text-2xl hover:text-accent">{svc.name}</h3>
            </Link>
            <p className="mt-2 flex-1 text-sm text-muted">{svc.tagline}</p>
            <div className="mt-5 flex items-center justify-between">
              <span className="font-display text-2xl font-bold">{formatPrice(svc.price)}</span>
              <Link href={`/tienda/${svc.slug}`} className="inline-flex items-center gap-1 text-sm text-accent">
                Detalle <IconArrow />
              </Link>
            </div>
            <div className="mt-4">
              <AddToCart slug={svc.slug} name={svc.name} price={svc.price} />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
