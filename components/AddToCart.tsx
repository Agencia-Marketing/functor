"use client";

import { useState } from "react";
import { useCart } from "./CartContext";
import { IconCart, IconArrow } from "./Icons";

type Props = {
  slug: string;
  name: string;
  price: number;
  variant?: "primary" | "ghost";
};

export default function AddToCart({ slug, name, price, variant = "primary" }: Props) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      onClick={() => {
        add({ slug, name, price });
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
      }}
      className={variant === "primary" ? "btn-primary" : "btn-ghost"}
    >
      {added ? "Añadido ✓" : "Añadir al carrito"}
      {added ? <IconArrow /> : <IconCart className="!h-4 !w-4" />}
    </button>
  );
}
