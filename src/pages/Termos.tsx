import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, ExternalLink, Scale, ShieldCheck } from 'lucide-react';
import LegalLayout, { TocItem } from '@/components/LegalLayout';

const TOC: TocItem[] = [
  { id: 'aceitacao', label: '1. Aceitação e Objeto' },
  { id: 'servicos', label: '2. Serviços e Aplicações Abrangidas' },
  { id: 'elegibilidade', label: '3. Elegibilidade e Conta de Acesso' },
  { id: 'integracoes-google', label: '4. Integrações Google e Terceiros' },
  { id: 'propriedade-intelectual', label: '5. Propriedade Intelectual' },
  { id: 'uso-aceitavel', label: '6. Condutas Proibidas e Uso Aceitável' },
  { id: 'ia-automacoes', label: '7. Recursos de IA e Automações' },
  { id: 'comercial', label: '8. Orçamentos, Contratos e SLA' },
  { id: 'privacidade-link', label: '9. Privacidade e Proteção de Dados' },
  { id: 'responsabilidade', label: '10. Garantias e Limitação de Responsabilidade' },
  { id: 'rescisao-alteracoes', label: '11. Suspensão, Encerramento e Atualizações' },
  { id: 'foro', label: '12. Legislação, Contato e Foro' },
];

const SectionCard: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({
  id,
  title,
  children,
}) => (
  <section
    id={id}
    className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#0B0D17]/75 p-6 backdrop-blur-xl sm:p-8"
  >
    <h2 className="mb-4 text-xl font-bold text-white sm:text-2xl">{title}</h2>
    <div className="space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
      {children}
    </div>
  </section>
);

const Termos: React.FC = () => {
  return (
    <LegalLayout
      activePage="termos"
      badge="Termos de Uso · Condições Gerais"
      title="Termos e Condições Gerais de Uso"
      subtitle="Estas condições regulam o acesso e a utilização do site institucional da Intelektus, de seus painéis web, aplicativos corporativos, automações, agentes de IA e integrações autorizadas via Google OAuth."
      version="Versão 2.0"
      updatedAt="11 de dezembro de 2026"
      toc={TOC}
    >
      {/* Resumo Visual */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#7048E8]/30 bg-[#7048E8]/[0.08] p-5">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#C4B5FD]">
            <Scale className="h-4 w-4 shrink-0" />
            <span>Transparência Contratual e Uso Licenciado</span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
            O acesso ao portal institucional é gratuito. Sistemas sob medida contratados por empresas contam com contrato específico de cessão ou licenciamento de código-fonte proprietário.
          </p>
        </div>

        <div className="rounded-2xl border border-[#00F5A0]/25 bg-[#00F5A0]/[0.05] p-5">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#00F5A0]">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>Conformidade com Privacidade e OAuth</span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
            Toda conexão com Contas Google é opcional, depende do seu consentimento explícito e segue rigorosamente nossa{' '}
            <Link to="/privacidade" className="underline underline-offset-4">
              Política de Privacidade
            </Link>.
          </p>
        </div>
      </div>

      {/* 1. Aceitação e Objeto */}
      <SectionCard id="aceitacao" title="1. Aceitação e Objeto">
        <p>
          Ao acessar o domínio{' '}
          <a href="https://www.intelektus.com.br" className="text-[#00F5A0] underline underline-offset-4">
            https://www.intelektus.com.br
          </a>
          , preencher formulários de diagnóstico, autenticar-se em aplicações mantidas pela <strong>Intelektus</strong> ou conectar sua Conta Google a qualquer fluxo ou sistema por nós operado, você concorda integralmente com estes Termos e Condições Gerais de Uso e com a nossa{' '}
          <Link to="/privacidade" className="text-[#00F5A0] underline underline-offset-4">
            Política de Privacidade
          </Link>.
        </p>
        <p>
          Caso não concorde com qualquer disposição destes Termos, você não deve utilizar as aplicações, integrações OAuth ou formulários disponibilizados pela Intelektus.
        </p>
      </SectionCard>

      {/* 2. Serviços e Aplicações */}
      <SectionCard id="servicos" title="2. Escopo dos Serviços e Aplicações Abrangidas">
        <p>
          Estes Termos regulam:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Site Institucional e Simuladores:</strong> apresentação de portfólio, estudos de caso, estimativas informativas de retorno sobre investimento (ROI) e canais de diagnóstico comercial;</li>
          <li><strong>Sistemas Web, Painéis e Apps Corporativos:</strong> plataformas de gestão, agendamento, CRM, dashboards executivos e portais desenvolvidos pela Intelektus;</li>
          <li><strong>Orquestrações e Automações Empresariais:</strong> pipelines em n8n, conectores via webhooks e integrações com APIs oficiais (como WhatsApp Cloud API e Google Workspace APIs);</li>
          <li><strong>Agentes de Inteligência Artificial:</strong> assistentes conversacionais e fluxos automatizados configurados conforme as diretrizes de negócio do cliente contratante.</li>
        </ul>
      </SectionCard>

      {/* 3. Elegibilidade e Conta */}
      <SectionCard id="elegibilidade" title="3. Elegibilidade, Cadastro e Segurança de Credenciais">
        <p>
          Os serviços da Intelektus destinam-se exclusivamente a pessoas capazes nos termos da legislação civil brasileira (maiores de 18 anos) e pessoas jurídicas representadas por prepostos autorizados.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Veracidade das Informações:</strong> você compromete-se a fornecer dados verdadeiros, completos e atualizados ao solicitar diagnósticos ou criar credenciais de acesso;</li>
          <li><strong>Guarda de Credenciais:</strong> usuários com acesso a áreas administrativas ou sistemas conectados são responsáveis pelo sigilo de suas senhas, tokens e sessões autenticadas;</li>
          <li><strong>Notificação de Acesso Indevido:</strong> qualquer suspeita de comprometimento de conta ou uso não autorizado deve ser comunicada imediatamente pelo e-mail{' '}
            <a href="mailto:henrique.souza.lima@outlook.com" className="text-[#00F5A0] underline underline-offset-4">
              henrique.souza.lima@outlook.com
            </a>.
          </li>
        </ul>
      </SectionCard>

      {/* 4. Integrações Google e Terceiros */}
      <SectionCard id="integracoes-google" title="4. Integrações com Contas Google (OAuth 2.0) e Serviços de Terceiros">
        <p>
          Determinadas funcionalidades e fluxos de automação operados pela Intelektus oferecem conexão opcional com serviços de terceiros, incluindo APIs do Google (como Google Sign-In, Google Calendar, Gmail, Google Drive, Google Sheets e Google Contacts) mediante autenticação via protocolo <strong>Google OAuth 2.0</strong>.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Autorização Voluntária e Escopo Mínimo:</strong> nenhuma integração com a sua Conta Google é ativada sem sua aprovação prévia e explícita na tela de consentimento oficial do Google;</li>
          <li><strong>Conformidade com os Termos do Google:</strong> ao conectar sua Conta Google, você reconhece que o tráfego e tratamento dos respectivos dados observam estes Termos, a{' '}
            <Link to="/privacidade" className="text-[#00F5A0] underline underline-offset-4">
              Política de Privacidade da Intelektus
            </Link>{' '}
            e a <em>Google API Services User Data Policy</em> (incluindo os requisitos de <em>Limited Use</em>);
          </li>
          <li><strong>Direito de Revogação Imediata:</strong> você pode desconectar o aplicativo a qualquer momento diretamente em{' '}
            <a
              href="https://myaccount.google.com/permissions"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#00F5A0] underline underline-offset-4"
            >
              https://myaccount.google.com/permissions
              <ExternalLink className="h-3 w-3" />
            </a>, interrompendo imediatamente qualquer sincronização futura;
          </li>
          <li><strong>Indisponibilidade de APIs Externas:</strong> a Intelektus não controla nem responde por alterações de política, limites de cota ou indisponibilidades temporárias promovidas por provedores terceiros (Google, Meta, operadoras ou provedores de nuvem).</li>
        </ul>
      </SectionCard>

      {/* 5. Propriedade Intelectual */}
      <SectionCard id="propriedade-intelectual" title="5. Propriedade Intelectual e Código Proprietário">
        <p>
          Todo o conteúdo exibido no site <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">www.intelektus.com.br</code> — incluindo marca, logotipo, layout, animações, modelos 3D, textos, ilustrações e código-fonte institucional — pertence exclusivamente à Intelektus ou a seus respectivos licenciantes, sendo protegido pela legislação brasileira e tratados internacionais de propriedade intelectual.
        </p>
        <p>
          <strong>Projetos Sob Medida Contratados:</strong> quando uma empresa contrata a Intelektus para o desenvolvimento de um sistema exclusivo sob medida, a titularidade, transferência de código-fonte, repositórios e licenciamento do software entregue passam a seguir os termos específicos da proposta comercial e do contrato de desenvolvimento firmado entre as partes.
        </p>
      </SectionCard>

      {/* 6. Uso Aceitável */}
      <SectionCard id="uso-aceitavel" title="6. Política de Uso Aceitável e Condutas Proibidas">
        <p>
          Ao acessar nossos sites, sistemas ou fluxos de automação, é expressamente vedado:
        </p>
        <ul className="space-y-2">
          {[
            'Utilizar automações, disparos de WhatsApp, e-mails ou webhooks conectados à plataforma para prática de spam, phishing, assédio ou envio de comunicações em massa não autorizadas pelos destinatários;',
            'Tratar dados de terceiros por meio dos sistemas desenvolvidos em desacordo com a LGPD (Lei nº 13.709/2018) ou sem base legal válida;',
            'Tentar contornar controles de autenticação, explorar vulnerabilidades, realizar engenharia reversa não autorizada, raspagem abusiva (scraping) ou ataques de negação de serviço (DDoS);',
            'Inserir código malicioso, vírus, scripts ofensivos ou conteúdo ilícito nos formulários ou ambientes conectados;',
            'Reproduzir, revender ou explorar comercialmente a marca, interface ou ativos do site da Intelektus sem autorização expressa por escrito.',
          ].map((rule) => (
            <li key={rule} className="flex items-start gap-2.5 text-zinc-300">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </SectionCard>

      {/* 7. IA e Automações */}
      <SectionCard id="ia-automacoes" title="7. Funcionalidades com Inteligência Artificial e Automações">
        <p>
          Aplicações e robôs desenvolvidos com apoio de Inteligência Artificial generativa ou fluxos automatizados funcionam com base em regras de negócio configuradas e modelos probabilísticos. Embora projetados com foco em precisão e segurança operacional:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Decisões críticas de natureza jurídica, médica, financeira, trabalhista ou regulatória não devem depender exclusivamente de respostas automatizadas sem revisão humana qualificada;</li>
          <li>A Intelektus não utiliza dados privados de Contas Google obtidos via OAuth para treinar modelos generalizados de IA/ML, conforme detalhado na{' '}
            <Link to="/privacidade#ia-privacidade" className="text-[#00F5A0] underline underline-offset-4">
              Seção 5 da Política de Privacidade
            </Link>.
          </li>
        </ul>
      </SectionCard>

      {/* 8. Comercial e SLA */}
      <SectionCard id="comercial" title="8. Simuladores, Propostas Comerciais e Contratação">
        <p>
          Estimativas de economia de horas, retorno sobre investimento (ROI) ou prazos exibidos em calculadoras e páginas de portfólio do site têm caráter meramente ilustrativo e consultivo, baseados em médias históricas de projetos anteriores.
        </p>
        <p>
          Condições comerciais vinculantes — como escopo funcional, prazos de entrega em sprints, valores de investimento, níveis de serviço (SLA) e suporte contínuo — são estabelecidas exclusivamente em proposta formal e contrato específico assinado entre a Intelektus e o cliente contratante.
        </p>
      </SectionCard>

      {/* 9. Privacidade */}
      <SectionCard id="privacidade-link" title="9. Privacidade e Proteção de Dados Pessoais">
        <p>
          O tratamento de dados pessoais realizado no âmbito do site e das aplicações conectadas é regido integralmente pela nossa{' '}
          <Link to="/privacidade" className="font-semibold text-[#00F5A0] underline underline-offset-4">
            Política de Privacidade (/privacidade)
          </Link>
          , que integra estes Termos para todos os fins legais e regulatórios.
        </p>
      </SectionCard>

      {/* 10. Garantias e Limitação de Responsabilidade */}
      <SectionCard id="responsabilidade" title="10. Disponibilidade, Garantias e Limitação de Responsabilidade">
        <p>
          A Intelektus emprega boas práticas de engenharia, monitoramento e redundância para manter o site institucional e os sistemas em nuvem disponíveis e seguros. Contudo, o site institucional é fornecido no estado em que se encontra (<em>&ldquo;as is&rdquo;</em>), podendo passar por janelas de manutenção preventiva ou sofrer interrupções decorrentes de falhas de infraestrutura de telecomunicações, provedores externos ou força maior.
        </p>
        <p>
          Nos limites permitidos pela legislação brasileira, a Intelektus não se responsabiliza por danos indiretos, lucros cessantes ou prejuízos causados por uso indevido das ferramentas pelo usuário, configurações incorretas realizadas de forma autônoma pelo administrador cliente ou comprometimento de credenciais por negligência na guarda de senhas pelo próprio titular.
        </p>
      </SectionCard>

      {/* 11. Suspensão e Alterações */}
      <SectionCard id="rescisao-alteracoes" title="11. Suspensão de Acesso, Encerramento e Alteração dos Termos">
        <p>
          Reservamo-nos o direito de suspender ou encerrar o acesso de usuários ou contas que violem estes Termos, utilizem APIs conectadas em desacordo com as regras de uso aceitável ou representem risco à segurança da plataforma e de terceiros.
        </p>
        <p>
          Estes Termos podem ser atualizados a qualquer tempo para refletir evoluções tecnológicas, novos módulos de software ou alterações legislativas. A data da última revisão estará sempre destacada no topo desta página, e o uso continuado após a publicação caracteriza ciência das condições atualizadas.
        </p>
      </SectionCard>

      {/* 12. Foro */}
      <SectionCard id="foro" title="12. Legislação Aplicável, Canal de Atendimento e Foro">
        <p>
          Estes Termos de Uso são interpretados e regidos pelas leis da República Federativa do Brasil. Eventuais dúvidas, solicitações contratuais ou comunicações oficiais devem ser encaminhadas para:
        </p>
        <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 space-y-1.5 text-sm text-zinc-200">
          <p className="flex items-center gap-2 font-semibold text-white">
            <CheckCircle2 className="h-4 w-4 text-[#00F5A0]" />
            Intelektus Soluções Tecnológicas
          </p>
          <p>
            <strong>E-mail:</strong>{' '}
            <a href="mailto:henrique.souza.lima@outlook.com" className="text-[#00F5A0] underline underline-offset-4">
              henrique.souza.lima@outlook.com
            </a>
          </p>
          <p><strong>WhatsApp Corporativo:</strong> +55 (71) 99908-8651</p>
          <p><strong>Cidade / UF:</strong> Salvador, Bahia — Brasil</p>
        </div>
        <p>
          Fica eleito o Foro da Comarca de Salvador, Estado da Bahia, com renúncia a qualquer outro, por mais privilegiado que seja, para resolver disputas oriundas destes Termos, salvo disposição legal imperativa em sentido diverso.
        </p>
      </SectionCard>
    </LegalLayout>
  );
};

export default Termos;
