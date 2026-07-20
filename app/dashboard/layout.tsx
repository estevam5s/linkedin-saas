"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, TrendingUp, Activity, Sparkles, CheckCircle2,
  Eye, Users, FileText, Type, Briefcase, PenLine, MessageSquare,
  UserSearch, Search, Radar, GitCompare, ClipboardCheck, Settings,
  Bell, LogOut, ChevronLeft, ChevronRight, Linkedin, HelpCircle,
  Star, Award, BarChart3, Target, Zap, BookOpen, Shield, Menu, X,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const navGroups = [
  {
    label: "Principal",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
      { icon: TrendingUp, label: "Score do Perfil", href: "/dashboard/score" },
      { icon: Activity, label: "Análise do SSI", href: "/dashboard/ssi" },
      { icon: Sparkles, label: "Sugestões da IA", href: "/dashboard/sugestoes" },
      { icon: ClipboardCheck, label: "Checklist", href: "/dashboard/checklist" },
    ],
  },
  {
    label: "Ferramentas IA",
    items: [
      { icon: FileText, label: "IA para Resumo", href: "/dashboard/ia-resumo" },
      { icon: Type, label: "IA para Headline", href: "/dashboard/ia-headline" },
      { icon: Briefcase, label: "IA para Experiência", href: "/dashboard/ia-experiencia" },
      { icon: PenLine, label: "IA para Posts", href: "/dashboard/ia-posts" },
      { icon: MessageSquare, label: "IA para Mensagens", href: "/dashboard/ia-mensagens" },
      { icon: UserSearch, label: "IA para Recrutadores", href: "/dashboard/ia-recrutadores" },
      { icon: Search, label: "IA para SEO", href: "/dashboard/ia-seo" },
      { icon: Star, label: "IA para Featured", href: "/dashboard/ia-featured" },
    ],
  },
  {
    label: "Análises",
    items: [
      { icon: Radar, label: "Auditoria de Perfil", href: "/dashboard/auditoria" },
      { icon: GitCompare, label: "Comparação", href: "/dashboard/comparacao" },
      { icon: Eye, label: "Visualizações", href: "/dashboard/visualizacoes" },
      { icon: Users, label: "Networking", href: "/dashboard/networking" },
      { icon: Target, label: "Palavras-chave", href: "/dashboard/keywords" },
      { icon: BarChart3, label: "Relatórios", href: "/dashboard/relatorios" },
    ],
  },
  {
    label: "Conta",
    items: [
      { icon: Settings, label: "Configurações", href: "/dashboard/configuracoes" },
      { icon: Shield, label: "Segurança", href: "/dashboard/seguranca" },
      { icon: BookOpen, label: "Guia & Tutoriais", href: "/dashboard/guia" },
      { icon: HelpCircle, label: "Central de Ajuda", href: "/dashboard/ajuda" },
    ],
  },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const saved = localStorage.getItem("sidebar-collapsed");
    if (saved === "true") setCollapsed(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("sidebar-collapsed", String(collapsed));
  }, [collapsed]);

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Sidebar */}
      <aside
        className={`sidebar-transition fixed lg:sticky top-0 left-0 h-screen z-40 bg-surface-soft border-r border-hairline flex flex-col ${
          collapsed ? "w-16" : "w-64"
        } ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Logo + collapse button */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-hairline flex-shrink-0">
          <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-7 h-7 rounded bg-[#0a66c2] flex items-center justify-center flex-shrink-0">
              <Linkedin className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
            </div>
            {!collapsed && (
              <span className="font-bold text-[13px] tracking-tight text-surface whitespace-nowrap">
                LINKEDIN<span className="text-surface-muted">PRO</span>
              </span>
            )}
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex text-surface-muted hover:text-surface p-1 rounded transition-colors hover:bg-[var(--glass-bg)]"
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-surface-muted hover:text-surface p-1"
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-2 space-y-6">
          {navGroups.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <p className="micro-cap text-surface-muted px-3 mb-2 whitespace-nowrap">{group.label}</p>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 px-3 py-2 rounded transition-all duration-200 group relative ${
                        active
                          ? "bg-[#0a66c2]/10 text-surface"
                          : "text-surface-secondary hover:text-surface hover:bg-[var(--glass-bg)]"
                      } ${collapsed ? "justify-center" : ""}`}
                      title={collapsed ? item.label : undefined}
                    >
                      {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#0a66c2] rounded-r" />}
                      <item.icon className={`w-4 h-4 flex-shrink-0 ${active ? "text-[#0a66c2]" : ""}`} strokeWidth={1.5} />
                      {!collapsed && <span className="text-[13px] font-medium whitespace-nowrap">{item.label}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="border-t border-hairline p-3 flex-shrink-0">
          <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}>
            <div className="w-8 h-8 rounded-full bg-[#0a66c2]/20 border border-[#0a66c2]/30 flex items-center justify-center flex-shrink-0">
              <span className="text-[11px] font-bold text-surface">U</span>
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-[12px] font-medium text-surface truncate">Usuario</div>
                <div className="text-[10px] text-surface-muted truncate">usuario@usuario.com</div>
              </div>
            )}
            {!collapsed && (
              <Link href="/login" className="text-surface-muted hover:text-surface transition-colors">
                <LogOut className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 border-b border-hairline bg-surface-soft flex items-center justify-between px-4 lg:px-6 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-surface-secondary hover:text-surface p-1"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-[18px] font-bold text-surface uppercase tracking-tight">
              {navGroups.flatMap((g) => g.items).find((i) => i.href === pathname)?.label || "Dashboard"}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="text-surface-secondary hover:text-surface p-2 rounded transition-colors relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#0a66c2]" />
            </button>
            <ThemeToggle />
            <Link href="/dashboard/configuracoes" className="text-surface-secondary hover:text-surface p-2 rounded transition-colors">
              <Settings className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
