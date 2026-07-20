import StaticPage from "@/components/landing/StaticPage";
import { Target, Eye, Users, Award } from "lucide-react";

const values = [
  { icon: Target, title: "Precisão", desc: "Dados e métricas que guiam cada decisão." },
  { icon: Eye, title: "Transparência", desc: "Métodos claros, resultados mensuráveis." },
  { icon: Users, title: "Pessoas primeiro", desc: "Tecnologia que serve profissionais reais." },
  { icon: Award, title: "Excelência", desc: "Padrão de qualidade em cada detalhe." },
];

const team = [
  { name: "Ana Costa", role: "CEO & Co-fundadora", avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&dpr=1" },
  { name: "Bruno Silva", role: "CTO & Co-fundador", avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&dpr=1" },
  { name: "Clara Mendes", role: "Head de Produto", avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&dpr=1" },
  { name: "Diego Santos", role: "Head de IA", avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&dpr=1" },
];

export default function SobrePage() {
  return (
    <StaticPage title="Sobre nós" subtitle="Construímos a plataforma que gostaríamos de ter tido quando começamos nossas carreiras.">
      <div className="glass rounded-lg p-8 mb-6">
        <h3 className="text-[18px] font-semibold text-surface mb-4">Nossa missão</h3>
        <p className="body-lg text-surface-secondary mb-4">
          A LinkedinPro nasceu de uma observação simples: profissionais talentosos perdem oportunidades todos os dias porque seus perfis no LinkedIn não refletem o nível do seu trabalho. Nossa missão é mudar isso.
        </p>
        <p className="body-lg text-surface-secondary">
          Combinamos inteligência artificial com expertise em recrutamento para oferecer uma plataforma que analisa, otimiza e potencializa cada detalhe do seu perfil — para que você seja encontrado pelas oportunidades que merece.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {values.map((v, i) => (
          <div key={i} className="glass rounded-lg p-5">
            <div className="w-9 h-9 rounded glass flex items-center justify-center mb-3">
              <v.icon className="w-4 h-4 text-[#0a66c2]" strokeWidth={1.5} />
            </div>
            <h4 className="text-[14px] font-semibold text-surface mb-1">{v.title}</h4>
            <p className="text-[12px] text-surface-muted">{v.desc}</p>
          </div>
        ))}
      </div>

      <h3 className="text-[18px] font-semibold text-surface mb-5">Equipe</h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {team.map((m, i) => (
          <div key={i} className="glass rounded-lg p-5 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.avatar} alt={m.name} className="w-16 h-16 rounded-full object-cover mx-auto mb-3 border border-[var(--hairline)]" />
            <h4 className="text-[14px] font-semibold text-surface">{m.name}</h4>
            <p className="text-[12px] text-surface-muted">{m.role}</p>
          </div>
        ))}
      </div>
    </StaticPage>
  );
}
