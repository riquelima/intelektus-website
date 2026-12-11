import { Link } from 'react-router-dom';
import { Instagram, Linkedin, ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Soluções',               href: '#solucoes' },
  { label: 'Simulador ROI',          href: '#calculadora-roi' },
  { label: 'Projetos',               href: '#projects' },
  { label: 'Cases',                  href: '#cases' },
  { label: 'Segmentos',              href: '#segments' },
  { label: 'Como Trabalhamos',       href: '#como-trabalhamos' },
  { label: 'Quem Somos',             href: '#quem-somos' },
  { label: 'Contato',                href: '#contato' },
  { label: 'Jogo',                   href: '/jogo/', external: true },
  { label: 'Política de Privacidade', href: '/privacidade', internal: true },
  { label: 'Termos de Uso',          href: '/termos', internal: true },
];

const solutions = [
  'Sistemas Web Sob Medida',
  'Robôs de Atendimento no WhatsApp',
  'Automações & Pipelines n8n',
  'Agentes de IA com RAG',
  'Dashboards & BI Executivo',
  'CRMs & ERPs Proprietários',
];

const Footer = () => {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // links internos rolam na home; em subpáginas retornam à home com a âncora
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      window.scrollTo({ top: (el as HTMLElement).offsetTop - 80, behavior: 'smooth' });
    } else {
      window.location.href = `/${href}`;
    }
  };

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#05060A] pt-20 pb-12">
      {/* Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#00F5A0]/[0.04] blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        
        {/* CTA Banner Ultra-Moderno */}
        <div className="mb-20 rounded-3xl border border-[#7048E8]/25 bg-gradient-to-b from-[#7048E8]/10 via-[#0A0C16] to-[#05060A] p-8 text-center backdrop-blur-xl sm:p-16 md:p-20 relative overflow-hidden group shadow-2xl">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00F5A0]/30 to-transparent" />
          
          <span className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00F5A0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
            Próximo Passo Estratégico
          </span>
          <h2 className="font-bold text-3xl tracking-tight text-white sm:text-4xl md:text-5xl mb-6 leading-tight">
            Pronto Para Parar de Queimar Caixa com{' '}
            <span className="bg-gradient-to-r from-[#00F5A0] via-cyan-300 to-[#C4B5FD] bg-clip-text text-transparent">
              Processos Manuais e Softwares Engessados?
            </span>
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed font-normal">
            Receba uma análise arquitetural da sua operação em até 2 horas. Mapeamos os maiores gargalos e desenhamos o escopo do seu sistema próprio.
          </p>
          <a
            href="https://api.whatsapp.com/send/?phone=557199088651&text=Ol%C3%A1%21+Gostaria+de+solicitar+um+or%C3%A7amento.&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-white px-9 py-4 text-sm sm:text-base font-semibold text-zinc-950 shadow-[0_0_35px_rgba(0,245,160,0.3)] transition-all hover:shadow-[0_0_50px_rgba(0,245,160,0.5)] active:scale-[0.98]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00F5A0]/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
            <span className="relative">Conversar Direto com Henrique no WhatsApp</span>
            <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.5} />
          </a>
        </div>

        {/* Grid Principal */}
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4 mb-16">
          
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <img src="/finalogo.png" alt="Intelektus" className="h-8 w-auto object-contain" />
              <span className="text-xl font-bold tracking-tight text-white font-mono">Intelektus</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Software House especializada em engenharia de sistemas sob medida, robôs de atendimento no WhatsApp, pipelines n8n e agentes autônomos de IA para operações de alto rendimento.
            </p>
            
            <div className="space-y-3 text-sm text-zinc-400">
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-[#00F5A0]" strokeWidth={1.75} />
                <span>(71) 99908-8651</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-[#00F5A0]" strokeWidth={1.75} />
                <span>henrique.souza.lima@outlook.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-[#00F5A0]" strokeWidth={1.75} />
                <span>Salvador, Bahia — Brasil (Atendimento Nacional)</span>
              </div>
            </div>

            <div className="flex gap-3 mt-2">
              <a href="https://www.instagram.com/intelektus.solucoes" target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-all hover:border-[#00F5A0]/40 hover:bg-white/[0.08] hover:text-white">
                <Instagram size={18} strokeWidth={1.75} />
              </a>
              <a href="https://www.linkedin.com/in/limahenrique/" target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-all hover:border-[#7048E8]/40 hover:bg-white/[0.08] hover:text-white">
                <Linkedin size={18} strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="mb-6 text-xs font-mono font-bold uppercase tracking-widest text-[#00F5A0]">Navegação</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  {link.internal ? (
                    <Link
                      to={link.href}
                      className="text-sm text-zinc-400 transition-colors hover:text-[#00F5A0]"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      onClick={(e) => scrollTo(e, link.href)}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="text-sm text-zinc-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Column */}
          <div>
            <h3 className="mb-6 text-xs font-mono font-bold uppercase tracking-widest text-[#7048E8]">Especialidades</h3>
            <ul className="space-y-3">
              {solutions.map((s) => (
                <li key={s}>
                  <a href="#solucoes" onClick={(e) => scrollTo(e, '#solucoes')} className="text-sm text-zinc-400 transition-colors hover:text-white">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 md:flex-row">
          <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
            <p className="text-xs text-zinc-500 font-mono">
              © {new Date().getFullYear()} Intelektus · 66.546.569 HENRIQUE SOUZA LIMA · CNPJ 66.546.569/0001-65. Todos os direitos reservados.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-zinc-400 md:justify-start">
              <Link to="/privacidade" className="underline underline-offset-4 transition-colors hover:text-[#00F5A0]">
                Política de Privacidade
              </Link>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <Link to="/termos" className="underline underline-offset-4 transition-colors hover:text-[#C4B5FD]">
                Termos de Uso
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <p className="text-xs text-zinc-500">Engenharia de precisão em Salvador, Bahia</p>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 opacity-20 hover:opacity-100 transition-opacity" title="Login Administrativo" onClick={() => window.location.href = '/login'}>
              <span className="sr-only">Admin</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
