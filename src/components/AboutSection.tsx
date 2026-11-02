import { motion } from 'framer-motion';
import { Linkedin, ShieldCheck, Users, Zap, Award, CheckCircle2 } from 'lucide-react';

const stats = [
  { value: '500+', label: 'Empresas Atendidas', icon: <Users size={20} strokeWidth={1.75} />, color: '#00F5A0' },
  { value: '7+', label: 'Anos de Engenharia', icon: <Award size={20} strokeWidth={1.75} />, color: '#7048E8' },
  { value: '100%', label: 'Código Proprietário', icon: <Zap size={20} strokeWidth={1.75} />, color: '#FFB703' },
  { value: '<2h', label: 'SLA de Resposta Direta', icon: <ShieldCheck size={20} strokeWidth={1.75} />, color: '#00D4FF' },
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

const AboutSection = () => {
  return (
    <section id="quem-somos" className="relative border-t border-white/[0.06] bg-[#05060A] py-24 sm:py-32 overflow-hidden">
      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[20%] left-[-10%] h-[550px] w-[550px] rounded-full bg-[#7048E8]/[0.08] blur-[140px]" />
        <div className="absolute bottom-[10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-[#00F5A0]/[0.06] blur-[130px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="mx-auto max-w-5xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring" as const, stiffness: 260, damping: 20 }}
            className="text-center mb-16"
          >
            <span className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00F5A0]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
              Engenharia Sênior & Transparência
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl mb-5 leading-tight">
              Software House Focada em Retorno Real,{' '}
              <span className="bg-gradient-to-r from-[#00F5A0] via-cyan-300 to-[#C4B5FD] bg-clip-text text-transparent">
                Sem Intermediários ou Burocracia
              </span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Você fala e alinha estratégias diretamente com os engenheiros que projetam sua arquitetura — garantindo precisão técnica, velocidade e custo justo.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 mb-16"
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={itemVariants}
                className="group rounded-2xl border border-white/[0.08] bg-[#0A0C16]/75 p-6 text-center backdrop-blur-xl transition-all duration-300 hover:border-white/[0.2] hover:bg-[#0E1224]/90 hover:-translate-y-1 shadow-lg"
              >
                <div 
                  className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] transition-transform group-hover:scale-110"
                  style={{ color: s.color }}
                >
                  {s.icon}
                </div>
                <p className="text-2xl sm:text-3xl font-black tracking-tight text-white font-mono">{s.value}</p>
                <p className="mt-1 text-[11px] font-mono font-medium uppercase tracking-wider text-zinc-400">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Content Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring" as const, stiffness: 260, damping: 20 }}
              className="rounded-3xl border border-white/[0.08] bg-[#0A0C16]/80 p-8 backdrop-blur-xl flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#00F5A0] mb-2 block">
                  Filosofia de Engenharia
                </span>
                <h3 className="mb-4 text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Por que existimos?
                </h3>
                <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-400">
                  <p>
                    A Intelektus nasceu da insatisfação com soluções de prateleira caras, lentas e engessadas que obrigam empresas a mudarem seus processos para caber no software alheio.
                  </p>
                  <p>
                    Nossa postura é simples: <strong className="text-white">o software deve se moldar cirurgicamente à sua operação</strong>. Desenvolvemos com código limpo, bancos relacionais robustos e arquitetura modular que suporta o crescimento do seu negócio por anos sem necessidade de refatoração.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.06] space-y-2">
                {[
                  'Zero mensalidades ou taxas ocultas por funcionário cadastrado',
                  'Propriedade total do código-fonte e repositório no GitHub',
                  'Integração nativa com IA sem intermediários frágeis'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-zinc-300">
                    <CheckCircle2 size={14} className="text-[#00F5A0] flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Founder Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring" as const, stiffness: 260, damping: 20 }}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0A0C16]/80 p-8 backdrop-blur-xl flex flex-col justify-between"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#7048E8]/[0.08] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#7048E8] mb-2 block">
                  Liderança Técnica
                </span>
                <h3 className="mb-6 text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Quem lidera sua engenharia
                </h3>
                
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#7048E8]/30 bg-gradient-to-br from-[#7048E8]/20 to-[#0A0C16] text-xl font-black text-white font-mono shadow-[0_0_20px_rgba(112,72,232,0.3)]">
                    HL
                  </div>
                  <div>
                    <p className="font-bold text-lg text-white">Henrique Lima</p>
                    <p className="text-xs text-zinc-400 font-mono">Fundador & Arquiteto de Software</p>
                    <a
                      href="https://www.linkedin.com/in/limahenrique/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#00F5A0] transition-colors hover:text-[#00D488]"
                    >
                      <Linkedin size={13} strokeWidth={1.75} />
                      Conectar no LinkedIn
                    </a>
                  </div>
                </div>

                <p className="mb-6 text-sm sm:text-base leading-relaxed text-zinc-400">
                  +7 anos construindo sistemas corporativos de alta escala, arquiteturas de microsserviços, automações de QA e agentes autônomos de IA integrados a operações comerciais no Brasil e exterior.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-6 border-t border-white/[0.06]">
                {['Engenharia de Software', 'PostgreSQL & Supabase', 'Orquestração n8n', 'Agentes de IA & RAG', 'DevOps & Cloud'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] font-mono text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
