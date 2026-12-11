import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, ExternalLink, Scale, ShieldCheck } from 'lucide-react';
import LegalLayout, { TocItem } from '@/components/LegalLayout';

const TOC: TocItem[] = [
  { id: 'aceitacao', label: '1. Aceitação e Partes' },
  { id: 'servicos', label: '2. Escopo do Site e App Intelektus' },
  { id: 'elegibilidade', label: '3. Elegibilidade e Credenciais' },
  { id: 'integracoes-google', label: '4. Integrações Google (Login, Sheets, Drive)' },
  { id: 'propriedade-intelectual', label: '5. Propriedade Intelectual' },
  { id: 'uso-aceitavel', label: '6. Uso Aceitável e Condutas Proibidas' },
  { id: 'ia-automacoes', label: '7. Recursos de IA e Automações' },
  { id: 'comercial', label: '8. Orçamentos, Contratos e SLA' },
  { id: 'privacidade-link', label: '9. Privacidade e Proteção de Dados' },
  { id: 'responsabilidade', label: '10. Garantias e Limitação de Responsabilidade' },
  { id: 'rescisao-alteracoes', label: '11. Suspensão, Encerramento e Atualizações' },
  { id: 'foro', label: '12. CNPJ, Contato Oficial e Foro' },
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
      badge="Termos de Uso · App Intelektus"
      title="Termos e Condições Gerais de Uso"
      subtitle="Estes Termos regulam o acesso ao site oficial e o uso do aplicativo Intelektus (66.546.569 HENRIQUE SOUZA LIMA, CNPJ 66.546.569/0001-65), incluindo suas funcionalidades conectadas via Google OAuth (Login de E-mail, Google Sheets e Google Drive)."
      version="Versão 2.1"
      updatedAt="11 de dezembro de 2026"
      toc={TOC}
    >
      {/* Resumo Visual */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#7048E8]/30 bg-[#7048E8]/[0.08] p-5">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#C4B5FD]">
            <Scale className="h-4 w-4 shrink-0" />
            <span>Transparência Contratual e CNPJ Verificado</span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
            Operado formalmente por <strong>66.546.569 HENRIQUE SOUZA LIMA</strong> (nome fantasia <strong>INTELEKTUS</strong>, CNPJ <strong>66.546.569/0001-65</strong>). Projetos sob medida contam com contrato específico de cessão ou licenciamento.
          </p>
        </div>

        <div className="rounded-2xl border border-[#00F5A0]/25 bg-[#00F5A0]/[0.05] p-5">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#00F5A0]">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>Conformidade com Privacidade e OAuth</span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
            O acesso às permissões de Login/E-mail, Google Sheets e Google Drive depende de consentimento explícito e segue nossa{' '}
            <Link to="/privacidade" className="underline underline-offset-4">
              Política de Privacidade
            </Link>.
          </p>
        </div>
      </div>

      {/* 1. Aceitação e Partes */}
      <SectionCard id="aceitacao" title="1. Aceitação e Identificação das Partes">
        <p>
          Estes Termos e Condições Gerais de Uso regem a relação entre você (&ldquo;Usuário&rdquo;) e a empresa{' '}
          <strong>66.546.569 HENRIQUE SOUZA LIMA</strong>, nome fantasia <strong>INTELEKTUS</strong>, inscrita no{' '}
          <strong>CNPJ nº 66.546.569/0001-65</strong>, sediada em Salvador, Bahia, Brasil, operadora do domínio{' '}
          <a href="https://www.intelektus.com.br" className="text-[#00F5A0] underline underline-offset-4">
            https://www.intelektus.com.br
          </a>{' '}
          e do aplicativo <strong>Intelektus</strong>.
        </p>
        <p>
          Ao navegar no site, solicitar diagnóstico comercial ou autenticar-se no aplicativo <strong>Intelektus</strong> conectando sua Conta Google, você concorda integralmente com estes Termos e com a nossa{' '}
          <Link to="/privacidade" className="text-[#00F5A0] underline underline-offset-4">
            Política de Privacidade
          </Link>. Caso não concorde, interrompa o uso do site e desconecte eventuais integrações.
        </p>
      </SectionCard>

      {/* 2. Escopo */}
      <SectionCard id="servicos" title="2. Escopo do Site e do Aplicativo Intelektus">
        <p>
          Estes Termos abrangem:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Portal Institucional e Diagnóstico:</strong> apresentação de serviços, casos de sucesso, simuladores informativos de retorno sobre investimento (ROI) e formulário de contato;</li>
          <li><strong>Aplicativo e Sistemas Intelektus:</strong> plataformas web, painéis gerenciais e módulos conectados que utilizam autenticação de usuário via <strong>Google Login (E-mail e Perfil)</strong>;</li>
          <li><strong>Integrações Google Workspace e Automações:</strong> sincronização, leitura e gravação autorizada de dados em planilhas do <strong>Google Sheets</strong> e gerenciamento autorizado de arquivos vinculados no <strong>Google Drive</strong>;</li>
          <li><strong>Serviços Sob Medida Contratados:</strong> sistemas web, aplicativos, pipelines n8n e agentes de IA desenvolvidos para clientes corporativos conforme proposta e contrato específicos.</li>
        </ul>
      </SectionCard>

      {/* 3. Elegibilidade e Credenciais */}
      <SectionCard id="elegibilidade" title="3. Elegibilidade, Cadastro e Segurança de Credenciais">
        <p>
          Os serviços destinam-se exclusivamente a maiores de 18 (dezoito) anos com plena capacidade civil ou representantes legais de pessoas jurídicas.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Veracidade Cadastral:</strong> o Usuário compromete-se a informar dados exatos e legítimos em formulários e cadastros;</li>
          <li><strong>Responsabilidade pela Conta:</strong> você é responsável por manter a confidencialidade dos dispositivos e sessões autenticadas com seu login Google ou senha administrativa;</li>
          <li><strong>Comunicação de Incidentes:</strong> qualquer suspeita de uso não autorizado deve ser reportada imediatamente para{' '}
            <a href="mailto:henrique.souza.lima@outlook.com" className="text-[#00F5A0] underline underline-offset-4">
              henrique.souza.lima@outlook.com
            </a>.
          </li>
        </ul>
      </SectionCard>

      {/* 4. Integrações Google */}
      <SectionCard id="integracoes-google" title="4. Integrações com Google OAuth (Login de E-mail, Google Sheets e Google Drive)">
        <p>
          O aplicativo <strong>Intelektus</strong> utiliza o protocolo padrão <strong>Google OAuth 2.0</strong> para autenticar usuários por meio do <strong>Login de e-mail Google</strong> e, mediante consentimento explícito na tela oficial do Google, integrar-se ao <strong>Google Sheets</strong> e ao <strong>Google Drive</strong>.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Permissão Voluntária e Granular:</strong> nenhum acesso às suas planilhas no Google Sheets ou arquivos no Google Drive é realizado sem autorização prévia e explícita do titular na tela de consentimento do Google;</li>
          <li><strong>Responsabilidade sobre Arquivos Autorizados:</strong> o Usuário declara possuir autorização legítima para ler, exportar ou gravar informações nas planilhas e pastas do Google Drive conectadas ao aplicativo;</li>
          <li><strong>Adesão à Política do Google:</strong> o tratamento de qualquer dado recebido das APIs do Google segue integralmente a <em>Google API Services User Data Policy</em> (incluindo os requisitos de <em>Limited Use</em>), detalhada na Seção 4 da nossa{' '}
            <Link to="/privacidade#google-api" className="text-[#00F5A0] underline underline-offset-4">
              Política de Privacidade
            </Link>;
          </li>
          <li><strong>Revogação a Qualquer Momento:</strong> você pode encerrar a conexão do aplicativo <strong>Intelektus</strong> instantaneamente em{' '}
            <a
              href="https://myaccount.google.com/permissions"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#00F5A0] underline underline-offset-4"
            >
              https://myaccount.google.com/permissions
              <ExternalLink className="h-3 w-3" />
            </a>;
          </li>
          <li><strong>Limites de Serviços Terceiros:</strong> a Intelektus não se responsabiliza por interrupções, limites de cota ou alterações unilaterais aplicadas pelo Google ou por provedores externos de nuvem.</li>
        </ul>
      </SectionCard>

      {/* 5. Propriedade Intelectual */}
      <SectionCard id="propriedade-intelectual" title="5. Propriedade Intelectual e Código Proprietário">
        <p>
          A marca <strong>Intelektus</strong>, logotipo, identidade visual, código-fonte institucional, componentes, textos e materiais gráficos do site pertencem à <strong>66.546.569 HENRIQUE SOUZA LIMA</strong> ou a seus licenciantes.
        </p>
        <p>
          <strong>Sistemas Desenvolvidos Sob Medida:</strong> para projetos contratados especificamente por empresas clientes, as regras de titularidade, entrega de repositórios e cessão ou licenciamento do código-fonte são regidas pelo respectivo contrato comercial firmado entre as partes. Todos os arquivos, planilhas e documentos mantidos pelo Usuário no seu próprio Google Drive ou Google Sheets permanecem de titularidade exclusiva do Usuário ou de sua empresa.
        </p>
      </SectionCard>

      {/* 6. Uso Aceitável */}
      <SectionCard id="uso-aceitavel" title="6. Política de Uso Aceitável e Condutas Proibidas">
        <p>
          Ao utilizar o site ou o aplicativo <strong>Intelektus</strong>, é estritamente proibido:
        </p>
        <ul className="space-y-2">
          {[
            'Utilizar as integrações com Google Sheets, Google Drive, formulários ou automações para fins ilícitos, fraudes, phishing, envio de spam ou violação de direitos de terceiros;',
            'Inserir ou sincronizar dados pessoais de terceiros em desacordo com a LGPD (Lei nº 13.709/2018) ou sem base legal válida;',
            'Tentar contornar controles de autenticação OAuth, realizar engenharia reversa abusiva, scraping automatizado excessivo ou ataques de negação de serviço (DDoS);',
            'Carregar códigos maliciosos, scripts ofensivos ou conteúdo violador de propriedade intelectual em ambientes gerenciados pela Intelektus;',
            'Reproduzir, clonar ou comercializar a marca e a interface institucional da Intelektus sem autorização prévia por escrito.',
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
          Módulos automatizados e assistentes apoiados por Inteligência Artificial executam regras operacionais configuradas pelo cliente e utilizam modelos probabilísticos. Decisões críticas de ordem jurídica, contábil, médica ou financeira exigem validação humana antes da execução definitiva.
        </p>
        <p>
          Conforme assegurado na{' '}
          <Link to="/privacidade#ia-privacidade" className="text-[#00F5A0] underline underline-offset-4">
            Seção 5 da Política de Privacidade
          </Link>, nenhum dado proveniente de Login Google, Google Sheets ou Google Drive é utilizado para treinar modelos generalizados de IA/ML.
        </p>
      </SectionCard>

      {/* 8. Comercial e SLA */}
      <SectionCard id="comercial" title="8. Simuladores, Orçamentos e Contratação">
        <p>
          Estimativas de retorno financeiro (ROI) e economia operacional exibidas no site têm finalidade informativa. Obrigações vinculantes de desenvolvimento, cronogramas, valores, suporte e SLA decorrem exclusivamente de proposta e contrato comercial formalmente aceitos entre a <strong>66.546.569 HENRIQUE SOUZA LIMA (INTELEKTUS)</strong> e o contratante.
        </p>
      </SectionCard>

      {/* 9. Privacidade */}
      <SectionCard id="privacidade-link" title="9. Privacidade e Proteção de Dados Pessoais">
        <p>
          O tratamento de dados pessoais no site e no aplicativo <strong>Intelektus</strong> obedece à{' '}
          <Link to="/privacidade" className="font-semibold text-[#00F5A0] underline underline-offset-4">
            Política de Privacidade (/privacidade)
          </Link>
          , que integra estes Termos para todos os fins legais e regulatórios.
        </p>
      </SectionCard>

      {/* 10. Garantias e Limitação de Responsabilidade */}
      <SectionCard id="responsabilidade" title="10. Disponibilidade, Garantias e Limitação de Responsabilidade">
        <p>
          Adotamos boas práticas de engenharia, HTTPS e backups gerenciados para manter a disponibilidade e segurança das aplicações. Ainda assim, o site institucional é disponibilizado conforme seu estado atual (<em>&ldquo;as is&rdquo;</em>), sujeito a manutenções programadas ou indisponibilidades externas de operadoras, servidores em nuvem ou APIs terceiras.
        </p>
        <p>
          Nos limites da legislação brasileira aplicável, a Intelektus não responde por danos indiretos, lucros cessantes ou falhas decorrentes de configurações incorretas efetuadas pelo próprio Usuário, exclusão acidental de arquivos no Google Drive/Sheets realizada pelo fluxo configurado pelo titular ou descumprimento destes Termos.
        </p>
      </SectionCard>

      {/* 11. Suspensão e Atualizações */}
      <SectionCard id="rescisao-alteracoes" title="11. Suspensão, Encerramento e Atualizações destes Termos">
        <p>
          Podemos suspender ou encerrar o acesso de usuários que violem estes Termos, comprometam a segurança da plataforma ou abusem de integrações conectadas. Você pode encerrar seu vínculo a qualquer momento desconectando sua Conta Google e solicitando exclusão de conta para{' '}
          <a href="mailto:henrique.souza.lima@outlook.com" className="text-[#00F5A0] underline underline-offset-4">
            henrique.souza.lima@outlook.com
          </a>.
        </p>
        <p>
          Estes Termos podem ser atualizados periodicamente, indicando sempre a versão e a data de atualização no topo da página.
        </p>
      </SectionCard>

      {/* 12. Foro */}
      <SectionCard id="foro" title="12. Dados Empresariais, Contato Oficial e Foro">
        <p>
          Estes Termos são regidos pelas leis da República Federativa do Brasil. Canais oficiais de contato e confirmação cadastral:
        </p>
        <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 space-y-1.5 text-sm text-zinc-200">
          <p className="flex items-center gap-2 font-semibold text-white">
            <CheckCircle2 className="h-4 w-4 text-[#00F5A0]" />
            66.546.569 HENRIQUE SOUZA LIMA (Nome Fantasia: INTELEKTUS)
          </p>
          <p><strong>CNPJ:</strong> 66.546.569/0001-65</p>
          <p><strong>Aplicativo:</strong> Intelektus (https://www.intelektus.com.br)</p>
          <p>
            <strong>E-mail Oficial:</strong>{' '}
            <a href="mailto:henrique.souza.lima@outlook.com" className="text-[#00F5A0] underline underline-offset-4">
              henrique.souza.lima@outlook.com
            </a>
          </p>
          <p><strong>WhatsApp Corporativo:</strong> +55 (71) 99908-8651</p>
          <p><strong>Sede:</strong> Salvador, Bahia — Brasil</p>
        </div>
        <p>
          Fica eleito o Foro da Comarca de Salvador, Estado da Bahia, com exclusão de qualquer outro, por mais privilegiado que seja, para dirimir litígios decorrentes destes Termos, ressalvadas as competências legais imperativas.
        </p>
      </SectionCard>
    </LegalLayout>
  );
};

export default Termos;
