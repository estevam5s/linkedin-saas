"use client";

import Link from "next/link";
import {
  Linkedin,
  Mail,
  Twitter,
  Instagram,
  Youtube,
  ArrowUp,
  Heart,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const navigation = [
  {
    title: "Produto",
    items: [
      { name: "Funcionalidades", href: "/#funcionalidades" },
      { name: "Como Funciona", href: "/#como-funciona" },
      { name: "Dashboard", href: "/dashboard" },
      { name: "Preços", href: "/precos" },
    ],
  },
  {
    title: "Recursos",
    items: [
      { name: "Central de ajuda", href: "/central-ajuda" },
      { name: "Guia do LinkedIn", href: "/guia-linkedin" },
      { name: "Calculadora de SSI", href: "/calculadora-ssi" },
      { name: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Empresa",
    items: [
      { name: "Sobre nós", href: "/sobre" },
      { name: "Contato", href: "/contato" },
      { name: "Carreiras", href: "/carreiras" },
      { name: "API Docs", href: "/api-docs" },
    ],
  },
  {
    title: "Legal",
    items: [
      { name: "Privacidade", href: "/privacidade" },
      { name: "Termos de uso", href: "/termos" },
      { name: "Cookies", href: "/cookies" },
      { name: "LGPD", href: "/lgpd" },
    ],
  },
];

const socials = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Mail, href: "#", label: "Email" },
];

function handleScrollTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface">
      {/* Brand + description */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-16 pb-10">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded bg-[#0a66c2] flex items-center justify-center">
              <Linkedin className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-[15px] tracking-tight text-surface">
              LINKEDIN<span className="text-surface-muted">PRO</span>
            </span>
          </Link>
          <p className="body-md text-surface-secondary text-center md:text-left max-w-2xl">
            A plataforma de IA que transforma seu LinkedIn em uma ferramenta de
            crescimento profissional. Analisamos, otimizamos e potencializamos
            cada detalhe do seu perfil.
          </p>
        </div>
      </div>

      {/* Dotted divider */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="border-b border-dotted border-[var(--dotted-border)]" />
      </div>

      {/* Navigation columns */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {navigation.map((section) => (
            <div key={section.title}>
              <h4 className="micro-cap text-surface mb-4">{section.title}</h4>
              <ul className="space-y-2.5">
                {section.items.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="body-md text-surface-secondary hover:text-surface transition-colors duration-200">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Dotted divider */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="border-b border-dotted border-[var(--dotted-border)]" />
      </div>

      {/* Socials + theme toggle + scroll top */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {socials.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="border border-dotted border-[var(--dotted-border)] rounded-xl p-2.5 text-surface-secondary hover:text-surface hover:border-[var(--hairline-strong)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <social.icon className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          ))}
          <ThemeToggle />
          <button
            onClick={handleScrollTop}
            aria-label="Voltar ao topo"
            className="border border-dotted border-[var(--dotted-border)] rounded-xl p-2.5 text-surface-secondary hover:text-surface hover:border-[var(--hairline-strong)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-10">
        <div className="flex flex-col items-center justify-center gap-1 text-center">
          <div className="flex items-center gap-1.5 text-[12px] text-surface-muted">
            <span>©</span>
            <span>{new Date().getFullYear()}</span>
            <span>LinkedinPro</span>
            <span>—</span>
            <span>Feito com</span>
            <Heart className="w-3 h-3 text-[#0a66c2] animate-pulse" />
            <span>para profissionais</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
