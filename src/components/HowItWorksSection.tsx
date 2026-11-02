import { motion } from 'framer-motion';
import { Search, Compass, Code2, Cpu, CheckCircle2, ShieldCheck, ArrowUpRight } from 'lucide-react';

const steps = [
  {
    icon: <Search size={22} strokeWidth={1.75} />,
    number: '01',
    title: 'Diagnóstico & Arquitetura Técnica',
    description: 'Mapeamos cada processo analógico, regras de negócio e integrações (WhatsApp, ERP, Gateways). Desenhamos o esquema de banco de dados e a arquitetura técnica antes da primeira linha de código.',
    accentColor: '#00F5A0',
  },
  {
    icon: <Compass size={22} strokeWidth={1.75} />,
    number: '02',
    title: 'Design UI/UX & Fluxo Navegável',
    description: 'Criamos telas intuitivas com ergonomia pensada na agilidade da sua equipe. Você valida o protótipo funcional navegável com design exclusivo antes do desenvolvimento frontend.',
    accentColor: '#7048E8',
  },
  {
    icon: <Code2 size={22} strokeWidth={1.75} />,
    number: '03',
    title: 'Engenharia em Sprints Semanais',
    description: 'Desenvolvimento ágil com código limpo (React, TypeScript, Node.js, Supabase). Toda sexta-feira você tem acesso a um link de homologação para testar as novas funcionalidades ao vivo.',
    accentColor: '#00D4FF',
  },
  {
    icon: <Cpu size={22} strokeWidth={1.75} />,
    number: '04',
    title: 'Orquestração n8n & Agentes de IA',
    description: 'Configuração de webhooks, integrações de APIs externas, robôs contextuais no WhatsApp e testes de estresse para garantir respostas em tempo recorde sob alta demanda.',
    accentColor: '#FFB703',
  },
  {
    icon: <CheckCircle2 size={22} strokeWidth={1.75} />,
    number: '05',
    title: 'Homologação & Treinamento da Equipe',
    description: 'Testes de segurança e validação com sua equipe operacional real. Disponibilizamos manuais e vídeos de treinamento para que qualquer colaborador aprenda o sistema em minutos.',
    accentColor: '#00F5A0',
  },
  {
    icon: <ShieldCheck size={22} strokeWidth={1.75} />,
    number: '06',
    title: 'Deploy Seguro & Suporte Sênior',
    description: 'Publicação em nuvem de alta disponibilidade (AWS/Vercel) com monitoramento ativo de uptime, rotina diária de backups criptografados e suporte técnico contínuo direto com os engenheiros.',
    accentColor: '#7048E8',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring" as const, stiffness: 260, damping: 20 } },
};

const HowItWorksSection = () => {
  return (
    <section id="como-trabalhamos" className="relative border-t border-white/[0.06] bg-[#05060A] py-24 sm:py-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[30%] left-[-10%] h-[600px] w-[600px] rounded-full bg-[#7048E8]/[0.08] blur-[140px]" />
        <div className="absolute bottom-[10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-[#00F5A0]/[0.06] blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring" as const, stiffness: 260, damping: 20 }}
          className="mx-auto max-w-3xl text-center mb-16"
        >
          <span className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00F5A0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
            Engenharia Ágil & Transparência Radical
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl mb-5 leading-tight">
            Metodologia em 6 Etapas:{' '}
            <span className="bg-gradient-to-r from-[#00F5A0] via-cyan-300 to-[#C4B5FD] bg-clip-text text-transparent">
              Sem Caixa-Preta, com Entregas Semanais
            </span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal">
            Você acompanha cada linha de código e evolução de sprint. Sem surpresas no orçamento, sem atrasos misteriosos e com validação contínua em ambiente de teste desde a semana inicial.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-16"
        >
          {steps.map((step) => (
            <motion.div
              key={step.number}
              variants={itemVariants}
              className="group relative rounded-2xl border border-white/[0.08] bg-[#0A0C16]/70 p-7 backdrop-blur-xl transition-all duration-300 hover:border-white/[0.18] hover:bg-[#0E1224]/90 hover:-translate-y-1 shadow-lg hover:shadow-2xl"
            >
              <div 
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-0 blur-[60px] transition-opacity duration-500 group-hover:opacity-100" 
                style={{ backgroundColor: `${step.accentColor}33` }} 
              />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-5 flex items-center justify-between">
                  <div 
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] transition-all duration-300 group-hover:scale-105"
                    style={{ color: step.accentColor }}
                  >
                    {step.icon}
                  </div>
                  <span className="font-mono text-3xl font-black text-white/10 transition-colors group-hover:text-white/25">
                    {step.number}
                  </span>
                </div>
                <h3 className="mb-2.5 text-lg font-bold tracking-tight text-white group-hover:text-white transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400 flex-1">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring" as const, stiffness: 260, damping: 20, delay: 0.3 }}
          className="text-center"
        >
          <a
            href="https://api.whatsapp.com/send/?phone=557199088651&text=Ol%C3%A1%21+Gostaria+de+iniciar+um+projeto+com+a+Intelektus.&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-white px-9 py-4 text-sm sm:text-base font-semibold text-zinc-950 shadow-[0_0_35px_rgba(0,245,160,0.3)] transition-all hover:shadow-[0_0_50px_rgba(0,245,160,0.5)] active:scale-[0.98]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00F5A0]/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
            <span className="relative">Agendar Sessão de Diagnóstico Gratuita</span>
            <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.5} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
