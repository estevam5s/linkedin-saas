"use client";

import { useScrollReveal } from "@/hooks/use-scroll";
import {
  LayoutDashboard, TrendingUp, Eye, Target, CheckCircle2,
  Sparkles, Activity, Zap, Award, Users,
} from "lucide-react";

export default function DashboardPreview() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="dashboard" ref={ref} className="relative py-24 lg:py-32 border-t border-hairline">
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-[#0a66c2]/6 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="reveal text-center mb-16">
          <span className="micro-cap text-surface-muted mb-4 block">Dashboard</span>
          <h2 className="display-xl text-surface mb-4">
            Gerencie seu <span className="text-surface-secondary">crescimento</span>
          </h2>
          <p className="body-lg text-surface-muted max-w-xl mx-auto">
            Visualize scores, evolução, recomendações e estatísticas em um só lugar — tudo alimentado por IA.
          </p>
        </div>

        <div className="reveal-scale relative" style={{ perspective: "2000px" }}>
          <div className="rounded-lg overflow-hidden border border-hairline bg-surface-soft" style={{ transform: "rotateX(4deg)" }}>
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-hairline">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#2a2a2f]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#2a2a2f]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#2a2a2f]" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-3 py-1 rounded bg-surface-card text-[10px] text-surface-muted font-mono">app.linkedinpro.app/dashboard</div>
              </div>
            </div>

            <div className="p-5 lg:p-7">
              <div className="grid grid-cols-12 gap-4">
                {/* Sidebar */}
                <div className="col-span-3 hidden lg:flex flex-col gap-1">
                  <div className="flex items-center gap-2 px-3 py-2 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 mb-1">
                    <LayoutDashboard className="w-3.5 h-3.5 text-[#0a66c2]" />
                    <span className="text-[11px] text-surface font-medium">Dashboard</span>
                  </div>
                  {[
                    { icon: TrendingUp, label: "Score" },
                    { icon: Activity, label: "SSI" },
                    { icon: Sparkles, label: "Sugestões" },
                    { icon: CheckCircle2, label: "Checklist" },
                    { icon: Eye, label: "Visualizações" },
                    { icon: Users, label: "Networking" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2 px-3 py-2 rounded hover:bg-[var(--glass-bg)]">
                      <item.icon className="w-3.5 h-3.5 text-surface-muted" />
                      <span className="text-[11px] text-surface-muted">{item.label}</span>
                    </div>
                  ))}
                </div>

                {/* Main */}
                <div className="col-span-12 lg:col-span-9 space-y-4">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {[
                      { icon: TrendingUp, label: "Score do Perfil", value: "87", suffix: "/100", trend: "+12" },
                      { icon: Eye, label: "Visualizações", value: "2.4k", trend: "+34%" },
                      { icon: Target, label: "SSI", value: "72", suffix: "/100", trend: "+8" },
                      { icon: Users, label: "Conexões", value: "1.2k", trend: "+47" },
                    ].map((s) => (
                      <div key={s.label} className="glass rounded-lg p-3.5">
                        <div className="flex items-center justify-between mb-2">
                          <s.icon className="w-3.5 h-3.5 text-[#0a66c2]" />
                          <span className="text-[10px] text-emerald-400 font-medium">{s.trend}</span>
                        </div>
                        <div className="text-[19px] font-bold text-surface">{s.value}<span className="text-[11px] text-surface-muted font-normal">{s.suffix}</span></div>
                        <div className="text-[10px] text-surface-muted">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                    <div className="lg:col-span-2 glass rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] text-surface-secondary font-medium">Evolução do Score</span>
                        <div className="flex gap-2">
                          <span className="text-[9px] text-surface-muted px-2 py-0.5 rounded bg-[var(--glass-bg)]">7d</span>
                          <span className="text-[9px] text-white px-2 py-0.5 rounded bg-[#0a66c2]/15">30d</span>
                          <span className="text-[9px] text-surface-muted px-2 py-0.5 rounded bg-[var(--glass-bg)]">90d</span>
                        </div>
                      </div>
                      <div className="flex items-end gap-1.5 h-24">
                        {[40, 55, 48, 62, 58, 70, 65, 78, 72, 85, 80, 87].map((h, i) => (
                          <div key={i} className="flex-1 rounded-t bg-[#0a66c2]/60" style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>
                    <div className="glass rounded-lg p-4 flex flex-col items-center justify-center">
                      <span className="text-[10px] text-surface-muted mb-3">Score Geral</span>
                      <div className="relative w-24 h-24 score-ring-87 rounded-full flex items-center justify-center">
                        <div className="absolute inset-2 rounded-full bg-surface-soft flex flex-col items-center justify-center">
                          <span className="text-[28px] font-bold text-surface">87</span>
                          <span className="text-[9px] text-surface-muted">de 100</span>
                        </div>
                      </div>
                      <span className="text-[10px] text-emerald-400 mt-3">+12 este mês</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    <div className="glass rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0a66c2]" />
                        <span className="text-[11px] text-surface-secondary font-medium">Checklist</span>
                        <span className="ml-auto text-[10px] text-surface-muted">8/12</span>
                      </div>
                      <div className="space-y-2">
                        {[
                          { label: "Headline otimizada", done: true },
                          { label: "Resumo profissional", done: true },
                          { label: "Foto profissional", done: true },
                          { label: "Banner personalizado", done: false },
                          { label: "Competências atualizadas", done: true },
                          { label: "Featured configurado", done: false },
                        ].map((item) => (
                          <div key={item.label} className="flex items-center gap-2">
                            <div className={`w-3.5 h-3.5 rounded flex items-center justify-center ${item.done ? "bg-[#0a66c2]" : "border border-hairline-strong"}`}>
                              {item.done && <CheckCircle2 className="w-2.5 h-2.5 text-white" />}
                            </div>
                            <span className={`text-[11px] ${item.done ? "text-surface-secondary" : "text-surface-muted"}`}>{item.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="glass rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-3.5 h-3.5 text-[#0a66c2]" />
                        <span className="text-[11px] text-surface-secondary font-medium">Sugestões da IA</span>
                        <span className="ml-auto text-[10px] text-[#0a66c2]">3 novas</span>
                      </div>
                      <div className="space-y-2.5">
                        {[
                          "Otimize sua headline com palavras-chave de alto impacto",
                          "Adicione 3 competências estratégicas ao seu perfil",
                          "Complete a seção de resumo para +23% de visibilidade",
                        ].map((rec, i) => (
                          <div key={i} className="flex items-start gap-2 p-2 rounded hover:bg-[var(--glass-bg)]">
                            <Sparkles className="w-3 h-3 text-[#0a66c2] mt-0.5 flex-shrink-0" />
                            <span className="text-[11px] text-surface-muted">{rec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="glass rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Award className="w-3.5 h-3.5 text-[#0a66c2]" />
                      <span className="text-[11px] text-surface-secondary font-medium">SSI — Social Selling Index</span>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                      {[
                        { label: "Marca Pessoal", value: 78 },
                        { label: "Encontrar Pessoas", value: 65 },
                        { label: "Engajamento", value: 82 },
                        { label: "Relacionamentos", value: 70 },
                      ].map((item) => (
                        <div key={item.label}>
                          <div className="flex justify-between mb-1.5">
                            <span className="text-[10px] text-surface-muted">{item.label}</span>
                            <span className="text-[10px] text-surface-secondary font-bold">{item.value}</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-[var(--glass-bg)] overflow-hidden">
                            <div className="h-full rounded-full bg-[#0a66c2] progress-bar" style={{ width: `${item.value}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
