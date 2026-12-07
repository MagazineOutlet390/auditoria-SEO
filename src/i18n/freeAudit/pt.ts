import { FreeAuditPageContent } from './types';

export const FREE_AUDIT_PT: FreeAuditPageContent = {
  htmlLang: 'pt-BR',
  ogLocale: 'pt_BR',
  ogLocaleAlternates: ['en_US', 'es_ES'],
  meta: {
    title: 'Auditoria SEO Gratuita de URL | Inspeção Técnica On-Page | Auditoria SEO',
    description:
      'Analise uma página por consulta: verifique status HTTP, URL final, redirecionamentos, título, meta description, canonical, meta robots, X-Robots-Tag e H1.',
    ogTitle: 'Auditoria SEO Gratuita de URL | Auditoria SEO',
    ogDescription:
      'Inspecione sinais técnicos essenciais de uma página na mesma tela: HTTP status, redirecionamentos, canonical, diretivas de indexação, title, description e H1.',
    ogImageAlt: 'Auditoria SEO Gratuita — Inspeção técnica de página por URL',
    breadcrumbHome: 'Início',
    breadcrumbTools: 'Ferramentas',
    breadcrumbCurrent: 'Auditoria SEO Gratuita',
    schemaAppName: 'Auditoria SEO Gratuita por URL — Auditoria SEO',
    schemaAppDescription:
      'Ferramenta técnica de inspeção pontual de uma página por consulta para status HTTP, redirecionamentos, canonical, meta robots, X-Robots-Tag, title, meta description e H1.',
  },
  hero: {
    kicker: 'Ferramenta Técnica · Inspeção On-Page',
    h1: 'Auditoria SEO Gratuita',
    subtitle:
      'Inspecione os principais sinais técnicos e de indexação de uma URL específica em uma única consulta, com leitura direta de status HTTP, cadeia de redirecionamentos, diretivas de rastreamento e elementos on-page essenciais.',
    scopeNoteTitle: 'Escopo da consulta',
    scopeNoteBody:
      'Esta ferramenta analisa exatamente uma página por consulta (a URL informada e sua eventual cadeia de redirecionamentos até a URL final), sem realizar rastreamento completo do domínio.',
  },
  tool: {
    formTitle: 'Inspecionar URL da página',
    urlLabel: 'URL da página para análise',
    urlPlaceholder: 'https://www.exemplo.com.br/pagina',
    urlHint:
      'Informe uma URL pública com http:// ou https://. A ferramenta analisa uma página por consulta e exibe os dados nesta mesma tela.',
    submitButton: 'Analisar página',
    analyzingButton: 'Analisando página...',
    singlePageRule: '1 página por consulta · Resultado exibido nesta tela sem gerar novas URLs indexáveis',
    previewDisabledTitle: 'Envio desabilitado no ambiente de preview',
    previewDisabledBody:
      'A integração com POST /v1/audit está estruturada para endereço de API configurável, mas o envio permanece desabilitado enquanto a API pública não estiver conectada neste ambiente. Nenhum dado simulado é exibido como resultado real.',
    previewEndpointLabel: 'Endpoint configurado:',
    emptyStateTitle: 'Sinais exibidos após uma análise real',
    emptyStateBody:
      'Quando a API pública de auditoria estiver ativa e você clicar em Analisar página, esta área exibirá apenas os dados reais extraídos como texto para os 9 sinais abaixo.',
    loadingLabel: 'Consultando cabeçalhos HTTP, redirecionamentos e metadados da URL...',
    turnstile: {
      label: 'Verificação de segurança (Cloudflare Turnstile)',
      pendingHint: 'Conclua a verificação do Cloudflare Turnstile antes de analisar a página.',
      verifiedHint: 'Verificação concluída. Você já pode analisar uma página.',
      disabledPreviewNotice:
        'A verificação Cloudflare Turnstile e o envio do formulário permanecem desabilitados enquanto a URL da API pública não estiver configurada.',
      missingKeyNotice:
        'A verificação Cloudflare Turnstile aguarda a configuração da chave pública do site.',
      requiredError: 'Conclua a verificação de segurança (Cloudflare Turnstile) antes de enviar.',
      widgetError: 'Falha ao validar a verificação de segurança. Tente novamente.',
      resetNotice: 'A verificação foi redefinida após a tentativa anterior. Confirme novamente para outra consulta.',
    },
    validationErrors: {
      empty: 'Digite uma URL válida para análise.',
      protocol: 'Utilize apenas URLs com protocolo http:// ou https://.',
      invalid: 'Formato de URL inválido. Verifique o domínio e tente novamente.',
      private_host: 'Informe um domínio público acessível pela internet.',
    },
    apiErrors: {
      API_NOT_CONFIGURED:
        'A API pública de auditoria ainda não está disponível neste ambiente de preview.',
      TURNSTILE_REQUIRED: 'Conclua a verificação do Cloudflare Turnstile antes de enviar.',
      INVALID_URL: 'A URL informada não pôde ser validada para consulta.',
      TIMEOUT: 'A página demorou além do limite esperado para responder.',
      NETWORK: 'Não foi possível conectar ao servidor de auditoria no momento.',
      HTTP_ERROR: 'O serviço de auditoria retornou um erro ao consultar a URL.',
      INVALID_RESPONSE: 'A resposta recebida do servidor não pôde ser interpretada com segurança.',
    },
  },
  results: {
    heading: 'Resultado técnico da página analisada',
    analyzedLabel: 'URL consultada',
    charactersUnit: 'caracteres',
    emptyFieldLabel: 'Não encontrado / não definido',
    noRedirectsLabel: 'Nenhum redirecionamento (resposta direta)',
    redirectCountLabel: 'redirecionamento(s)',
    multipleH1Note: 'H1 encontrados na página',
    htmlUnavailableTitle: 'Análise HTML indisponível para esta resposta',
    htmlUnavailableReasonLabel: 'Motivo:',
    htmlUnavailableFallbackReason:
      'O servidor retornou apenas os metadados HTTP desta URL, sem conteúdo HTML analisável.',
    htmlUnavailableNote:
      'Os dados HTTP acima foram preservados; título, meta description, canonical, meta robots e H1 não são exibidos porque não houve extração de HTML.',
    fields: {
      httpStatus: 'Status HTTP',
      finalUrl: 'URL final',
      redirects: 'Redirecionamentos',
      title: 'Título',
      metaDescription: 'Meta description',
      canonical: 'Canonical',
      metaRobots: 'Meta robots',
      xRobotsTag: 'X-Robots-Tag',
      h1: 'H1',
    },
    proAuditCta: {
      eyebrow: 'Precisa ir além de uma página isolada?',
      heading: 'Solicite uma auditoria SEO profissional completa do seu site',
      description:
        'A análise gratuita verifica sinais individuais de uma URL por vez. Na auditoria conduzida por especialista, avaliamos rastreamento completo do domínio, arquitetura, Core Web Vitals, intenção de busca e plano de ação priorizado.',
      primaryLinkLabel: 'Solicitar auditoria profissional',
      secondaryLinkLabel: 'Falar com especialista no WhatsApp',
    },
  },
  editorial: {
    whatWeCheckTitle: 'O que esta auditoria gratuita verifica em cada consulta',
    whatWeCheckLead:
      'Cada consulta lê a resposta HTTP e o documento HTML da página solicitada, apresentando os nove elementos fundamentais para diagnosticar indexação, redirecionamento e relevância on-page.',
    checks: [
      {
        signal: 'Status HTTP',
        summary: 'Código de resposta retornado pela URL final (como 200, 301, 404 ou 500).',
        whyItMatters:
          'Páginas que retornam 4xx ou 5xx perdem indexação; códigos 200 garantem que o conteúdo foi entregue corretamente aos buscadores.',
      },
      {
        signal: 'Redirecionamentos e URL final',
        summary: 'Lista sequencial de saltos 301/302/307/308 até o destino definitivo.',
        whyItMatters:
          'Cadeias longas de redirecionamento desperdiçam orçamento de rastreamento, aumentam o tempo de resposta e diluem sinais de autoridade.',
      },
      {
        signal: 'Canonical',
        summary: 'Valor declarado na tag <link rel="canonical"> presente no HTML.',
        whyItMatters:
          'Indica ao Google qual é a URL principal que deve ser indexada, prevenindo duplicidade causada por parâmetros ou variações de caminho.',
      },
      {
        signal: 'Meta robots e X-Robots-Tag',
        summary: 'Diretivas index/noindex e follow/nofollow tanto no HTML quanto no cabeçalho HTTP.',
        whyItMatters:
          'Um único noindex esquecido em produção — seja na meta tag ou no header X-Robots-Tag — remove a página inteira dos resultados de busca.',
      },
      {
        signal: 'Título (Title) e Meta description',
        summary: 'Texto exato da tag <title> e da descrição resumida exibida para buscadores.',
        whyItMatters:
          'Define a clareza semântica do documento, influencia o destaque para palavras-chave comerciais e impacta diretamente a taxa de cliques (CTR).',
      },
      {
        signal: 'H1',
        summary: 'Cabeçalho principal (<h1>) extraído do conteúdo visível da página.',
        whyItMatters:
          'Confirma a hierarquia temática do documento para leitores e mecanismos de busca, devendo refletir o assunto central sem duplicidade desnecessária.',
      },
    ],
    scopeTitle: 'Diferença entre inspeção pontual gratuita e auditoria técnica completa',
    scopeLead:
      'Saber quando basta checar uma URL específica e quando o projeto exige diagnóstico completo evita decisões superficiais.',
    scopeComparison: {
      freeLabel: 'Auditoria SEO Gratuita (1 página por consulta)',
      freeItems: [
        'Verifica exatamente 1 URL por consulta na mesma tela.',
        'Valida resposta HTTP, cadeia de redirects, canonical e diretivas robots.',
        'Inspeciona título, meta description e cabeçalho H1 retornados pela página.',
        'Ideal para checagens rápidas após publicar ou migrar uma página.',
      ],
      proLabel: 'Auditoria SEO Profissional (Conduzida por Especialista)',
      proItems: [
        'Mapeia todo o domínio: arquitetura, links internos, páginas órfãs e duplicidade.',
        'Analisa Core Web Vitals, renderização JavaScript, sitemaps e arquivos robots.txt.',
        'Avalia intenção de busca, canibalização de palavras-chave e oportunidades comerciais.',
        'Entrega relatório técnico com prioridades ordenadas por impacto no negócio.',
      ],
    },
    faqTitle: 'Perguntas frequentes sobre a Auditoria SEO Gratuita',
    faqLead: 'Esclarecimentos diretos sobre funcionamento, limites e uso da ferramenta.',
    faqs: [
      {
        question: 'A ferramenta analisa o site inteiro de uma vez?',
        answer:
          'Não. A Auditoria SEO Gratuita analisa exatamente uma página por consulta — a URL informada e eventuais redirecionamentos até sua URL final. Para auditar todas as URLs de um domínio, é necessária uma auditoria técnica profissional.',
      },
      {
        question: 'Os resultados ficam salvos ou criam novas páginas indexáveis?',
        answer:
          'Não. Os resultados da análise são exibidos apenas na própria tela durante a sua sessão, sem gerar URLs públicas com parâmetros de consulta nem armazenar histórico visível para buscadores.',
      },
      {
        question: 'Por que o envio pode aparecer desabilitado no preview?',
        answer:
          'Enquanto a API pública de auditoria (/v1/audit) não estiver habilitada no ambiente de preview, o envio permanece desabilitado intencionalmente para não exibir dados simulados ou fictícios como se fossem reais.',
      },
      {
        question: 'Qual a diferença entre Meta robots e X-Robots-Tag?',
        answer:
          'A meta tag robots é inserida dentro do código HTML (<meta name="robots">), enquanto o X-Robots-Tag é enviado diretamente no cabeçalho HTTP da resposta do servidor. Ambos controlam indexação e seguimento de links, sendo necessário conferir os dois.',
      },
    ],
  },
  footerLabel: 'Auditoria SEO Gratuita (URL)',
};
