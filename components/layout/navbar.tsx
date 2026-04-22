"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/constants";

const navLinks = [
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Honorarios", href: "/#honorarios" },
  { label: "Preguntas frecuentes", href: "/#faq" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-100">
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
        aria-label="Navegación principal"
      >
        <Link href="/" className="flex flex-col leading-tight group">
          <span className="font-bold text-navy-600 text-lg tracking-tight group-hover:text-navy-700 transition-colors">
            Gastón Durio
          </span>
          <span className="text-xs text-slate-500 font-medium">
            Abogado · Accidentes de tránsito
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-navy-600 transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center">
          <Button as={Link} href={WHATSAPP_URL} size="sm" variant="primary">
            Consulta por WhatsApp
          </Button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-slate-700 hover:text-navy-600 py-2.5 border-b border-slate-50 last:border-0"
            >
              {link.label}
            </Link>
          ))}
          <Button
            as={Link}
            href={WHATSAPP_URL}
            size="sm"
            className="mt-3 w-full"
            onClick={() => setMenuOpen(false)}
          >
            Consulta por WhatsApp
          </Button>
        </div>
      )}
    </header>
  );
}
