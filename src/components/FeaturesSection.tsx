import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, type MotionStyle } from 'framer-motion';
import {
  Terminal,
  Cpu,
  Workflow,
  Boxes,
  Zap,
  BrainCircuit,
  BarChart3,
  Globe,
  Users,
  Smartphone,
  Link2,
  Mail,
  ArrowUpRight,
  ChevronRight,
  Sparkles,
  Layers
} from 'lucide-react';
import WorkflowMotionSimulator from './WorkflowMotionSimulator';

/* ──────────────────────────────────────────────
   DATA MODEL
   ────────────────────────────────────────────── */

interface SolutionItem {
  id: string;
  title: string;
  tag: string;
  icon: React.ElementType;
  summary: string;
  description: string;
  highlights: string[];
  whatsappText: string;
  accent: string;
  category: 'core' | 'ai' | 'mobile' | 'growth';
}

const ACCENT_MAP: Record<string, { border: string; bg: string; text: string; glow: string; shadow: string }> = {
  cyan:    { border: 'border-cyan-500/30',    bg: 'bg-cyan-500/10',    text: 'text-cyan-400',    glow: 'shadow-[0_0_30px_rgba(0,245,212,0.15)]', shadow: 'hover:border-cyan-400/40' },
  violet:  { border: 'border-violet-500/30',  bg: 'bg-violet-500/10',  text: 'text-violet-400',  glow: 'shadow-[0_0_30px_rgba(108,99,255,0.15)]', shadow: 'hover:border-violet-400/40' },
  amber:   { border: 'border-amber-500/30',   bg: 'bg-amber-500/10',   text: 'text-amber-400',   glow: 'shadow-[0_0_30px_rgba(245,158,11,0.15)]', shadow: 'hover:border-amber-400/40' },
  emerald: { border: 'border-emerald-500/30', bg: 'bg-emerald-500/10', text: 'text-emerald-400', glow: 'shadow-[0_0_30px_rgba(16,185,129,0.15)]', shadow: 'hover:border-emerald-400/40' },
  blue:    { border: 'border-blue-500/30',    bg: 'bg-blue-500/10',    text: 'text-blue-400',    glow: 'shadow-[0_0_30px_rgba(59,130,246,0.15)]', shadow: 'hover:border-blue-400/40' },
  pink:    { border: 'border-pink-500/30',    bg: 'bg-pink-500/10',    text: 'text-pink-400',    glow: 'shadow-[0_0_30px_rgba(255,60,172,0.15)]', shadow: 'hover:border-pink-400/40' },
  orange:  { border: 'border-orange-500/30',  bg: 'bg-orange-500/10',  text: 'text-orange-400',  glow: 'shadow-[0_0_30px_rgba(249,115,22,0.15)]', shadow: 'hover:border-orange-400/40' },
  teal:    { border: 'border-teal-500/30',    bg: 'bg-teal-500/10',    text: 'text-teal-400',    glow: 'shadow-[0_0_30px_rgba(20,184,166,0.15)]', shadow: 'hover:border-teal-400/40' },
};

const solutions: SolutionItem[] = [
  {
    id: 'sistemas-sob-medida',
    title: 'Sistemas Sob Medida',
    tag: 'Core & Enterprise',
    category: 'core',
    icon: Terminal,
    accent: 'violet',
    summary: 'Arquitetura de software 100% personalizada',
    description: 'Desenvolvimento do zero ao deploy com regras exclusivas do seu negócio, sem limitações ou mensalidades de templates prontos.',
    highlights: ['Zero mensalidades infinitas', 'Código limpo e documentado', 'Painel administrativo completo'],
    whatsappText: 'Olá Henrique! Gostaria de conversar sobre o desenvolvimento de um Sistema Sob Medida para minha empresa.',
  },
  {
    id: 'robos-atendimento',
    title: 'Robôs de Atendimento IA',
    tag: 'IA & Automação',
    category: 'ai',
    icon: BrainCircuit,
    accent: 'pink',
    summary: 'Atendimento inteligente 24h sem filas',
    description: 'Agentes conversacionais treinados nas regras da sua empresa que atendem no WhatsApp, tiram dúvidas e qualificam leads.',
    highlights: ['Integração WhatsApp e Instagram', 'Treinado com seu catálogo e regras', 'Encaminhamento humano inteligente'],
    whatsappText: 'Olá Henrique! Quero saber mais sobre os Robôs de Atendimento com IA para o WhatsApp da minha empresa.',
  },
  {
    id: 'automacoes-n8n',
    title: 'Automações & n8n',
    tag: 'Produtividade',
    category: 'ai',
    icon: Workflow,
    accent: 'amber',
    summary: 'Elimine tarefas repetitivas',
    description: 'Fluxos automatizados que conectam formulários, planilhas, bancos de dados e sistemas de pagamento em tempo real.',
    highlights: ['Economia de até 80% do tempo', 'Disparos automáticos e sem falhas', 'Infraestrutura segura em nuvem'],
    whatsappText: 'Olá Henrique! Gostaria de automatizar processos e rotinas com n8n na minha operação.',
  },
  {
    id: 'apps-corporativos',
    title: 'Apps Mobile & PWA',
    tag: 'Mobile First',
    category: 'mobile',
    icon: Smartphone,
    accent: 'cyan',
    summary: 'Apps modernos iOS e Android',
    description: 'Soluções móveis fluidas com suporte offline, notificações push e geolocalização para equipes de campo e clientes.',
    highlights: ['Design ergonômico na ponta dos dedos', 'Acesso rápido sem burocracia de loja', 'Sincronização em tempo real'],
    whatsappText: 'Olá Henrique! Gostaria de desenvolver um Aplicativo Móvel Corporativo para minha empresa.',
  },
  {
    id: 'dashboards-kpis',
    title: 'Dashboards & KPIs em Tempo Real',
    tag: 'Gestão Executiva',
    category: 'growth',
    icon: BarChart3,
    accent: 'emerald',
    summary: 'Visão 360° em uma tela',
    description: 'Centralize dados financeiros, vendas e métricas operacionais em painéis gráficos intuitivos com alertas preditivos.',
    highlights: ['Métricas em tempo real', 'Filtros avançados e DRE automático', 'Alertas no WhatsApp da diretoria'],
    whatsappText: 'Olá Henrique! Preciso de um Dashboard personalizado com KPIs da minha operação.',
  },
  {
    id: 'sistemas-web-saas',
    title: 'Plataformas SaaS & Cloud',
    tag: 'Escalabilidade',
    category: 'core',
    icon: Globe,
    accent: 'blue',
    summary: 'Plataformas escaláveis na nuvem',
    description: 'Transforme sua ideia em uma plataforma SaaS moderna com gestão de assinaturas recorrentes e segurança avançada.',
    highlights: ['Arquitetura multi-tenant', 'Gateways de pagamento integrados', 'Backup diário e redundância'],
    whatsappText: 'Olá Henrique! Quero desenvolver uma Plataforma SaaS / Sistema Web para meu negócio.',
  },
  {
    id: 'crm-personalizado',
    title: 'CRM Personalizado',
    tag: 'Gestão Comercial',
    category: 'growth',
    icon: Users,
    accent: 'teal',
    summary: 'Pipeline estruturado',
    description: 'Funil comercial adaptado ao seu ciclo de venda real com histórico de conversas, comissões e alertas de follow-up.',
    highlights: ['Kanban arrastar e soltar', 'Histórico unificado de conversas', 'Zero perda de oportunidades'],
    whatsappText: 'Olá Henrique! Gostaria de implantar um CRM Personalizado para minha equipe comercial.',
  },
  {
    id: 'integracoes-apis',
    title: 'Integrações & APIs',
    tag: 'Conectividade Total',
    category: 'core',
    icon: Link2,
    accent: 'orange',
    summary: 'Conecte sistemas sem retrabalho',
    description: 'Integramos seu ERP atual, sistemas de pagamento, e-commerces e órgãos fiscais para operarem 100% sincronizados.',
    highlights: ['Zero digitação manual em planilhas', 'Webhooks bidirecionais', 'Monitoramento ativo de falhas'],
    whatsappText: 'Olá Henrique! Preciso integrar sistemas e APIs existentes na minha empresa.',
  },
  {
    id: 'captura-leads',
    title: 'Funis & Páginas de Alta Conversão',
    tag: 'Vendas & Crescimento',
    category: 'growth',
    icon: ArrowUpRight,
    accent: 'emerald',
    summary: 'Carregamento instantâneo',
    description: 'Landing pages de alta performance projetadas com copywriting persuasivo e rastreamento avançado de conversão.',
    highlights: ['Carregamento < 1s no mobile', 'Rastreamento pixel e eventos', 'Integração direta com CRM e WhatsApp'],
    whatsappText: 'Olá Henrique! Preciso de uma estrutura de Captura de Leads e Funis de alta conversão.',
  },
];

/* ──────────────────────────────────────────────
   3D TILT CARD COM MOUSE SPOTLIGHT (Linear/Framer)
   ────────────────────────────────────────────── */

const springTransition = { type: "spring" as const, stiffness: 260, damping: 20 };

function TiltCard({ item, index }: { item: SolutionItem; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(y, [-150, 150], [6, -6]);
  const rotateY = useTransform(x, [-150, 150], [-6, 6]);

  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const curX = e.clientX - rect.left;
    const curY = e.clientY - rect.top;

    x.set(curX - rect.width / 2);
    y.set(curY - rect.height / 2);
    mouseX.set(curX);
    mouseY.set(curY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const accent = ACCENT_MAP[item.accent] ?? ACCENT_MAP.cyan;
  const Icon = item.icon;
  const WHATSAPP_URL = `https://api.whatsapp.com/send/?phone=557199088651&text=${encodeURIComponent(item.whatsappText)}&type=phone_number&app_absent=0`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ ...springTransition, delay: (index % 3) * 0.08 }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" } as MotionStyle}
      className={`group relative rounded-3xl border border-white/[0.08] bg-[#07090E]/90 p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 ${accent.shadow} hover:bg-[#0B0E17] ${accent.glow} flex flex-col justify-between`}
    >
      {/* Specular highlight on top edge */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Internal Content */}
      <div>
        {/* Icon & Category Tag Header */}
        <div className="flex items-center justify-between mb-5">
          <div className={`h-12 w-12 rounded-2xl flex items-center justify-center border border-white/10 ${accent.bg} transition-all duration-300 group-hover:scale-110 shadow-inner`}>
            <Icon className={`h-6 w-6 ${accent.text}`} strokeWidth={1.5} />
          </div>
          <span className={`font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-white/[0.08] bg-white/[0.02] ${accent.text}`}>
            {item.tag}
          </span>
        </div>

        {/* Title + Description */}
        <h3 className="mb-2 text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-white transition-colors">
          {item.title}
        </h3>
        <p className="mb-5 text-xs sm:text-sm leading-relaxed text-zinc-400">
          {item.description}
        </p>

        {/* Highlights */}
        <ul className="mb-6 space-y-2">
          {item.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-zinc-300">
              <ChevronRight className={`mt-0.5 h-3.5 w-3.5 flex-shrink-0 ${accent.text}`} strokeWidth={2.5} />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center justify-between w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.08] hover:text-white active:scale-[0.98]"
      >
        <span>Solicitar proposta desta solução</span>
        <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" strokeWidth={2} />
      </a>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   SECTION COMPONENT
   ────────────────────────────────────────────── */

export const FeaturesSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'core' | 'ai' | 'mobile' | 'growth'>('all');

  const filteredSolutions = solutions.filter((s) => {
    if (filter === 'all') return true;
    return s.category === filter;
  });

  return (
    <section id="solucoes" className="relative py-20 sm:py-32 overflow-hidden bg-[#05060A] border-t border-white/[0.06]">
      {/* Ambient volumetric lighting */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[900px] rounded-full bg-[#7048E8]/[0.06] blur-[150px]" />
      <div className="pointer-events-none absolute right-[-5%] bottom-1/4 h-[500px] w-[500px] rounded-full bg-[#00F5A0]/[0.05] blur-[130px]" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={springTransition}
          className="mb-14 max-w-3xl"
        >
          <span className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00F5A0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
            Ecossistema Completo de Engenharia & IA
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
            Soluções proprietárias que{' '}
            <span className="bg-gradient-to-r from-[#00F5A0] via-cyan-300 to-[#C4B5FD] bg-clip-text text-transparent">
              escalam sua empresa.
            </span>
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-zinc-400 max-w-2xl font-normal">
            Do sistema web sob medida à orquestração de agentes autônomos no WhatsApp. Cada módulo é construído para eliminar gargalos e acelerar o faturamento.
          </p>
        </motion.div>

        {/* Embedded Interactive Workflow Simulator Banner */}
        <div className="mb-16">
          <WorkflowMotionSimulator />
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {[
            { id: 'all', label: 'Todas as Soluções' },
            { id: 'core', label: 'Sistemas & SaaS Sob Medida' },
            { id: 'ai', label: 'Agentes de IA & n8n' },
            { id: 'mobile', label: 'Aplicativos Mobile' },
            { id: 'growth', label: 'Dashboards, CRM & Funis' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${
                filter === cat.id
                  ? 'border-cyan-400/50 bg-cyan-500/10 text-cyan-300 shadow-[0_0_15px_rgba(0,245,212,0.2)]'
                  : 'border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-white hover:border-white/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 3D Tilt Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {filteredSolutions.map((item, i) => (
            <TiltCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
