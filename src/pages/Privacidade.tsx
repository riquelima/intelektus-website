import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ExternalLink, Lock, Mail, ShieldAlert, Trash2 } from 'lucide-react';
import LegalLayout, { TocItem } from '@/components/LegalLayout';

const TOC: TocItem[] = [
  { id: 'escopo', label: '1. Controladora, CNPJ e Escopo' },
  { id: 'coleta', label: '2. Dados Coletados e Fontes' },
  { id: 'finalidades', label: '3. Finalidades e Bases Legais (LGPD)' },
  { id: 'google-api', label: '4. Permissões Google (Login, Sheets, Drive)' },
  { id: 'ia-privacidade', label: '5. Inteligência Artificial e Zero Treinamento' },
  { id: 'cookies', label: '6. Cookies e Armazenamento Local' },
  { id: 'compartilhamento', label: '7. Compartilhamento e Subprocessadores' },
  { id: 'seguranca', label: '8. Segurança da Informação' },
  { id: 'retencao-exclusao', label: '9. Retenção, Revogação e Exclusão' },
  { id: 'direitos-lgpd', label: '10. Direitos do Titular (Art. 18 LGPD)' },
  { id: 'menores', label: '11. Proteção de Menores' },
  { id: 'dpo-alteracoes', label: '12. Contato do DPO, CNPJ e Vigência' },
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
      badge="Política de Privacidade · App Intelektus"
      title="Política de Privacidade e Proteção de Dados"
      subtitle="Esta Política descreve como a empresa 66.546.569 HENRIQUE SOUZA LIMA (nome fantasia INTELEKTUS, CNPJ 66.546.569/0001-65) coleta, usa, armazena, protege e exclui dados no site oficial e no aplicativo Intelektus conectado via Google OAuth 2.0 (Login de E-mail, Google Sheets e Google Drive)."
      version="Versão 2.1"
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
            Todas as informações obtidas pelo aplicativo <strong>Intelektus</strong> via APIs do Google (Login/E-mail, Google Sheets e Google Drive) aderem integralmente à <strong>Google API Services User Data Policy (Limited Use)</strong>.
          </p>
        </div>

        <div className="rounded-2xl border border-[#7048E8]/30 bg-[#7048E8]/[0.08] p-5">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#C4B5FD]">
            <Lock className="h-4 w-4 shrink-0" />
            <span>Zero Venda e Zero Treino de IA Pública</span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
            Nunca vendemos dados pessoais ou dados do Google, nunca os utilizamos para anúncios e <strong>jamais os utilizamos para treinar modelos generalizados de Inteligência Artificial ou Machine Learning</strong>.
          </p>
        </div>
      </div>

      {/* 1. Controladora e Escopo */}
      <SectionCard id="escopo" title="1. Identificação da Controladora, CNPJ e Escopo de Aplicação">
        <p>
          O controlador responsável pelo tratamento dos dados pessoais descritos neste documento é a pessoa jurídica{' '}
          <strong>66.546.569 HENRIQUE SOUZA LIMA</strong>, atuando sob o nome fantasia <strong>INTELEKTUS</strong>, inscrita no{' '}
          <strong>CNPJ sob o nº 66.546.569/0001-65</strong>, sediada em Salvador, Estado da Bahia, República Federativa do Brasil, e mantenedora do domínio oficial{' '}
          <a href="https://www.intelektus.com.br" className="text-[#00F5A0] underline underline-offset-4">
            https://www.intelektus.com.br
          </a>.
        </p>
        <p>
          Esta Política de Privacidade aplica-se integralmente:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-zinc-300">
          <li>
            Ao aplicativo oficial <strong>Intelektus</strong> registrado no <strong>Google Cloud Console</strong>, cujo endereço de Política de Privacidade é{' '}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#00F5A0]">https://www.intelektus.com.br/privacidade</code>;
          </li>
          <li>Ao site institucional da Intelektus, formulários de solicitação de diagnóstico técnico/comercial e calculadoras interativas;</li>
          <li>Aos sistemas web proprietários, painéis administrativos, workflows de automação e conectores autorizados de <strong>Login Google (e-mail e perfil), Google Sheets e Google Drive</strong>;</li>
          <li>Ao atendimento técnico e comercial realizado pelo canal oficial <code className="text-xs text-zinc-200">henrique.souza.lima@outlook.com</code> e WhatsApp <code className="text-xs text-zinc-200">+55 (71) 99908-8651</code>.</li>
        </ul>
        <p>
          O tratamento de dados obedece rigorosamente à <strong>Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018)</strong>, ao <strong>Marco Civil da Internet (Lei nº 12.965/2014)</strong> e à <strong>Google API Services User Data Policy</strong>. Ao utilizar nossos serviços ou conceder permissões na tela de consentimento OAuth do Google, você declara ciência desta Política e dos nossos{' '}
          <Link to="/termos" className="text-[#00F5A0] underline underline-offset-4">
            Termos de Uso
          </Link>.
        </p>
      </SectionCard>

      {/* 2. Dados Coletados */}
      <SectionCard id="coleta" title="2. Quais Dados Coletamos e Como São Obtidos">
        <p>
          O aplicativo <strong>Intelektus</strong> coleta unicamente os dados estritamente necessários para autenticação, operação dos fluxos autorizados pelo usuário e prestação dos serviços contratados:
        </p>

        <h3 className="pt-2 text-base font-semibold text-white">2.1 Dados de conta e autenticação via Google Login (OAuth 2.0)</h3>
        <p>
          Quando você clica para entrar com o Google ou autoriza o aplicativo <strong>Intelektus</strong>, coletamos exclusivamente os identificadores básicos retornados pelo protocolo OAuth 2.0: <strong>endereço de e-mail verificado, nome completo de exibição, foto de perfil e identificador único Google (ID/sub)</strong>. Jamais temos acesso ou armazenamos a senha da sua Conta Google.
        </p>

        <h3 className="pt-2 text-base font-semibold text-white">2.2 Dados de Google Sheets e Google Drive autorizados pelo usuário</h3>
        <p>
          Mediante concessão voluntária das permissões específicas na tela de consentimento do Google, o aplicativo <strong>Intelektus</strong> acessa apenas as planilhas do <strong>Google Sheets</strong> e os arquivos/pastas do <strong>Google Drive</strong> necessários para executar a tarefa configurada ou selecionada por você (como leitura de colunas para painéis, exportação de registros, criação de relatórios ou organização de documentos do fluxo).
        </p>

        <h3 className="pt-2 text-base font-semibold text-white">2.3 Dados fornecidos diretamente em formulários de contato e diagnóstico</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Identificação e Contato Comercial:</strong> nome completo, e-mail corporativo, número de telefone ou WhatsApp com DDD, empresa e segmento de atuação;</li>
          <li><strong>Escopo de Projeto:</strong> descrições operacionais enviadas voluntariamente para orçamento ou reunião de arquitetura técnica;</li>
          <li><strong>Comunicações Diretas:</strong> mensagens trocadas com o responsável <strong>Henrique Souza Lima</strong> via <code className="text-xs text-zinc-200">henrique.souza.lima@outlook.com</code> ou WhatsApp oficial.</li>
        </ul>

        <h3 className="pt-2 text-base font-semibold text-white">2.4 Credenciais administrativas e registros técnicos de acesso</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Acesso Administrativo:</strong> e-mail cadastrado e senha protegida por hash criptográfico (Supabase Auth) com controle de sessão JWT e permissões por papel (RBAC);</li>
          <li><strong>Registros de Segurança e Rede:</strong> endereço IP, data e hora de acesso (UTC), navegador e sistema operacional, conforme exigência legal do Art. 15 do Marco Civil da Internet e proteção contra acessos indevidos.</li>
        </ul>
      </SectionCard>

      {/* 3. Finalidades e Bases Legais */}
      <SectionCard id="finalidades" title="3. Finalidades do Tratamento e Bases Legais (Art. 7º da LGPD)">
        <p>
          Cada categoria de dado tratada pela <strong>66.546.569 HENRIQUE SOUZA LIMA (INTELEKTUS)</strong> vincula-se a uma finalidade clara e uma hipótese legal da LGPD:
        </p>

        <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-white/[0.04] font-mono text-[11px] uppercase tracking-wider text-[#00F5A0]">
              <tr>
                <th className="border-b border-white/[0.08] px-4 py-3">Categoria de Dados</th>
                <th className="border-b border-white/[0.08] px-4 py-3">Finalidade Específica no App / Site</th>
                <th className="border-b border-white/[0.08] px-4 py-3">Base Legal (LGPD)</th>
                <th className="border-b border-white/[0.08] px-4 py-3">Retenção Máxima</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              <tr>
                <td className="px-4 py-3 font-medium text-white">Google Login (E-mail e Perfil OAuth)</td>
                <td className="px-4 py-3">Autenticar sua identidade no aplicativo Intelektus, criar/vincular sua sessão segura e associar suas integrações à sua conta.</td>
                <td className="px-4 py-3">Consentimento expresso na tela OAuth e execução de serviço (Art. 7º, I e V).</td>
                <td className="px-4 py-3">Enquanto a conta estiver ativa; tokens apagados imediatamente ao desconectar.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-white">Google Sheets (Planilhas)</td>
                <td className="px-4 py-3">Ler, estruturar, gravar e atualizar linhas/células nas planilhas escolhidas ou geradas pelo usuário nos fluxos do aplicativo.</td>
                <td className="px-4 py-3">Consentimento explícito via escopo OAuth e execução do fluxo solicitado (Art. 7º, I e V).</td>
                <td className="px-4 py-3">Processamento em tempo real; caches temporários removidos em até 30 dias após desconexão.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-white">Google Drive (Arquivos e Pastas)</td>
                <td className="px-4 py-3">Listar, ler, enviar, organizar ou exportar arquivos e planilhas autorizados pelo usuário dentro do seu Google Drive.</td>
                <td className="px-4 py-3">Consentimento explícito via escopo OAuth e execução do fluxo solicitado (Art. 7º, I e V).</td>
                <td className="px-4 py-3">Sem armazenamento permanente do acervo completo; metadados removidos em até 30 dias da revogação.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-white">Formulário de Contato &amp; Orçamento</td>
                <td className="px-4 py-3">Responder solicitações de diagnóstico, preparar propostas técnicas e conduzir atendimento comercial.</td>
                <td className="px-4 py-3">Procedimentos preliminares a contrato e consentimento (Art. 7º, I e V).</td>
                <td className="px-4 py-3">Durante a tratativa ou até solicitação de exclusão pelo titular.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-white">Logs de Acesso, IP e Registros Fiscais</td>
                <td className="px-4 py-3">Prevenir invasões/abuso, auditar segurança, emitir notas fiscais e cumprir obrigações legais.</td>
                <td className="px-4 py-3">Cumprimento de obrigação legal (Art. 7º, II) e Marco Civil (Art. 15).</td>
                <td className="px-4 py-3">Logs de acesso por 6 meses; documentos fiscais por 5 anos.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* 4. Permissões Google OAuth e Limited Use */}
      <SectionCard id="google-api" title="4. Uso de Dados das APIs do Google (Login de E-mail, Sheets e Drive) e Limited Use">
        <div className="rounded-xl border border-[#00F5A0]/35 bg-[#00F5A0]/[0.07] p-5 text-zinc-200">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#00F5A0]">
            Declaração Obrigatória — Google API Services User Data Policy
          </p>
          <p className="text-sm leading-relaxed">
            O uso e a transferência pelo aplicativo <strong>Intelektus</strong> (operado por <strong>66.546.569 HENRIQUE SOUZA LIMA</strong>, CNPJ <strong>66.546.569/0001-65</strong>), para qualquer outro aplicativo, de informações recebidas das APIs do Google aderirão integralmente à{' '}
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

        <h3 className="pt-2 text-base font-semibold text-white">4.1 Detalhamento exato das permissões solicitadas pelo app Intelektus</h3>
        <p>
          Na tela de consentimento do Google, o aplicativo <strong>Intelektus</strong> solicita exclusivamente as permissões necessárias para autenticação do usuário e manipulação autorizada de planilhas e arquivos no Google Workspace:
        </p>

        <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-white/[0.04] font-mono text-[11px] uppercase tracking-wider text-[#C4B5FD]">
              <tr>
                <th className="border-b border-white/[0.08] px-4 py-3">Permissão / API Google</th>
                <th className="border-b border-white/[0.08] px-4 py-3">Dados Exatos Acessados</th>
                <th className="border-b border-white/[0.08] px-4 py-3">Como o App Intelektus Utiliza (Uso Direto do Usuário)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-white">
                  <strong>Login e E-mail Google</strong><br />
                  <span className="text-zinc-400">openid, userinfo.email, userinfo.profile</span>
                </td>
                <td className="px-4 py-3">
                  Seu endereço de e-mail principal da Conta Google, status de verificação de e-mail, nome de exibição, foto de perfil e ID único OAuth.
                </td>
                <td className="px-4 py-3">
                  Autenticar o login único (Single Sign-On) no aplicativo Intelektus, identificar qual conta Google concedeu a autorização, vincular seus fluxos ao seu usuário autenticado e exibir nome/e-mail na área logada. Não utilizamos seu e-mail para envio de spam nem o repassamos a terceiros.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-white">
                  <strong>Google Sheets</strong><br />
                  <span className="text-zinc-400">spreadsheets, spreadsheets.readonly</span>
                </td>
                <td className="px-4 py-3">
                  Identificadores, nomes de abas, intervalos e valores de células exclusivamente das planilhas criadas, conectadas ou especificadas pelo usuário na operação.
                </td>
                <td className="px-4 py-3">
                  Ler dados tabulares para exibição e validação, inserir novos registros operacionais, atualizar status em linhas existentes e gerar/sincronizar relatórios financeiros ou operacionais configurados pelo próprio usuário.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-xs text-white">
                  <strong>Google Drive</strong><br />
                  <span className="text-zinc-400">drive.file, drive.readonly, drive</span>
                </td>
                <td className="px-4 py-3">
                  Metadados (ID, nome, tipo MIME, pasta) e conteúdo apenas de arquivos e planilhas selecionados, criados ou apontados explicitamente pelo usuário para os fluxos conectados.
                </td>
                <td className="px-4 py-3">
                  Localizar a planilha ou pasta correta indicada pelo usuário, permitir seleção de arquivos para integração com o Google Sheets, salvar documentos/relatórios exportados pelo aplicativo e manter a organização de arquivos nos fluxos autorizados.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="pt-2 text-base font-semibold text-white">4.2 Garantias obrigatórias do regime Limited Use</h3>
        <p>
          O aplicativo <strong>Intelektus</strong> compromete-se tecnicamente e juridicamente com todas as proibições da política de Uso Limitado do Google:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Uso restrito ao recurso visível ao usuário:</strong> Os dados obtidos via Login Google, Google Sheets e Google Drive são processados exclusivamente para entregar ou manter as funcionalidades solicitadas por você dentro do aplicativo Intelektus.
          </li>
          <li>
            <strong>Proibição absoluta de publicidade:</strong> Jamais utilizamos e-mails, conteúdos de planilhas ou arquivos do Google Drive para exibir anúncios, segmentação comercial, <em>retargeting</em> ou enriquecimento de bases publicitárias.
          </li>
          <li>
            <strong>Proibição de venda ou transferência a corretores de dados:</strong> Em nenhuma hipótese vendemos, alugamos ou transferimos dados recebidos das APIs do Google a terceiros para fins comerciais, financeiros ou analíticos externos. A transferência ocorre somente para a infraestrutura estritamente necessária à execução técnica do serviço (sob confidencialidade equivalente), por exigência legal/judicial ou prevenção de incidentes de segurança.
          </li>
          <li>
            <strong>Proibição de leitura humana:</strong> Nenhum colaborador ou terceiro autorizado pela Intelektus lê o conteúdo privado das suas planilhas no Google Sheets, arquivos no Google Drive ou dados de conta, salvo: (i) com consentimento afirmativo e específico do próprio usuário para diagnóstico de suporte técnico, (ii) para investigar fraude ou ameaça de segurança cibernética, (iii) por obrigação legal/ordem judicial, ou (iv) dados estritamente agregados e irreversivelmente anonimizados.
          </li>
          <li>
            <strong>Armazenamento isolado de tokens OAuth:</strong> Os tokens de acesso (<em>Access Tokens</em> e <em>Refresh Tokens</em>) ficam restritos ao ambiente autenticado do titular em armazenamento criptografado e são descartados no instante em que a conexão é revogada.
          </li>
        </ul>
      </SectionCard>

      {/* 5. Inteligência Artificial */}
      <SectionCard id="ia-privacidade" title="5. Inteligência Artificial, Automações e Proibição de Treinamento">
        <div className="rounded-xl border border-amber-400/30 bg-amber-400/[0.06] p-4">
          <div className="mb-1.5 flex items-center gap-2 font-semibold text-amber-300">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>Garantia de Zero Treinamento de IA/ML com Dados Google</span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
            A <strong>66.546.569 HENRIQUE SOUZA LIMA (INTELEKTUS)</strong> declara expressamente que <strong>dados obtidos por meio do Login Google, Google Sheets ou Google Drive NUNCA são usados para treinar, retreinar, calibrar (<em>fine-tuning</em>) ou aprimorar modelos generalizados ou compartilhados de Inteligência Artificial (IA) ou Machine Learning (ML)</strong>.
          </p>
        </div>

        <p>
          Quando o usuário habilita opcionalmente recursos de automação ou processamento assistido por IA em sua própria operação:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Execução Sob Demanda e Isolada:</strong> Os dados de uma planilha ou documento específico trafegam criptografados apenas durante a execução da ação solicitada pelo usuário, sem compartilhamento com outras empresas ou usuários;</li>
          <li><strong>Endpoints Corporativos Sem Retenção de Treino:</strong> Eventuais chamadas a modelos de linguagem utilizam APIs corporativas com política contratual de não retenção para treinamento (<em>zero training / zero retention</em>).</li>
        </ul>
      </SectionCard>

      {/* 6. Cookies */}
      <SectionCard id="cookies" title="6. Cookies, Armazenamento Local e Tecnologias Semelhantes">
        <p>
          Utilizamos cookies e armazenamento local do navegador (<code>localStorage</code> / <code>sessionStorage</code>) estritamente para:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Autenticação e Sessão Segura:</strong> manter sua sessão OAuth/administrativa autenticada com segurança, validar proteção contra CSRF e operar o roteamento seguro via CDN;</li>
          <li><strong>Preferências de Interface:</strong> lembrar preferências visuais e estado de navegação dentro da plataforma;</li>
          <li><strong>Sem Redes de Publicidade:</strong> não utilizamos cookies de rastreamento publicitário entre sites nem compartilhamos identificadores de navegação com redes de anúncios.</li>
        </ul>
        <p>
          Você pode configurar seu navegador para bloquear ou apagar cookies a qualquer momento, ciente de que a desativação de cookies essenciais poderá impedir o login no aplicativo.
        </p>
      </SectionCard>

      {/* 7. Compartilhamento e Subprocessadores */}
      <SectionCard id="compartilhamento" title="7. Compartilhamento de Dados, Subprocessadores e Transferência Internacional">
        <p>
          Não comercializamos dados pessoais em hipótese alguma. Os dados podem transitar estritamente pelos seguintes subprocessadores técnicos indispensáveis ao funcionamento do aplicativo e do site:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Google LLC:</strong> autenticação OAuth 2.0 e processamento das requisições autorizadas às APIs Google Login, Google Sheets e Google Drive;</li>
          <li><strong>Vercel Inc.:</strong> hospedagem web, entrega estática HTTPS, proteção perimetral DDoS e Edge Network;</li>
          <li><strong>Supabase Inc. / PostgreSQL Cloud:</strong> banco de dados relacional gerenciado, criptografia em repouso, autenticação e controle de acesso por linha (RLS);</li>
          <li><strong>Infraestrutura de Backends / Workflows (n8n / Node.js):</strong> servidores em nuvem com acesso isolado por credencial exclusivamente para executar integrações autorizadas;</li>
          <li><strong>Autoridades Públicas Brasileiras:</strong> exclusivamente mediante determinação legal, regulatória ou ordem judicial válida.</li>
        </ul>
        <p>
          Por utilizarmos infraestrutura em nuvem global (Estados Unidos e União Europeia), eventual transferência internacional ocorre nos termos do Art. 33 da LGPD, amparada por criptografia em trânsito e em repouso e garantias contratuais de proteção equivalente.
        </p>
      </SectionCard>

      {/* 8. Segurança */}
      <SectionCard id="seguranca" title="8. Medidas Técnicas e Organizacionais de Segurança">
        <p>
          Adotamos controles técnicos rigorosos para proteger credenciais OAuth, arquivos do Google Drive, dados de planilhas e cadastros:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Criptografia em Trânsito (HTTPS / TLS 1.2+ e 1.3):</strong> todas as comunicações entre seu navegador, nossos servidores e as APIs do Google ocorrem por canais criptografados com HSTS ativo;</li>
          <li><strong>Criptografia em Repouso:</strong> bancos de dados e tokens OAuth protegidos em repouso (padrão AES-256) e variáveis de ambiente isoladas;</li>
          <li><strong>Segregação por Usuário (RLS &amp; RBAC):</strong> políticas de Row-Level Security impedem que um usuário acesse registros, tokens ou planilhas de outro titular;</li>
          <li><strong>Escopo Mínimo e Revogabilidade:</strong> validação contínua de expiração de tokens e invalidamento imediato após desconexão;</li>
          <li><strong>Gestão de Incidentes:</strong> monitoramento de acessos anômalos e comunicação à ANPD e aos titulares em caso de incidente relevante com risco de dano, nos termos do Art. 48 da LGPD.</li>
        </ul>
      </SectionCard>

      {/* 9. Retenção, Revogação e Exclusão */}
      <SectionCard id="retencao-exclusao" title="9. Retenção, Revogação do Google OAuth e Exclusão de Dados">
        <p>
          Mantemos seus dados somente pelo tempo estritamente necessário ao funcionamento da integração autorizada ou cumprimento legal. Você possui controle total para revogar o acesso e exigir a exclusão completa dos seus dados:
        </p>

        <div className="rounded-xl border border-white/[0.1] bg-white/[0.03] p-5 space-y-3">
          <div className="flex items-center gap-2 font-semibold text-white">
            <Trash2 className="h-4 w-4 text-[#00F5A0]" />
            <span>Passo a passo para revogar as permissões do app Intelektus na sua Conta Google</span>
          </div>
          <ol className="list-decimal space-y-1.5 pl-5 text-zinc-300">
            <li>
              Acesse a central de segurança e permissões da sua Conta Google em:{' '}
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
            <li>Na lista de aplicativos e serviços de terceiros, selecione <strong>Intelektus</strong>;</li>
            <li>Clique em <strong>&ldquo;Remover acesso&rdquo;</strong> ou <strong>&ldquo;Excluir todas as conexões que você tem com Intelektus&rdquo;</strong>;</li>
            <li>A revogação invalida instantaneamente os tokens OAuth de Login, Google Sheets e Google Drive, interrompendo qualquer leitura ou gravação futura.</li>
          </ol>
        </div>

        <div className="rounded-xl border border-white/[0.1] bg-white/[0.03] p-5 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-white">
            <Mail className="h-4 w-4 text-[#C4B5FD]" />
            <span>Solicitação direta de exclusão de conta e dados armazenados</span>
          </div>
          <p>
            Envie um e-mail para o controlador e DPO em{' '}
            <a
              href="mailto:henrique.souza.lima@outlook.com?subject=Exclus%C3%A3o%20de%20Dados%20-%20App%20Intelektus"
              className="font-semibold text-[#00F5A0] underline underline-offset-4"
            >
              henrique.souza.lima@outlook.com
            </a>{' '}
            informando seu e-mail cadastrado e solicitando a remoção dos dados. Confirmaremos o recebimento em até 48 horas úteis e concluiremos a exclusão definitiva dos registros, tokens e eventuais caches em até <strong>15 dias corridos</strong> (ressalvados apenas registros de guarda legal obrigatória, como logs de acesso por 6 meses e notas fiscais por 5 anos).
          </p>
        </div>
      </SectionCard>

      {/* 10. Direitos LGPD */}
      <SectionCard id="direitos-lgpd" title="10. Direitos do Titular de Dados (Art. 18 da LGPD)">
        <p>
          Você pode exercer gratuitamente, a qualquer momento, junto ao e-mail <code className="text-xs text-zinc-200">henrique.souza.lima@outlook.com</code>, todos os direitos garantidos pelo Art. 18 da LGPD:
        </p>
        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {[
            'Confirmação da existência de tratamento dos seus dados;',
            'Acesso completo aos dados pessoais armazenados pelo app Intelektus;',
            'Correção de dados incompletos, inexatos ou desatualizados;',
            'Anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos;',
            'Portabilidade dos seus dados a outro fornecedor mediante requisição expressa;',
            'Eliminação dos dados tratados com base no seu consentimento;',
            'Informação sobre entidades com as quais houve compartilhamento técnico;',
            'Informação sobre a possibilidade de não fornecer consentimento e consequências;',
            'Revogação do consentimento OAuth ou cadastral a qualquer momento;',
            'Peticionamento direto à Autoridade Nacional de Proteção de Dados (ANPD).',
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
          O site e o aplicativo <strong>Intelektus</strong> destinam-se exclusivamente a usuários maiores de 18 (dezoito) anos e representantes empresariais. Não coletamos nem tratamos intencionalmente dados de crianças ou adolescentes. Qualquer registro identificado nessa condição será imediatamente eliminado.
        </p>
      </SectionCard>

      {/* 12. DPO e Vigência */}
      <SectionCard id="dpo-alteracoes" title="12. Dados Empresariais, Contato do Encarregado (DPO), Alterações e Foro">
        <p>
          Para dúvidas, suporte sobre privacidade, exercício de direitos da LGPD ou auditoria de conformidade do Google Cloud Console, contate diretamente o responsável legal e Encarregado pelo Tratamento de Dados (DPO):
        </p>
        <address className="not-italic rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 space-y-1.5 text-sm text-zinc-200">
          <p><strong>Razão Social:</strong> 66.546.569 HENRIQUE SOUZA LIMA</p>
          <p><strong>Nome Fantasia / App:</strong> INTELEKTUS (App: Intelektus)</p>
          <p><strong>CNPJ:</strong> 66.546.569/0001-65</p>
          <p><strong>Responsável Legal / Encarregado (DPO):</strong> Henrique Souza Lima</p>
          <p>
            <strong>E-mail Oficial de Privacidade e Suporte:</strong>{' '}
            <a href="mailto:henrique.souza.lima@outlook.com" className="text-[#00F5A0] underline underline-offset-4">
              henrique.souza.lima@outlook.com
            </a>
          </p>
          <p><strong>Telefone / WhatsApp:</strong> +55 (71) 99908-8651</p>
          <p><strong>Sede:</strong> Salvador, Bahia — República Federativa do Brasil</p>
          <p>
            <strong>Website Oficial:</strong>{' '}
            <a href="https://www.intelektus.com.br" className="text-[#00F5A0] underline underline-offset-4">
              https://www.intelektus.com.br
            </a>
          </p>
        </address>
        <p>
          Caso esta Política seja alterada de forma material — especialmente em relação a novos escopos Google OAuth ou mudanças de finalidade —, publicaremos a nova versão com data atualizada e solicitaremos novo consentimento sempre que aplicável.
        </p>
        <p>
          Esta Política é regida pela legislação da República Federativa do Brasil, com eleição do Foro da Comarca de Salvador, Estado da Bahia, para dirimir quaisquer controvérsias, ressalvadas as regras legais imperativas de competência aplicáveis.
        </p>
      </SectionCard>
    </LegalLayout>
  );
};

export default Privacidade;
