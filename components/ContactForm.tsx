"use client";

import { useState } from "react";
import Link from "next/link";
import { IconArrow } from "./Icons";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-2xl border border-line bg-paper p-8 text-center">
        <p className="font-display text-2xl">¡Gracias! <span className="dot">.</span></p>
        <p className="mt-2 text-muted">Recibimos tu mensaje. Te respondemos en menos de 24 horas.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium">Nombre</span>
          <input required type="text" placeholder="Tu nombre" className="mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 text-sm outline-none focus:border-accent" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Marca / empresa</span>
          <input type="text" placeholder="Nombre de tu marca" className="mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 text-sm outline-none focus:border-accent" />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-medium">Correo</span>
        <input required type="email" placeholder="tu@correo.com" className="mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 text-sm outline-none focus:border-accent" />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Cuéntanos tu proyecto</span>
        <textarea rows={4} placeholder="Cuéntanos sobre tu proyecto, objetivos y cómo podemos ayudarte…" className="mt-2 w-full resize-none rounded-lg border border-line bg-white px-4 py-3 text-sm outline-none focus:border-accent" />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn-primary">
          Enviar mensaje <IconArrow />
        </button>
        <Link href="/proyectos" className="btn-ghost">
          Ver portafolio <IconArrow />
        </Link>
      </div>
      <p className="flex items-center gap-2 text-sm text-muted">
        <span className="leader-dot" /> Respondemos en menos de 24 horas
      </p>
    </form>
  );
}
