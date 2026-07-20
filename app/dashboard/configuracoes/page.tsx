"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { Settings, User, Bell, Shield, Globe } from "lucide-react";

export default function ConfiguracoesPage() {
  useDashAnimations();
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <Settings className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">Configurações</h2>
            <p className="text-[13px] text-white/40">Gerencie suas preferências</p>
          </div>
        </div>
      </div>
      <div className="dash-card glass rounded-lg p-6 opacity-0 space-y-5">
        {[
          { icon: User, label: "Perfil", desc: "Nome, email, foto" },
          { icon: Bell, label: "Notificações", desc: "Alertas e emails" },
          { icon: Shield, label: "Privacidade", desc: "Visibilidade do perfil" },
          { icon: Globe, label: "Idioma", desc: "Português (Brasil)" },
        ].map((s, i) => (
          <div key={i} className="flex items-center gap-4 py-3 border-b border-[#1a1a1f] last:border-0">
            <div className="w-9 h-9 rounded bg-white/[0.03] border border-[#1a1a1f] flex items-center justify-center">
              <s.icon className="w-4 h-4 text-white/50" />
            </div>
            <div className="flex-1">
              <h3 className="text-[14px] font-medium text-white">{s.label}</h3>
              <p className="text-[12px] text-white/35">{s.desc}</p>
            </div>
            <button className="btn-ghost-pill btn-ghost-pill-sm">Editar</button>
          </div>
        ))}
      </div>
    </div>
  );
}
