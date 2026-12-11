import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MessageSquare, Send, ArrowUpRight } from "lucide-react";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      toast({
        title: "Mensagem recebida com sucesso!",
        description: "Nossos engenheiros entrarão em contato em até 2 horas.",
        duration: 5000,
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: ""
      });
      setIsSubmitting(false);
    }, 900);
  };

  return (
    <section id="contato" className="relative border-t border-white/[0.06] bg-[#05060A] py-24 sm:py-32 overflow-hidden">
      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[20%] left-[-10%] h-[550px] w-[550px] rounded-full bg-[#7048E8]/[0.08] blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-[#00F5A0]/[0.06] blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-2 lg:gap-16 items-start">
            
            {/* Coluna Esquerda — Copy & Contato Direto */}
            <div className="flex flex-col justify-center">
              <span className="mb-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00F5A0]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
                Diagnóstico Arquitetural Sem Compromisso
              </span>
              
              <h2 className="mb-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
                Vamos Construir o Sistema Perfeito{' '}
                <span className="bg-gradient-to-r from-[#00F5A0] via-cyan-300 to-[#C4B5FD] bg-clip-text text-transparent">
                  Para Sua Empresa?
                </span>
              </h2>
              
              <p className="mb-10 text-base sm:text-lg leading-relaxed text-zinc-400 font-normal">
                Preencha o formulário ou chame diretamente no WhatsApp. Em até 2 horas nossos engenheiros respondem com uma pré-análise técnica da sua demanda, prazos e estimativa de investimento.
              </p>

              <div className="space-y-5">
                <div className="group flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0A0C16] text-[#00F5A0] transition-all group-hover:border-[#00F5A0]/40 group-hover:bg-[#00F5A0]/10">
                    <Phone size={20} strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono font-medium uppercase tracking-wider text-zinc-500">Telefone / WhatsApp</p>
                    <p className="text-sm font-semibold text-white">(71) 99908-8651</p>
                  </div>
                </div>

                <div className="group flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0A0C16] text-[#7048E8] transition-all group-hover:border-[#7048E8]/40 group-hover:bg-[#7048E8]/10">
                    <Mail size={20} strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono font-medium uppercase tracking-wider text-zinc-500">Email Corporativo</p>
                    <p className="text-sm font-semibold text-white">henrique.souza.lima@outlook.com</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA Card */}
              <div className="mt-10 rounded-2xl border border-[#00F5A0]/25 bg-gradient-to-br from-[#00F5A0]/10 to-[#0A0C16] p-6 backdrop-blur-xl shadow-xl">
                <div className="mb-3 flex items-center gap-3">
                  <MessageSquare size={20} className="text-[#00F5A0]" strokeWidth={2} />
                  <h3 className="text-sm font-bold text-white tracking-tight">Prefere Atendimento Imediato?</h3>
                </div>
                <p className="mb-5 text-xs sm:text-sm leading-relaxed text-zinc-400">
                  Fale diretamente com Henrique no WhatsApp e tire todas as suas dúvidas técnicas em minutos.
                </p>
                <a
                  href="https://api.whatsapp.com/send/?phone=557199088651&text=Ol%C3%A1%21+Gostaria+de+conversar+sobre+um+projeto+de+software+sob+medida.&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_25px_rgba(0,245,160,0.3)] transition-all hover:shadow-[0_0_35px_rgba(0,245,160,0.5)] active:scale-[0.98]"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00F5A0]/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                  <span className="relative">Conversar no WhatsApp</span>
                  <ArrowUpRight size={16} strokeWidth={2.5} className="relative transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* Coluna Direita — Formulário Glassmorphism */}
            <div className="rounded-3xl border border-white/[0.08] bg-[#0A0C16]/80 p-7 sm:p-10 backdrop-blur-xl shadow-2xl">
              <h3 className="mb-2 text-xl sm:text-2xl font-bold tracking-tight text-white">
                Solicite uma Análise Técnica
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mb-8 font-normal">
                Conte-nos sobre o que você precisa automatizar ou construir.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-[11px] font-mono font-medium uppercase tracking-wider text-zinc-400">
                    Nome completo
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Seu nome"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border-white/[0.1] bg-[#05060A]/80 text-white placeholder:text-zinc-600 focus-visible:border-[#00F5A0]/60 focus-visible:ring-0 rounded-xl py-5"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-[11px] font-mono font-medium uppercase tracking-wider text-zinc-400">
                      Email corporativo
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="seu@empresa.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="border-white/[0.1] bg-[#05060A]/80 text-white placeholder:text-zinc-600 focus-visible:border-[#00F5A0]/60 focus-visible:ring-0 rounded-xl py-5"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-[11px] font-mono font-medium uppercase tracking-wider text-zinc-400">
                      WhatsApp com DDD
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      placeholder="(00) 00000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="border-white/[0.1] bg-[#05060A]/80 text-white placeholder:text-zinc-600 focus-visible:border-[#00F5A0]/60 focus-visible:ring-0 rounded-xl py-5"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="mb-1.5 block text-[11px] font-mono font-medium uppercase tracking-wider text-zinc-400">
                    Nome da empresa & segmento
                  </label>
                  <Input
                    id="company"
                    name="company"
                    placeholder="Ex: Minha Empresa - Estética / Saúde / Logística"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="border-white/[0.1] bg-[#05060A]/80 text-white placeholder:text-zinc-600 focus-visible:border-[#00F5A0]/60 focus-visible:ring-0 rounded-xl py-5"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-[11px] font-mono font-medium uppercase tracking-wider text-zinc-400">
                    Desafio ou sistema desejado
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Descreva brevemente sua operação ou os problemas do software atual..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="border-white/[0.1] bg-[#05060A]/80 text-white placeholder:text-zinc-600 focus-visible:border-[#00F5A0]/60 focus-visible:ring-0 resize-none rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative mt-2 w-full overflow-hidden rounded-full bg-white py-6 text-sm font-bold text-zinc-950 shadow-[0_0_25px_rgba(0,245,160,0.3)] transition-all hover:bg-zinc-100 hover:shadow-[0_0_35px_rgba(0,245,160,0.5)] active:scale-[0.99]"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00F5A0]/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                  {isSubmitting ? (
                    <span className="relative flex items-center gap-2">
                      <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Enviando dados...
                    </span>
                  ) : (
                    <span className="relative flex items-center justify-center gap-2">
                      Enviar Solicitação de Diagnóstico
                      <Send size={15} strokeWidth={2.5} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  )}
                </Button>

                <p className="pt-1 text-center text-xs leading-relaxed text-zinc-400">
                  Ao enviar este formulário, você declara estar ciente de nossa{' '}
                  <Link to="/privacidade" className="text-[#00F5A0] underline underline-offset-4 hover:text-white">
                    Política de Privacidade
                  </Link>{' '}
                  e dos{' '}
                  <Link to="/termos" className="text-[#C4B5FD] underline underline-offset-4 hover:text-white">
                    Termos de Uso
                  </Link>.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
