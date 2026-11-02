import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  Zap, 
  ArrowUpRight, 
  ShieldCheck, 
  Users,
  CheckCircle2
} from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  const [teamSize, setTeamSize] = useState<number>(6);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(12);
  const [hourlyRate, setHourlyRate] = useState<number>(45);

  // Cálculos de economia baseados em benchmarks reais da Intelektus (75% de eliminação de atrito manual)
  const stats = useMemo(() => {
    // Horas manuais totais por mês gastas pela equipe
    const monthlyTotalHours = teamSize * hoursPerWeek * 4.33;
    // Horas recuperadas por mês (automação economiza em média 75% das tarefas operacionais)
    const hoursSavedMonthly = Math.round(monthlyTotalHours * 0.75);
    // Economia financeira mensal em R$
    const monthlySavings = Math.round(hoursSavedMonthly * hourlyRate);
    // Economia anual em R$
    const annualSavings = monthlySavings * 12;
    // Aumento na capacidade produtiva
    const capacityBoost = Math.round((hoursSavedMonthly / (teamSize * 160)) * 100);

    return {
      hoursSavedMonthly,
      monthlySavings,
      annualSavings,
      capacityBoost: Math.min(Math.max(capacityBoost, 35), 280),
    };
  }, [teamSize, hoursPerWeek, hourlyRate]);

  // Mensagem do WhatsApp com os dados do usuário prontos
  const whatsappUrl = useMemo(() => {
    const text = encodeURIComponent(
      `Olá Henrique! Fiz uma simulação na Calculadora de Eficiência da Intelektus:\n` +
      `• Equipe: ${teamSize} colaboradores\n` +
      `• Horas manuais: ~${hoursPerWeek}h/semana por pessoa\n` +
      `• Economia anual estimada: R$ ${stats.annualSavings.toLocaleString('pt-BR')}\n` +
      `• Horas recuperadas: ~${stats.hoursSavedMonthly}h/mês\n\n` +
      `Gostaria de agendar uma conversa para entender como podemos estruturar esse sistema para minha empresa!`
    );
    return `https://api.whatsapp.com/send/?phone=557199088651&text=${text}&type=phone_number&app_absent=0`;
  }, [teamSize, hoursPerWeek, stats]);

  return (
    <section id="calculadora-roi" className="relative py-20 sm:py-28 overflow-hidden bg-[#05060A]">
      {/* Background ambient light */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[30%] left-[20%] w-[500px] h-[500px] rounded-full bg-violet-600/[0.06] blur-[140px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[450px] h-[450px] rounded-full bg-emerald-500/[0.05] blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-6xl">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-mono text-xs uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>Calculadora de Impacto & ROI Operacional</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            Quanto sua empresa{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              está perdendo em tempo manual?
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Ajuste os controles abaixo de acordo com sua realidade e veja em tempo real quantas horas e milhares de reais a automação e sistemas sob medida recuperam todo ano.
          </p>
        </div>

        {/* Interactive Calculator Body */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Column (Left) */}
          <div className="lg:col-span-6 rounded-3xl border border-white/[0.08] bg-[#0A0D15]/80 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-400" />
              Parâmetros da Sua Operação
            </h3>

            <div className="space-y-8 flex-1">
              {/* Slider 1: Team Size */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm text-zinc-300 font-medium">
                    Colaboradores com tarefas manuais/planilhas
                  </label>
                  <span className="text-base font-bold font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
                    {teamSize} {teamSize === 1 ? 'pessoa' : 'pessoas'}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="40"
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-400 focus:outline-none"
                />
                <div className="flex justify-between text-[11px] text-zinc-500 font-mono mt-1">
                  <span>1 colaborador</span>
                  <span>20</span>
                  <span>40 colaboradores</span>
                </div>
              </div>

              {/* Slider 2: Hours per Week */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm text-zinc-300 font-medium">
                    Horas gastas por semana em rotinas repetitivas
                  </label>
                  <span className="text-base font-bold font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-lg border border-cyan-500/20">
                    {hoursPerWeek}h / sem
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="35"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
                />
                <div className="flex justify-between text-[11px] text-zinc-500 font-mono mt-1">
                  <span>2 horas</span>
                  <span>18h</span>
                  <span>35 horas/semana</span>
                </div>
              </div>

              {/* Slider 3: Hourly Rate */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm text-zinc-300 font-medium">
                    Custo médio da hora de trabalho (salário + encargos)
                  </label>
                  <span className="text-base font-bold font-mono text-violet-400 bg-violet-500/10 px-3 py-1 rounded-lg border border-violet-500/20">
                    R$ {hourlyRate},00 / h
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="120"
                  step="5"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-violet-400 focus:outline-none"
                />
                <div className="flex justify-between text-[11px] text-zinc-500 font-mono mt-1">
                  <span>R$ 20/h</span>
                  <span>R$ 70/h</span>
                  <span>R$ 120/h</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.06] text-xs text-zinc-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Baseado em médias consolidadas de mais de 500 projetos entregues.</span>
            </div>
          </div>

          {/* Results Column (Right) */}
          <div className="lg:col-span-6 rounded-3xl border border-emerald-500/30 bg-gradient-to-b from-[#091512] to-[#060B0E] p-6 sm:p-8 flex flex-col justify-between shadow-[0_0_80px_rgba(16,185,129,0.12)] relative overflow-hidden">
            {/* Ambient specular highlight */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
                Resultado Estimado
              </span>
              
              <div className="mt-2 mb-6">
                <div className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-mono">
                  R$ {stats.annualSavings.toLocaleString('pt-BR')},00
                </div>
                <p className="text-sm text-emerald-300/80 mt-1">
                  Economia anual projetada com sistemas e automações Intelektus
                </p>
              </div>

              {/* 3 Metrics Cards */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="flex items-center gap-2 text-zinc-400 text-xs mb-1">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Tempo Recuperado</span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-white">
                    {stats.hoursSavedMonthly}h <span className="text-xs text-zinc-400 font-normal">/ mês</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1">
                    Sua equipe focando em vendas e clientes
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="flex items-center gap-2 text-zinc-400 text-xs mb-1">
                    <TrendingUp className="w-3.5 h-3.5 text-violet-400" />
                    <span>Capacidade Extra</span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-white">
                    +{stats.capacityBoost}%
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1">
                    Mais atendimentos sem inflar a folha
                  </p>
                </div>
              </div>

              {/* Feature Checklist */}
              <div className="space-y-2 mb-8">
                {[
                  'Zero mensalidades infinitas de plataformas engessadas',
                  'Integração direta com WhatsApp, CRM e meios de pagamento',
                  'Treinamento e acompanhamento técnico contínuo'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Action Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-2.5 w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 font-bold text-sm sm:text-base shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_45px_rgba(16,185,129,0.5)] transition-all active:scale-[0.98]"
            >
              <span>Quero Essa Economia na Minha Empresa</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoiCalculator;
