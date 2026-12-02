import type { GscRegexPageContent } from './types';

export const GSC_REGEX_PT: GscRegexPageContent = {
  lang: 'pt',
  htmlLang: 'pt-BR',
  ogLocale: 'pt_BR',
  ogLocaleAlternates: ['en_US', 'es_ES'],
  meta: {
    title: 'Regex no Google Search Console: Gerador Grátis e Guia SEO',
    description:
      'Descubra palavras-chave e oportunidades comerciais com Regex no Google Search Console. Utilize nosso gerador gratuito, teste expressões e aprenda estratégias de SEO.',
    ogTitle: 'Regex no Google Search Console: Gerador Grátis e Guia SEO | Auditoria SEO',
    ogDescription:
      'Gere e valide expressões regulares compatíveis com o mecanismo RE2 do Google Search Console para descobrir cauda longa, intenção comercial, URLs e canibalização.',
    ogImageAlt:
      'Capa do artigo Regex no Google Search Console exibindo painel de Desempenho com filtro de expressão regular e ferramentas de SEO',
    breadcrumbHome: 'Início',
    breadcrumbBlog: 'Recursos & Guias',
    breadcrumbCurrent: 'Regex no Google Search Console',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    schemaAppName: 'Gerador e Testador Gratuito de Regex para Google Search Console',
    schemaAppDescription:
      'Aplicação web gratuita compatível com Google RE2 para gerar, validar e testar expressões regulares aplicadas à pesquisa de palavras-chave e filtragem de URLs no Google Search Console.',
  },
  hero: {
    kicker: 'Guia completo de SEO · Ferramentas gratuitas',
    h1: 'Google Search Console: como usar Regex para descobrir palavras-chave e aumentar o tráfego orgânico',
    subtitle:
      'Aprenda a identificar palavras-chave de cauda longa, descobrir oportunidades comerciais e transformar os dados do Search Console em inteligência de SEO com nosso gerador gratuito de expressões regulares.',
    authorPrefix: 'Por',
    updatedLabel: 'Atualizado em 02/12/2026',
    readingTimeLabel: 'Ferramenta interativa + guia técnico completo',
    coverImage: {
      src: '/images/tools/regex-google-search-console.webp',
      width: 1600,
      height: 900,
      alt: 'Capa do guia Regex no Google Search Console com painel de Desempenho, filtro personalizado de expressão regular e atalhos para Gerador, Testador RE2, Biblioteca e Calculadora de CTR',
    },
    introParagraphs: [
      'Quem olha o relatório de Desempenho do Google Search Console apenas pela ordenação de cliques costuma enxergar só a ponta do tráfego: termos de marca, poucas buscas amplas e variações óbvias. Quando o site passa a acumular centenas ou milhares de pesquisas reais, analisar linha por linha deixa escapar perguntas recorrentes, termos com intenção de contratação e páginas disputando espaço entre si.',
      'Os filtros com expressões regulares (Regex) no Google Search Console resolvem esse problema dentro da própria interface do Google. Em vez de exportar planilhas o tempo todo ou depender de filtros simples de "contém", uma única expressão compatível com o mecanismo RE2 separa blocos inteiros de buscas ou URLs em segundos.',
      'Abaixo você encontra nosso gerador gratuito, um testador local com o mecanismo RE2 e uma biblioteca pronta para copiar sem cadastro. Em seguida, explicamos passo a passo como transformar esses dados em melhorias reais de conteúdo, arquitetura e conversão.',
    ],
    tocTitle: 'Mapa do guia e das ferramentas',
  },
  generatorSection: {
    id: 'gerador-regex',
    heading: 'Gerador gratuito de Regex para Google Search Console',
    lead:
      'Selecione o objetivo da sua análise, ajuste parâmetros de palavras, idioma ou URLs e copie a expressão validada para colar diretamente no Search Console.',
    quickStepsTitle: 'Como aplicar a expressão gerada em menos de 30 segundos:',
    quickSteps: [
      'Escolha o objetivo no gerador acima (por exemplo: quantidade mínima de palavras, intenção comercial ou filtro de marca) e clique em Copiar Regex.',
      'No relatório de Desempenho do Google Search Console, clique em "+ Adicionar filtro", selecione Consulta (ou Página) e mude o operador para "Personalizada (regex)".',
      'Escolha "Corresponde à regex" para incluir os padrões ou "Não corresponde à regex" para exclusões (como tráfego sem marca) e clique em Aplicar.',
    ],
  },
  sections: {
    whatIsRegex: {
      id: 'o-que-e-regex',
      heading: 'O que é Regex no Google Search Console?',
      paragraphs: [
        'Uma expressão regular, ou Regex, é uma forma de descrever padrões de texto com códigos simples e metacaracteres. Em SEO, em vez de buscar apenas uma palavra fixa, a Regex permite encontrar grupos inteiros de pesquisas. Você pode localizar todas as consultas com quatro ou mais palavras, todas as perguntas feitas pelos usuários ou apenas as URLs de uma subpasta específica.',
        'O Google Search Console passou a aceitar filtros com Regex em abril de 2021, no relatório de Desempenho, tanto para Consultas quanto para Páginas. Esse recurso mudou a rotina de análise técnica porque permite separar buscas pela marca das descobertas orgânicas e mapear a estrutura de URLs direto no painel.',
        'Enquanto o filtro comum de "contém" analisa um trecho por vez, uma Regex combina alternativas com o operador OR (|), marca início (^) e fim (^...$) e conta repetições ({3,}) em uma regra única, fácil de salvar e repetir com toda a equipe.',
      ],
      bullets: [
        'Segmentação de intenções distintas (comercial, informacional, comparativa e local) dentro dos dados reais de visibilidade do site.',
        'Identificação ágil de perguntas feitas pelos usuários antes mesmo de recorrer a ferramentas externas.',
        'Isolamento preciso de subpastas, parâmetros de URL (?utm_, filtros, paginações) e versões de idioma (/en/, /es/) na aba Páginas.',
        'Separação limpa entre pesquisas pelo nome da marca e tráfego genérico utilizando o filtro de exclusão nativo.',
      ],
    },
    howToUse: {
      id: 'como-usar-regex-gsc',
      heading: 'Como usar Regex no Google Search Console',
      paragraphs: [
        'Para aplicar uma expressão no Search Console, você precisa definir duas coisas no filtro: a dimensão avaliada (Consulta ou Página) e a regra de correspondência ("Corresponde à regex" ou "Não corresponde à regex"). A seguir mostramos esse passo a passo com capturas reais da propriedade oficial da Auditoria SEO.',
        'No painel de Desempenho (capturado em 02/12/2026 na janela de 3 meses, entre 31/08/2026 e 02/12/2026), o resumo mostra os quatro indicadores principais: Total de cliques (103 sem filtro), Total de impressões (4,31 mil), CTR média (2,4%) e Posição média (46,5).',
        'Cliques indicam quantas vezes os usuários abriram seu site nos resultados do Google. Impressões mostram quantas vezes suas páginas apareceram na busca. A CTR resulta da divisão entre cliques e impressões, e a posição média resume onde seus resultados apareceram. Lembre-se de que a Regex apenas filtra dados históricos já coletados, sem criar tráfego por conta própria.',
      ],
      bullets: [
        'Passo 1: Acesse o Google Search Console, escolha sua propriedade verificada e abra Desempenho -> Resultados da pesquisa.',
        'Passo 2: Ajuste o intervalo de datas (ex.: últimos 3 meses ou 16 meses para ampliar a amostra) e clique em "+ Adicionar filtro" -> "Consulta" ou "Página".',
        'Passo 3: No seletor de correspondência dentro da janela, altere de "Consultas que contêm" para "Personalizada (regex)".',
        'Passo 4: Escolha entre "Corresponde à regex" (para incluir o padrão) ou "Não corresponde à regex" (para excluir o padrão, técnica essencial para tráfego sem marca).',
        'Passo 5: Cole a expressão regular no campo indicado, respeitando o limite oficial de até 4.096 caracteres, e clique em "Aplicar".',
      ],
    },
    re2Engine: {
      id: 'mecanismo-re2-google',
      heading: 'Como funciona o mecanismo RE2 do Google',
      paragraphs: [
        'Para processar bilhões de consultas sem risco de travamentos por retrocesso excessivo (conhecidos como ReDoS), o Google Search Console usa a biblioteca Google RE2, e não o RegExp padrão de JavaScript ou PCRE. O RE2 garante execução em tempo linear conforme o tamanho do texto.',
        'Por causa dessa limitação de segurança, recursos comuns em tutoriais genéricos da internet não funcionam no Search Console. Lookaheads positivos (?=...), lookaheads negativos (?!...), lookbehinds (?<=... / ?<!...) e backreferences (\\1, \\2) geram erro imediato ao tentar aplicar o filtro.',
        'Outro detalhe importante é que a correspondência é parcial por padrão. Sem âncoras, o termo agencia corresponde a "agencia de seo", "melhor agencia" e "consultoria agencia brasil". Para exigir início exato, fim ou correspondência completa, use as âncoras ^ e $.',
        'Sobre letras maiúsculas e minúsculas, a documentação oficial do Search Console confirma que os filtros Regex são insensíveis a maiúsculas e minúsculas (case-insensitive) por padrão, tanto em Consultas quanto em Páginas. Quando você precisar diferenciar maiúsculas de minúsculas, como ao auditar caminhos /SEO versus /seo na aba Páginas, basta colocar a flag (?-i) no início da expressão. Já a flag (?i) reforça explicitamente a insensibilidade à caixa caso a regra seja reutilizada em outras ferramentas.',
      ],
      table: {
        caption: 'Principais blocos de sintaxe compatíveis com RE2 no Google Search Console',
        headers: ['Elemento', 'Significado técnico no RE2', 'Exemplo prático em SEO', 'Armadilha comum a evitar'],
        rows: [
          ['^ e $', 'Âncoras de início (^) e fim ($) da consulta ou URL', '^auditoria seo$', 'Esquecer $ ao querer correspondência exata'],
          ['|', 'Operador lógico OR (alternância dentro ou fora de grupo)', '(preço|orçamento|contratar)', 'Deixar | vazio no fim: (seo|) casa com tudo'],
          ['(?:...)', 'Grupo não capturante (agrupa sem alocar captura)', '^(?:como|qual)\\s', 'Confundir com (?=...) que falha no RE2'],
          ['{n,m}', 'Quantificador de repetição mínima n até máxima m', '^\\S+(?:\\s+\\S+){2,4}$', 'Aplicar {3,} sobre letras soltas em vez de blocos'],
          ['(?-i) / (?i)', '(?-i) diferencia maiúsculas/minúsculas; (?i) força ignorar caixa (padrão do GSC)', '(?-i)^https?://[^/]+/.*[A-Z]', 'Achar que o GSC diferencia caixa por padrão ou usar /i estilo JS'],
          ['\\', 'Escape de caractere especial literal', '\\?utm_source=', 'Usar ? sem barra ao filtrar URLs com parâmetros'],
        ],
      },
    },
    asciiUnicodeAccents: {
      id: 'falhas-palavras-acentuadas-ascii-unicode',
      heading: 'Por que algumas expressões Regex falham com palavras acentuadas?',
      paragraphs: [
        'Um dos erros mais frequentes em guias de SEO no Brasil, na América Latina e na Europa vem da cópia direta de expressões criadas para o inglês, como ^\\w+(?:\\s+\\w+){3,}$. Muitos analistas supõem que \\w significa "qualquer letra de qualquer idioma". Porém, no Google RE2, \\w segue uma definição estritamente ASCII e aceita apenas [0-9A-Za-z_].',
        'Por conta disso, qualquer letra com acento ou cedilha (como á, é, í, ó, ú, ã, õ, ç ou ñ) cai na classe inversa \\W, que engloba qualquer caractere fora de [0-9A-Za-z_], incluindo espaços, hífens, pontuação e letras acentuadas. Quando uma expressão usa \\w+ para representar palavras entre ^ e $, uma única letra acentuada no meio da pesquisa quebra a correspondência completa e exclui a busca do relatório sem nenhum aviso.',
        'Testamos esse comportamento diretamente no mecanismo RE2 (re2js) integrado nesta página usando quatro exemplos:',
        '• "como fazer auditoria seo" (4 blocos, apenas ASCII): corresponde tanto a ^\\w+(?:\\s+\\w+){3,}$ quanto a ^\\S+(?:\\s+\\S+){3,}$.',
        '• "como melhorar posição orgânica" (4 blocos, acentos em "posição" e "orgânica"): FALHA em ^\\w+(?:\\s+\\w+){3,}$, mas CORRESPONDE em ^\\S+(?:\\s+\\S+){3,}$.',
        '• "agência de seo técnico" (4 blocos, acentos em "agência" e "técnico"): FALHA em ^\\w+(?:\\s+\\w+){3,}$, mas CORRESPONDE em ^\\S+(?:\\s+\\S+){3,}$.',
        '• "consultoria seo para empresas" (4 blocos, apenas ASCII): corresponde a ambas as expressões.',
        'Para não excluir buscas legítimas em português e espanhol, nosso gerador troca \\w+ por \\S+ por padrão. Vale manter a precisão técnica: \\S+ não funciona como um analisador linguístico universal de palavras em qualquer idioma, nem separa pontuação ou hífens colados ao termo. Ele simplesmente captura blocos contínuos sem espaço ASCII (\\s), enquanto \\p{L}+ restringe a letras Unicode. Para buscas digitadas em português e espanhol no Search Console, \\S+ resolve o problema dos acentos com segurança e execução linear em RE2.',
        'A captura abaixo (PRINT 03, feita em 02/12/2026) mostra um filtro aplicado no relatório de 3 meses da Auditoria SEO, exibindo 18 cliques, 1,85 mil impressões, CTR média de 1,0% e posição média de 48,8. Nessa coleta, a expressão usada foi ^\\w+(?:\\s+\\w+){3,}$. Como a etiqueta do Search Console na tela resume o filtro como "Consulta: Personalizada (re...", registramos esse detalhe abertamente: a imagem mostra os números reais daquele teste com \\w, enquanto a vantagem prática de \\S+ com acentos vem das regras documentadas do RE2 e dos testes locais no nosso validador.',
        'Lembre também que a Regex apenas filtra dados que a propriedade já recebeu; ela não gera novos cliques sozinha. O crescimento orgânico vem das melhorias aplicadas no site após interpretar esses números.',
      ],
      table: {
        caption:
          'Comparativo técnico verificado na especificação RE2 e em testes reais no mecanismo re2js integrado nesta página',
        headers: ['Classe / Expressão', 'Escopo no RE2', '"como fazer auditoria seo"', '"como melhorar posição orgânica"', '"agência de seo técnico"'],
        rows: [
          ['\\w / \\W', '\\w = ASCII [0-9A-Za-z_]; \\W = qualquer caractere fora de \\w (espaços, pontuação e acentos)', 'Letras casam com \\w; espaços casam com \\W', 'ç, ã, â e espaços caem em \\W (quebrando \\w+)', 'ê, é e espaços caem em \\W (quebrando \\w+)'],
          ['\\s / \\S', 'Espaço ASCII vs. qualquer caractere sem espaço (inclui pontuação colada)', 'Espaços em \\s; blocos em \\S+', 'ç, ã, â preservados dentro de \\S+', 'ê, é preservados dentro de \\S+'],
          ['\\d', 'Dígitos numéricos ASCII [0-9] (não casa letras)', 'Não casa letras', 'Não casa letras', 'Não casa letras'],
          ['\\p{L}', 'Propriedade Unicode Letter (qualquer letra, incluindo acentos e ç; não casa dígitos ou espaços)', 'Casa todas as letras ASCII', 'Casa letras acentuadas (ç, ã, â)', 'Casa letras acentuadas (ê, é)'],
          ['^\\w+(?:\\s+\\w+){3,}$', 'Exige 4+ blocos estritamente ASCII', 'Corresponde (true)', 'Excluída pelo filtro (false)', 'Excluída pelo filtro (false)'],
          ['^\\S+(?:\\s+\\S+){3,}$', 'Exige 4+ blocos separados por espaço', 'Corresponde (true)', 'Corresponde (true)', 'Corresponde (true)'],
        ],
      },
    },
    longTailVsLength: {
      id: 'palavras-chave-cauda-longa-regex',
      heading: 'Como descobrir palavras-chave de cauda longa com Regex',
      paragraphs: [
        'Um equívoco comum em SEO é tratar "consulta com 4 ou mais palavras" como sinônimo exato de cauda longa (long-tail). Na prática, cauda longa descreve termos com menor volume individual de buscas quando comparados aos termos mais amplos do mercado, e não apenas o tamanho da frase.',
        'Uma pesquisa técnica curta de 2 palavras, como "re2 regex", pode ser bem mais específica e restrita do que uma busca popular de 5 palavras repetida todos os dias. Mesmo assim, filtros por número de palavras (^\\S+(?:\\s+\\S+){3,}$ para 4+ termos, ^\\S+(?:\\s+\\S+){4,}$ para 5+ termos ou ^\\S+(?:\\s+\\S+){2,4}$ para faixas médias) funcionam muito bem no Search Console para tirar termos amplos demais da tela e revelar perguntas, detalhes técnicos e intenções específicas.',
        'Ao ordenar esse recorte por Impressões e observar a Posição Média, você encontra rapidamente dois tipos de oportunidade: dúvidas detalhadas em que o site já aparece na página 2 ou 3 sem um tópico dedicado, e consultas bem específicas com CTR baixa apesar da boa aderência ao assunto.',
      ],
      codeExamples: [
        {
          label: 'Exatamente 3 palavras (compatível com acentos)',
          code: '^\\S+(?:\\s+\\S+){2}$',
          note: 'Útil para isolar modificadores intermediários de serviço ou produto.',
        },
        {
          label: '4 ou mais palavras (compatível com acentos)',
          code: '^\\S+(?:\\s+\\S+){3,}$',
          note: 'Base recomendada em português e espanhol para consultas detalhadas sem perder acentos.',
        },
        {
          label: 'Faixa controlada entre 3 e 5 palavras',
          code: '^\\S+(?:\\s+\\S+){2,4}$',
          note: 'Evita termos genéricos de 1–2 palavras e também frases extensas fora do padrão.',
        },
      ],
    },
    commercialOpportunities: {
      id: 'oportunidades-comerciais-gsc',
      heading: 'Como identificar oportunidades comerciais no Google Search Console',
      paragraphs: [
        'Nem todo clique orgânico gera receita da mesma forma. Quando você filtra o Search Console por palavras ligadas à contratação (como "contratar", "consultoria", "orçamento", "preço", "especialista" ou "serviços" em português; "hire", "consultant", "agency", "pricing", "quote" ou "services" em inglês; e "contratar", "consultoría", "presupuesto", "precio" ou "agencia" em espanhol), fica fácil separar consultas de fundo de funil que costumam ficar misturadas a artigos informativos.',
        'Tenha sempre um cuidado simples ao analisar esses termos: filtros por palavra funcionam como pista inicial, não como prova definitiva. Alguém que busca "preço auditoria seo" provavelmente avalia contratar o serviço, mas "planilha preço auditoria seo gratis" pode indicar busca por modelo pronto. Confira a consulta completa, a URL associada na aba Páginas e o que o Google exibe hoje na primeira página.',
        'Se uma busca claramente comercial gera impressões apenas em um artigo do blog, em vez da página de serviço, você acaba de encontrar uma oportunidade direta. Ajuste os links internos do artigo para a página comercial, reforce o texto de venda com respostas objetivas e adicione chamadas claras para contato.',
      ],
      codeExamples: [
        {
          label: 'Intenção comercial (Português)',
          code: '(?i)(contratar|consultoria|orçamento|preço|especialista|serviços)',
        },
        {
          label: 'Intenção comercial (Inglês — Mercado EUA)',
          code: '(?i)(hire|consultant|agency|pricing|quote|services)',
        },
        {
          label: 'Intenção comercial (Espanhol)',
          code: '(?i)(contratar|consultoría|consultoria|presupuesto|precio|especialista|agencia|servicios)',
        },
      ],
    },
    contentOpportunities: {
      id: 'oportunidades-conteudo-gsc',
      heading: 'Como identificar oportunidades de conteúdo',
      paragraphs: [
        'Enquanto os filtros comerciais apontam para páginas de serviço, os filtros informativos mostram exatamente quais dúvidas o público tenta resolver ao encontrar seu site. Pesquisas começando por "como", "qual", "quais", "quando", "onde", "por que" ou "quanto" muitas vezes revelam subtemas que ainda não ganharam um subtítulo H2 ou H3 claro nos artigos publicados.',
        'Agrupar formatos como checklist, guia, tutorial, comparativo, relatório, template, exemplos ou "diferença entre" também aponta conteúdos que atraem referências e links naturais. Quando várias dúvidas próximas somam milhares de impressões espalhadas, fica mais fácil decidir entre ampliar um artigo que já existe ou criar um guia específico com aprofundamento real.',
      ],
      codeExamples: [
        {
          label: 'Consultas interrogativas em português',
          code: '(?i)^(como|qual|quais|quando|onde|por que|quanto)(\\s|$)',
        },
        {
          label: 'Conteúdos técnicos, guias e templates',
          code: '(?i)(checklist|audit|report|guide|template|guia|tutorial|exemplos)',
        },
      ],
    },
    brandedVsNonBranded: {
      id: 'consultas-marca-e-sem-marca',
      heading: 'Como separar consultas de marca e sem marca',
      paragraphs: [
        'Misturar pesquisas pelo nome da marca (Branded) com descobertas genéricas (Non-Branded) distorce a leitura do crescimento em SEO. Se campanhas de marca ou indicações aumentam a procura pelo nome da empresa, o gráfico geral pode subir mesmo quando o alcance para novos clientes está parado.',
        'Como o RE2 não aceita lookahead negativo (?!...), o método mais seguro é usar a mesma regra com dois filtros diferentes: escolha "Corresponde à regex" para medir buscas pela marca, e troque para "Não corresponde à regex" com o mesmo padrão para isolar o tráfego sem marca.',
        'Há um ponto prático essencial quando o nome da empresa coincide com um termo comum do setor, como acontece com "auditoria seo". Essa expressão carrega duplo sentido: tanto pode representar um usuário procurando diretamente a agência Auditoria SEO quanto alguém pesquisando o serviço genérico de auditoria de SEO. Por isso, ao aplicar esse padrão de marca, avalie as páginas exibidas e o histórico das consultas em vez de tratar toda ocorrência de "auditoria seo" como fidelidade pura à marca.',
      ],
      codeExamples: [
        {
          label: 'Padrão personalizável de marca (aplicar em Corresponde OU Não corresponde)',
          code: '(?i)(auditoria ?seo|auditoriaseo|wesley vieira)',
          note: 'Adapte para os nomes e siglas da sua empresa; se a marca contiver termos genéricos do setor, revise a aba Páginas para separar demanda navegacional de demanda genérica.',
        },
      ],
    },
    urlAnalysis: {
      id: 'regex-analisar-urls',
      heading: 'Como utilizar Regex para analisar URLs',
      paragraphs: [
        'Muita gente só usa Regex na aba Consultas e esquece da aba Páginas, onde o filtro ajuda bastante a revisar a estrutura do site. Separar apenas o diretório do blog (/blog/), comparar subpastas de idiomas (/en/ ou /es/) ou isolar páginas comerciais mostra rapidamente qual tipo de página puxa cliques, CTR e impressões.',
        'Em auditorias técnicas, dois padrões se destacam: buscar URLs com ponto de interrogação literal (\\?), para enxergar parâmetros de campanha ou filtros recebendo impressões, e localizar URLs paginadas (/page/[0-9]+) que competem com páginas principais. Vale um cuidado na leitura: ver uma URL com parâmetro no relatório de Desempenho mostra quais endereços receberam impressões ou cliques segundo as regras de atribuição canônica do Search Console, mas não comprova por si só um erro de indexação. Confirme sempre na ferramenta Inspeção de URL antes de mexer em tags canônicas ou no robots.txt.',
      ],
      codeExamples: [
        {
          label: 'Isolar URLs de versões internacionais',
          code: '^https?://[^/]+/(en|es)(/|$)',
        },
        {
          label: 'Identificar parâmetros de URL no relatório (escape literal em ?)',
          code: '\\?',
        },
      ],
    },
    librarySection: {
      id: 'biblioteca-regex-seo',
      heading: 'Biblioteca de expressões Regex para SEO',
      lead:
        'Explore 29 expressões regulares documentadas, organizadas em 11 categorias práticas e previamente validadas no mecanismo Google RE2. Copie diretamente ou carregue qualquer expressão no Testador logo abaixo.',
    },
    testerSection: {
      id: 'testador-regex-gsc',
      heading: 'Testador de Regex para Google Search Console',
      lead:
        'Valide sua expressão localmente contra consultas ou URLs reais antes de levá-la ao Search Console. O validador usa a biblioteca re2js no próprio navegador, aplica correspondência parcial e ignora maiúsculas/minúsculas por padrão (aceitando (?-i) para diferenciação exata) e bloqueia recursos incompatíveis como lookaheads.',
    },
    postMiningGrowth: {
      id: 'transformar-consultas-crescimento',
      heading: 'Como transformar consultas em oportunidades de crescimento orgânico',
      paragraphs: [
        'Encontrar boas consultas com Regex é só o ponto de partida. Ver uma pesquisa com 400 impressões na posição 18 não significa que você deva publicar um artigo novo na hora. Primeiro, cruze a consulta com a aba Páginas, confira a intenção dos resultados no Google e entenda por que a URL atual ainda não subiu.',
        'Mantenha também clareza sobre o que os números do Search Console medem: impressões mostram quantas vezes suas próprias páginas apareceram, não o volume total de buscas do mercado. Além disso, o Google oculta consultas muito raras ou anonimizadas por privacidade, e nenhuma Regex consegue recuperar esses dados ocultos.',
      ],
      bullets: [
        'Consultas com impressões relevantes nas posições 6 a 20 (faixa de aproximação à primeira página): boas candidatas para melhorar título, subtítulos H2 e links internos na URL já posicionada.',
        'Consultas comerciais apontando para artigos do blog: oportunidade de criar ou fortalecer a página de serviço com ligação contextual bidirecional.',
        'Consultas informacionais conectadas a conteúdo já existente: verifique se a dúvida aparece apenas de passagem e merece uma seção estruturada dedicada.',
        'Consultas revelando subintenções não atendidas: avalie se a cobertura do tema exige um novo guia aprofundado ou tabela comparativa.',
        'Consultas associadas a páginas inadequadas (ex.: homepage ranqueando para dúvida técnica específica): realinhe a arquitetura interna apontando âncoras descritivas para a URL correta.',
      ],
    },
    prioritizationMatrix: {
      id: 'matriz-priorizacao-palavras-chave',
      heading: 'Como priorizar palavras-chave encontradas no Search Console',
      paragraphs: [
        'Para evitar dispersão editorial, recomendamos avaliar cada grupo de consultas filtradas sob 12 critérios objetivos antes de colocá-lo na fila de produção ou otimização: impressões acumuladas, cliques atuais, CTR, posição média, intenção de busca predominante na SERP, relevância comercial para os serviços da empresa, URL atualmente associada, adequação do conteúdo existente, competitividade dos concorrentes na primeira página, potencial de conversão, esforço técnico/editorial necessário e risco de sobreposição editorial.',
        'A matriz abaixo sintetiza a decisão prática após cruzar esses 12 fatores:',
      ],
      table: {
        caption: 'Matriz prática de priorização após a filtragem com Regex (12 critérios consolidados)',
        headers: ['Cenário identificado no GSC', 'Sinais observados', 'Risco de sobreposição', 'Ação recomendada'],
        rows: [
          ['Quick Win de CTR / Posição (Pos. 4–12)', 'Impressões relevantes + intenção alinhada à URL atual + CTR abaixo do esperado (zona prioritária de revisão)', 'Baixo (atua na mesma URL)', 'Otimizar Title, Meta Description, H2s e links internos da página existente'],
          ['Desalinhamento comercial', 'Consulta comercial caindo em artigo genérico ou página inadequada', 'Médio se duplicar tema', 'Ajustar arquitetura interna e fortalecer página comercial dedicada'],
          ['Subintenção não atendida no artigo', 'Consultas de 4+ palavras ou perguntas ausentes no texto atual', 'Baixo ao expandir seção', 'Atualizar página existente com seção H2/H3, tabela e exemplos práticos'],
          ['Lacuna temática independente', 'Intenção autônoma não coberta em nenhuma URL + competitividade viável', 'Baixo se intenção for única', 'Planejar nova página ou guia pilar linkado ao silo semântico correspondente'],
        ],
      },
    },
    cannibalizationMapping: {
      id: 'evitar-canibalizacao-palavras-chave',
      heading: 'Como evitar a canibalização de palavras-chave',
      paragraphs: [
        'Antes de sair criando novas páginas para cada variação descoberta via Regex, execute o fluxo de mapeamento entre consultas e URLs. Ter duas URLs recebendo impressões para uma mesma consulta no Search Console não comprova isoladamente canibalização, especialmente quando uma é a página comercial de serviço e a outra é um tutorial aprofundado atendendo intenções complementares na jornada.',
        'A suspeita de canibalização merece intervenção apenas quando há alternância instável de URLs competindo pela mesma intenção de busca, sobreposição substancial de conteúdo entre elas, estagnação do desempenho histórico agregado e perda de clareza sobre qual página representa a fonte principal do tema.',
      ],
      bullets: [
        '1. Identificar uma consulta ou padrão temático relevante ao filtrar com Regex.',
        '2. Clicar na consulta ou aplicar filtro exato (Consulta -> É exatamente...).',
        '3. Acessar a aba Páginas mantendo o filtro da consulta ativo.',
        '4. Identificar todas as URLs que receberam impressões ou cliques para aquela pesquisa.',
        '5. Analisar nos resultados atuais do Google qual é a intenção dominante da consulta.',
        '6. Verificar se já existe conteúdo adequado para atender plenamente ao usuário.',
        '7. Priorizar a otimização e consolidação de autoridade na página principal existente sempre que a intenção coincidir.',
        '8. Considerar a criação de uma nova página apenas quando houver justificativa clara de intenção distinta.',
      ],
    },
    calculatorSection: {
      id: 'calculadora-potencial-organico',
      heading: 'Calculadora de potencial de tráfego orgânico',
      lead:
        'Utilize os números observados no seu recorte Regex (impressões e cliques atuais) para simular matematicamente o impacto de melhorias de CTR sob impressões constantes.',
    },
    videoSection: {
      id: 'tutorial-complementar-video',
      heading: 'Tutorial complementar em vídeo',
      lead:
        'Como complemento visual às instruções deste guia, incorporamos o tutorial externo em inglês "How To Use Regex (Regular Expression) In Google Search Console", publicado pelo criador piotrseo. O vídeo atua exclusivamente como referência didática complementar.',
      videoTitle: 'How To Use Regex (Regular Expression) In Google Search Console — piotrseo',
      attributionNote:
        'Conteúdo audiovisual externo produzido pelo criador piotrseo em inglês (ID: 39dJubawn0U). O player do YouTube só é carregado após seu clique para preservar o desempenho e a estabilidade visual da página.',
      timestampsHeading: 'Capítulos do vídeo (piotrseo):',
      timestampsSummaryNote:
        'Marcadores de capítulo correspondentes à estrutura original do vídeo em inglês publicado pelo criador piotrseo.',
      timestamps: [
        { time: '02:48', label: 'Start with (consultas que começam com um termo)' },
        { time: '03:36', label: 'End with (consultas que terminam com um termo)' },
        { time: '04:17', label: 'OR (operador lógico OR)' },
        { time: '04:38', label: 'Combine parenthesis (agrupamento com parênteses)' },
        { time: '05:50', label: 'Long tail queries / keywords (consultas mais extensas)' },
        { time: '06:27', label: 'Combine parenthesis — segundo exemplo prático' },
        { time: '07:03', label: 'Filtering intent queries with Regex (filtragem por intenção)' },
        { time: '09:23', label: 'Brand vs non brand (consultas de marca e sem marca)' },
        { time: '10:15', label: 'Filtering URLs using regex (filtragem de URLs na aba Páginas)' },
      ],
      watchOnYoutubeLabel: 'Assistir diretamente no YouTube',
      playButtonLabel: 'Carregar e reproduzir vídeo no YouTube (conteúdo em inglês)',
    },
    limitationsAndMistakes: {
      id: 'limitacoes-erros-comuns',
      heading: 'Limitações e erros comuns ao utilizar Regex',
      paragraphs: [
        'Mesmo analistas experientes cometem deslizes que invalidam recortes no Search Console. Conhecer as barreiras técnicas do mecanismo RE2 e as características estatísticas do relatório evita interpretações distorcidas:',
      ],
      bullets: [
        'Tentar usar lookaheads (?= / ?!), lookbehinds (?<= / ?<!) ou backreferences (\\1): o RE2 rejeita todos esses construtos. Para exclusões, utilize sempre o filtro "Não corresponde à regex".',
        'Ignorar a distinção ASCII de \\w em português e espanhol: expressões baseadas em \\w+ excluem silenciosamente palavras com acentos e cedilha.',
        'Esquecer que o filtro é parcial por padrão: sem ^ e $, o padrão "seo" captura qualquer termo que contenha essa sequência em qualquer posição.',
        'Não escapar metacaracteres como ?, . ou + em URLs ou termos literais (por exemplo, ? isolado significa opcionalidade, exigindo \\?). Já a barra normal / é um caractere comum e não precisa de barra invertida (\\/) no Google Search Console.',
        'Ultrapassar o limite oficial de 4.096 caracteres por expressão no Google Search Console em listas gigantes de termos de marca ou cidades.',
        'Confundir impressões filtradas com volume total de buscas de mercado ou esperar que Regex recupere consultas anonimizadas ocultas por privacidade no Search Console.',
        'Tratar a exibição de várias URLs para uma mesma consulta como prova automática de canibalização sem investigar intenção e sobreposição editorial.',
      ],
    },
    faqSection: {
      id: 'perguntas-frequentes-regex-gsc',
      heading: 'Perguntas frequentes',
      lead: 'Respostas diretas sobre compatibilidade técnica, limites e aplicação prática no Google Search Console.',
      items: [
        {
          question: 'O Google Search Console aceita qualquer expressão regular de JavaScript ou Python?',
          answer:
            'Não. O Google Search Console utiliza o mecanismo Google RE2, que executa correspondência em tempo linear e não oferece suporte a lookaheads, lookbehinds, backreferences nem quantificadores possessivos. Além disso, cada expressão tem limite máximo documentado de 4.096 caracteres.',
        },
        {
          question: 'Por que ^\\S+(?:\\s+\\S+){3,}$ funciona melhor com português e espanhol do que ^\\w+(?:\\s+\\w+){3,}$?',
          answer:
            'No mecanismo RE2, a classe \\w abrange apenas caracteres ASCII ([0-9A-Za-z_]). Palavras com acentos (como "posição", "orgânica", "agência" ou "técnico") quebram a correspondência com \\w+ quando há âncoras de início e fim. Já \\S+ captura blocos sem espaço preservando caracteres acentuados.',
        },
        {
          question: 'Como excluir pesquisas com o nome da minha empresa se RE2 não aceita (?!...)?',
          answer:
            'Crie uma expressão positiva listando as variações da marca com operador OR — por exemplo (suamarca|sua marca) — e selecione a opção "Não corresponde à regex" dentro do filtro Consulta -> Personalizada (regex) do Google Search Console.',
        },
        {
          question: 'O filtro Regex diferencia maiúsculas de minúsculas no Search Console?',
          answer:
            'Não por padrão. Conforme a documentação oficial do Google Search Console, os filtros Regex ignoram diferenças entre maiúsculas e minúsculas por padrão (case-insensitive) tanto para Consultas quanto para Páginas. Se precisar auditar letras maiúsculas específicas (como /SEO versus /seo), adicione a flag (?-i) no início da expressão.',
        },
        {
          question: 'O gerador e o testador desta página armazenam minhas palavras-chave ou URLs?',
          answer:
            'Não. Todo o processamento, incluindo geração de expressões, validação com re2js e simulação da calculadora, ocorre localmente no seu navegador, sem transmissão das consultas ou expressões digitadas para servidores externos ou eventos de analytics.',
        },
      ],
    },
    referencesSection: {
      id: 'referencias-tecnicas',
      heading: 'Referências técnicas',
      lead: 'Documentação primária verificável utilizada como base técnica para as expressões, regras de compatibilidade e metodologia apresentadas neste guia:',
      items: [
        {
          title: 'Google Search Console — Filtrar dados por expressão regular (Regex personalizada)',
          source: 'Google Search Console Ajuda',
          url: 'https://support.google.com/webmasters/answer/17011165',
          note: 'Documentação oficial confirmando que filtros Regex ignoram maiúsculas/minúsculas por padrão, o uso de (?-i) para diferenciar caixa, uso de (?i), sintaxe RE2 e limite de 4.096 caracteres.',
        },
        {
          title: 'Google Search Console — Relatório de desempenho na Pesquisa',
          source: 'Google Search Console Ajuda',
          url: 'https://support.google.com/webmasters/answer/7576553',
          note: 'Documentação oficial sobre métricas (cliques, impressões, CTR, posição) e atribuição de URL canônica no relatório de Desempenho.',
        },
        {
          title: 'Google RE2 — Documentação oficial de sintaxe',
          source: 'GitHub Google RE2 Wiki',
          url: 'https://github.com/google/re2/wiki/Syntax',
          note: 'Referência oficial sobre definição ASCII de \\w, suporte a classes Unicode \\p{L}, flags inline (?i)/(?-i) e ausência de lookarounds/backreferences.',
        },
        {
          title: 'Regex filters in the Performance report (Anúncio oficial)',
          source: 'Google Search Central Blog',
          url: 'https://developers.google.com/search/blog/2021/04/search-console-performance-report-regex',
          note: 'Especificação do comportamento parcial por padrão e orientações iniciais de uso para consultas e URLs.',
        },
        {
          title: 'Creating helpful, reliable, people-first content',
          source: 'Google Search Central',
          url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
          note: 'Diretrizes editoriais sobre utilidade real pós-clique, clareza autoral e cobertura aprofundada sem preenchimento artificial.',
        },
        {
          title: 'Search Engine Optimization (SEO) Starter Guide',
          source: 'Google Search Central',
          url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
          note: 'Fundamentos oficiais sobre arquitetura de URLs, títulos, descrições e organização temática sem canibalização artificial.',
        },
      ],
    },
  },
  prints: {
    zoomLabel: 'Ampliar captura real',
    closeLabel: 'Fechar visualização',
    print1: {
      id: 'print1',
      src: '/images/tools/gsc-relatorio-desempenho-auditoria-seo.webp',
      width: 1672,
      height: 940,
      alt: 'Painel de Desempenho do Google Search Console da propriedade auditoriaseo.com.br exibindo 103 cliques, 4,31 mil impressões, CTR média de 2,4% e posição média de 46,5 em 3 meses',
      caption:
        'PRINT 01 — Captura real do relatório de Desempenho (3 meses: 31/08/2026 a 02/12/2026) da propriedade auditoriaseo.com.br no Google Search Console: 103 cliques, 4,31 mil impressões, CTR de 2,4% e posição média de 46,5 antes da aplicação de filtros Regex.',
    },
    print2: {
      id: 'print2',
      src: '/images/tools/gsc-filtro-personalizado-regex.webp',
      width: 1366,
      height: 768,
      alt: 'Janela Consulta do Google Search Console com as opções Personalizada (regex) e Corresponde à regex selecionadas',
      caption:
        'PRINT 02 — Modal Consulta no Google Search Console mostrando onde selecionar "Personalizada (regex)" e alternar entre "Corresponde à regex" (inclusão) e "Não corresponde à regex" (exclusão).',
    },
    print3: {
      id: 'print3',
      src: '/images/tools/gsc-resultado-filtro-regex-auditoria-seo.webp',
      width: 1672,
      height: 940,
      alt: 'Relatório de Desempenho do Google Search Console com filtro Personalizada (regex) aplicado exibindo 18 cliques, 1,85 mil impressões, CTR de 1,0% e posição média de 48,8',
      caption:
        'PRINT 03 — Captura coletada em 02/12/2026 com filtro Regex aplicado no recorte de 3 meses: 18 cliques, 1,85 mil impressões, CTR média de 1,0% e posição média de 48,8. Nota metodológica: a expressão aplicada durante a coleta foi ^\\w+(?:\\s+\\w+){3,}$, mas o chip resumido do Search Console não exibe a sintaxe integral na tela. Regex apenas segmenta dados já existentes — não gera cliques diretamente.',
    },
  },
  authorBox: {
    heading: 'Sobre o autor',
    name: 'Wesley Vieira',
    role: 'Fundador da Auditoria SEO & Especialista em SEO e Tráfego',
    bio: 'Fundador e responsável pela Auditoria SEO, agência de marketing digital especializada em Google Ads e SEO. Mais de 4 anos como gestor de tráfego e SEO, certificado pelo Google.',
  },
  contextualCta: {
    kicker: 'Da Análise à Execução Técnica',
    heading: 'Encontrou oportunidades no Search Console e precisa estruturar um plano de crescimento?',
    description:
      'A utilização do gerador, do testador e da biblioteca permanece 100% gratuita. Quando quiser transformar dados do Search Console em arquitetura técnica, correções de indexação e ganho comercial consistente, conheça as auditorias e planos da Auditoria SEO.',
    primaryLabel: 'Conhecer Auditorias e Planos de SEO',
    secondaryLabel: 'SEO Local & Google Maps',
    secondaryRouteKey: 'localSeo',
  },
  relatedLinks: {
    heading: 'Continue aprofundando sua análise de SEO',
    items: [
      {
        title: 'Auditoria Técnica de SEO: guia completo de rastreamento e indexação',
        description:
          'Entenda como diagnosticar gargalos técnicos de arquitetura, status HTTP, Core Web Vitals e indexação.',
        to: '/blog/auditoria-tecnica-seo',
      },
      {
        title: 'Auditoria SEO On-Page: otimização de headings, intenção e semântica',
        description:
          'Aprenda a transformar os achados do Search Console em ajustes práticos de título, conteúdo e links internos.',
        to: '/blog/auditoria-seo-on-page',
      },
      {
        title: 'SEO Local: como fortalecer sua presença regional e no Google Maps',
        description:
          'Combine filtros de intenção geográfica no Search Console com otimização do Perfil da Empresa no Google.',
        to: '/seo-local',
      },
    ],
  },
};
