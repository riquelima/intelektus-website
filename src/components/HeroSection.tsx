import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Terminal, Sparkles, Cpu, MessageSquare, Play, ShieldCheck, Zap, Activity } from 'lucide-react';
import MaterialIcon from '@/components/ui/MaterialIcon';
import MobileSegmentsOrbit from '@/components/MobileSegmentsOrbit';
import ThreeHeroCore from '@/components/ThreeHeroCore';

// --- WhatsApp Chat Hero Mockup (Interativo & Fiel) ---
const WhatsAppChatHeroMockup = () => {
  const [step, setStep] = useState(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const WHATSAPP_URL = 'https://api.whatsapp.com/send/?phone=557199088651&text=Ol%C3%A1+Henrique%21+Gostaria+de+solicitar+um+or%C3%A7amento+de+sistema.&type=phone_number&app_absent=0';

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    const runSequence = () => {
      setStep(0);
      timers.push(setTimeout(() => setStep(1), 600));
      timers.push(setTimeout(() => setStep(2), 1800));
      timers.push(setTimeout(() => setStep(3), 3200));
      timers.push(setTimeout(() => setStep(4), 4800));
    };
    runSequence();
    const loopInterval = setInterval(runSequence, 12000);
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(loopInterval);
    };
  }, []);

  useEffect(() => {
    if (chatScrollRef.current && step > 0) {
      const top = chatScrollRef.current.scrollHeight;
      chatScrollRef.current.scrollTo({ top, behavior: 'smooth' });
    }
  }, [step]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((event.clientX - cx) / 20);
    y.set((event.clientY - cy) / 20);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const rotateX = useTransform(y, [-15, 15], [6, -6]);
  const rotateY = useTransform(x, [-15, 15], [-6, 6]);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      className="w-full max-w-[390px] mx-auto cursor-pointer group"
      onClick={() => window.open(WHATSAPP_URL, '_blank')}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0B141A] shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/40 hover:shadow-[0_0_50px_rgba(16,185,129,0.2)]"
      >
        {/* Header do WhatsApp */}
        <div className="flex items-center gap-3 px-4 py-3 bg-[#1F2C34] border-b border-white/5">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-violet-800 flex items-center justify-center text-white font-bold text-sm border border-white/10 shadow-inner">
              IN
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#1F2C34] shadow-[0_0_8px_#10B981]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-white text-sm font-semibold truncate">Intelektus Soluções</p>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <p className="text-zinc-400 text-[11px] truncate">Agente de IA Ativo • Online 24/7</p>
          </div>
          <MaterialIcon name="videocam" size={20} className="text-zinc-400 mr-2" />
          <MaterialIcon name="call" size={20} className="text-zinc-400 mr-2" />
          <MaterialIcon name="more_vert" size={20} className="text-zinc-400" />
        </div>

        {/* Corpo do Chat */}
        <div
          ref={chatScrollRef}
          className="h-[340px] p-4 overflow-y-auto space-y-3 relative scroll-smooth"
          style={{
            background: '#0B141A',
            backgroundImage: `radial-gradient(circle at 20% 20%, rgba(16,185,129,0.04) 0%, transparent 60%)`
          }}
        >
          <div className="flex justify-start">
            <div 
              className="max-w-[85%] rounded-2xl rounded-tl-none px-4 py-2.5 text-[13px] leading-relaxed shadow-md border border-white/[0.04]"
              style={{ background: '#1F2C34', color: '#E9EDEF' }}
            >
              Olá! 👋 Somos a <strong>Intelektus</strong>. Como podemos acelerar sua operação hoje?
            </div>
          </div>

          {step >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="flex justify-end"
            >
              <div 
                className="max-w-[80%] rounded-2xl rounded-tr-none px-4 py-2.5 text-[13px] leading-relaxed shadow-md"
                style={{ background: '#005C4B', color: '#E9EDEF' }}
              >
                Preciso de um sistema sob medida e automação com IA para minha empresa!
              </div>
            </motion.div>
          )}

          {step >= 2 && step < 3 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="rounded-2xl rounded-tl-none px-4 py-3 shadow-md flex items-center gap-1.5" style={{ background: '#1F2C34' }}>
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </motion.div>
          )}

          {step >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="flex justify-start"
            >
              <div 
                className="max-w-[85%] rounded-2xl rounded-tl-none px-4 py-2.5 text-[13px] leading-relaxed shadow-md border border-white/[0.04]"
                style={{ background: '#1F2C34', color: '#E9EDEF' }}
              >
                Perfeito! ⚡ Desenvolvemos <strong>SaaS, Apps Mobile e Workflows n8n</strong> 100% personalizados, sem mensalidades engessadas.
                <br /><br />
                Podemos agendar um <strong>diagnóstico técnico gratuito de 15 min</strong>?
              </div>
            </motion.div>
          )}

          {step >= 4 && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="flex justify-start pt-1"
            >
              <div className="w-full max-w-[92%] rounded-2xl overflow-hidden border border-emerald-500/30 shadow-lg bg-[#19242B]">
                <div className="p-3 border-b border-white/5 bg-emerald-500/10 flex items-center justify-between">
                  <div>
                    <p className="text-emerald-400 text-[10px] font-bold uppercase tracking-wider">Diagnóstico Técnico</p>
                    <p className="text-white text-xs font-semibold">Análise de Viabilidade & Orçamento</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-black font-bold text-[10px]">Grátis</span>
                </div>
                <div className="p-3 flex items-center justify-between">
                  <span className="text-zinc-400 text-[11px]">Duração: ~15 min</span>
                  <span className="bg-emerald-500 group-hover:bg-emerald-400 text-black font-bold text-xs px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 shadow-md">
                    Falar Agora <ArrowUpRight size={13} strokeWidth={2.5} />
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Campo de mensagem inferior */}
        <div className="px-3 py-2.5 bg-[#1F2C34] border-t border-white/5 flex items-center gap-2">
          <MaterialIcon name="add" size={20} className="text-zinc-400" />
          <div className="flex-1 bg-[#2A3942] rounded-full px-4 py-1.5 text-zinc-400 text-xs">
            Toque para conversar com Henrique...
          </div>
          <MaterialIcon name="mic" size={20} className="text-emerald-400" />
        </div>
      </motion.div>
    </div>
  );
};

export const HeroSection: React.FC = () => {
  const WHATSAPP = 'https://api.whatsapp.com/send/?phone=557199088651&text=Ol%C3%A1+Henrique%21+Gostaria+de+solicitar+um+or%C3%A7amento+de+sistema.&type=phone_number&app_absent=0';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring" as const, stiffness: 260, damping: 20 } },
  };

  return (
    <section className="relative min-h-[92vh] flex items-center pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-[#05060A]">
      {/* Radiant Gradient Mesh & Ambient Stars */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[-15%] left-[25%] h-[600px] w-[600px] rounded-full bg-[#7048E8]/[0.12] blur-[140px]" />
        <div className="absolute top-[20%] right-[-10%] h-[550px] w-[550px] rounded-full bg-[#00F5A0]/[0.08] blur-[140px]" />
        <div className="absolute bottom-[-10%] left-[5%] h-[400px] w-[400px] rounded-full bg-[#FFB703]/[0.05] blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Typography, Value Proposition & CTAs */}
          <motion.div 
            variants={containerVariants} 
            initial="hidden" 
            animate="visible" 
            className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* Eyebrow Badge */}
            <motion.div variants={itemVariants} className="mb-5 inline-flex items-center">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#7048E8]/30 bg-[#7048E8]/10 px-4 py-1.5 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#C4B5FD] backdrop-blur-md shadow-[0_0_20px_rgba(112,72,232,0.2)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F5A0] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
                </span>
                <span>ORQUESTRADOR DE IA & ENGENHARIA PROPRIETÁRIA</span>
              </span>
            </motion.div>

            {/* Display Headline */}
            <motion.h1 
              variants={itemVariants} 
              className="font-bold mb-5 sm:mb-6 text-3xl sm:text-5xl lg:text-6xl xl:text-7xl tracking-[-0.03em] leading-[1.08] text-white"
            >
              Construímos os Sistemas que Sua Empresa Não Consegue{' '}
              <span className="bg-gradient-to-r from-[#00F5A0] via-cyan-300 to-[#C4B5FD] bg-clip-text text-transparent">
                Comprar Prontos.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              variants={itemVariants} 
              className="text-sm sm:text-base lg:text-lg leading-relaxed mb-8 text-zinc-300 max-w-2xl font-normal"
            >
              Chega de mensalidades eternas em softwares engessados e planilhas que travam. A Intelektus programa <strong>plataformas web exclusivas, robôs autônomos no WhatsApp e orquestrações n8n</strong> sob medida. Código 100% seu.
            </motion.p>

            {/* CTA Buttons Row */}
            <motion.div 
              variants={itemVariants} 
              className="flex flex-col sm:flex-row items-center gap-3.5 mb-10 w-full sm:w-auto"
            >
              <a 
                href={WHATSAPP} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-white px-8 py-4 text-sm sm:text-base font-semibold text-zinc-950 shadow-[0_0_35px_rgba(0,245,160,0.3)] transition-all hover:shadow-[0_0_50px_rgba(0,245,160,0.5)] active:scale-[0.98] w-full sm:w-auto"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00F5A0]/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                <span className="relative">Iniciar Projeto Sob Medida</span>
                <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.5} />
              </a>

              <a 
                href="#calculadora-roi" 
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-7 py-4 text-sm sm:text-base font-medium text-zinc-200 backdrop-blur-md transition-all hover:border-[#00F5A0]/40 hover:bg-white/[0.08] hover:text-white active:scale-[0.98] w-full sm:w-auto"
              >
                <Zap className="h-4 w-4 text-[#00F5A0] transition-transform group-hover:scale-110" />
                <span>Simular Economia / ROI</span>
              </a>
            </motion.div>

            {/* Live Telemetry Ticker Bar */}
            <motion.div 
              variants={itemVariants}
              className="w-full pt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-zinc-400 font-mono"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00F5A0]" />
                <span>500+ Empresas Atendidas</span>
              </div>
              <div className="hidden sm:inline text-zinc-600">•</div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00F5A0] shadow-[0_0_6px_#00F5A0]" />
                <span>Uptime 99.98%</span>
              </div>
              <div className="hidden sm:inline text-zinc-600">•</div>
              <div className="flex items-center gap-2">
                <span className="text-[#FFB703] font-bold">100%</span>
                <span>Código Proprietário</span>
              </div>
            </motion.div>

            {/* Mobile Segments Orbit (only visible on mobile screens) */}
            <div className="w-full lg:hidden mt-8 mb-2">
              <MobileSegmentsOrbit />
            </div>
          </motion.div>

          {/* Right Column: Apenas a Esfera 3D Flutuante sem bloco, sem borda e sem textos */}
          <div className="lg:col-span-5 flex items-center justify-center w-full relative min-h-[380px] sm:min-h-[460px] lg:min-h-[520px]">
            <ThreeHeroCore />
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
