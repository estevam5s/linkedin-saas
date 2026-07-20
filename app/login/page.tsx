"use client";

import { useState, useEffect, useRef } from "react";
import { Linkedin, ArrowRight, Eye, EyeOff, AlertCircle, Sparkles } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("usuario@usuario.com");
  const [password, setPassword] = useState("usuario123");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const anime = (await import("animejs")).default;
      anime({
        targets: ".login-enter",
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 800,
        delay: anime.stagger(100, { start: 200 }),
        easing: "easeOutCubic",
      });
    })();
    return () => { cancelled = true; };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      if (email === "usuario@usuario.com" && password === "usuario123") {
        window.location.href = "/dashboard";
      } else {
        setError("Credenciais inválidas. Use os dados de acesso demo.");
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Left — form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 lg:px-8 relative">
        <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-[#0a66c2]/8 rounded-full blur-[120px] pointer-events-none" />

        <div ref={formRef} className="w-full max-w-sm relative">
          {/* Logo */}
          <Link href="/" className="login-enter flex items-center gap-2.5 mb-10 opacity-0">
            <div className="w-8 h-8 rounded bg-[#0a66c2] flex items-center justify-center">
              <Linkedin className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-[15px] tracking-tight text-surface">
              LINKEDIN<span className="text-surface-muted">PRO</span>
            </span>
          </Link>

          {/* Heading */}
          <div className="login-enter mb-8 opacity-0">
            <h1 className="display-lg text-[28px] text-surface mb-2">Bem-vindo de volta</h1>
            <p className="body-md text-surface-secondary">Entre na sua conta para continuar</p>
          </div>

          {/* Demo credentials notice */}
          <div className="login-enter mb-6 p-3 rounded-lg border border-dotted border-[var(--dotted-border)] bg-surface-soft opacity-0">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#0a66c2]" />
              <span className="text-[11px] font-semibold text-surface-secondary uppercase tracking-wider">Acesso Demo</span>
            </div>
            <p className="text-[12px] text-surface-muted">usuario@usuario.com · usuario123</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="login-enter space-y-4 opacity-0">
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg border border-red-500/20 bg-red-500/5">
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span className="text-[12px] text-red-400">{error}</span>
              </div>
            )}

            <div>
              <label className="block micro-cap text-surface-muted mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-surface-soft border border-hairline rounded px-4 py-3 text-[14px] text-surface placeholder:text-surface-muted focus:outline-none focus:border-[#0a66c2]/40 transition-colors"
                placeholder="seu@email.com"
                required
              />
            </div>

            <div>
              <label className="block micro-cap text-surface-muted mb-2">Senha</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-surface-soft border border-hairline rounded px-4 py-3 pr-11 text-[14px] text-surface placeholder:text-surface-muted focus:outline-none focus:border-[#0a66c2]/40 transition-colors"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-muted hover:text-surface transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-3.5 h-3.5 rounded border-hairline-strong bg-surface-soft accent-[#0a66c2]" />
                <span className="text-[12px] text-surface-muted">Lembrar de mim</span>
              </label>
              <Link href="#" className="text-[12px] text-[#0a66c2] hover:underline">Esqueceu a senha?</Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-ghost-pill group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Entrando..." : "Entrar"}
              {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />}
            </button>
          </form>

          <p className="login-enter text-center text-[13px] text-surface-muted mt-6 opacity-0">
            Não tem uma conta? <Link href="#cta" className="text-[#0a66c2] hover:underline">Criar conta grátis</Link>
          </p>
        </div>
      </div>

      {/* Right — visual */}
      <div className="hidden lg:flex flex-1 items-center justify-center relative border-l border-hairline overflow-hidden">
        <div className="absolute inset-0 grid-overlay mask-radial" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[#0a66c2]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative z-10 max-w-md p-12">
          <div className="login-enter opacity-0">
            <Sparkles className="w-8 h-8 text-[#0a66c2] mb-6" />
            <h2 className="display-lg text-[32px] text-surface mb-4 leading-tight">
              Transforme seu<br />LinkedIn em<br /><span className="text-surface-muted">oportunidades</span>
            </h2>
            <p className="body-lg text-surface-secondary mb-8">
              Junte-se a 350 mil profissionais que já otimizaram seus perfis e multiplicaram suas oportunidades.
            </p>
            <div className="space-y-3">
              {[
                "Score profissional em tempo real",
                "Sugestões ilimitadas com IA",
                "Monitoramento contínuo do SSI",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#0a66c2]/15 border border-[#0a66c2]/25 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0a66c2]" />
                  </div>
                  <span className="text-[14px] text-surface-secondary">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
