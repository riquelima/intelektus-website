import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ExternalLink, Lock, Mail, ShieldAlert, Trash2 } from 'lucide-react';
import LegalLayout, { TocItem } from '@/components/LegalLayout';

const TOC: TocItem[] = [
  { id: 'escopo', label: '1. Controladora e Escopo' },
  { id: 'coleta', label: '2. Dados Coletados e Fontes' },
  { id: 'finalidades', label: '3. Finalidades e Bases Legais (LGPD)' },
  { id: 'google-api', label: '4. APIs do Google e Uso Limitado (OAuth)' },
  { id: 'ia-privacidade', label: '5. Inteligência Artificial e Automações' },
  { id: 'cookies', label: '6. Cookies e Armazenamento Local' },
  { id: 'compartilhamento', label: '7. Compartilhamento e Subprocessadores' },
  { id: 'seguranca', label: '8. Segurança da Informação' },
  { id: 'retencao-exclusao', label: '9. Retenção, Revogação e Exclusão' },
  { id: 'direitos-lgpd', label: '10. Direitos do Titular (Art. 18 LGPD)' },
  { id: 'menores', label: '11. Proteção de Menores' },
  { id: 'dpo-alteracoes', label: '12. Contato do DPO e Vigência' },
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

const Privacidade: React.FC = () => {
  return (
    <LegalLayout
      activePage="privacidade"
      badge="Política de Privacidade · LGPD & Google OAuth"
      title="Política de Privacidade e Proteção de Dados"
      subtitle="Este documento detalha de forma transparente como a Intelektus coleta, utiliza, armazena, protege e exclui dados pessoais e dados acessados por meio de APIs do Google, de formulários da web, de aplicações sob medida e de fluxos automatizados."
      version="Versão 2.0"
      updatedAt="11 de dezembro de 2026"
      toc={TOC}
    >
      {/* Resumo de Compromissos Críticos */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#00F5A0]/25 bg-[#00F5A0]/[0.05] p-5">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#00F5A0]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Adesão ao Google Limited Use</span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
            Dados obtidos de Contas Google via OAuth 2.0 são usados exclusivamente para operar os recursos autorizados pelo usuário, aderindo integralmente à <strong>Google API Services User Data Policy (Limited Use)</strong>.
          </p>
        </div>

        <div className="rounded-2xl border border-[#7048E8]/30 bg-[#7048E8]/[0.08] p-5">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#C4B5FD]">
            <Lock className="h-4 w-4 shrink-0" />
            <span>Zero Venda e Zero Treino de IA Pública</span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
            Nunca vendemos dados pessoais ou dados do Google, nunca os utilizamos para publicidade e <strong>jamais os utilizamos para treinar modelos generalizados de Inteligência Artificial ou Machine Learning</strong>.
          </p>
        </div>
      </div>

      {/* 1. Controladora e Escopo */}
      <SectionCard id="escopo" title="1. Identificação da Controladora e Escopo de Aplicação">
        <p>
          A presente Política de Privacidade aplica-se aos serviços digitais mantidos pela <strong>Intelektus</strong> (<em>Intelektus — Sistemas, Automações e IA para Empresas</em>), sediada em Salvador, Bahia, Brasil, operada por meio do domínio oficial{' '}
          <a href="https://www.intelektus.com.br" className="text-[#00F5A0] underline underline-offset-4">
            https://www.intelektus.com.br
          </a>.
        </p>
        <p>
          Esta política abrange:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-zinc-300">
          <li>O site institucional da Intelektus, suas páginas informativas, simuladores interativos e formulários de solicitação de orçamento ou diagnóstico;</li>
          <li>Sistemas web proprietários, painéis administrativos, aplicações SaaS e aplicativos móveis desenvolvidos, hospedados ou operados pela Intelektus;</li>
          <li>Workflows de automação corporativa (incluindo integrações n8n, webhooks e APIs de mensageria oficial) e agentes de atendimento automatizados;</li>
          <li>Aplicações, conectores e integrações OAuth 2.0 registrados junto ao <strong>Google Cloud Console</strong> que exibem esta URL (<code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#00F5A0]">https://www.intelektus.com.br/privacidade</code>) em sua tela de consentimento e branding.</li>
        </ul>
        <p>
          O tratamento de dados segue integralmente a <strong>Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018)</strong>, o <strong>Marco Civil da Internet (Lei nº 12.965/2014)</strong> e a política <strong>Google API Services User Data Policy</strong>. Ao utilizar nossas plataformas ou autorizar conexões OAuth, você declara ciência dos termos aqui descritos. Consulte também nossos{' '}
          <Link to="/termos" className="text-[#00F5A0] underline underline-offset-4">
            Termos de Uso
          </Link>.
        </p>
      </SectionCard>

      {/* 2. Dados Coletados */}
      <SectionCard id="coleta" title="2. Quais Dados Coletamos e Como São Obtidos">
        <p>
          Coletamos apenas os dados estritamente necessários à prestação do serviço solicitado, agrupados nas seguintes categorias:
        </p>

        <h3 className="pt-2 text-base font-semibold text-white">2.1 Dados fornecidos diretamente por você</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Identificação e Contato Comercial:</strong> nome completo, e-mail corporativo, número de telefone ou WhatsApp com DDD, cargo, nome da empresa e segmento de atuação informados nos formulários de contato e diagnóstico;</li>
          <li><strong>Escopo e Demanda de Projeto:</strong> descrições operacionais, requisitos técnicos, fluxos informados em reuniões ou simuladores de viabilidade;</li>
          <li><strong>Comunicações Diretas:</strong> histórico de mensagens enviadas voluntariamente por e-mail (<code className="text-xs text-zinc-200">henrique.souza.lima@outlook.com</code>) ou WhatsApp oficial (<code className="text-xs text-zinc-200">+55 (71) 99908-8651</code>).</li>
        </ul>

        <h3 className="pt-2 text-base font-semibold text-white">2.2 Dados de autenticação e conta administrativa</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Credenciais de Acesso:</strong> e-mail cadastrado, senha armazenada exclusivamente em formato hash criptográfico (Supabase Auth) e tokens de sessão JWT;</li>
          <li><strong>Metadados de Permissão:</strong> identificador único de usuário (UUID), papel de acesso (RBAC), data/hora do último login e logs de auditoria administrativa.</li>
        </ul>

        <h3 className="pt-2 text-base font-semibold text-white">2.3 Dados coletados automaticamente durante a navegação</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Registros de Acesso e Rede:</strong> endereço IP, data e hora de acesso em UTC, fuso horário, páginas acessadas e URL de origem (referrer), conforme exigência do Art. 15 da Lei nº 12.965/2014;</li>
          <li><strong>Dados Técnicos de Dispositivo:</strong> tipo e versão de navegador, sistema operacional, resolução de tela (para adaptação responsiva) e registros anônimos de falha técnica (error logs).</li>
        </ul>

        <h3 className="pt-2 text-base font-semibold text-white">2.4 Dados obtidos por meio de Contas Google (Google OAuth 2.0)</h3>
        <p>
          Quando o usuário opta por conectar sua Conta Google a uma funcionalidade ou automação operada pela Intelektus, coletamos unicamente os atributos autorizados de forma explícita na tela de consentimento do Google, detalhados na Seção 4 abaixo. Não coletamos senhas da sua Conta Google em nenhuma hipótese: toda autenticação ocorre via protocolo padrão OAuth 2.0 com tokens revogáveis.
        </p>

        <h3 className="pt-2 text-base font-semibold text-white">2.5 Dados operacionais em fluxos corporativos contratados</h3>
        <p>
          Nos sistemas sob medida e automações contratadas por clientes empresariais (como agendamentos, CRM, planilhas e notificações via WhatsApp), a empresa cliente atua como Controladora dos dados de seus respectivos usuários finais e a Intelektus atua como Operadora técnica de infraestrutura ou desenvolvedora sob cláusulas de sigilo contratual.
        </p>
      </SectionCard>

      {/* 3. Finalidades e Bases Legais */}
      <SectionCard id="finalidades" title="3. Finalidades do Tratamento e Bases Legais (Art. 7º da LGPD)">
        <p>
          Todo tratamento realizado pela Intelektus possui finalidade legítima, explícita e amparada em uma das hipóteses legais previstas na LGPD:
        </p>

        <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-white/[0.04] font-mono text-[11px] uppercase tracking-wider text-[#00F5A0]">
              <tr>
                <th className="border-b border-white/[0.08] px-4 py-3">Categoria de Dados</th>
                <th className="border-b border-white/[0.08] px-4 py-3">Finalidade Específica</th>
                <th className="border-b border-white/[0.08] px-4 py-3">Base Legal (LGPD)</th>
                <th className="border-b border-white/[0.08] px-4 py-3">Retenção Máxima</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              <tr>
                <td className="px-4 py-3 font-medium text-white">Contato & Diagnóstico Comercial</td>
                <td className="px-4 py-3">Responder solicitações de orçamento, agendar reuniões de arquitetura técnica e elaborar propostas comerciais.</td>
                <td className="px-4 py-3">Procedimentos preliminares a contrato e consentimento (Art. 7º, I e V).</td>
                <td className="px-4 py-3">Enquanto durar a negociação ou até pedido de exclusão.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-white">Autenticação & Sessão (App / Painel)</td>
                <td className="px-4 py-3">Identificar usuários autorizados, manter sessões ativas e controlar permissões de acesso (RBAC).</td>
                <td className="px-4 py-3">Execução de contrato e proteção ao acesso (Art. 7º, V e IX).</td>
                <td className="px-4 py-3">Enquanto a conta estiver ativa.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-white">Tokens e Dados Google OAuth 2.0</td>
                <td className="px-4 py-3">Executar exatamente os recursos solicitados pelo usuário (login, agenda, envio de e-mail autorizado ou sincronização de documentos/planilhas).</td>
                <td className="px-4 py-3">Consentimento expresso e granular via tela OAuth Google (Art. 7º, I e V).</td>
                <td className="px-4 py-3">Tokens removidos imediatamente após desconexão; cache em até 30 dias.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-white">Logs de Acesso, IP e Segurança</td>
                <td className="px-4 py-3">Prevenir acessos não autorizados, mitigar ataques DDoS/abuso e cumprir obrigações legais.</td>
                <td className="px-4 py-3">Cumprimento de obrigação legal (Art. 7º, II) e Marco Civil (Art. 15).</td>
                <td className="px-4 py-3">6 meses (mínimo legal), estendido apenas por ordem judicial.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-white">Registros Fiscais e Contratuais</td>
                <td className="px-4 py-3">Emissão de notas fiscais, gestão financeira, cobrança e defesa regular de direitos.</td>
                <td className="px-4 py-3">Obrigação legal/fiscal e execução contratual (Art. 7º, II, V e VI).</td>
                <td className="px-4 py-3">5 anos após o encerramento fiscal/contratual.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* 4. Uso de Dados de APIs do Google e Limited Use */}
      <SectionCard id="google-api" title="4. Uso de Dados de APIs do Google, Escopos OAuth e Limited Use">
        <div className="rounded-xl border border-[#00F5A0]/35 bg-[#00F5A0]/[0.07] p-5 text-zinc-200">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#00F5A0]">
            Declaração Obrigatória — Google API Services User Data Policy
          </p>
          <p className="text-sm leading-relaxed">
            O uso e a transferência pela <strong>Intelektus</strong>, para qualquer outro aplicativo, de informações recebidas de Contas do Google (<em>Google Accounts</em>) aderirão integralmente à{' '}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#00F5A0] underline underline-offset-4"
            >
              Google API Services User Data Policy
            </a>
            , incluindo todos os requisitos de <strong>Limited Use (Uso Limitado)</strong>.
          </p>
        </div>

        <h3 className="pt-2 text-base font-semibold text-white">4.1 Escopos e permissões que o aplicativo pode solicitar</h3>
        <p>
          Adotamos o princípio do privilégio mínimo: solicitamos apenas as permissões estritamente necessárias à funcionalidade ativada por você. Dependendo da integração ou módulo que você habilitar voluntariamente na tela de consentimento OAuth do Google, o aplicativo poderá acessar:
        </p>

        <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-white/[0.04] font-mono text-[11px] uppercase tracking-wider text-[#C4B5FD]">
              <tr>
                <th className="border-b border-white/[0.08] px-4 py-3">Serviço / Escopo Google</th>
                <th className="border-b border-white/[0.08] px-4 py-3">Dados Acessados</th>
                <th className="border-b border-white/[0.08] px-4 py-3">Uso Exclusivo no App (User-Facing)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-white">
                  Google Sign-In / Perfil<br />
                  <span className="text-zinc-400">openid, userinfo.email, userinfo.profile</span>
                </td>
                <td className="px-4 py-3">Nome de exibição, endereço de e-mail verificado, identificador Google (sub) e URL da foto de perfil.</td>
                <td className="px-4 py-3">Autenticar seu acesso com segurança (SSO), criar ou vincular sua conta na plataforma e exibir sua identidade no painel.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-white">
                  Google Calendar<br />
                  <span className="text-zinc-400">calendar.readonly, calendar.events, calendar</span>
                </td>
                <td className="px-4 py-3">Listagem de calendários autorizados, horários livres/ocupados, título, horário, participantes e links de reunião de eventos.</td>
                <td className="px-4 py-3">Verificar disponibilidade de agenda, criar, reagendar ou cancelar compromissos solicitados por você ou por seu sistema de agendamento conectado.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-white">
                  Gmail<br />
                  <span className="text-zinc-400">gmail.send, gmail.compose, gmail.readonly, gmail.modify</span>
                </td>
                <td className="px-4 py-3">Metadados e conteúdo de mensagens filtradas por regras/gatilhos configurados pelo usuário e rascunhos/envios disparados na plataforma.</td>
                <td className="px-4 py-3">Enviar notificações operacionais, confirmações e respostas sob comando do usuário ou automatizar triagens configuradas explicitamente em seu workflow.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-white">
                  Google Drive, Sheets & Docs<br />
                  <span className="text-zinc-400">drive.file, drive.readonly, spreadsheets, documents</span>
                </td>
                <td className="px-4 py-3">Arquivos criados pelo aplicativo ou selecionados pelo usuário, além de células e documentos específicos vinculados ao fluxo autorizado.</td>
                <td className="px-4 py-3">Exportar relatórios, registrar dados operacionais em planilhas designadas pelo cliente e ler documentos de referência configurados no projeto.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-white">
                  Google Contacts<br />
                  <span className="text-zinc-400">contacts.readonly, contacts</span>
                </td>
                <td className="px-4 py-3">Nomes, telefones e e-mails da agenda de contatos quando o recurso de sincronização CRM estiver ativo pelo usuário.</td>
                <td className="px-4 py-3">Sincronizar fichas de clientes no CRM proprietário e evitar duplicidade de cadastros em fluxos de atendimento autorizados.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="pt-2 text-base font-semibold text-white">4.2 Restrições absolutas do regime de Uso Limitado (Limited Use)</h3>
        <p>
          Em estrita observância à política do Google para dados de usuários:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Uso restrito à funcionalidade do usuário:</strong> O uso dos dados recebidos das APIs do Google limita-se exclusivamente a fornecer ou aprimorar os recursos voltados ao usuário visíveis na interface e nas automações configuradas por você.
          </li>
          <li>
            <strong>Proibição total de uso para publicidade:</strong> Nenhum dado obtido de APIs do Google é utilizado para exibir anúncios, construir perfis comportamentais, realizar <em>retargeting</em> ou ser repassado a corretores de dados e plataformas de mídia.
          </li>
          <li>
            <strong>Proibição de transferência a terceiros:</strong> Não transferimos dados do Google a terceiros, exceto (i) quando estritamente necessário para fornecer o recurso solicitado pelo usuário (como infraestrutura em nuvem criptografada sob sigilo contratual equivalente), (ii) para fins de segurança cibernética ou investigação de fraude, (iii) por obrigação legal/judicial, ou (iv) no âmbito de eventual reorganização societária mediante notificação prévia e manutenção das garantias desta Política.
          </li>
          <li>
            <strong>Proibição de leitura humana:</strong> Nenhuma pessoa física (funcionário, prestador ou parceiro da Intelektus) acessa ou lê dados privados de Contas Google, salvo se você conceder <strong>consentimento afirmativo e explícito</strong> para análise de um erro específico no suporte técnico, ou em caso de incidente crítico de segurança, exigência legal ou operação estritamente sobre dados agregados e irreversivelmente anonimizados.
          </li>
        </ul>
      </SectionCard>

      {/* 5. Inteligência Artificial e Automações */}
      <SectionCard id="ia-privacidade" title="5. Uso de Inteligência Artificial, RAG e Proibição de Treinamento">
        <div className="rounded-xl border border-amber-400/30 bg-amber-400/[0.06] p-4">
          <div className="mb-1.5 flex items-center gap-2 font-semibold text-amber-300">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>Compromisso Explícito sobre Dados Google e Modelos de IA / ML</span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
            A Intelektus declara expressamente que <strong>não utiliza dados de usuários obtidos por meio das APIs do Google Workspace ou do Google OAuth para treinar, retreinar, ajustar (<em>fine-tuning</em>) ou aprimorar modelos generalizados ou não personalizados de Inteligência Artificial (IA) ou Machine Learning (ML)</strong>.
          </p>
        </div>

        <p>
          Quando um cliente utiliza módulos opcionais de assistência inteligente ou automação (como classificação de solicitações, resumos operacionais ou fluxos com modelos de linguagem via API empresarial):
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Isolamento por Locatário (Single-Tenant / RLS):</strong> Bases de conhecimento, documentos e históricos de contexto permanecem isolados por empresa cliente, sem cruzamento entre organizações distintas;</li>
          <li><strong>Cláusula de Zero Treinamento em APIs Corporativas:</strong> Utilizamos endpoints empresariais de processamento (APIs comerciais sem retenção para treinamento), garantindo que prompts e saídas não alimentem modelos públicos;</li>
          <li><strong>Processamento Transitório:</strong> Quando o contexto envolve uma informação originada de API autorizada do Google (por exemplo, redigir resposta de um agendamento ou resumir evento do usuário), o dado trafega criptografado apenas durante a execução da requisição solicitada pelo próprio usuário.</li>
        </ul>
      </SectionCard>

      {/* 6. Cookies */}
      <SectionCard id="cookies" title="6. Cookies, Armazenamento Local e Tecnologias Semelhantes">
        <p>
          O site e as aplicações web da Intelektus utilizam cookies e armazenamento local do navegador (<code>localStorage</code> / <code>sessionStorage</code>) nas seguintes categorias:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Cookies e Tokens Estritamente Necessários:</strong> Indispensáveis para autenticação segura no painel administrativo (Supabase Auth), preservação da sessão, proteção contra requisições forjadas (CSRF) e balanceamento de rede CDN;</li>
          <li><strong>Preferências de Interface:</strong> Armazenamento local de estado de navegação, layout e preferências visuais do usuário dentro da aplicação;</li>
          <li><strong>Ausência de Cookies de Rastreamento Publicitário Invasivo:</strong> Não vendemos inventário publicitário nem injetamos redes de anúncios de terceiros em nossos painéis ou páginas operacionais.</li>
        </ul>
        <p>
          Você pode bloquear, limpar ou gerenciar cookies diretamente nas configurações do seu navegador. A desativação de cookies estritamente necessários poderá impedir o funcionamento de áreas autenticadas.
        </p>
      </SectionCard>

      {/* 7. Compartilhamento e Subprocessadores */}
      <SectionCard id="compartilhamento" title="7. Compartilhamento de Dados, Subprocessadores e Transferência Internacional">
        <p>
          A Intelektus não vende, não aluga e não comercializa bases de dados de clientes ou usuários. O compartilhamento ocorre unicamente nas hipóteses estritamente necessárias à operação técnica e jurídica do serviço:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Infraestrutura de Hospedagem e Edge CDN:</strong> Vercel Inc. (entrega segura HTTPS, proteção perimetral e roteamento web);</li>
          <li><strong>Banco de Dados e Autenticação:</strong> Supabase Inc. / infraestrutura PostgreSQL gerenciada em nuvem com criptografia em repouso e controle de acesso por linha (RLS);</li>
          <li><strong>Orquestração de Fluxos e Backends:</strong> Servidores em nuvem dedicados (containers isolados com n8n, Node.js ou Python) exclusivamente para clientes com automações contratadas;</li>
          <li><strong>Provedores de APIs Autorizadas pelo Usuário:</strong> Google LLC (exclusivamente nos escopos OAuth consentidos pelo titular) e Meta Platforms (quando o cliente utiliza integração oficial com WhatsApp Business Cloud API);</li>
          <li><strong>Autoridades Competentes:</strong> Mediante requisição judicial, ordem administrativa vinculante ou obrigação legal expressa.</li>
        </ul>
        <p>
          Alguns provedores de nuvem e APIs acima operam data centers nos Estados Unidos ou na União Europeia. Toda transferência internacional observa o Art. 33 da LGPD, com adoção de cláusulas contratuais padrão, criptografia robusta e aderência a padrões internacionais de proteção de dados.
        </p>
      </SectionCard>

      {/* 8. Segurança */}
      <SectionCard id="seguranca" title="8. Medidas Técnicas e Organizacionais de Segurança">
        <p>
          Aplicamos camadas de proteção compatíveis com o estado da técnica para proteger os dados contra acesso não autorizado, perda, alteração ou divulgação indevida:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Criptografia em Trânsito:</strong> Todo tráfego ocorre exclusivamente sobre HTTPS (TLS 1.2 / 1.3) com cabeçalho HSTS ativo;</li>
          <li><strong>Criptografia em Repouso:</strong> Bancos de dados, backups e credenciais/tokens OAuth protegidos com criptografia em repouso (padrão AES-256) e variáveis de ambiente isoladas;</li>
          <li><strong>Controle de Acesso e Isolamento (RLS & RBAC):</strong> Políticas de segurança em nível de linha no PostgreSQL impedem acesso transversal entre usuários ou contas;</li>
          <li><strong>Privilégio Mínimo e Auditoria:</strong> Chaves administrativas restritas, rotação periódica de credenciais e monitoramento de erros e anomalias de tráfego;</li>
          <li><strong>Resposta a Incidentes:</strong> Em caso de incidente de segurança relevante que possa acarretar risco ou dano aos titulares, adotaremos contenção imediata e notificaremos a Autoridade Nacional de Proteção de Dados (ANPD) e os titulares afetados em prazo razoável, conforme Art. 48 da LGPD.</li>
        </ul>
      </SectionCard>

      {/* 9. Retenção, Revogação e Exclusão */}
      <SectionCard id="retencao-exclusao" title="9. Retenção, Revogação de Acesso Google e Exclusão de Dados">
        <p>
          Mantemos seus dados somente pelo período necessário para cumprir as finalidades informadas ou obrigações legais aplicáveis. Após o término da finalidade ou solicitação válida de exclusão, os dados são eliminados de forma segura ou irreversivelmente anonimizados.
        </p>

        <div className="rounded-xl border border-white/[0.1] bg-white/[0.03] p-5 space-y-3">
          <div className="flex items-center gap-2 font-semibold text-white">
            <Trash2 className="h-4 w-4 text-[#00F5A0]" />
            <span>Como revogar imediatamente o acesso da sua Conta Google (Google OAuth)</span>
          </div>
          <ol className="list-decimal space-y-1.5 pl-5 text-zinc-300">
            <li>
              Acesse a página oficial de permissões da sua Conta Google em:{' '}
              <a
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#00F5A0] underline underline-offset-4"
              >
                https://myaccount.google.com/permissions
                <ExternalLink className="h-3 w-3" />
              </a>
            </li>
            <li>Localize o aplicativo conectado da <strong>Intelektus</strong> na lista de apps e serviços de terceiros;</li>
            <li>Clique em <strong>&ldquo;Remover acesso&rdquo;</strong> ou <strong>&ldquo;Excluir todas as conexões&rdquo;</strong>;</li>
            <li>Com a revogação, todos os tokens OAuth vinculados à sua conta tornam-se imediatamente inválidos e nenhuma nova leitura ou gravação na sua Conta Google será realizada.</li>
          </ol>
        </div>

        <div className="rounded-xl border border-white/[0.1] bg-white/[0.03] p-5 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-white">
            <Mail className="h-4 w-4 text-[#C4B5FD]" />
            <span>Como solicitar a exclusão completa da conta e de dados armazenados</span>
          </div>
          <p>
            Envie um e-mail para{' '}
            <a href="mailto:henrique.souza.lima@outlook.com?subject=Exclus%C3%A3o%20de%20Dados%20-%20Privacidade" className="font-semibold text-[#00F5A0] underline underline-offset-4">
              henrique.souza.lima@outlook.com
            </a>{' '}
            com o assunto <em>&ldquo;Exclusão de Dados — Privacidade&rdquo;</em> informando o e-mail ou telefone cadastrado. Confirmaremos o recebimento em até 48 horas úteis e concluiremos a eliminação definitiva dos dados pessoais e eventuais caches em até <strong>15 dias corridos</strong> (salvo registros de guarda legal obrigatória, como logs de acesso por 6 meses e documentos fiscais).
          </p>
        </div>
      </SectionCard>

      {/* 10. Direitos LGPD */}
      <SectionCard id="direitos-lgpd" title="10. Direitos do Titular de Dados (Art. 18 da LGPD)">
        <p>
          Nos termos do Art. 18 da Lei nº 13.709/2018, você pode exercer a qualquer momento, de forma gratuita e facilitada, os seguintes direitos perante a Intelektus:
        </p>
        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {[
            'Confirmação da existência de tratamento dos seus dados;',
            'Acesso integral aos dados pessoais mantidos pela Intelektus;',
            'Correção de dados incompletos, inexatos ou desatualizados;',
            'Anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos;',
            'Portabilidade dos dados a outro fornecedor de serviço ou produto;',
            'Eliminação dos dados pessoais tratados com base no consentimento;',
            'Informação sobre entidades públicas e privadas com as quais houve compartilhamento;',
            'Informação sobre a possibilidade de não fornecer consentimento e suas consequências;',
            'Revogação do consentimento a qualquer momento mediante manifestação expressa;',
            'Direito de peticionar à ANPD em caso de não atendimento.',
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-xs sm:text-sm"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00F5A0]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </SectionCard>

      {/* 11. Menores */}
      <SectionCard id="menores" title="11. Dados de Crianças e Adolescentes">
        <p>
          As plataformas, serviços corporativos e integrações OAuth da Intelektus destinam-se exclusivamente a maiores de 18 (dezoito) anos e representantes legais de empresas. Não coletamos nem tratamos intencionalmente dados pessoais de crianças ou adolescentes. Caso identifiquemos o envio inadvertido de informações de menores sem consentimento legal exigível, procederemos à exclusão imediata dos registros.
        </p>
      </SectionCard>

      {/* 12. DPO e Alterações */}
      <SectionCard id="dpo-alteracoes" title="12. Encarregado pelo Tratamento de Dados (DPO), Alterações e Foro">
        <p>
          Para dúvidas sobre esta Política de Privacidade, exercício de direitos da LGPD, denúncias de segurança ou verificações de conformidade de aplicativos Google, entre em contato diretamente com nosso Encarregado pelo Tratamento de Dados (DPO):
        </p>
        <address className="not-italic rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 space-y-1.5 text-sm text-zinc-200">
          <p><strong>Responsável / Encarregado (DPO):</strong> Henrique Souza Lima — Intelektus</p>
          <p>
            <strong>E-mail oficial:</strong>{' '}
            <a href="mailto:henrique.souza.lima@outlook.com" className="text-[#00F5A0] underline underline-offset-4">
              henrique.souza.lima@outlook.com
            </a>
          </p>
          <p><strong>Telefone / WhatsApp:</strong> +55 (71) 99908-8651</p>
          <p><strong>Localidade:</strong> Salvador, Bahia — República Federativa do Brasil</p>
          <p>
            <strong>Website:</strong>{' '}
            <a href="https://www.intelektus.com.br" className="text-[#00F5A0] underline underline-offset-4">
              https://www.intelektus.com.br
            </a>
          </p>
        </address>
        <p>
          Esta Política poderá ser atualizada periodicamente para refletir melhorias técnicas, novos requisitos regulatórios ou atualizações nos aplicativos conectados. Caso haja alteração material que modifique a forma de tratamento de dados obtidos via Google OAuth, notificaremos os usuários aplicáveis e solicitaremos nova autorização explícita antes de aplicar o novo tratamento.
        </p>
        <p>
          Esta Política é regida pelas leis da República Federativa do Brasil, ficando eleito o Foro da Comarca de Salvador, Estado da Bahia, para dirimir quaisquer controvérsias decorrentes de sua interpretação ou aplicação, ressalvadas as regras legais de competência aplicáveis aos consumidores ou titulares de dados.
        </p>
      </SectionCard>
    </LegalLayout>
  );
};

export default Privacidade;
