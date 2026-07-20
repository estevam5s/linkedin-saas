import StaticPage from "@/components/landing/StaticPage";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";

const positions = [
  { title: "Senior Product Manager", dept: "Produto", location: "Remoto", type: "Full-time" },
  { title: "Frontend Engineer", dept: "Engenharia", location: "Remoto", type: "Full-time" },
  { title: "AI/ML Engineer", dept: "Engenharia", location: "São Paulo", type: "Full-time" },
  { title: "UX Designer", dept: "Design", location: "Remoto", type: "Contract" },
  { title: "Customer Success Manager", dept: "Sucesso", location: "São Paulo", type: "Full-time" },
  { title: "Content Strategist", dept: "Marketing", location: "Remoto", type: "Part-time" },
];

export default function CarreirasPage() {
  return (
    <StaticPage title="Carreiras" subtitle="Junte-se a uma equipe obcecada por construir ferramentas que transformam carreiras.">
      <div className="glass rounded-lg p-8 mb-8">
        <h3 className="text-[18px] font-semibold text-surface mb-3">Por que trabalhar conosco?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {[
            { label: "Remoto primeiro", desc: "Trabalhe de onde quiser." },
            { label: "Horário flexível", desc: "Resultados importam, não horas." },
            { label: "Equity", desc: "Todos são sócios do sucesso." },
          ].map((p, i) => (
            <div key={i}>
              <h4 className="text-[14px] font-semibold text-surface mb-1">{p.label}</h4>
              <p className="text-[12px] text-surface-muted">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <h3 className="text-[16px] font-semibold text-surface mb-5">Vagas abertas</h3>
      <div className="space-y-3">
        {positions.map((p, i) => (
          <div key={i} className="glass rounded-lg p-5 flex items-center gap-4 hover:border-[var(--hairline-strong)] transition-all group cursor-pointer">
            <div className="w-10 h-10 rounded glass flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-[#0a66c2]" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h4 className="text-[15px] font-semibold text-surface group-hover:text-[#0a66c2] transition-colors">{p.title}</h4>
              <div className="flex items-center gap-3 mt-1 text-[12px] text-surface-muted">
                <span>{p.dept}</span>
                <span>·</span>
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {p.location}</span>
                <span>·</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {p.type}</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-surface-muted group-hover:text-surface transition-colors" />
          </div>
        ))}
      </div>
    </StaticPage>
  );
}
