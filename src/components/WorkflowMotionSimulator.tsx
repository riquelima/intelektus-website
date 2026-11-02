import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  BrainCircuit, 
  Workflow, 
  Database, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Terminal, 
  Sparkles,
  Layers,
  Activity,
  Play,
  RotateCcw
} from 'lucide-react';

interface WorkflowStep {
  id: number;
  label: string;
  category: string;
  icon: React.ElementType;
  title: string;
  color: string;
  accentHex: string;
  summary: string;
  codeSnippet: string;
  metrics: { label: string; value: string }[];
}

const STEPS: WorkflowStep[] = [
  {
    id: 1,
    label: '01. Entrada',
    category: 'Multicanal',
    icon: MessageSquare,
    title: 'Captura & Webhook Instantâneo',
    color: 'from-cyan-500/20 to-blue-500/20',
    accentHex: '#00D4FF',
    summary: 'Recebe mensagens do WhatsApp, formulários web, e-commerces ou requisições de API em tempo real (< 80ms).',
    codeSnippet: `// Webhook Receiver: WhatsApp / Web
POST /api/v1/inbound-webhook
Headers: { "x-intelektus-signature": "sha256=9f..." }
Payload: {
  "channel": "whatsapp_business",
  "from": "+55 11 99876-5432",
  "name": "Carlos Eduardo",
  "text": "Preciso de um sistema para gerenciar minha frota e calcular orçamentos.",
  "timestamp": "2026-10-31T20:45:12Z"
}`,
    metrics: [
      { label: 'Latência de Entrada', value: '< 45ms' },
      { label: 'Disponibilidade', value: '99.99%' },
      { label: 'Canais Conectados', value: 'WhatsApp, Web, ERP' }
    ]
  },
  {
    id: 2,
    label: '02. Inteligência',
    category: 'IA & RAG',
    icon: BrainCircuit,
    title: 'Agente de IA Intelektus',
    color: 'from-violet-500/20 to-purple-500/20',
    accentHex: '#7048E8',
    summary: 'Classifica a intenção do usuário, consulta a base de conhecimento proprietária (RAG) e extrai entidades.',
    codeSnippet: `// AI Intent Classifier & RAG Engine
const evaluation = await IntelektusAI.analyze({
  model: "claude-3-7-sonnet-custom-rag",
  context: "tabela_precos_logistica_2026",
  intent: "SOLICITACAO_PROPOSTA_SISTEMA",
  confidence: 0.994,
  extracted: {
    segmento: "Logistica & Frotas",
    urgencia: "Alta",
    tamanho_estimado: "15 a 50 veiculos",
    acao_sugerida: "GERAR_PRE_ORCAMENTO"
  }
});`,
    metrics: [
      { label: 'Acurácia de Classificação', value: '98.7%' },
      { label: 'Tempo de Inferência', value: '380ms' },
      { label: 'Segurança de Dados', value: 'LGPD & ISO Compliant' }
    ]
  },
  {
    id: 3,
    label: '03. Orquestração',
    category: 'n8n & Pipelines',
    icon: Workflow,
    title: 'Execução de Workflow n8n',
    color: 'from-amber-500/20 to-yellow-500/20',
    accentHex: '#FFB703',
    summary: 'Executa as regras de negócio: valida CNPJ, calcula margens, atualiza o pipeline do CRM e gera proposta.',
    codeSnippet: `// n8n Automated Node Pipeline
Workflow.execute([
  Node.ValidateClientData({ mode: "receita_federal" }),
  Node.CalculatePricing({ margin: 0.28, tier: "enterprise" }),
  Node.GenerateCustomPdf({ template: "proposta_v3" }),
  Node.NotifySalesChannel({ slackWebhook: true, email: true })
]); // Status: SUCESSO (0 falhas em 14.800 execuções)`,
    metrics: [
      { label: 'Tarefas Paralelas', value: '18 nós / seg' },
      { label: 'Falhas / Timeout', value: '0.001%' },
      { label: 'Tempo Humano Economizado', value: '45 min / lead' }
    ]
  },
  {
    id: 4,
    label: '04. Entrega',
    category: 'Banco & Fechamento',
    icon: Database,
    title: 'Persistência & Resposta Instantânea',
    color: 'from-emerald-500/20 to-teal-500/20',
    accentHex: '#00F5A0',
    summary: 'Registra tudo no banco PostgreSQL/Supabase e envia a resposta perfeita no WhatsApp do cliente em segundos.',
    codeSnippet: `// Database & Instant Delivery
await db.leads.upsert({
  id: "lead_98a7f",
  status: "QUALIFICADO_ALTO_VALOR",
  deal_value_estimate: "R$ 38.000,00",
  next_step: "REUNIAO_TECNICA_AGENDADA"
});

await WhatsAppAPI.sendInteractiveCard({
  to: "+55 11 99876-5432",
  text: "Olá Carlos! Analisamos seu cenário de frota. Já preparamos um esboço técnico. Podemos conversar às 15h?"
});`,
    metrics: [
      { label: 'Tempo Total de Resposta', value: '1.2 segundos' },
      { label: 'Sincronização CRM', value: 'Tempo Real' },
      { label: 'Taxa de Conversão', value: '+42% no fechamento' }
    ]
  }
];

export const WorkflowMotionSimulator: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Auto-avanço quando em modo play
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev % STEPS.length) + 1);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const current = STEPS[activeStep - 1];

  return (
    <div className="relative rounded-3xl border border-white/[0.08] bg-[#07080D]/90 backdrop-blur-2xl p-6 sm:p-8 lg:p-10 shadow-[0_20px_80px_rgba(0,0,0,0.8)] overflow-hidden">
      {/* Specular Highlight no topo */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      
      {/* Ambient background glow */}
      <div 
        className="pointer-events-none absolute -top-40 -right-40 w-96 h-96 rounded-full blur-[120px] opacity-20 transition-all duration-700"
        style={{ background: current.accentHex }}
      />

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/[0.06]">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-2">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span>Simulador de Arquitetura & Fluxo Autônomo</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Como os Sistemas Intelektus Operam em Tempo Real
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Veja a transição fluida desde a mensagem do cliente até a automação total no banco de dados.
          </p>
        </div>

        {/* Play/Pause controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.04] text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-all"
            title={isPlaying ? "Pausar simulação" : "Reproduzir simulação contínua"}
          >
            {isPlaying ? (
              <>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Simulação Ao Vivo</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-zinc-400" />
                <span>Iniciar Auto-Play</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 4 Pipeline Step Buttons with Interactive Connectors */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8">
        {STEPS.map((step) => {
          const isActive = step.id === activeStep;
          const StepIcon = step.icon;

          return (
            <button
              key={step.id}
              onClick={() => {
                setActiveStep(step.id);
                setIsPlaying(false);
              }}
              className={`group relative text-left p-3.5 sm:p-4 rounded-2xl transition-all duration-300 border ${
                isActive
                  ? 'border-white/20 bg-white/[0.08] shadow-[0_0_30px_rgba(108,99,255,0.2)]'
                  : 'border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10'
              }`}
            >
              {/* Indicador de progresso no botão ativo */}
              {isActive && (
                <motion.div
                  layoutId="activePipelineStep"
                  className="absolute inset-0 rounded-2xl border-2 pointer-events-none"
                  style={{ borderColor: step.accentHex }}
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}

              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
                  {step.label}
                </span>
                <span 
                  className="w-2 h-2 rounded-full transition-all"
                  style={{ 
                    backgroundColor: isActive ? step.accentHex : 'rgba(255,255,255,0.2)',
                    boxShadow: isActive ? `0 0 10px ${step.accentHex}` : 'none'
                  }}
                />
              </div>

              <div className="flex items-center gap-2.5">
                <div 
                  className="w-8 h-8 rounded-xl flex items-center justify-center transition-colors"
                  style={{ 
                    backgroundColor: isActive ? `${step.accentHex}25` : 'rgba(255,255,255,0.05)',
                    color: isActive ? step.accentHex : '#9CA3AF'
                  }}
                >
                  <StepIcon className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs sm:text-sm font-semibold text-white truncate">
                    {step.category}
                  </div>
                  <div className="text-[11px] text-zinc-400 truncate">
                    {step.title}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stage: Left side details + Right side live code/telemetry */}
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Side: Stage description & live metrics */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl border border-white/[0.06] bg-black/40">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span 
                className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold"
                style={{ 
                  backgroundColor: `${current.accentHex}20`,
                  color: current.accentHex,
                  border: `1px solid ${current.accentHex}40`
                }}
              >
                Etapa {current.id} de 4
              </span>
              <span className="text-xs text-zinc-400">{current.category}</span>
            </div>

            <h4 className="text-xl sm:text-2xl font-bold text-white mb-3">
              {current.title}
            </h4>
            
            <p className="text-sm text-zinc-300 leading-relaxed mb-6">
              {current.summary}
            </p>
          </div>

          {/* Metrics Pills */}
          <div className="space-y-2.5 pt-4 border-t border-white/[0.06]">
            {current.metrics.map((m, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <span className="text-zinc-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {m.label}
                </span>
                <span className="font-mono font-semibold text-white">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Code / JSON Terminal Screen */}
        <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#0A0D14] overflow-hidden flex flex-col shadow-2xl">
          {/* Terminal Window Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#111622] border-b border-white/[0.06]">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="text-xs font-mono text-zinc-400 ml-2">
                intelektus_runtime :: node_{current.id}_{current.category.toLowerCase().replace(/[^a-z0-9]/g, '_')}.ts
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
                60 FPS STREAM
              </span>
            </div>
          </div>

          {/* Code Body */}
          <div className="p-4 sm:p-5 flex-1 font-mono text-xs text-zinc-300 overflow-x-auto bg-[#07090F] leading-relaxed">
            <AnimatePresence mode="wait">
              <motion.pre
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="whitespace-pre"
              >
                <code>{current.codeSnippet}</code>
              </motion.pre>
            </AnimatePresence>
          </div>

          {/* Terminal Status Footer */}
          <div className="px-4 py-2.5 bg-[#111622] border-t border-white/[0.05] flex items-center justify-between text-[11px] text-zinc-400 font-mono">
            <div className="flex items-center gap-3">
              <span className="text-emerald-400">● EXECUÇÃO PERFEITA</span>
              <span>Memória: 42 MB</span>
            </div>
            <span className="text-zinc-500">Intelektus Cloud v4.2</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowMotionSimulator;
