import StaticPage from "@/components/landing/StaticPage";
import { Code, Terminal, Key, Webhook } from "lucide-react";

const endpoints = [
  { method: "POST", path: "/v1/profiles/analyze", desc: "Analisa um perfil do LinkedIn e retorna score + sugestões" },
  { method: "GET", path: "/v1/profiles/:id/score", desc: "Retorna o score atual do perfil" },
  { method: "GET", path: "/v1/profiles/:id/ssi", desc: "Retorna a análise do SSI" },
  { method: "POST", path: "/v1/ia/headline", desc: "Gera headlines otimizadas com IA" },
  { method: "POST", path: "/v1/ia/summary", desc: "Gera resumo profissional com IA" },
  { method: "GET", path: "/v1/profiles/:id/suggestions", desc: "Lista sugestões de otimização" },
  { method: "POST", path: "/v1/ia/posts", desc: "Gera posts para LinkedIn com IA" },
  { method: "GET", path: "/v1/profiles/:id/checklist", desc: "Retorna o checklist de otimização" },
];

export default function ApiDocsPage() {
  return (
    <StaticPage title="API Docs" subtitle="Integre a LinkedinPro ao seu sistema com nossa API REST.">
      <div className="glass rounded-lg p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Key className="w-4 h-4 text-[#0a66c2]" />
          <h3 className="text-[15px] font-semibold text-surface">Autenticação</h3>
        </div>
        <p className="body-md text-surface-secondary mb-3">Todas as requisições requerem uma API key no header:</p>
        <div className="bg-surface-soft rounded p-4 font-mono text-[13px] text-surface-secondary border border-hairline">
          <span className="text-[#0a66c2]">Authorization:</span> Bearer YOUR_API_KEY
        </div>
      </div>

      <div className="glass rounded-lg p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Terminal className="w-4 h-4 text-[#0a66c2]" />
          <h3 className="text-[15px] font-semibold text-surface">Exemplo de requisição</h3>
        </div>
        <div className="bg-surface-soft rounded p-4 font-mono text-[13px] text-surface-secondary border border-hairline overflow-x-auto">
          <div><span className="text-[#0a66c2]">curl</span> -X POST https://api.linkedinpro.app/v1/profiles/analyze \</div>
          <div className="pl-4">-H <span className="text-emerald-400">"Authorization: Bearer YOUR_API_KEY"</span> \</div>
          <div className="pl-4">-H <span className="text-emerald-400">"Content-Type: application/json"</span> \</div>
          <div className="pl-4">-d <span className="text-emerald-400">{"'{ \"profile_url\": \"...\" }'"}</span></div>
        </div>
      </div>

      <h3 className="text-[16px] font-semibold text-surface mb-5">Endpoints</h3>
      <div className="space-y-2.5">
        {endpoints.map((e, i) => (
          <div key={i} className="glass rounded-lg p-4 flex items-center gap-4 hover:border-[var(--hairline-strong)] transition-all">
            <span className={`text-[10px] font-bold px-2 py-1 rounded font-mono ${e.method === "GET" ? "bg-[#0a66c2]/15 text-[#0a66c2]" : "bg-emerald-500/10 text-emerald-400"}`}>{e.method}</span>
            <code className="text-[13px] text-surface font-mono flex-1">{e.path}</code>
            <span className="text-[12px] text-surface-muted hidden md:block">{e.desc}</span>
          </div>
        ))}
      </div>
    </StaticPage>
  );
}
