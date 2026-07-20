import StaticPage from "@/components/landing/StaticPage";
import { BookOpen } from "lucide-react";

const guides = [
  { title: "Como otimizar sua headline", type: "Guia", duration: "5 min", desc: "Aprenda a criar headlines que destacam sua proposta de valor e atraem recrutadores." },
  { title: "Construindo um resumo impactante", type: "Guia", duration: "8 min", desc: "Estruture seu resumo profissional para prender atenção e converter visitantes." },
  { title: "Estratégias de networking no LinkedIn", type: "Guia", duration: "12 min", desc: "Conecte-se com as pessoas certas e amplie sua rede de forma estratégica." },
  { title: "Entendendo e melhorando seu SSI", type: "Guia", duration: "10 min", desc: "Domine os 4 pilares do Social Selling Index e eleve seu posicionamento." },
  { title: "Como usar a IA da LinkedinPro", type: "Tutorial", duration: "7 min", desc: "Aprenda a usar todas as ferramentas de IA da plataforma." },
  { title: "Checklist completo de otimização", type: "Checklist", duration: "15 min", desc: "Um guia passo a passo para otimizar cada seção do seu perfil." },
  { title: "Palavras-chave para recrutadores", type: "Guia", duration: "6 min", desc: "Descubra os termos que fazem você ser encontrado por recrutadores." },
  { title: "Como solicitar recomendações", type: "Tutorial", duration: "4 min", desc: "Estratégias para conseguir recomendações que geram prova social." },
];

export default function GuiaLinkedInPage() {
  return (
    <StaticPage title="Guia do LinkedIn" subtitle="Tutoriais e guias práticos para dominar a plataforma e otimizar seu perfil.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {guides.map((g, i) => (
          <div key={i} className="glass rounded-lg p-5 hover:border-[var(--hairline-strong)] transition-all duration-300 group cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded glass flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-[#0a66c2]" strokeWidth={1.5} />
              </div>
              <div>
                <span className="text-[10px] text-surface-muted micro-cap">{g.type} · {g.duration}</span>
              </div>
            </div>
            <h3 className="text-[15px] font-semibold text-surface mb-2 group-hover:text-[#0a66c2] transition-colors">{g.title}</h3>
            <p className="text-[13px] text-surface-muted leading-relaxed">{g.desc}</p>
          </div>
        ))}
      </div>
    </StaticPage>
  );
}
