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
    ogImageAlt: 'Gerador gratuito de Regex compatível com RE2 para Google Search Console — Auditoria SEO',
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
    kicker: 'Pillar Guide & Ferramenta Gratuita · RE2 Engine',
    h1: 'Google Search Console: como usar Regex para descobrir palavras-chave e aumentar o tráfego orgânico',
    subtitle:
      'Aprenda a identificar palavras-chave de cauda longa, descobrir oportunidades comerciais e transformar os dados do Search Console em inteligência de SEO com nosso gerador gratuito de expressões regulares.',
    authorPrefix: 'Por',
    updatedLabel: 'Atualizado em 02/12/2026',
    readingTimeLabel: 'Ferramenta interativa + guia técnico completo',
    introParagraphs: [
      'Quem analisa o relatório de Desempenho do Google Search Console apenas pela ordenação padrão de cliques costuma enxergar a superfície do tráfego: poucas consultas amplas, termos de marca e variações óbvias. Quando a propriedade acumula centenas ou milhares de termos reais digitados por usuários, a leitura linha a linha deixa escapar padrões decisivos de intenção comercial, perguntas recorrentes, subpastas com gargalos e páginas disputando o mesmo espaço na busca.',
      'A filtragem por expressões regulares (Regex) no Google Search Console resolve exatamente esse problema de escala e granularidade. Em vez de exportar planilhas manualmente a cada verificação ou depender exclusivamente de filtros simples de "contém", uma única expressão compatível com o mecanismo RE2 segmenta instantaneamente blocos inteiros de demanda orgânica dentro da interface oficial do Google.',
      'Logo abaixo, disponibilizamos nosso gerador gratuito e um testador local com o próprio mecanismo RE2 para que você monte, copie e valide seus filtros sem cadastro — seguido da metodologia completa para transformar consultas mineradas em decisões editoriais, técnicas e comerciais.',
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
        'Expressão regular — abreviada como Regex — é uma linguagem formal baseada em metacaracteres usada para descrever padrões de texto em mecanismos de recuperação de informação e processamento de strings. No ambiente de SEO, em vez de buscar apenas uma palavra fixa, uma regex instrui o sistema a localizar estruturas inteiras: qualquer consulta com quatro ou mais palavras, qualquer pergunta iniciada por um pronome interrogativo ou qualquer URL pertencente a um diretório específico.',
        'Em abril de 2021, o Google Search Console incorporou o suporte nativo a filtros de Regex no relatório de Desempenho tanto para a dimensão Consulta quanto para a dimensão Página. Na prática de engenharia de busca e auditoria técnica, esse recurso mudou a forma como especialistas investigam intenção de pesquisa, separam buscas navegacionais de marca (Branded) de descobertas genéricas (Non-Branded) e auditam padrões estruturais de URLs indexadas.',
        'Diferentemente de filtros comuns ("Consulta que contém..."), que avaliam apenas uma substring por vez, a correspondência por padrões com Regex permite combinar alternativas com operador lógico OR (|), exigir posições de início (^) ou término ($), quantificar blocos lexicais ({3,}) e agrupar modificadores semânticos de forma reproduzível por toda a equipe.',
      ],
      bullets: [
        'Segmentação de intenções distintas (comercial, informacional, comparativa e local) dentro dos dados reais de visibilidade da propriedade.',
        'Identificação ágil de perguntas feitas pelos usuários antes mesmo de abrir ferramentas terceiras.',
        'Isolamento preciso de subpastas, parâmetros de URL (?utm_, filtros, paginações) e versões internacionais (/en/, /es/) na aba Páginas.',
        'Separação limpa entre consultas de marca e aquisição orgânica sem marca utilizando o operador de exclusão nativo.',
      ],
    },
    howToUse: {
      id: 'como-usar-regex-gsc',
      heading: 'Como usar Regex no Google Search Console',
      paragraphs: [
        'O fluxo operacional no Google Search Console exige atenção a dois pontos fundamentais: a dimensão escolhida (Consulta ou Página) e a relação lógica aplicada ao padrão ("Corresponde à regex" ou "Não corresponde à regex"). Abaixo documentamos esse processo passo a passo utilizando capturas reais da propriedade oficial da Auditoria SEO.',
        'No painel de Desempenho (capturado em 02/12/2026 com janela de 3 meses entre 31/08/2026 e 02/12/2026), o gráfico principal exibe os quatro indicadores centrais da propriedade: Total de cliques (103 no período sem filtro), Total de impressões (4,31 mil), CTR média (2,4%) e Posição média (46,5). Cada métrica responde a recortes distintos quando filtrada.',
        'Cliques representam quantas vezes usuários selecionaram um resultado da propriedade na SERP; impressões contabilizam quantas vezes uma URL apareceu para uma pesquisa compatível; a taxa de cliques (CTR) resulta da razão cliques ÷ impressões; e a posição média sintetiza a colocação observada considerando o resultado melhor posicionado do domínio por impressão. É sobre essa base histórica real que a filtragem Regex atua — sempre para segmentar registros existentes, nunca para fabricar tráfego.',
      ],
      bullets: [
        'Passo 1: Acesse o Google Search Console, selecione sua propriedade verificada e abra Desempenho -> Resultados da pesquisa.',
        'Passo 2: Ajuste o intervalo de datas (ex.: últimos 3 meses ou 16 meses para ampliar amostra) e clique em "+ Adicionar filtro" -> "Consulta" ou "Página".',
        'Passo 3: No seletor de correspondência dentro do modal, altere de "Consultas que contêm" para "Personalizada (regex)".',
        'Passo 4: Defina entre "Corresponde à regex" (para incluir o padrão) ou "Não corresponde à regex" (para excluir o padrão, técnica essencial para tráfego non-branded).',
        'Passo 5: Cole a expressão regular no campo indicado — respeitando o limite oficial de até 4.096 caracteres — e clique em "Aplicar".',
      ],
    },
    re2Engine: {
      id: 'mecanismo-re2-google',
      heading: 'Como funciona o mecanismo RE2 do Google',
      paragraphs: [
        'Para garantir estabilidade computacional e prevenir ataques de retrocesso exponencial (conhecidos como ReDoS, Regular Expression Denial of Service) sobre bilhões de linhas agregadas, o Google Search Console não utiliza JavaScript RegExp nem PCRE completo. O motor subjacente documentado oficialmente pelo Google é a biblioteca Google RE2, cuja arquitetura de autômatos finitos garante tempo de execução linear em relação ao comprimento da entrada.',
        'Essa escolha de engenharia traz consequências práticas diretas para quem escreve filtros de SEO. Recursos populares em tutoriais genéricos da internet — principalmente lookaheads positivos (?=...), lookaheads negativos (?!...), lookbehinds (?<=... / ?<!...) e backreferences (\\1, \\2) — simplesmente não existem no RE2 e geram erro imediato de sintaxe ao tentar aplicar o filtro no Search Console.',
        'Outro comportamento crucial documentado pelo Google Search Central é a correspondência parcial por padrão. Diferente de sistemas que testam a string inteira, uma expressão como agencia no Search Console corresponde a "agencia de seo", "melhor agencia" e "consultoria agencia brasil", pois basta existir correspondência em qualquer trecho. Para restringir exatamente ao início, ao fim ou à consulta integral, você deve usar explicitamente as âncoras ^ e $.',
        'Quanto à sensibilidade a maiúsculas e minúsculas, a documentação oficial do Search Console registra que os filtros Regex são case-sensitive por padrão (especialmente crítico na dimensão Página, onde URLs reais podem alternar caixa no servidor ou parâmetros). Quando o objetivo exigir correspondência insensível a maiúsculas e minúsculas, basta prefixar a expressão com a flag inline (?i). Já no caso específico de Consultas, embora o Search Console normalize a maioria das queries em minúsculas na exibição, utilizar (?i) garante previsibilidade tanto ao testar localmente quanto ao reutilizar filtros entre Consultas e URLs.',
      ],
      table: {
        caption: 'Principais blocos de sintaxe compatíveis com RE2 no Google Search Console',
        headers: ['Elemento', 'Significado técnico no RE2', 'Exemplo prático em SEO', 'Armadilha comum a evitar'],
        rows: [
          ['^ e $', 'Âncoras de início (^) e fim ($) da consulta ou URL', '^auditoria seo$', 'Esquecer $ ao querer correspondência exata'],
          ['|', 'Operador lógico OR (alternância dentro ou fora de grupo)', '(preço|orçamento|contratar)', 'Deixar | vazio no fim: (seo|) casa com tudo'],
          ['(?:...)', 'Grupo não capturante (agrupa sem alocar captura)', '^(?:como|qual)\\s', 'Confundir com (?=...) que falha no RE2'],
          ['{n,m}', 'Quantificador de repetição mínima n até máxima m', '^\\S+(?:\\s+\\S+){2,4}$', 'Aplicar {3,} sobre letras soltas em vez de blocos'],
          ['(?i)', 'Flag inline de insensibilidade a maiúsculas/minúsculas', '(?i)/blog/seo-', 'Escrever /i no final estilo JS (inválido em RE2)'],
          ['\\', 'Escape de caractere especial literal', '\\?utm_source=', 'Usar ? sem barra ao filtrar URLs com parâmetros'],
        ],
      },
    },
    asciiUnicodeAccents: {
      id: 'falhas-palavras-acentuadas-ascii-unicode',
      heading: 'Por que algumas expressões Regex falham com palavras acentuadas?',
      paragraphs: [
        'Um dos erros mais frequentes em guias de SEO no Brasil, na América Latina e na Europa decorre de copiar cegamente expressões originalmente escritas para o inglês como ^\\w+(?:\\s+\\w+){3,}$. Na superfície, muitos analistas supõem que \\w significa "qualquer letra de qualquer idioma". Na implementação real da biblioteca Google RE2, porém, \\w possui definição estritamente ASCII: corresponde apenas ao intervalo [0-9A-Za-z_].',
        'Qual é o impacto prático dessa definição no português e no espanhol? Qualquer caractere com diacrítico ou cedilha — como á, é, í, ó, ú, ã, õ, ç ou ñ — é classificado pelo RE2 como pertencente a \\W (não-palavra ASCII), e não a \\w. Consequentemente, quando uma expressão usa \\w+ para representar palavras inteiras entre início (^) e fim ($), uma única letra acentuada no meio de qualquer termo quebra o casamento integral da consulta e a exclui silenciosamente do relatório.',
        'Validamos esse comportamento diretamente no mecanismo RE2 (re2js) compilado nesta aplicação com os quatro exemplos didáticos abaixo:',
        '• "como fazer auditoria seo" (4 blocos, apenas ASCII): corresponde tanto a ^\\w+(?:\\s+\\w+){3,}$ quanto a ^\\S+(?:\\s+\\S+){3,}$.',
        '• "como melhorar posição orgânica" (4 blocos, acentos em "posição" e "orgânica"): FALHA em ^\\w+(?:\\s+\\w+){3,}$, mas CORRESPONDE em ^\\S+(?:\\s+\\S+){3,}$.',
        '• "agência de seo técnico" (4 blocos, acentos em "agência" e "técnico"): FALHA em ^\\w+(?:\\s+\\w+){3,}$, mas CORRESPONDE em ^\\S+(?:\\s+\\S+){3,}$.',
        '• "consultoria seo para empresas" (4 blocos, apenas ASCII): corresponde a ambas as expressões.',
        'Para evitar a exclusão involuntária de buscas legítimas em português e espanhol, a alternativa recomendada e utilizada por padrão em nosso gerador substitui \\w+ por \\S+ (ou utiliza propriedades Unicode como \\p{L}+ quando se deseja restringir estritamente a letras Unicode). Tecnicamente, vale manter rigor conceitual: \\S não significa "palavra linguística", mas sim qualquer caractere que não corresponda à classe de espaço em branco definida pelo mecanismo; da mesma forma, a classe \\s no RE2 cobre espaços ASCII padrão (espaço, tabulação, quebra de linha), sem abranger todas as formas tipográficas raras de espaço Unicode. Ainda assim, para segmentar consultas reais digitadas no Search Console separadas por espaços comuns, ^\\S+(?:\\s+\\S+){3,}$ resolve integralmente o problema dos acentos mantendo compatibilidade linear com RE2.',
        'A captura de tela real abaixo (PRINT 03, coletada em 02/12/2026) ilustra a aplicação efetiva do filtro personalizado no relatório de Desempenho de 3 meses da Auditoria SEO. Nesse recorte filtrado (exibindo 18 cliques, 1,85 mil impressões, CTR média de 1,0% e posição média de 48,8), a expressão aplicada durante a coleta foi justamente ^\\w+(?:\\s+\\w+){3,}$. Como o próprio modal comprimido do Search Console na captura exibe apenas "Consulta: Personalizada (re..." sem mostrar a string completa da expressão, registramos essa limitação metodológica com transparência: a captura comprova o funcionamento real do filtro e os números observados naquela coleta com \\w, mas não constitui comparação empírica lado a lado com \\S no painel — cuja vantagem sobre acentos fundamenta-se na especificação oficial do RE2 e nos testes locais reproduzíveis em nosso validador.',
        'É igualmente importante destacar que a expressão regular apenas filtra e segmenta métricas já registradas pela propriedade; ela não cria nem aumenta cliques por si só — o ganho orgânico nasce das decisões de otimização tomadas após a leitura correta desses dados.',
      ],
      table: {
        caption:
          'Comparativo técnico verificado na especificação RE2 e em testes reais no mecanismo re2js integrado nesta página',
        headers: ['Classe / Expressão', 'Escopo no RE2', '"como fazer auditoria seo"', '"como melhorar posição orgânica"', '"agência de seo técnico"'],
        rows: [
          ['\\w / \\W', 'Letras ASCII [0-9A-Za-z_] vs. não-ASCII', 'Letras casam com \\w', 'ç, ã, â caem em \\W (quebra \\w+)', 'ê, é caem em \\W (quebra \\w+)'],
          ['\\s / \\S', 'Espaço ASCII vs. qualquer não-espaço', 'Espaços em \\s; palavras em \\S+', 'ç, ã, â preservados dentro de \\S+', 'ê, é preservados dentro de \\S+'],
          ['\\d e \\p{L}', 'Dígitos [0-9] e propriedade Unicode Letter', 'Aceita todas as letras', 'Aceita letras acentuadas (não dígitos)', 'Aceita letras acentuadas'],
          ['^\\w+(?:\\s+\\w+){3,}$', 'Exige 4+ blocos estritamente ASCII', 'Corresponde (true)', 'Excluída pelo filtro (false)', 'Excluída pelo filtro (false)'],
          ['^\\S+(?:\\s+\\S+){3,}$', 'Exige 4+ blocos separados por espaço', 'Corresponde (true)', 'Corresponde (true)', 'Corresponde (true)'],
        ],
      },
    },
    longTailVsLength: {
      id: 'palavras-chave-cauda-longa-regex',
      heading: 'Como descobrir palavras-chave de cauda longa com Regex',
      paragraphs: [
        'Um equívoco recorrente na literatura de SEO é tratar "consulta com 4 ou mais palavras" como sinônimo absoluto de palavra-chave de cauda longa (long-tail). Do ponto de vista de Recuperação da Informação e distribuição de demanda na Web, cauda longa refere-se a consultas com menor volume individual agregado em relação às head terms — e não simplesmente a frases longas em número de caracteres ou palavras.',
        'Na prática, uma pesquisa técnica específica de 2 palavras (como "re2 regex") pode apresentar demanda mais restrita e especializada do que uma frase popular de 5 palavras repetida diariamente por milhares de usuários ("como baixar música grátis online"). Contudo, filtros baseados em contagem de palavras (^\\S+(?:\\s+\\S+){3,}$ para 4+ termos, ^\\S+(?:\\s+\\S+){4,}$ para 5+ termos ou ^\\S+(?:\\s+\\S+){2,4}$ para faixas intermediárias) funcionam como excelente aproximação operacional no Google Search Console para afastar termos amplos de uma única palavra e revelar perguntas, qualificadores técnicos, modificadores geográficos e especificidades de compra.',
        'Ao cruzar o filtro de 4+ palavras com a coluna de Impressões e Posição Média, tornam-se visíveis dois conjuntos valiosos: consultas específicas onde o site já gera impressões na página 2 ou 3 sem ter recebido um subtópico dedicado no conteúdo, e variações muito precisas com CTR baixo apesar de boa relevância semântica.',
      ],
      codeExamples: [
        {
          label: 'Exatamente 3 palavras (Unicode-safe)',
          code: '^\\S+(?:\\s+\\S+){2}$',
          note: 'Útil para isolar modificadores intermediários de serviço ou produto.',
        },
        {
          label: '4 ou mais palavras (Unicode-safe)',
          code: '^\\S+(?:\\s+\\S+){3,}$',
          note: 'Base recomendada em português e espanhol para consultas detalhadas sem perder acentos.',
        },
        {
          label: 'Faixa controlada entre 3 e 5 palavras',
          code: '^\\S+(?:\\s+\\S+){2,4}$',
          note: 'Evita termos genéricos de 1–2 palavras e também frases atípicas extensas demais.',
        },
      ],
    },
    commercialOpportunities: {
      id: 'oportunidades-comerciais-gsc',
      heading: 'Como identificar oportunidades comerciais no Google Search Console',
      paragraphs: [
        'Nem todo clique orgânico tem o mesmo valor para o faturamento de uma empresa. Ao aplicar expressões regulares voltadas a modificadores de intenção comercial — como "contratar", "consultoria", "orçamento", "preço", "especialista" ou "serviços" em português; "hire", "consultant", "agency", "pricing", "quote" ou "services" em inglês; e "contratar", "consultoría", "presupuesto", "precio" ou "agencia" em espanhol — o profissional de SEO separa imediatamente consultas de fundo de funil que muitas vezes aparecem escondidas entre artigos informacionais.',
        'Um ponto metodológico indispensável deve acompanhar esse processo: expressões semânticas atuam como heurísticas léxicas, nunca como classificadores absolutos. Uma consulta contendo "preço auditoria seo" sugere avaliação de contratação, mas uma pesquisa como "planilha preço auditoria seo gratis" pode indicar busca por material educativo ou por modelo interno de trabalho. A intenção real precisa ser confirmada observando o contexto completo da consulta, a URL associada na aba Páginas e a composição da SERP ativa do Google (se predominam páginas de serviço ou artigos explicativos).',
        'Quando uma consulta com claro sinal comercial está gerando impressões principalmente em um artigo de blog informativo — em vez de ranquear a página comercial de serviço correspondente — cria-se uma oportunidade concreta de ajustar links internos contextuais, fortalecer a página comercial com respostas específicas ou incluir CTAs discretos alinhados à jornada do visitante.',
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
        'Enquanto os filtros comerciais apontam para páginas de conversão, as expressões de intenção informacional e interrogativa revelam exatamente quais dúvidas, processos e lacunas temáticas o público associa ao seu domínio. Consultas começando com pronomes interrogativos ("como", "qual", "quais", "quando", "onde", "por que", "quanto") frequentemente correspondem a subintenções que ainda não possuem seção H2 ou H3 explícita nos guias existentes.',
        'Da mesma maneira, agrupar modificadores estruturais — como checklist, guia, tutorial, comparativo, relatório, template, exemplos ou "diferença entre" — revela formatos que costumam atrair salvamentos, citações e referências naturais (Linkable Assets). Quando um mesmo domínio recebe milhares de impressões somadas em pequenas dúvidas dispersas de um assunto, o diagnóstico orienta se vale expandir um artigo pilar existente ou estruturar um guia técnico independente com profundidade genuína.',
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
        'Misturar tráfego de marca (Branded) e tráfego de descoberta orgânica (Non-Branded) distorce qualquer avaliação de SEO. Se campanhas institucionais ou indicações offline elevam buscas pelo nome da empresa, o gráfico geral do Search Console pode parecer saudável mesmo enquanto a aquisição de novos clientes que ainda não conheciam a marca estagna ou recua.',
        'Para medir ambos os cenários com precisão dentro das restrições do RE2, utilize exatamente a mesma expressão contendo todas as grafias comuns da marca (com espaço, sem espaço, nome do especialista principal e variações frequentes de digitação). No primeiro filtro, aplique "Corresponde à regex" para mensurar demanda navegacional de marca. No segundo recorte, mantenha o padrão idêntico e apenas altere a caixa seletora do Search Console para "Não corresponde à regex" — evitando por completo tentativas inválidas de lookahead negativo (?!...).',
      ],
      codeExamples: [
        {
          label: 'Padrão personalizável de marca (aplicar em Corresponde OU Não corresponde)',
          code: '(?i)(auditoria ?seo|auditoriaseo|wesley vieira)',
          note: 'Substitua pelos nomes da sua empresa e variações comuns; use "Não corresponde à regex" para isolar consultas sem marca.',
        },
      ],
    },
    urlAnalysis: {
      id: 'regex-analisar-urls',
      heading: 'Como utilizar Regex para analisar URLs',
      paragraphs: [
        'O filtro Regex na dimensão Página é subutilizado por grande parte dos analistas, mas entrega diagnósticos cirúrgicos de arquitetura da informação e SEO técnico. Segmentar exclusivamente o subdiretório editorial (/blog/), isolar subpastas de idiomas (/en/ ou /es/) ou separar páginas comerciais permite comparar o comportamento de cliques, CTR e posição média por tipo de template.',
        'Em auditorias técnicas, dois padrões merecem uso rotineiro: a busca por URLs contendo ponto de interrogação literal (\\?), que expõe parâmetros de rastreamento, filtros facetados ou IDs de sessão vazando para o índice do Google; e filtros de paginação ou sufixos numéricos, úteis para identificar arquivos paginados consumindo impressões que deveriam se concentrar nas páginas principais de categoria ou serviço.',
      ],
      codeExamples: [
        {
          label: 'Isolar URLs de versões internacionais',
          code: '^https?://[^/]+/(en|es)(/|$)',
        },
        {
          label: 'Auditar parâmetros de URL indexados (escape literal em ?)',
          code: '\\?',
        },
      ],
    },
    librarySection: {
      id: 'biblioteca-regex-seo',
      heading: 'Biblioteca de expressões Regex para SEO',
      lead:
        'Explore 28 expressões regulares documentadas, organizadas em 11 categorias práticas e previamente validadas no mecanismo Google RE2. Copie diretamente ou carregue qualquer expressão no Testador logo abaixo.',
    },
    testerSection: {
      id: 'testador-regex-gsc',
      heading: 'Testador de Regex para Google Search Console',
      lead:
        'Valide sua expressão localmente contra consultas reais antes de levá-la ao Search Console. O validador utiliza a biblioteca re2js no próprio navegador, reproduz correspondência parcial por padrão e bloqueia recursos incompatíveis como lookaheads e backreferences.',
    },
    postMiningGrowth: {
      id: 'transformar-consultas-crescimento',
      heading: 'Como transformar consultas em oportunidades de crescimento orgânico',
      paragraphs: [
        'Minerar listas de consultas via Regex é apenas a primeira metade do trabalho. Encontrar uma pesquisa com 400 impressões e posição média 18 não autoriza, automaticamente, a criação de um novo artigo. Antes de produzir qualquer URL nova, o especialista precisa cruzar a consulta minerada com a aba Páginas, avaliar a intenção da SERP e diagnosticar por que o resultado atual não avançou além da segunda página ou não converteu cliques.',
        'É fundamental também manter rigor sobre o significado dos números do Search Console: impressões no GSC representam apenas as vezes em que URLs da sua propriedade foram exibidas para aquela consulta, e não equivalem ao volume total mensal de pesquisas no mercado. Além disso, o Google Search Console aplica limites de privacidade e agregação — omitindo consultas anonimizadas ou muito raras nos detalhamentos por linha — e nenhuma expressão Regex consegue recuperar dados que foram anonimizados antes da exposição no relatório.',
      ],
      bullets: [
        'Consultas com impressões relevantes nas posições 6 a 20 ("quase na primeira página"): candidatas prioritárias para refinamento de título, H2s e links internos na URL já posicionada.',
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
        caption: 'Matriz prática de priorização pós-mineração Regex (12 critérios consolidados)',
        headers: ['Cenário identificado no GSC', 'Sinais observados', 'Risco de sobreposição', 'Ação recomendada'],
        rows: [
          ['Quick Win de CTR / Posição (Pos. 4–12)', 'Impressões relevantes + intenção alinhada à URL atual + CTR abaixo do esperado', 'Baixo (atua na mesma URL)', 'Otimizar Title, Meta Description, H2s e links internos da página existente'],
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
        'Antes de sair criando novas páginas para cada variação descoberta via Regex, execute o fluxo de mapeamento entre consultas e URLs. Ter duas URLs recebendo impressões para uma mesma consulta no Search Console não comprova isoladamente canibalização — especialmente quando uma é a página comercial de serviço e a outra é um tutorial aprofundado atendendo intenções complementares na jornada, ou quando múltiplas URLs respondem a consultas amplas em diferentes datas.',
        'A suspeita de canibalização merece intervenção apenas quando há alternância instável de URLs competindo pela mesma intenção de busca, sobreposição substancial de conteúdo entre elas, estagnação ou queda do desempenho histórico agregado, dispersão de links internos para alvos conflitantes e perda de clareza sobre qual página representa a fonte canônica do tema.',
      ],
      bullets: [
        '1. Identificar uma consulta ou padrão temático relevante na mineração Regex.',
        '2. Clicar na consulta ou aplicar filtro exato (Consulta -> É exatamente...).',
        '3. Acessar a aba Páginas mantendo o filtro da consulta ativo.',
        '4. Identificar todas as URLs que receberam impressões ou cliques para aquela pesquisa.',
        '5. Analisar na SERP ativa qual é a intenção dominante da consulta.',
        '6. Verificar se já existe conteúdo suficientemente adequado para atender plenamente ao usuário.',
        '7. Priorizar a otimização e consolidação de autoridade na página principal existente sempre que a intenção coincidir.',
        '8. Considerar a criação de uma nova página apenas quando houver justificativa semântica e editorial clara de intenção distinta.',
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
        'Como complemento audiovisual às instruções deste guia, incorporamos abaixo o tutorial externo em inglês "How To Use Regex (Regular Expression) In Google Search Console". O vídeo não pertence à Auditoria SEO e atua exclusivamente como referência didática complementar.',
      videoTitle: 'How To Use Regex (Regular Expression) In Google Search Console',
      attributionNote:
        'Conteúdo audiovisual externo produzido por criador internacional em inglês (ID: 39dJubawn0U). A incorporação carrega o player do YouTube apenas após sua interação para preservar o desempenho e a estabilidade visual da página.',
      timestampsHeading: 'Tópicos mapeados no vídeo (análise complementar):',
      timestampsSummaryNote:
        'Observação transparente: os marcadores de tempo acima foram organizados como tópicos de apoio a partir de análise complementar no Gemini e não constituem transcrição integral verificada do áudio original.',
      timestamps: [
        { time: '02:48', label: 'Consultas que começam com determinado termo' },
        { time: '03:36', label: 'Consultas que terminam com determinado termo' },
        { time: '04:17', label: 'Operador OR' },
        { time: '04:38', label: 'Agrupamento de expressões' },
        { time: '05:50', label: 'Segmentação de consultas por comprimento' },
        { time: '07:03', label: 'Indicadores de intenção de busca' },
        { time: '09:23', label: 'Consultas de marca e sem marca' },
        { time: '10:15', label: 'Filtragem de URLs' },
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
        'Não escapar caracteres reservados em URLs ou termos literais: esquecer a barra invertida em ?, ., + ou / altera o sentido da regra (ex.: ? isolado significa opcionalidade).',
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
            'No mecanismo RE2, a classe \\w abrange apenas caracteres ASCII ([0-9A-Za-z_]). Palavras com acentos (como "posição", "técnico", "agência" ou "españa") quebram a correspondência com \\w+ quando há âncoras de início e fim. Já \\S+ captura blocos sem espaço preservando caracteres Unicode acentuados.',
        },
        {
          question: 'Como excluir pesquisas com o nome da minha empresa se RE2 não aceita (?!...)?',
          answer:
            'Crie uma expressão positiva listando as variações da marca com operador OR — por exemplo (?i)(suamarca|sua marca) — e selecione a opção "Não corresponde à regex" dentro do filtro Consulta -> Personalizada (regex) do Google Search Console.',
        },
        {
          question: 'O filtro Regex diferencia maiúsculas de minúsculas no Search Console?',
          answer:
            'Por documentação do Google, filtros Regex no Search Console são sensíveis a maiúsculas e minúsculas (case-sensitive) por padrão — aspecto especialmente crítico ao filtrar URLs na aba Páginas. Prefixar o padrão com (?i) torna a correspondência insensível à caixa.',
        },
        {
          question: 'O gerador e o testador desta página armazenam minhas palavras-chave ou URLs?',
          answer:
            'Não. Todo o processamento — geração de expressões, validação de sintaxe com re2js e simulação de calculadora — ocorre localmente no seu navegador, sem transmissão das consultas ou expressões digitadas para servidores externos ou eventos de analytics.',
        },
      ],
    },
    referencesSection: {
      id: 'referencias-tecnicas',
      heading: 'Referências técnicas',
      lead: 'Documentação primária verificável utilizada como base técnica para as expressões, regras de compatibilidade e metodologia apresentadas neste guia:',
      items: [
        {
          title: 'Google Search Console — Relatório de desempenho na Pesquisa',
          source: 'Google Search Console Ajuda',
          url: 'https://support.google.com/webmasters/answer/7576553',
          note: 'Documentação oficial sobre métricas (cliques, impressões, CTR, posição), filtros personalizados de Regex e limite de 4.096 caracteres.',
        },
        {
          title: 'Google RE2 — Documentação oficial de sintaxe',
          source: 'GitHub Google RE2 Wiki',
          url: 'https://github.com/google/re2/wiki/Syntax',
          note: 'Referência oficial sobre definição ASCII de \\w, suporte a classes Unicode \\p{L}, flags inline (?i) e ausência de lookarounds/backreferences.',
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
