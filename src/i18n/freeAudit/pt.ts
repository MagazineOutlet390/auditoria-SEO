import { FreeAuditPageContent } from './types';

export const FREE_AUDIT_PT: FreeAuditPageContent = {
  htmlLang: 'pt-BR',
  ogLocale: 'pt_BR',
  ogLocaleAlternates: ['en_US', 'es_ES'],
  meta: {
    title: 'Auditoria SEO Gratuita de URL | Auditoria SEO',
    description:
      'Faça uma auditoria SEO gratuita de uma página. Confira status HTTP, redirecionamentos, canonical, meta robots, título e H1.',
    ogTitle: 'Auditoria SEO Gratuita de URL | Auditoria SEO',
    ogDescription:
      'Faça uma auditoria SEO gratuita de uma página. Confira status HTTP, redirecionamentos, canonical, meta robots, título e H1.',
    ogImageAlt: 'Auditoria SEO Gratuita — Inspeção técnica de página por URL',
    breadcrumbHome: 'Início',
    breadcrumbTools: 'Ferramentas',
    breadcrumbCurrent: 'Auditoria SEO Gratuita',
    schemaAppName: 'Auditoria SEO Gratuita de URL — Auditoria SEO',
    schemaAppDescription:
      'Faça uma auditoria SEO gratuita de uma página. Confira status HTTP, redirecionamentos, canonical, meta robots, título e H1.',
  },
  hero: {
    kicker: 'Ferramenta Técnica · Inspeção On-Page',
    h1: 'Auditoria SEO Gratuita',
    subtitle:
      'Cole a URL de uma página para conferir o título, a meta description, a canonical e os sinais que podem afetar a indexação no Google. Veja também o status HTTP e para onde a página redireciona.',
    ctaButtonLabel: 'Analisar uma URL',
    scopeNoteTitle: 'Escopo da consulta',
    scopeNoteBody:
      'Inspeção pontual de uma URL por consulta, sem rastreamento completo do domínio.',
  },
  tool: {
    formTitle: 'Inspecionar URL da página',
    urlLabel: 'URL da página para análise',
    urlPlaceholder: 'https://www.exemplo.com.br/pagina',
    urlHint: 'Informe uma URL pública com http:// ou https://.',
    submitButton: 'Analisar página',
    analyzingButton: 'Analisando página...',
    singlePageRule: 'A ferramenta analisa uma página por vez e mostra o resultado nesta tela.',
    previewDisabledTitle: 'Envio desabilitado no ambiente de visualização',
    previewDisabledBody:
      'O envio de consultas está desabilitado neste ambiente de visualização. Nenhum dado simulado é exibido como resultado real.',
    previewEndpointLabel: 'Endpoint configurado:',
    emptyStateTitle: 'O que a análise verifica',
    emptyStateBody: 'Após a consulta, você verá os dados coletados da URL nos campos abaixo.',
    loadingLabel: 'Consultando cabeçalhos HTTP, redirecionamentos e metadados da URL...',
    turnstile: {
      label: 'Verificação de segurança (Cloudflare Turnstile)',
      pendingHint: 'Conclua a verificação do Cloudflare Turnstile antes de analisar a página.',
      verifiedHint: 'Verificação concluída. Você já pode analisar uma página.',
      disabledPreviewNotice:
        'A verificação Cloudflare Turnstile e o envio do formulário permanecem desabilitados neste ambiente de visualização.',
      missingKeyNotice:
        'A verificação Cloudflare Turnstile aguarda a configuração da chave pública do site.',
      requiredError: 'Conclua a verificação de segurança (Cloudflare Turnstile) antes de enviar.',
      widgetError: 'Falha ao validar a verificação de segurança. Tente novamente.',
      resetNotice:
        'A verificação foi redefinida após a tentativa anterior. Confirme novamente para outra consulta.',
    },
    validationErrors: {
      empty: 'Digite uma URL válida para análise.',
      protocol: 'Utilize apenas URLs com protocolo http:// ou https://.',
      invalid: 'Formato de URL inválido. Verifique o domínio e tente novamente.',
      private_host: 'Informe um domínio público acessível pela internet.',
    },
    apiErrors: {
      API_NOT_CONFIGURED:
        'O envio de consultas está desabilitado neste ambiente de visualização.',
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
    missingInHtmlLabel: 'Campo ausente ou vazio no HTML analisado.',
    noRedirectsLabel: 'Nenhum redirecionamento (resposta direta)',
    redirectCountLabel: 'redirecionamento(s)',
    titleMetaGuidance:
      'Revise se a informação principal aparece no início. O texto pode ser cortado nos resultados de busca, dependendo do espaço disponível.',
    http200Note:
      'A URL respondeu com sucesso à consulta. A indexação no Google deve ser verificada separadamente.',
    redirectDestinationPrefix: 'Destino final:',
    redirectDestinationSuffix: 'Confira se esse é o endereço esperado.',
    redirectDestinationFallbackNote:
      'Houve redirecionamento na consulta. Confira se o destino final é o esperado.',
    canonicalElsewhereNote:
      'A canonical declarada aponta para outra URL. Confira se esse é o endereço preferido.',
    h1NoneLabel: 'Nenhum H1 encontrado no HTML analisado.',
    h1SingleLabel: '1 H1 encontrado',
    multipleH1Note: 'H1 encontrados',
    multipleH1Guidance:
      'Confira se o título principal está claro e se os subtítulos seguem uma hierarquia coerente.',
    h1CountUnavailableLabel: 'Contagem de H1 indisponível na resposta da API.',
    h1PartialListTemplate: 'Lista parcial: exibindo {shown} de {total} H1 informados.',
    h1PartialEmptyTemplate:
      'Lista parcial: a API informou {total} H1, mas nenhum texto foi retornado.',
    htmlPartialNotice:
      'Análise parcial. Mostramos os dados encontrados no trecho lido. A contagem de H1 exige a leitura completa da página.',
    missingInPartialHtmlLabel: 'Não identificado no trecho analisado',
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
      eyebrow: 'Próximo passo',
      heading: 'Quer saber o que corrigir primeiro no SEO do seu site?',
      description:
        'Se você encontrou um problema ou quer entender por que suas páginas mais importantes não aparecem nas buscas, uma auditoria profissional avalia o site como um todo e entrega um plano de correções priorizadas pelo impacto no negócio.',
      primaryLinkLabel: 'Solicitar auditoria SEO profissional',
      secondaryLinkLabel: 'Ver planos de auditoria',
      whatsappMessage:
        'Olá, usei a Auditoria SEO Gratuita e gostaria de saber como funciona a auditoria completa para o meu site.',
    },
  },
  editorial: {
    whatWeCheckTitle: 'O que esta auditoria gratuita verifica em cada consulta',
    whatWeCheckLead:
      'Cada consulta lê a resposta HTTP e o documento HTML recebido da URL solicitada, apresentando os nove elementos essenciais para diagnosticar resposta, redirecionamentos, diretivas de indexação e metadados da página.',
    checks: [
      {
        signal: 'Status HTTP',
        summary:
          'Código de resposta retornado pela URL final após eventuais redirecionamentos (como 200, 404 ou 500).',
        whyItMatters:
          'Esse código indica como o destino final respondeu; já os códigos 301, 302, 307 ou 308 ocorridos antes dele são contabilizados na etapa de redirecionamentos.',
      },
      {
        signal: 'Redirecionamentos e URL final',
        summary:
          'Quantidade de saltos ocorridos na cadeia de redirecionamento até alcançar a URL final.',
        whyItMatters:
          'Acompanhar a cadeia de redirecionamentos permite identificar saltos desnecessários, loops de rota e destinos inesperados que aumentam o tempo de resposta.',
      },
      {
        signal: 'Canonical',
        summary:
          'URL preferida declarada pelo próprio site na tag <link rel="canonical"> do HTML recebido.',
        whyItMatters:
          'Funciona como um sinal de consolidação para variações de URL, embora o Google possa selecionar outra URL como canônica conforme os demais sinais da página.',
      },
      {
        signal: 'Meta robots e X-Robots-Tag',
        summary:
          'Diretivas de indexação e seguimento de links extraídas da meta tag HTML e do cabeçalho HTTP.',
        whyItMatters:
          'Uma diretiva noindex orienta os buscadores a não exibir a URL nos resultados, mas o Google precisa conseguir acessar a página para conseguir ler essa instrução.',
      },
      {
        signal: 'Título (Title) e Meta description',
        summary:
          'Texto exato das tags <title> e meta description extraído do código HTML recebido.',
        whyItMatters:
          'Permite conferir se o título e a descrição resumida da página estão definidos corretamente e sem cortes ou ausências no HTML entregue pelo servidor.',
      },
      {
        signal: 'H1',
        summary: 'Cabeçalho(s) <h1> extraído(s) diretamente do código HTML recebido na consulta.',
        whyItMatters:
          'Ajuda a validar a presença, a quantidade e a clareza do título estrutural principal dentro do HTML retornado pela URL.',
      },
    ],
    scopeTitle: 'O que entrega a inspeção gratuita e o que entrega a auditoria profissional',
    scopeLead:
      'Compare o escopo de cada abordagem para escolher a opção mais adequada à etapa atual do seu projeto.',
    scopeComparison: {
      freeLabel: 'Auditoria SEO Gratuita (1 página por consulta)',
      freeItems: [
        'Entrega a leitura pontual de 1 URL por consulta na mesma tela.',
        'Mostra o status HTTP final, a URL de destino e a quantidade de redirecionamentos.',
        'Extrai canonical, meta robots, X-Robots-Tag, title, meta description e H1 do HTML recebido.',
        'Ajuda em validações rápidas após publicar, atualizar ou migrar uma página.',
      ],
      proLabel: 'Auditoria SEO Profissional (Conduzida por Especialista)',
      proItems: [
        'Entrega o mapeamento do domínio inteiro: arquitetura, links internos, páginas órfãs e duplicidade.',
        'Avalia Core Web Vitals, renderização, sitemaps e diretivas de rastreamento no robots.txt.',
        'Identifica canibalização de palavras-chave, lacunas de intenção de busca e gargalos técnicos.',
        'Entrega um plano de ação com correções priorizadas pelo impacto no negócio.',
      ],
    },
    faqTitle: 'Perguntas frequentes sobre a Auditoria SEO Gratuita',
    faqLead: 'Esclarecimentos diretos sobre funcionamento, limites e leitura dos resultados.',
    faqs: [
      {
        question: 'A ferramenta analisa o site inteiro de uma vez?',
        answer:
          'Não. A ferramenta analisa uma página por consulta — a URL informada e eventuais redirecionamentos até o destino final. Para avaliar todas as URLs de um domínio em conjunto, é necessário usar um rastreamento completo do site ou uma auditoria técnica abrangente.',
      },
      {
        question: 'Os resultados ficam salvos ou criam novas páginas indexáveis?',
        answer:
          'Não. Os resultados da análise são exibidos apenas na própria tela durante a sua sessão, sem gerar URLs públicas com parâmetros de consulta nem armazenar histórico visível para buscadores.',
      },
      {
        question: 'Um status HTTP 200 significa que minha página está indexada?',
        answer:
          'O status 200 indica que a URL respondeu com sucesso à consulta. Para saber se uma URL do seu site está indexada, verifique a ferramenta de inspeção de URL no Google Search Console.',
      },
      {
        question: 'Qual a diferença entre Meta robots e X-Robots-Tag?',
        answer:
          'A meta tag robots é inserida dentro do código HTML (<meta name="robots">), enquanto o X-Robots-Tag é enviado no cabeçalho HTTP da resposta do servidor. Em ambos os casos, o Google precisa conseguir acessar a URL sem bloqueio para ler diretivas como noindex.',
      },
    ],
  },
  footerLabel: 'Auditoria SEO Gratuita (URL)',
};
