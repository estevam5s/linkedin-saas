"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { UserSearch, Target } from "lucide-react";

const recruiters = [
  { name: "Ana Paula Recruit", company: "Google", role: "Tech Recruiter", match: 94 },
  { name: "Carlos Silva", company: "Meta", role: "Senior Recruiter", match: 89 },
  { name: "Juliana Costa", company: "Amazon", role: "Talent Acquisition", match: 87 },
  { name: "Rafael Mendes", company: "Microsoft", role: "Tech Recruiter", match: 85 },
];

export default function IARecrutadoresPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <UserSearch className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">IA para Recrutadores</h2>
            <p className="text-[13px] text-white/40">Recrutadores alinhados ao seu perfil</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {recruiters.map((r, i) => (
          <div key={i} className="dash-card glass rounded-lg p-5 opacity-0">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-[#0a66c2]/15 border border-[#0a66c2]/25 flex items-center justify-center">
                <span className="text-[13px] font-bold text-white">{r.name.charAt(0)}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-[14px] font-semibold text-white">{r.name}</h3>
                <p className="text-[12px] text-white/40">{r.role} · {r.company}</p>
              </div>
              <div className="text-right">
                <div className="text-[18px] font-bold text-[#0a66c2]">{r.match}%</div>
                <div className="text-[10px] text-white/30">match</div>
              </div>
            </div>
            <button className="w-full btn-ghost-pill btn-ghost-pill-sm">Conectar</button>
          </div>
        ))}
      </div>
    </div>
  );
}
