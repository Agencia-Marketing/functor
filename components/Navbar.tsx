"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/metodologia", label: "Metodología" },
  { href: "/metodologia#contacto", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => {
            const active =
              l.href === "/"
                ? pathname === "/"
                : pathname.startsWith(l.href.split("#")[0]) &&
                  l.href !== "/metodologia#contacto";
            return (
              <Link
                key={l.label}
                href={l.href}
                className={`relative text-sm transition-colors ${
                  active ? "text-accent" : "text-ink hover:text-accent"
                }`}
              >
                {l.label}
                {active && (
                  <span className="absolute -bottom-2 left-0 h-0.5 w-full bg-accent" />
                )}
              </Link>
            );
          })}
        </nav>

        <Link href="/metodologia#contacto" className="btn-primary hidden lg:inline-flex">
          Hablemos de tu proyecto
        </Link>
      </div>
    </header>
  );
}
