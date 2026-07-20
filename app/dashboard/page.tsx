"use client";

import { useEffect, useRef } from "react";
import {
  TrendingUp, Eye, Target, Users, CheckCircle2, Sparkles,
  Zap, Award, Activity, ArrowRight, Bell, Star,
  FileText, Radar, GitCompare,
} from "lucide-react";
import Link from "next/link";

const stats = [
  { icon: TrendingUp, label: "Score do Perfil", value: "87", suffix: "/100", trend: "+12", color: "#0a66c2" },
  { icon: Eye, label: "Visualizações", value: "2.4k", suffix: "", trend: "+34%", color: "#0a66c2" },
  { icon: Target, label: "SSI", value: "72", suffix: "/100", trend: "+8", color: "#0a66c2" },
  { icon: Users, label: "Conexões", value: "1.2k", suffix: "", trend: "+47", color: "#0a66c2" },
];

const ssiPillars = [
  { label: "Marca Pessoal", value: 78 },
  { label: "Encontrar Pessoas", value: 65 },
  { label: "Engajamento", value: 82 },
  { label: "Relacionamentos", value: 70 },
];

const checklist = [
  { label: "Headline otimizada", done: true },
  { label: "Resumo profissional", done: true },
  { label: "Foto profissional", done: true },
  { label: "Banner personalizado", done: false },
  { label: "Competências atualizadas", done: true },
  { label: "Featured configurado", done: false },
  { label: "Experiências descritas", done: true },
  { label: "Recomendações solicitadas", done: false },
];

const suggestions = [
  { text: "Otimize sua headline com palavras-chave de alto impacto", priority: "Alta", icon: Sparkles },
  { text: "Adicione 3 competências estratégicas ao seu perfil", priority: "Média", icon: Zap },
  { text: "Complete a seção de resumo para +23% de visibilidade", priority: "Alta", icon: Sparkles },
  { text: "Solicite 2 recomendações de ex-colegas", priority: "Baixa", icon: Users },
];

const recentActivity = [
  { text: "Score aumentou de 75 para 87", time: "há 2 dias", type: "positive" },
  { text: "Nova sugestão de headline gerada", time: "há 3 dias", type: "info" },
  { text: "Perfil visualizado por 12 recrutadores", time: "há 5 dias", type: "positive" },
  { text: "SSI melhorou em 8 pontos", time: "há 1 semana", type: "positive" },
];

export default function DashboardHome() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const anime = (await import("animejs")).default;

      // Stagger cards in
      anime({
        targets: ".dash-card",
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 800,
        delay: anime.stagger(80, { start: 100 }),
        easing: "easeOutCubic",
      });

      // Animate chart bars
      anime({
        targets: ".chart-bar",
        scaleY: [0, 1],
        opacity: [0.4, 1],
        duration: 1000,
        delay: anime.stagger(40, { start: 400 }),
        easing: "easeOutCubic",
      });

      // Animate progress bars
      anime({
        targets: ".progress-fill",
        width: ["0%", (el: Element) => el.getAttribute("data-width")],
        duration: 1200,
        delay: anime.stagger(100, { start: 600 }),
        easing: "easeOutCubic",
      });

      // Score ring counter
      anime({
        targets: ".score-number",
        opacity: [0, 1],
        duration: 800,
        delay: 500,
        easing: "easeOutCubic",
      });
    })();

    return () => { cancelled = true; };
  }, []);

  return (
    <div ref={containerRef} className="max-w-7xl mx-auto space-y-6">
      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="dash-card glass rounded-lg p-5 opacity-0">
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
                <s.icon className="w-4 h-4 text-[#0a66c2]" strokeWidth={1.5} />
              </div>
              <span className="text-[11px] text-emerald-400 font-medium">{s.trend}</span>
            </div>
            <div className="text-[24px] font-bold text-white mb-0.5">
              {s.value}<span className="text-[13px] text-white/30 font-normal">{s.suffix}</span>
            </div>
            <div className="text-[12px] text-white/40">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Chart + Score ring */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="dash-card lg:col-span-2 glass rounded-lg p-6 opacity-0">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-[15px] font-semibold text-white mb-1">Evolução do Score</h3>
              <p className="text-[12px] text-white/35">Últimos 30 dias</p>
            </div>
            <div className="flex gap-2">
              <span className="text-[10px] text-white/30 px-2.5 py-1 rounded bg-white/[0.03]">7d</span>
              <span className="text-[10px] text-white px-2.5 py-1 rounded bg-[#0a66c2]/15">30d</span>
              <span className="text-[10px] text-white/30 px-2.5 py-1 rounded bg-white/[0.03]">90d</span>
            </div>
          </div>
          <div className="flex items-end gap-2 h-40">
            {[40, 48, 52, 45, 58, 62, 55, 68, 72, 65, 78, 82, 75, 85, 87].map((h, i) => (
              <div
                key={i}
                className="chart-bar flex-1 rounded-t bg-gradient-to-t from-[#0a66c2]/30 to-[#0a66c2] origin-bottom"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-3 text-[10px] text-white/20">
            {["Sem 1", "Sem 2", "Sem 3", "Sem 4"].map((w) => <span key={w}>{w}</span>)}
          </div>
        </div>

        <div className="dash-card glass rounded-lg p-6 flex flex-col items-center justify-center opacity-0">
          <span className="text-[11px] text-white/35 mb-4 micro-cap">Score Geral</span>
          <div className="relative w-32 h-32 score-ring-87 rounded-full flex items-center justify-center">
            <div className="absolute inset-2.5 rounded-full bg-[#0a0a0a] flex flex-col items-center justify-center">
              <span className="score-number text-[36px] font-bold text-white opacity-0">87</span>
              <span className="text-[10px] text-white/30">de 100</span>
            </div>
          </div>
          <span className="text-[11px] text-emerald-400 mt-4 font-medium">+12 pontos este mês</span>
          <Link href="/dashboard/score" className="mt-3 text-[11px] text-[#0a66c2] hover:underline">
            Ver detalhes →
          </Link>
        </div>
      </div>

      {/* SSI + Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="dash-card glass rounded-lg p-6 opacity-0">
          <div className="flex items-center gap-2 mb-5">
            <Award className="w-4 h-4 text-[#0a66c2]" />
            <h3 className="text-[15px] font-semibold text-white">SSI — Social Selling Index</h3>
            <span className="ml-auto text-[12px] text-white/40">72/100</span>
          </div>
          <div className="space-y-4">
            {ssiPillars.map((pillar) => (
              <div key={pillar.label}>
                <div className="flex justify-between mb-1.5">
                  <span className="text-[12px] text-white/50">{pillar.label}</span>
                  <span className="text-[12px] text-white/70 font-bold">{pillar.value}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
                  <div
                    className="progress-fill h-full rounded-full bg-[#0a66c2] progress-bar"
                    data-width={`${pillar.value}%`}
                    style={{ width: "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-card glass rounded-lg p-6 opacity-0">
          <div className="flex items-center gap-2 mb-5">
            <CheckCircle2 className="w-4 h-4 text-[#0a66c2]" />
            <h3 className="text-[15px] font-semibold text-white">Checklist de Otimização</h3>
            <span className="ml-auto text-[12px] text-white/40">5/8</span>
          </div>
          <div className="space-y-2.5">
            {checklist.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded flex items-center justify-center ${item.done ? "bg-[#0a66c2]" : "border border-white/15"}`}>
                  {item.done && <CheckCircle2 className="w-2.5 h-2.5 text-white" />}
                </div>
                <span className={`text-[13px] ${item.done ? "text-white/60" : "text-white/35"}`}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Suggestions + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="dash-card glass rounded-lg p-6 opacity-0">
          <div className="flex items-center gap-2 mb-5">
            <Zap className="w-4 h-4 text-[#0a66c2]" />
            <h3 className="text-[15px] font-semibold text-white">Sugestões da IA</h3>
            <span className="ml-auto text-[11px] text-[#0a66c2]">4 novas</span>
          </div>
          <div className="space-y-3">
            {suggestions.map((s, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded border border-[#1a1a1f] hover:border-[#3a3a3f] transition-colors group">
                <div className="w-7 h-7 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center flex-shrink-0">
                  <s.icon className="w-3.5 h-3.5 text-[#0a66c2]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] text-white/65">{s.text}</p>
                  <span className={`text-[10px] mt-1 inline-block px-2 py-0.5 rounded ${
                    s.priority === "Alta" ? "bg-red-500/10 text-red-400" :
                    s.priority === "Média" ? "bg-yellow-500/10 text-yellow-400" :
                    "bg-white/5 text-white/40"
                  }`}>{s.priority}</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-white/20 group-hover:text-white/60 transition-colors flex-shrink-0 mt-1" />
              </div>
            ))}
          </div>
        </div>

        <div className="dash-card glass rounded-lg p-6 opacity-0">
          <div className="flex items-center gap-2 mb-5">
            <Activity className="w-4 h-4 text-[#0a66c2]" />
            <h3 className="text-[15px] font-semibold text-white">Atividade Recente</h3>
          </div>
          <div className="space-y-4">
            {recentActivity.map((act, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${act.type === "positive" ? "bg-emerald-400" : "bg-[#0a66c2]"}`} />
                <div className="flex-1">
                  <p className="text-[13px] text-white/60">{act.text}</p>
                  <span className="text-[11px] text-white/25">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <h3 className="text-[15px] font-semibold text-white mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon: Sparkles, label: "Gerar Headline", href: "/dashboard/ia-headline" },
            { icon: FileText, label: "Otimizar Resumo", href: "/dashboard/ia-resumo" },
            { icon: Radar, label: "Auditoria", href: "/dashboard/auditoria" },
            { icon: GitCompare, label: "Comparar", href: "/dashboard/comparacao" },
          ].map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="flex flex-col items-center gap-2 p-4 rounded border border-[#1a1a1f] hover:border-[#0a66c2]/30 hover:bg-white/[0.02] transition-all duration-300 group"
            >
              <action.icon className="w-5 h-5 text-white/40 group-hover:text-[#0a66c2] transition-colors" strokeWidth={1.5} />
              <span className="text-[12px] text-white/50 group-hover:text-white transition-colors">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
