import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Terminal } from 'lucide-react';

interface NavbarProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  onNavigate?: (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Simulador ROI', href: '#calculadora-roi' },
  { label: 'Projetos', href: '#projects' },
  { label: 'Segmentos', href: '#segments' },
  { label: 'Metodologia', href: '#como-trabalhamos' },
  { label: 'Cases', href: '#cases' },
  { label: 'Quem Somos', href: '#quem-somos' },
];

const springTransition = { type: "spring" as const, stiffness: 300, damping: 28 };

const Navbar: React.FC<NavbarProps> = ({ isMenuOpen, setIsMenuOpen, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(e, sectionId);
    } else {
      const section = document.querySelector(sectionId);
      if (section) {
        window.scrollTo({ top: (section as HTMLElement).offsetTop - 80, behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-500 py-4 md:py-6">
      {/* Floating Island Container */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ...springTransition, delay: 0.2 }}
        className="relative mx-4 flex items-center gap-2 rounded-full border border-white/[0.08] bg-zinc-950/70 px-2 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl md:mx-auto md:gap-4 md:px-4"
      >
        {/* Specular Highlight no topo do vidro */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* Logo Original Rigorosamente Mantida */}
        <a href="/" className="flex items-center gap-2 pl-2 pr-4 group select-none cursor-pointer">
          <img
            src="/finalogo.png"
            alt="Intelektus"
            className="h-8 sm:h-9 w-auto object-contain transition-all duration-300 group-hover:scale-105"
          />
          <span className="hidden text-sm font-semibold tracking-tight text-white sm:block">
            Intelektus
          </span>
        </a>

        {/* Desktop Links with 3D Hover Effect */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <div
              key={link.href}
              className="relative"
              style={{ perspective: '600px' }}
              onMouseEnter={() => setHoveredLink(link.href)}
              onMouseLeave={() => setHoveredLink(null)}
            >
              <motion.a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative z-10 block rounded-full px-4 py-2 text-[13px] font-medium text-zinc-400 transition-colors hover:text-white"
                animate={{
                  rotateX: hoveredLink === link.href ? -8 : 0,
                  rotateY: hoveredLink === link.href ? 8 : 0,
                  translateZ: hoveredLink === link.href ? 8 : 0,
                }}
                transition={{ type: "spring" as const, stiffness: 400, damping: 25 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {link.label}
              </motion.a>

              {/* Active/Hover Pill Indicator */}
              {hoveredLink === link.href && (
                <motion.div
                  layoutId="active-nav-pill"
                  className="absolute inset-0 rounded-full bg-white/[0.08]"
                  transition={springTransition}
                />
              )}
            </div>
          ))}
        </div>

        {/* CTA Desktop */}
        <a
          href="#contato"
          onClick={(e) => handleLinkClick(e, '#contato')}
          className="group relative ml-2 hidden overflow-hidden rounded-full bg-white px-5 py-2 text-[13px] font-semibold text-zinc-950 transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] active:scale-95 md:inline-flex md:items-center md:gap-2"
        >
          <span>Iniciar Projeto</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="ml-auto flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 hover:bg-white/5 hover:text-white md:hidden"
          aria-label="Abrir menu de navegação"
        >
          {isMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute left-4 right-4 top-20 z-40 flex flex-col gap-2 rounded-2xl border border-white/10 bg-zinc-950/95 p-4 shadow-2xl backdrop-blur-xl md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  handleLinkClick(e, link.href);
                  setIsMenuOpen(false);
                }}
                className="rounded-xl px-4 py-3 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={(e) => {
                handleLinkClick(e, '#contato');
                setIsMenuOpen(false);
              }}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-zinc-950"
            >
              Iniciar Projeto <ArrowUpRight size={16} strokeWidth={2} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;