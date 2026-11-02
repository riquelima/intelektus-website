import { useEffect, useRef, useState } from 'react';
import MaterialIcon from '@/components/ui/MaterialIcon';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

const cases = [
  {
    client: 'Apex Estética Automotiva',
    category: 'ERP & Gestão Proprietária',
    segment: 'Estética Automotiva & Serviços',
    problem: 'Agendamentos manuais em papel e WhatsApp disperso, sem histórico de clientes, causando no-shows frequentes e descontrole de faturamento.',
    solution: 'Sistema web exclusivo de agendamento em tempo real, CRM com histórico detalhado do veículo, gateway de pagamento PIX e painel financeiro com DRE.',
    stack: ['React', 'Supabase', 'Node.js', 'WhatsApp API'],
    results: [
      { metric: '70%', label: 'menos trabalho manual' },
      { metric: '3.4x', label: 'recorrência de clientes' },
      { metric: '24/7', label: 'atendimento automático' },
    ],
    color: '#7048E8',
    gradient: 'linear-gradient(135deg, #7048E8, #A855F7)',
  },
  {
    client: 'Sandy Pet Shop',
    category: 'Automação n8n + App White-label',
    segment: 'Pet Care & Banho/Tosa',
    problem: 'Agenda de banho e tosa caótica por telefone, estoque descontrolado e perdas operacionais por falta de confirmação de presença.',
    solution: 'Aplicativo com cálculo de preço dinâmico por peso do pet, disparo automático de lembretes n8n no WhatsApp e gestão de estoque integrada.',
    stack: ['React Native', 'n8n', 'PostgreSQL', 'Webhooks'],
    results: [
      { metric: '82%', label: 'redução em no-shows' },
      { metric: '100+', label: 'pets atendidos/semana' },
      { metric: '0h', label: 'tempo gasto em ligações' },
    ],
    color: '#00F5A0',
    gradient: 'linear-gradient(135deg, #00F5A0, #00D488)',
  },
  {
    client: 'IntelekBot Enterprise',
    category: 'Agente Autônomo com RAG & IA',
    segment: 'Multi-setorial / Operações Comerciais',
    problem: 'Equipe de suporte e pré-vendas sobrecarregada respondendo dúvidas repetitivas, com perda de leads fora do horário comercial.',
    solution: 'Agente virtual treinado com a base de conhecimento do cliente, integrado ao WhatsApp e CRM para qualificar leads, emitir faturas e agendar horários.',
    stack: ['OpenAI / GPT-4', 'RAG Vetorial', 'WhatsApp Cloud API', 'Python'],
    results: [
      { metric: '88%', label: 'dúvidas sanadas pelo robô' },
      { metric: '<3s', label: 'tempo médio de resposta' },
      { metric: '96%', label: 'satisfação dos clientes' },
    ],
    color: '#FFB703',
    gradient: 'linear-gradient(135deg, #FFB703, #F59E0B)',
  },
  {
    client: 'FinanceFlow AI',
    category: 'Plataforma SaaS de Telemetria Financeira',
    segment: 'Fintech & B2B Financeiro',
    problem: 'Gestão financeira fragmentada em planilhas que corrompiam constantemente, sem previsão de fluxo de caixa ou alertas de inadimplência.',
    solution: 'Plataforma completa em nuvem com conciliação bancária automática, painel de fluxo de caixa em tempo real e projeções financeiras preditivas com IA.',
    stack: ['Next.js', 'PostgreSQL', 'Tailwind CSS', 'AWS Lambda'],
    results: [
      { metric: '4.2x', label: 'velocidade de fechamento' },
      { metric: '100%', label: 'conciliação automatizada' },
      { metric: 'R$ 18k+', label: 'economia mensal média' },
    ],
    color: '#00D4FF',
    gradient: 'linear-gradient(135deg, #00D4FF, #3B82F6)',
  },
];

/* Contador animado */
const AnimatedMetric = ({ value, label, color }: { value: string; label: string; color: string }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="text-center p-3.5 sm:p-4 rounded-xl transition-all duration-500"
      style={{
        background: `${color}0E`,
        border: `1px solid ${color}30`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
      }}
    >
      <p
        className="font-bold text-xl sm:text-2xl mb-1 font-mono tracking-tight"
        style={{ color }}
      >
        {value}
      </p>
      <p className="text-[11px] leading-tight text-zinc-400 font-medium">{label}</p>
    </div>
  );
};

const CasesSection = () => {
  const WHATSAPP = 'https://api.whatsapp.com/send/?phone=557199088651&text=Ol%C3%A1%21+Quero+resultados+como+esses+para+minha+empresa.&type=phone_number&app_absent=0';
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal');
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="cases"
      ref={sectionRef}
      className="py-24 sm:py-32 relative overflow-hidden bg-[#05060A] border-t border-white/[0.06]"
    >
      {/* Ambient glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: '900px', height: '350px',
          background: 'radial-gradient(ellipse, rgba(112,72,232,0.12) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20 reveal">
          <div className="badge-chip mb-4 mx-auto inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
            <span>Cases Reais & Telemetria de Resultados</span>
          </div>
          <h2
            className="font-bold text-3xl sm:text-5xl mb-5 text-white tracking-tight leading-tight"
          >
            Resultados Auditados: O Que Acontece Quando Você{' '}
            <span className="bg-gradient-to-r from-[#00F5A0] via-cyan-300 to-[#C4B5FD] bg-clip-text text-transparent">
              Elimina o Caos Operacional
            </span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal">
            Empresas reais que substituíram processos manuais e mensalidades exorbitantes de SaaS por ecossistemas proprietários Intelektus.
          </p>
        </div>

        {/* Cases grid */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {cases.map((c, i) => (
            <div
              key={i}
              className="card-glass rounded-2xl flex flex-col justify-between relative overflow-hidden group reveal cursor-default border border-white/[0.08] hover:border-white/[0.18] transition-all duration-300"
              style={{ padding: 0 }}
            >
              <div>
                {/* Gradient header */}
                <div
                  className="px-6 sm:px-8 pt-6 sm:pt-8 pb-5 relative"
                  style={{
                    background: `linear-gradient(135deg, ${c.color}15 0%, transparent 60%)`,
                    borderBottom: `1px solid rgba(255,255,255,0.06)`,
                  }}
                >
                  {/* Top bar accent */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2.5px]"
                    style={{ background: c.gradient }}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 inline-block"
                        style={{ background: `${c.color}1F`, color: c.color, border: `1px solid ${c.color}40` }}
                      >
                        {c.category}
                      </span>
                      <h3 className="font-bold text-xl sm:text-2xl text-white tracking-tight">
                        {c.client}
                      </h3>
                      <p className="text-xs sm:text-sm mt-1 text-zinc-400">
                        Segmento: <strong className="text-zinc-300">{c.segment}</strong>
                      </p>
                    </div>
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${c.color}15`, border: `1px solid ${c.color}35` }}
                    >
                      <MaterialIcon name="workspace_premium" size={22} color={c.color} />
                    </div>
                  </div>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/[0.06]">
                    {c.stack.map((t, idx) => (
                      <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-zinc-400 border border-white/[0.06]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Problem + Solution */}
                <div className="p-6 sm:p-8 flex flex-col gap-3.5">
                  <div
                    className="rounded-xl p-4 bg-red-500/[0.04] border border-red-500/[0.15]"
                  >
                    <p className="text-[11px] font-mono font-bold mb-1.5 uppercase tracking-wider text-red-400 flex items-center gap-1.5">
                      <span>•</span> Gargalo Operacional Anterior
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-zinc-300">{c.problem}</p>
                  </div>
                  <div
                    className="rounded-xl p-4"
                    style={{ background: `${c.color}08`, border: `1px solid ${c.color}25` }}
                  >
                    <p className="text-[11px] font-mono font-bold mb-1.5 uppercase tracking-wider flex items-center gap-1.5" style={{ color: c.color }}>
                      <CheckCircle2 size={13} /> Arquitetura Implementada
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-zinc-300">{c.solution}</p>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                <p className="text-[11px] font-mono font-bold uppercase tracking-widest mb-3 text-zinc-400">
                  Impacto Auditado
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {c.results.map((r, j) => (
                    <AnimatedMetric key={j} value={r.metric} label={r.label} color={c.color} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="text-center reveal max-w-xl mx-auto rounded-3xl p-8 sm:p-10 border border-[#7048E8]/25 bg-gradient-to-b from-[#7048E8]/10 to-[#0A0C16] backdrop-blur-xl shadow-2xl">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
            Sua Empresa Merece Resultados Como Esses.
          </h3>
          <p className="mb-7 text-sm sm:text-base text-zinc-400 leading-relaxed">
            Elimine gargalos operacionais e automatize processos com um sistema desenhado exclusivamente para a sua regra de negócio.
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-white px-8 py-4 text-sm sm:text-base font-semibold text-zinc-950 shadow-[0_0_30px_rgba(0,245,160,0.3)] transition-all hover:shadow-[0_0_40px_rgba(0,245,160,0.5)] active:scale-[0.98]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00F5A0]/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
            <span className="relative">Quero um Diagnóstico Sem Custo</span>
            <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CasesSection;
