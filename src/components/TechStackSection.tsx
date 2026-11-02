import { useEffect, useRef } from 'react';
import { Code2, Database, Cpu, Cloud, TestTube, Link2, BarChart3, Wrench } from 'lucide-react';

const techCategories = [
  {
    label: 'Linguagens',
    icon: <Code2 size={14} strokeWidth={1.5} />,
    color: '#7048E8',
    items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'JSON'],
  },
  {
    label: 'Frontend & Frameworks',
    icon: <Cpu size={14} strokeWidth={1.5} />,
    color: '#00D4FF',
    items: ['React', 'Next.js', 'Node.js', 'Tailwind CSS', 'Vite'],
  },
  {
    label: 'Banco de Dados & Cache',
    icon: <Database size={14} strokeWidth={1.5} />,
    color: '#00F5A0',
    items: ['PostgreSQL', 'Supabase', 'Redis', 'Prisma', 'Data Modeling'],
  },
  {
    label: 'Automação & Agentes IA',
    icon: <Wrench size={14} strokeWidth={1.5} />,
    color: '#FFB703',
    items: ['n8n', 'OpenAI / GPT-4', 'Anthropic Claude', 'WhatsApp Cloud API', 'Webhooks'],
  },
  {
    label: 'QA & Testes E2E',
    icon: <TestTube size={14} strokeWidth={1.5} />,
    color: '#7048E8',
    items: ['Cypress', 'Selenium', 'Postman', 'E2E Testing', 'Jira'],
  },
  {
    label: 'DevOps & Nuvem',
    icon: <Cloud size={14} strokeWidth={1.5} />,
    color: '#00F5A0',
    items: ['Docker', 'AWS', 'Vercel', 'GitHub Actions', 'CI/CD'],
  },
  {
    label: 'Integrações & Pagamentos',
    icon: <Link2 size={14} strokeWidth={1.5} />,
    color: '#00D4FF',
    items: ['REST APIs', 'GraphQL', 'PIX Dinâmico', 'Stripe', 'Asaas / Mercado Pago'],
  },
  {
    label: 'Telemetria & Observabilidade',
    icon: <BarChart3 size={14} strokeWidth={1.5} />,
    color: '#FFB703',
    items: ['Dashboards BI', 'KPI Development', 'Data Extraction', 'Log Analysis', 'SLA Monitoring'],
  },
];

const allItems = techCategories.flatMap(cat =>
  cat.items.map(item => ({ name: item, color: cat.color }))
);

const row1 = [...allItems, ...allItems];
const row2 = [...allItems.slice(15), ...allItems.slice(0, 15), ...allItems.slice(15), ...allItems.slice(0, 15)];
const row3 = [...allItems.slice(28), ...allItems.slice(0, 28), ...allItems.slice(28), ...allItems.slice(0, 28)];

const MarqueeRow = ({
  items,
  speed,
  direction = 'left',
}: {
  items: typeof row1;
  speed: number;
  direction?: 'left' | 'right';
}) => (
  <div
    className="flex gap-3 mb-3"
    style={{
      animation: `${direction === 'left' ? 'marquee-left' : 'marquee-right'} ${speed}s linear infinite`,
      width: 'max-content',
    }}
  >
    {items.map((tech, i) => (
      <div
        key={i}
        className="group flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 backdrop-blur-sm transition-all duration-300 hover:border-white/[0.15] hover:bg-white/[0.05]"
      >
        <span
          className="h-1.5 w-1.5 rounded-full flex-shrink-0 transition-shadow duration-300 group-hover:shadow-[0_0_8px_currentColor]"
          style={{ backgroundColor: tech.color, color: tech.color }}
        />
        <span className="text-sm font-medium whitespace-nowrap text-zinc-400 transition-colors group-hover:text-white">
          {tech.name}
        </span>
      </div>
    ))}
  </div>
);

const TechStackSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal');
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80);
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
      id="tecnologias"
      ref={sectionRef}
      className="relative border-t border-white/[0.06] bg-[#05060A] py-24 sm:py-32 overflow-hidden"
    >
      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 h-[450px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7048E8]/[0.05] blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-16 reveal">
          <span className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00F5A0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
            Ecossistema Moderno & Homologado
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl mb-5 leading-tight">
            Stack de Alta Performance:{' '}
            <span className="bg-gradient-to-r from-[#00F5A0] via-cyan-300 to-[#C4B5FD] bg-clip-text text-transparent">
              Tecnologias que Dominamos
            </span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal">
            Mais de 40 tecnologias e ferramentas em produção contínua — do frontend ultra-veloz à nuvem escalável e orquestrações de IA.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-14 reveal">
          {techCategories.map((cat) => (
            <span
              key={cat.label}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-mono font-semibold transition-all duration-300 hover:bg-white/[0.05]"
              style={{
                borderColor: `${cat.color}35`,
                color: cat.color,
                background: `${cat.color}0E`,
              }}
            >
              {cat.icon}
              {cat.label}
            </span>
          ))}
        </div>

        {/* Marquee Rows */}
        <div className="relative reveal" style={{ overflow: 'hidden' }}>
          {/* Fade Masks */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-16 sm:w-32 bg-gradient-to-r from-[#05060A] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-16 sm:w-32 bg-gradient-to-l from-[#05060A] to-transparent" />

          <MarqueeRow items={row1} speed={45} direction="left" />
          <MarqueeRow items={row2} speed={60} direction="right" />
          <MarqueeRow items={row3} speed={40} direction="left" />
        </div>

        {/* Footer Note */}
        <div className="mt-12 flex items-center justify-center gap-2 reveal">
          <Wrench size={14} className="text-cyan-400" strokeWidth={1.5} />
          <p className="text-sm text-zinc-500">
            + Outras tecnologias conforme a necessidade do projeto
          </p>
        </div>
      </div>

      <style>{`
        @keyframes marquee-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
};

export default TechStackSection;