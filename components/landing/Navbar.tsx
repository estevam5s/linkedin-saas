"use client";

import { useState, useEffect } from "react";
import { Linkedin, Menu, X } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { label: "Funcionalidades", href: "/#funcionalidades" },
  { label: "Como Funciona", href: "/#como-funciona" },
  { label: "Depoimentos", href: "/#depoimentos" },
  { label: "Preços", href: "/precos" },
  { label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-surface/90 backdrop-blur-md border-b border-hairline" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded bg-[#0a66c2] flex items-center justify-center">
            <Linkedin className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-[14px] tracking-tight text-surface">
            LINKEDIN<span className="text-surface-muted">PRO</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="micro-cap text-surface-secondary hover:text-surface transition-colors duration-200">
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <Link href="/login" className="micro-cap text-surface-secondary hover:text-surface transition-colors">Entrar</Link>
          <ThemeToggle />
          <a href="#cta" className="btn-ghost-pill btn-ghost-pill-sm">Começar</a>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle />
          <button className="text-surface-secondary hover:text-surface p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden bg-surface/98 backdrop-blur-md border-b border-hairline px-6 pb-6 pt-2">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="body-md text-surface-secondary hover:text-surface transition-colors py-1" onClick={() => setMobileOpen(false)}>
                {item.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <Link href="/login" className="body-md text-surface-secondary hover:text-surface transition-colors">Entrar</Link>
              <a href="#cta" className="btn-ghost-pill btn-ghost-pill-sm" onClick={() => setMobileOpen(false)}>Começar Grátis</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
