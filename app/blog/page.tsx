import StaticPage from "@/components/landing/StaticPage";

const posts = [
  { title: "5 métricas de produto que todo PM deveria acompanhar", date: "15 Jul 2026", category: "Produto", readTime: "5 min" },
  { title: "Como construí um framework de descoberta que reduziu time-to-market em 40%", date: "12 Jul 2026", category: "Estratégia", readTime: "8 min" },
  { title: "A diferença entre PM e PO: um guia prático", date: "10 Jul 2026", category: "Carreira", readTime: "6 min" },
  { title: "Otimizando seu LinkedIn com IA: 7 dicas práticas", date: "08 Jul 2026", category: "LinkedIn", readTime: "7 min" },
  { title: "Como aumentar seu SSI em 30 dias", date: "05 Jul 2026", category: "SSI", readTime: "10 min" },
  { title: "Networking estratégico: como conectar-se com as pessoas certas", date: "02 Jul 2026", category: "Networking", readTime: "9 min" },
];

export default function BlogPage() {
  return (
    <StaticPage title="Blog" subtitle="Insights, estratégias e tutoriais sobre LinkedIn, carreira e marca pessoal.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {posts.map((p, i) => (
          <article key={i} className="glass rounded-lg overflow-hidden hover:border-[var(--hairline-strong)] transition-all duration-300 group cursor-pointer">
            <div className="h-40 bg-gradient-to-br from-[#0a66c2]/15 to-[#0a66c2]/5 flex items-center justify-center">
              <span className="text-[28px] font-bold text-[#0a66c2]/30 uppercase tracking-wider">{p.category}</span>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-2 text-[11px] text-surface-muted">
                <span className="micro-cap text-[#0a66c2]">{p.category}</span>
                <span>·</span>
                <span>{p.date}</span>
                <span>·</span>
                <span>{p.readTime}</span>
              </div>
              <h3 className="text-[16px] font-semibold text-surface group-hover:text-[#0a66c2] transition-colors mb-2">{p.title}</h3>
              <p className="text-[13px] text-surface-muted">Leia mais →</p>
            </div>
          </article>
        ))}
      </div>
    </StaticPage>
  );
}
