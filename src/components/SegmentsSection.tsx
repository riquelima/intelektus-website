import React, { useState, useEffect, useRef } from 'react';
import MaterialIcon from '@/components/ui/MaterialIcon';
import { Search, ArrowUpRight } from 'lucide-react';

const segments = [
  {
    icon: 'pets',
    title: 'Pet Shops & Veterinárias',
    tagline: 'Agendamento + Prontuário Animal',
    example: 'Sistema completo de agendamento de banho e tosa com precificação dinâmica por peso/raça, controle de estoque de vacinas, histórico clínico e disparo de lembretes automáticos no WhatsApp.',
    color: '#00F5A0',
    gradient: 'linear-gradient(135deg, #00F5A0, #00D488)',
  },
  {
    icon: 'medical_services',
    title: 'Clínicas & Consultórios',
    tagline: 'Prontuário Digital + Telemedicina',
    example: 'Prontuário eletrônico seguro (LGPD), agendamento online com confirmação automática, telemetria de no-show, fluxo financeiro de convênios e portal exclusivo do paciente.',
    color: '#7048E8',
    gradient: 'linear-gradient(135deg, #7048E8, #A855F7)',
  },
  {
    icon: 'directions_car',
    title: 'Estética Automotiva',
    tagline: 'Ordem de Serviço + Fotos Antes/Depois',
    example: 'Agendamento interativo com seleção de pacotes (vitrificação, polimento, higienização), checklist veicular com fotos antes/depois e link direto de pagamento via PIX.',
    color: '#00D4FF',
    gradient: 'linear-gradient(135deg, #00D4FF, #3B82F6)',
  },
  {
    icon: 'local_pizza',
    title: 'Pizzarias & Gastronomia',
    tagline: 'Cardápio Digital + Delivery Sem Taxa',
    example: 'Plataforma própria de pedidos sem comissões abusivas de marketplaces, cardápio digital com adicionais inteligentes, impressão em cozinha e roteirização de entregadores.',
    color: '#FFB703',
    gradient: 'linear-gradient(135deg, #FFB703, #F59E0B)',
  },
  {
    icon: 'work',
    title: 'Escritórios & Advocacia',
    tagline: 'CRM Jurídico + GED Inteligente',
    example: 'Gestão de processos judiciais com leitura de intimações via IA, controle de prazos processuais com alertas no WhatsApp e portal para consulta do cliente final.',
    color: '#7048E8',
    gradient: 'linear-gradient(135deg, #7048E8, #8B5CF6)',
  },
  {
    icon: 'content_cut',
    title: 'Salões de Beleza & Barbearias',
    tagline: 'Agenda Multi-profissional + Comissões',
    example: 'Agendamento online 24/7 sem atritos, cálculo automatizado de comissões por profissional, controle de insumos e programa de fidelidade integrado.',
    color: '#FF3CAC',
    gradient: 'linear-gradient(135deg, #FF3CAC, #EC4899)',
  },
  {
    icon: 'fitness_center',
    title: 'Academias & Studios',
    tagline: 'Recorrência no Cartão + Frequência',
    example: 'Cobrança recorrente automatizada (débito sem travar limite), controle de catraca e presença, ficha de treinos no smartphone e régua de combate ao churn.',
    color: '#00F5A0',
    gradient: 'linear-gradient(135deg, #00F5A0, #10B981)',
  },
  {
    icon: 'domain',
    title: 'Imobiliárias & Corretores',
    tagline: 'Funil de Vendas + Contratos Digitais',
    example: 'Portal moderno com busca por geolocalização e filtros avançados, CRM com funil de locação/venda e assinatura eletrônica de contratos integrada.',
    color: '#FFB703',
    gradient: 'linear-gradient(135deg, #FFB703, #10B981)',
  },
  {
    icon: 'local_shipping',
    title: 'Transportadoras & Cargas',
    tagline: 'Torre de Controle + Rastreio em Tempo Real',
    example: 'Gestão de frota, manutenção preventiva de veículos, emissão expressa de CT-e/MDF-e e telemetria de entregas com assinatura digital no celular do motorista.',
    color: '#00D4FF',
    gradient: 'linear-gradient(135deg, #00D4FF, #0284C7)',
  },
  {
    icon: 'shopping_bag',
    title: 'E-commerce & Lojas Virtuais',
    tagline: 'Checkout Transparente + Gestão de Pedidos',
    example: 'Loja virtual ultra-rápida (Next.js), checkout transparente sem redirecionamentos, integração direta com ERPs de estoque e recuperação de carrinho via IA.',
    color: '#7048E8',
    gradient: 'linear-gradient(135deg, #7048E8, #6366F1)',
  },
  {
    icon: 'build',
    title: 'Oficinas Mecânicas',
    tagline: 'Orçamento Rápido + Histórico de Peças',
    example: 'Ordem de serviço digital aprovada pelo cliente no WhatsApp, controle de estoque de autopeças e lembretes automáticos de revisões periódicas.',
    color: '#FFB703',
    gradient: 'linear-gradient(135deg, #FFB703, #D97706)',
  },
  {
    icon: 'photo_camera',
    title: 'Fotógrafos & Estúdios',
    tagline: 'Galeria com Seleção de Fotos + Download',
    example: 'Plataforma fechada para entrega de fotos em alta resolução, seleção e aprovação de fotos pelos noivos/clientes e cobrança de fotos extras via PIX.',
    color: '#00F5A0',
    gradient: 'linear-gradient(135deg, #00F5A0, #059669)',
  },
  {
    icon: 'precision_manufacturing',
    title: 'Indústrias & Manufatura',
    tagline: 'PCP + Rastreabilidade de Lotes',
    example: 'Controle de chão de fábrica, ordens de produção com consumo real de matéria-prima, rastreabilidade de lotes e indicadores de produtividade OEE.',
    color: '#7048E8',
    gradient: 'linear-gradient(135deg, #7048E8, #4F46E5)',
  },
];

const SegmentsSection = () => {
  const [active, setActive] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal');
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 40);
            });
          }
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const filteredSegments = segments.filter(seg =>
    seg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    seg.tagline.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section
      id="segments"
      ref={sectionRef}
      className="py-24 sm:py-32 relative overflow-hidden bg-[#05060A] border-t border-white/[0.06]"
    >
      <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none" />

      {/* Orbs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top right, rgba(112,72,232,0.12) 0%, transparent 60%)',
          filter: 'blur(70px)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at bottom left, rgba(0,245,160,0.08) 0%, transparent 60%)',
          filter: 'blur(70px)',
        }}
      />

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 reveal">
          <div className="badge-chip mb-4 mx-auto inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
            <span>Arquitetura Setorial Especializada</span>
          </div>
          <h2
            className="font-bold text-3xl sm:text-5xl mb-5 text-white tracking-tight leading-tight"
          >
            Engenharia Sob Medida Para os Desafios de{' '}
            <span className="bg-gradient-to-r from-[#00F5A0] via-cyan-300 to-[#C4B5FD] bg-clip-text text-transparent">
              13 Setores Verticais
            </span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal mb-8">
            Cada segmento possui regras de negócio e gargalos próprios. Clique no seu setor para ver como arquitetamos a solução ideal.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por segmento (ex: Pet, Clínica, Oficina...)"
              className="w-full bg-[#0A0C16] border border-white/[0.1] rounded-full pl-11 pr-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#00F5A0]/50 transition-colors shadow-inner"
            />
          </div>
        </div>

        {/* Grid de cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-4 mb-10 sm:mb-14">
          {filteredSegments.map((seg, i) => {
            const isHovered = hoveredIdx === i;
            return (
              <button
                key={i}
                onClick={() => setActive(i)}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="reveal rounded-2xl p-4 sm:p-5 text-left flex flex-col justify-between gap-3 transition-all duration-300 cursor-pointer relative overflow-hidden group border border-white/[0.08] hover:border-white/[0.2] hover:-translate-y-1"
                style={{
                  background: isHovered ? `rgba(14,18,34,0.95)` : 'rgba(10,12,22,0.75)',
                  boxShadow: isHovered ? `0 0 30px ${seg.color}25, 0 15px 35px rgba(0,0,0,0.5)` : 'none',
                }}
              >
                {/* Glowing accent border top */}
                <div 
                  className="absolute top-0 left-0 right-0 h-1 transition-opacity duration-300"
                  style={{ background: seg.color, opacity: isHovered ? 1 : 0 }}
                />

                <div className="flex items-center justify-between">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${seg.color}15`,
                      border: `1px solid ${seg.color}35`,
                      color: seg.color,
                    }}
                  >
                    <MaterialIcon name={seg.icon} size={20} color={seg.color} />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 group-hover:text-white transition-colors">
                    Ver detalhes →
                  </span>
                </div>

                <div className="mt-2">
                  <span className="font-bold text-sm sm:text-base block mb-1 text-white group-hover:text-white tracking-tight">
                    {seg.title}
                  </span>
                  <span
                    className="text-[11px] leading-snug line-clamp-2"
                    style={{ color: isHovered ? seg.color : '#8F9CAE' }}
                  >
                    {seg.tagline}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Faixa "não encontrou" */}
        <div
          className="reveal rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden border border-[#7048E8]/25 bg-gradient-to-r from-[#7048E8]/10 via-[#0A0C16] to-[#00F5A0]/10 backdrop-blur-xl shadow-2xl"
        >
          <div className="flex-1 relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00F5A0] mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F5A0]" />
              Engenharia Livre de Limites
            </span>
            <h3 className="font-bold text-xl sm:text-2xl text-white mb-2 tracking-tight">
              Seu nicho é ultra-específico e não está na lista?
            </h3>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Construímos plataformas a partir do zero absoluto para qualquer modelo de negócio, com regras operacionais singulares e integrações de legado.
            </p>
          </div>
          <a
            href="https://api.whatsapp.com/send/?phone=557199088651&text=Ol%C3%A1%21+Meu+segmento+%C3%A9+espec%C3%ADfico+e+gostaria+de+conversar+sobre+um+sistema+sob+medida.&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-white px-8 py-4 text-sm sm:text-base font-semibold text-zinc-950 shadow-[0_0_30px_rgba(0,245,160,0.3)] transition-all hover:shadow-[0_0_40px_rgba(0,245,160,0.5)] active:scale-[0.98] whitespace-nowrap flex-shrink-0"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00F5A0]/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
            <span className="relative">Conversar com Arquiteto</span>
            <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.5} />
          </a>
        </div>
      </div>

      {/* Modal de detalhe */}
      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(16px)' }}
          onClick={() => setActive(null)}
        >
          <div
            className="relative rounded-3xl p-6 sm:p-9 max-w-lg w-full animate-scale-in border border-white/[0.12] bg-[#0A0C16] shadow-2xl"
            style={{
              boxShadow: `0 0 60px ${segments[active].color}25, 0 40px 80px rgba(0,0,0,0.8)`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Glow header */}
            <div
              className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl"
              style={{ background: segments[active].gradient }}
            />

            <button
              className="absolute top-5 right-5 p-2 rounded-full transition-colors cursor-pointer bg-white/[0.06] text-zinc-400 hover:text-white"
              onClick={() => setActive(null)}
            >
              <MaterialIcon name="close" size={18} />
            </button>

            {(() => {
              const seg = segments[active];
              return (
                <>
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                    style={{
                      background: `${seg.color}15`,
                      border: `1px solid ${seg.color}35`,
                      boxShadow: `0 0 30px ${seg.color}25`,
                    }}
                  >
                    <MaterialIcon name={seg.icon} size={28} color={seg.color} />
                  </div>
                  <div
                    className="text-xs font-mono font-bold uppercase tracking-widest mb-2"
                    style={{ color: seg.color }}
                  >
                    {seg.tagline}
                  </div>
                  <h3 className="font-bold text-2xl text-white mb-4 tracking-tight">
                    {seg.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-zinc-300 mb-8 font-normal">
                    {seg.example}
                  </p>
                  <a
                    href={`https://api.whatsapp.com/send/?phone=557199088651&text=Ol%C3%A1%21+Tenho+interesse+em+um+sistema+sob+medida+para+${encodeURIComponent(seg.title)}.&type=phone_number&app_absent=0`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_25px_rgba(0,245,160,0.3)] transition-all hover:shadow-[0_0_35px_rgba(0,245,160,0.5)] active:scale-[0.98] w-full"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00F5A0]/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                    <span className="relative">Solicitar Projeto para {seg.title}</span>
                    <ArrowUpRight className="relative h-4 w-4" strokeWidth={2.5} />
                  </a>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </section>
  );
};

export default SegmentsSection;
