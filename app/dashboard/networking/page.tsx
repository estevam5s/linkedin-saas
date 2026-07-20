"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { Users, UserPlus, Search } from "lucide-react";

const connections = [
  { name: "Ana Paula", role: "Tech Recruiter @ Google", mutual: 12, status: "Conectado" },
  { name: "Carlos Silva", role: "Senior Recruiter @ Meta", mutual: 8, status: "Pendente" },
  { name: "Juliana Costa", role: "Talent Acquisition @ Amazon", mutual: 15, status: "Conectado" },
  { name: "Rafael Mendes", role: "Tech Recruiter @ Microsoft", mutual: 6, status: "Sugerido" },
];

export default function NetworkingPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <Users className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">Networking</h2>
            <p className="text-[13px] text-white/40">1.2k conexões · 47 novas este mês</p>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        {connections.map((c, i) => (
          <div key={i} className="dash-card glass rounded-lg p-4 opacity-0 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#0a66c2]/15 border border-[#0a66c2]/25 flex items-center justify-center flex-shrink-0">
              <span className="text-[13px] font-bold text-white">{c.name.charAt(0)}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-[14px] font-semibold text-white">{c.name}</h3>
              <p className="text-[12px] text-white/40">{c.role}</p>
            </div>
            <span className="text-[11px] text-white/30">{c.mutual} em comum</span>
            <span className={`text-[10px] micro-cap px-2 py-1 rounded ${c.status === "Conectado" ? "bg-emerald-500/10 text-emerald-400" : c.status === "Pendente" ? "bg-yellow-500/10 text-yellow-400" : "bg-white/5 text-white/40"}`}>{c.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
