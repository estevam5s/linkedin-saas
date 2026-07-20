"use client";

import { useState } from "react";
import StaticPage from "@/components/landing/StaticPage";
import { Calculator, RefreshCw } from "lucide-react";

export default function CalculadoraSSIPage() {
  const [scores, setScores] = useState({
    brand: 50,
    find: 50,
    engage: 50,
    relate: 50,
  });

  const total = Math.round((scores.brand + scores.find + scores.engage + scores.relate) / 4);

  return (
    <StaticPage title="Calculadora de SSI" subtitle="Calcule seu Social Selling Index e descubra onde melhorar seu posicionamento no LinkedIn.">
      <div className="glass rounded-lg p-8 mb-6">
        <div className="flex items-center gap-3 mb-8">
          <Calculator className="w-5 h-5 text-[#0a66c2]" />
          <h3 className="text-[16px] font-semibold text-surface">Seu SSI Score</h3>
        </div>

        <div className="flex flex-col items-center mb-8">
          <div className="relative w-32 h-32 rounded-full flex items-center justify-center" style={{ background: `conic-gradient(#0a66c2 0% ${total}%, var(--glass-border) ${total}% 100%)` }}>
            <div className="absolute inset-3 rounded-full bg-surface-card flex flex-col items-center justify-center">
              <span className="text-[36px] font-bold text-surface">{total}</span>
              <span className="text-[11px] text-surface-muted">de 100</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {[
            { key: "brand", label: "Marca Pessoal", desc: "Seu perfil transmite autoridade?" },
            { key: "find", label: "Encontrar Pessoas", desc: "Você identifica as pessoas certas?" },
            { key: "engage", label: "Engajamento", desc: "Você interage com conteúdo?" },
            { key: "relate", label: "Relacionamentos", desc: "Qualidade das suas conexões?" },
          ].map((item) => (
            <div key={item.key}>
              <div className="flex justify-between mb-2">
                <div>
                  <span className="text-[14px] font-medium text-surface">{item.label}</span>
                  <p className="text-[12px] text-surface-muted">{item.desc}</p>
                </div>
                <span className="text-[18px] font-bold text-[#0a66c2]">{scores[item.key as keyof typeof scores]}</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={scores[item.key as keyof typeof scores]}
                onChange={(e) => setScores({ ...scores, [item.key]: parseInt(e.target.value) })}
                className="w-full accent-[#0a66c2]"
              />
            </div>
          ))}
        </div>

        <button
          onClick={() => setScores({ brand: 50, find: 50, engage: 50, relate: 50 })}
          className="btn-ghost-pill btn-ghost-pill-sm mt-6 flex items-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Resetar
        </button>
      </div>

      <div className="glass rounded-lg p-6">
        <h3 className="text-[15px] font-semibold text-surface mb-3">Análise</h3>
        <p className="body-md text-surface-secondary">
          {total >= 75 ? "Excelente! Seu SSI está acima da média. Continue mantendo suas estratégias de networking e engajamento." :
           total >= 50 ? "Bom começo! Seu SSI está na média. Foco em melhorar os pilares com menor pontuação." :
           "Seu SSI precisa de atenção. Comece otimizando seu perfil e aumentando seu engajamento com conteúdo."}
        </p>
      </div>
    </StaticPage>
  );
}
