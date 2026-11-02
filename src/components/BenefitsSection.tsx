import { motion } from 'framer-motion';
import { TrendingUp, Database, ShieldCheck, Rocket, PieChart, Trophy } from 'lucide-react';

const benefits = [
  {
    icon: <ShieldCheck size={24} strokeWidth={1.75} />,
    badge: '100% Seu • Valor Patrimonial',
    title: 'Propriedade Definitiva do Ativo',
    description: 'Pare de queimar caixa pagando por usuário extra. O software construído é um ativo patrimonial da sua empresa, valorizando seu valuation e eliminando mensalidades de licença.',
    accentColor: '#00F5A0',
    tagColor: 'text-[#00F5A0] border-[#00F5A0]/30 bg-[#00F5A0]/10',
  },
  {
    icon: <TrendingUp size={24} strokeWidth={1.75} />,
    badge: '-80% Trabalho Manual',
    title: 'Orquestração n8n & IA Ativa',
    description: 'Elimine 80%+ do retrabalho manual. Conectamos seu WhatsApp, gateway de pagamento, emissor fiscal e ERP em um fluxo único, auditável e imune a erros humanos.',
    accentColor: '#7048E8',
    tagColor: 'text-[#C4B5FD] border-[#7048E8]/30 bg-[#7048E8]/10',
  },
  {
    icon: <Rocket size={24} strokeWidth={1.75} />,
    badge: 'Latência Sub-50ms',
    title: 'Escalabilidade Enterprise',
    description: 'Engenharia robusta em React, Vite, Node.js e bancos PostgreSQL/Supabase. Sua operação atende de 100 a centenas de milhares de clientes simultâneos com estabilidade absoluta.',
    accentColor: '#00D4FF',
    tagColor: 'text-[#00D4FF] border-[#00D4FF]/30 bg-[#00D4FF]/10',
  },
  {
    icon: <PieChart size={24} strokeWidth={1.75} />,
    badge: 'Telemetria em Tempo Real',
    title: 'Dashboards Executivos Vivos',
    description: 'Tenha visibilidade 360° de margem de lucro, CAC, LTV, faturamento por canal e churn em segundos — sem esperar fechar o mês ou cruzar planilhas que travam.',
    accentColor: '#FFB703',
    tagColor: 'text-[#FFB703] border-[#FFB703]/30 bg-[#FFB703]/10',
  },
  {
    icon: <Database size={24} strokeWidth={1.75} />,
    badge: 'Operação 24/7/365',
    title: 'Agentes Autônomos de Vendas',
    description: 'Robôs com inteligência artificial contextual treinados para o seu negócio que qualificam clientes no WhatsApp, enviam orçamentos, tiram dúvidas e recebem via PIX 24h por dia.',
    accentColor: '#00F5A0',
    tagColor: 'text-[#00F5A0] border-[#00F5A0]/30 bg-[#00F5A0]/10',
  },
  {
    icon: <Trophy size={24} strokeWidth={1.75} />,
    badge: 'Vantagem Competitiva Pura',
    title: 'Blindagem Inegociável',
    description: 'Seus concorrentes dividem o mesmo SaaS engessado que o mercado inteiro usa. Você opera com fluxos cirurgicamente customizados para a sua cultura e nicho comercial.',
    accentColor: '#7048E8',
    tagColor: 'text-[#C4B5FD] border-[#7048E8]/30 bg-[#7048E8]/10',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 260, damping: 20 },
  },
};

const BenefitsSection = () => {
  return (
    <section id="beneficios" className="relative border-t border-white/[0.06] bg-[#05060A] py-24 sm:py-32">
      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] h-[550px] w-[550px] rounded-full bg-[#7048E8]/[0.08] blur-[130px]" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[550px] w-[550px] rounded-full bg-[#00F5A0]/[0.06] blur-[130px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring" as const, stiffness: 260, damping: 20 }}
          className="mx-auto max-w-3xl text-center mb-16"
        >
          <span className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00F5A0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
            Vantagem Estratégica & Propriedade
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl mb-5 leading-tight">
            Por que Empresas que Faturam Alto{' '}
            <span className="bg-gradient-to-r from-[#00F5A0] via-cyan-300 to-[#C4B5FD] bg-clip-text text-transparent">
              Param de Alugar Softwares Prontos?
            </span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal">
            Sistemas de prateleira cobram mensalidade por usuário, limitam seus processos e travam sua expansão. A Intelektus constrói tecnologia proprietária — sem custo de licença por funcionário e 100% moldada à sua operação.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {benefits.map((b) => (
            <motion.div
              key={b.title}
              variants={itemVariants}
              className="group relative rounded-2xl border border-white/[0.08] bg-[#0A0C16]/70 p-7 backdrop-blur-xl transition-all duration-300 hover:border-white/[0.18] hover:bg-[#0D1020]/90 hover:-translate-y-1 shadow-lg hover:shadow-2xl"
            >
              {/* Glow Effect */}
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-0 blur-[60px] transition-opacity duration-500 group-hover:opacity-100"
                style={{ backgroundColor: `${b.accentColor}33` }}
              />

              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-5 flex items-center justify-between">
                  <div 
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] transition-all duration-300 group-hover:border-white/[0.2] group-hover:scale-105"
                    style={{ color: b.accentColor }}
                  >
                    {b.icon}
                  </div>
                  <span className={`rounded-full border px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider ${b.tagColor}`}>
                    {b.badge}
                  </span>
                </div>
                <h3 className="mb-2.5 text-lg font-bold tracking-tight text-white group-hover:text-white transition-colors">{b.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-400 flex-1">{b.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsSection;
