import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Printer, ShieldCheck } from 'lucide-react';
import Footer from '@/components/Footer';

export interface TocItem {
  id: string;
  label: string;
}

interface LegalLayoutProps {
  activePage: 'privacidade' | 'termos';
  badge: string;
  title: string;
  subtitle: string;
  version: string;
  updatedAt: string;
  toc: TocItem[];
  children: React.ReactNode;
}

const LegalLayout: React.FC<LegalLayoutProps> = ({
  activePage,
  badge,
  title,
  subtitle,
  version,
  updatedAt,
  toc,
  children,
}) => {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-[#05060A] text-[#F4F6FB] relative overflow-x-hidden">
      {/* Iluminação ambiente sutil consistente com a identidade Intelektus */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden print:hidden">
        <div className="absolute -top-48 left-1/4 h-[520px] w-[520px] rounded-full bg-[#7048E8]/[0.09] blur-[140px]" />
        <div className="absolute top-1/3 -right-32 h-[460px] w-[460px] rounded-full bg-[#00F5A0]/[0.05] blur-[140px]" />
      </div>

      {/* Barra superior fixa */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#05060A]/85 backdrop-blur-xl print:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2.5 group select-none"
              aria-label="Voltar para a página inicial da Intelektus"
            >
              <img
                src="/finalogo.png"
                alt="Intelektus"
                className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-sm font-semibold tracking-tight text-white">
                Intelektus
              </span>
            </Link>

            <span className="hidden h-4 w-px bg-white/10 sm:inline-block" />

            <Link
              to="/"
              className="hidden items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Voltar ao site
            </Link>
          </div>

          <nav aria-label="Documentos legais" className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              to="/privacidade"
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-all sm:px-3.5 sm:text-xs ${
                activePage === 'privacidade'
                  ? 'border border-[#00F5A0]/40 bg-[#00F5A0]/15 text-[#00F5A0]'
                  : 'border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              Privacidade
            </Link>

            <Link
              to="/termos"
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-all sm:px-3.5 sm:text-xs ${
                activePage === 'termos'
                  ? 'border border-[#7048E8]/50 bg-[#7048E8]/20 text-[#C4B5FD]'
                  : 'border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white'
              }`}
            >
              <FileText className="h-3.5 w-3.5 shrink-0" />
              <span className="sm:hidden">Termos</span>
              <span className="hidden sm:inline">Termos de Uso</span>
            </Link>

            <button
              type="button"
              onClick={handlePrint}
              className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white md:inline-flex"
              title="Imprimir ou salvar em PDF"
            >
              <Printer className="h-3.5 w-3.5" />
              PDF / Imprimir
            </button>
          </nav>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="relative z-10 mx-auto max-w-6xl px-4 pt-10 pb-24 sm:px-6 sm:pt-14">
        {/* Cabeçalho do Documento */}
        <div className="mb-10 rounded-3xl border border-white/[0.08] bg-[#0B0D17]/80 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00F5A0]/30 bg-[#00F5A0]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#00F5A0]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0]" />
              {badge}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
              {version}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
              Atualizado em {updatedAt}
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {subtitle}
          </p>

          {/* Identificação resumida da Controladora */}
          <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-6 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
              <dt className="font-mono uppercase tracking-wider text-zinc-500">Razão Social · Fantasia</dt>
              <dd className="mt-1 font-semibold text-white">66.546.569 HENRIQUE SOUZA LIMA (INTELEKTUS)</dd>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
              <dt className="font-mono uppercase tracking-wider text-zinc-500">CNPJ · App Verificado</dt>
              <dd className="mt-1 font-semibold text-white">66.546.569/0001-65 · App Intelektus</dd>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
              <dt className="font-mono uppercase tracking-wider text-zinc-500">Domínio &amp; DPO (E-mail)</dt>
              <dd className="mt-1 font-semibold text-[#00F5A0] break-all">henrique.souza.lima@outlook.com</dd>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
              <dt className="font-mono uppercase tracking-wider text-zinc-500">Sede Operacional</dt>
              <dd className="mt-1 font-semibold text-white">Salvador, Bahia — Brasil</dd>
            </div>
          </dl>
        </div>

        {/* Navegação rápida mobile */}
        <nav
          aria-label="Índice de seções"
          className="mb-8 rounded-2xl border border-white/[0.08] bg-[#0B0D17]/70 p-4 lg:hidden print:hidden"
        >
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
            Índice do Documento
          </p>
          <div className="flex flex-wrap gap-2">
            {toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-xs text-zinc-300 transition-colors hover:border-[#00F5A0]/40 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Grid Desktop: Sumário lateral + Conteúdo Jurídico/Técnico */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="hidden lg:block print:hidden">
            <div className="sticky top-24 rounded-2xl border border-white/[0.08] bg-[#0B0D17]/75 p-5 backdrop-blur-xl">
              <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#00F5A0]">
                Neste Documento
              </p>
              <nav aria-label="Sumário lateral">
                <ul className="space-y-1.5">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-lg px-2.5 py-1.5 text-xs leading-snug text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-6 border-t border-white/[0.08] pt-4">
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-[#00F5A0]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Voltar à página inicial
                </Link>
              </div>
            </div>
          </aside>

          <article className="space-y-8">{children}</article>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LegalLayout;
