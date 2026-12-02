import type { GscRegexPageContent } from './types';

export const GSC_REGEX_ES: GscRegexPageContent = {
  lang: 'es',
  htmlLang: 'es-419',
  ogLocale: 'es_ES',
  ogLocaleAlternates: ['pt_BR', 'en_US'],
  meta: {
    title: 'Regex en Google Search Console: Generador Gratis y Guía SEO',
    description:
      'Descubre palabras clave de cola larga y oportunidades comerciales con Regex en Google Search Console. Usa nuestro generador gratuito, probador RE2 y guía práctica de SEO.',
    ogTitle: 'Regex en Google Search Console: Generador Gratis y Guía SEO | Auditoria SEO',
    ogDescription:
      'Genera y valida expresiones regulares compatibles con RE2 en Google Search Console para detectar intención comercial, consultas sin marca, URLs y canibalización.',
    ogImageAlt: 'Generador gratuito de Regex compatible con RE2 para Google Search Console — Auditoria SEO',
    breadcrumbHome: 'Inicio',
    breadcrumbBlog: 'Recursos y Guías',
    breadcrumbCurrent: 'Regex en Google Search Console',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    schemaAppName: 'Generador y Probador Gratuito de Regex para Google Search Console',
    schemaAppDescription:
      'Aplicación web gratuita compatible con el motor Google RE2 para construir, validar y probar expresiones regulares aplicadas al informe de Rendimiento de Google Search Console.',
  },
  hero: {
    kicker: 'Guía Pilar y Herramienta Gratuita · Motor Google RE2',
    h1: 'Google Search Console: cómo usar Regex para descubrir palabras clave y aumentar el tráfico orgánico',
    subtitle:
      'Aprende a detectar búsquedas de cola larga, aislar consultas con intención comercial y convertir los datos de Search Console en decisiones estratégicas con nuestro generador gratuito de Regex.',
    authorPrefix: 'Por',
    updatedLabel: 'Actualizado el 02/12/2026',
    readingTimeLabel: 'Herramienta interactiva + guía técnica completa',
    introParagraphs: [
      'Revisar el informe de Rendimiento de Google Search Console ordenando únicamente por clics totales muestra solo la superficie de la demanda orgánica. Cuando un sitio web acumula cientos o miles de consultas reales, la lectura manual fila por fila oculta patrones valiosos de intención comercial, preguntas frecuentes, parámetros de URL indexados y páginas que compiten entre sí.',
      'El filtrado mediante expresiones regulares (Regex) en Google Search Console resuelve ese cuello de botella con precisión. En lugar de exportar hojas de cálculo para cada revisión o limitarte a filtros simples de "contiene", una sola expresión compatible con el motor RE2 segmenta bloques completos de demanda directamente en la interfaz oficial de Google.',
      'Justo debajo ponemos a tu disposición nuestro generador gratuito y un probador local con el motor RE2 real para crear y validar filtros sin registro, seguidos de la metodología técnica completa para priorizar oportunidades y evitar canibalización.',
    ],
    tocTitle: 'Índice de la guía y herramientas',
  },
  generatorSection: {
    id: 'generador-regex',
    heading: 'Generador gratuito de Regex para Google Search Console',
    lead:
      'Elige el objetivo del análisis, configura longitud, palabras clave o rutas y copia la expresión validada lista para pegar en Search Console.',
    quickStepsTitle: 'Cómo aplicar la expresión en menos de 30 segundos:',
    quickSteps: [
      'Selecciona tu objetivo arriba (longitud de consulta, intención comercial o exclusión de marca) y haz clic en Copiar Regex.',
      'En Google Search Console -> Rendimiento -> Resultados de búsqueda, pulsa "+ Añadir filtro", selecciona Consulta (o Página) y cambia a "Personalizada (regex)".',
      'Elige "Coincide con la regex" para incluir patrones o "No coincide con la regex" para exclusiones (como tráfico non-branded) y pulsa Aplicar.',
    ],
  },
  sections: {
    whatIsRegex: {
      id: 'que-es-regex-gsc',
      heading: '¿Qué es Regex en Google Search Console?',
      paragraphs: [
        'Una expresión regular —o Regex— es una notación formal basada en caracteres literales y metacaracteres empleada en recuperación de información para describir patrones complejos de texto. En lugar de filtrar por una única palabra fija, Regex permite capturar estructuras completas: cualquier consulta con cuatro o más términos, preguntas encabezadas por adverbios interrogativos o URLs ubicadas bajo una carpeta determinada.',
        'Desde abril de 2021, Google Search Console ofrece soporte nativo para filtros Regex en el informe de Rendimiento tanto en la dimensión Consulta como en Página. En auditorías técnicas y estrategia de contenidos, esta capacidad convirtió a Search Console en una herramienta directa de minería semántica y diagnóstico de arquitectura.',
        'A diferencia de un filtro básico de "Consultas que contienen...", Regex permite combinar alternativas con operador OR (|), exigir inicio (^) o fin (^...$) y aplicar cuantificadores exactos ({3,}) de forma repetible por todo el equipo.',
      ],
      bullets: [
        'Separar intención comercial, informacional, comparativa y local dentro de los datos reales de tu propiedad.',
        'Detectar dudas reales de usuarios sin depender exclusivamente de estimaciones externas.',
        'Auditar subdirectorios editoriales, parámetros (?utm_, filtros) y carpetas internacionales (/en/, /es/) en la pestaña Páginas.',
        'Aislar consultas de marca frente a adquisición orgánica sin marca mediante el operador de exclusión nativo.',
      ],
    },
    howToUse: {
      id: 'como-usar-regex-gsc',
      heading: 'Cómo usar Regex en Google Search Console',
      paragraphs: [
        'El uso práctico dentro de Google Search Console requiere definir dos parámetros en la ventana de filtro: la dimensión (Consulta o Página) y la lógica de coincidencia ("Coincide con la regex" o "No coincide con la regex"). A continuación documentamos el flujo mediante capturas reales de la propiedad oficial de Auditoria SEO.',
        'En el panel general de Rendimiento (capturado el 02/12/2026 con un periodo de 3 meses del 31/08/2026 al 02/12/2026), la interfaz resume cuatro métricas clave: Clics totales (103 sin filtrar), Impresiones totales (4,31 mil), CTR medio (2,4%) y Posición media (46,5). Cada métrica se recalcula al segmentar con Regex.',
        'Los clics miden cuántas veces un usuario pulsó tu enlace en la SERP; las impresiones contabilizan las apariciones registradas; el CTR expresa la proporción clics ÷ impresiones; y la posición media refleja la ubicación promedio observada. Todo filtro Regex opera estrictamente sobre telemetría histórica existente, sin generar tráfico por sí mismo.',
      ],
      bullets: [
        'Paso 1: Accede a Google Search Console, selecciona tu propiedad verificada y entra en Rendimiento -> Resultados de búsqueda.',
        'Paso 2: Ajusta el rango de fechas (por ejemplo, 3 o 16 meses) y pulsa "+ Añadir filtro" -> "Consulta" o "Página".',
        'Paso 3: Cambia el selector del modal de "Consultas que contienen" a "Personalizada (regex)".',
        'Paso 4: Selecciona "Coincide con la regex" para incluir el patrón o "No coincide con la regex" para excluir términos como tu propia marca.',
        'Paso 5: Pega la expresión regular (respetando el límite oficial de 4.096 caracteres) y haz clic en "Aplicar".',
      ],
    },
    re2Engine: {
      id: 'motor-re2-google',
      heading: 'Cómo funciona el motor RE2 de Google',
      paragraphs: [
        'Para procesar volúmenes masivos de consultas sin riesgo de bloqueos por retroceso exponencial (ReDoS), Google Search Console emplea el motor Google RE2 en lugar de JavaScript RegExp o PCRE completo. RE2 compila expresiones en autómatas finitos que garantizan ejecución en tiempo lineal.',
        'Esta arquitectura explica por qué construcciones habituales en tutoriales genéricos —como lookaheads positivos (?=...), lookaheads negativos (?!...), lookbehinds (?<=... / ?<!...) y retroreferencias (\\1, \\2)— producen un error de sintaxis inmediato en Search Console.',
        'Además, Search Console aplica coincidencia parcial por defecto. Una regla sin anclas como agencia coincidirá con "agencia seo", "mejor agencia digital" y "consultor agencia madrid". Para exigir inicio, fin o coincidencia exacta, es obligatorio añadir las anclas ^ y/o $.',
        'Respecto a mayúsculas y minúsculas, la documentación oficial indica que los filtros Regex distinguen mayúsculas por defecto (crítico especialmente al filtrar URLs en la pestaña Páginas). Al anteponer la bandera inline (?i), la expresión pasa a ignorar diferencias de caja tanto en consultas como en rutas.',
      ],
      table: {
        caption: 'Elementos fundamentales de sintaxis RE2 compatibles con Google Search Console',
        headers: ['Elemento', 'Función en RE2', 'Ejemplo práctico SEO', 'Error habitual a evitar'],
        rows: [
          ['^ y $', 'Anclas de inicio (^) y fin ($) de cadena', '^auditoría seo técnica$', 'Olvidar $ al buscar coincidencia exacta'],
          ['|', 'Alternancia lógica OR', '(precio|presupuesto|contratar)', 'Dejar | vacío al final: (seo|) coincide con todo'],
          ['(?:...)', 'Grupo no capturante', '^(?:cómo|cuál)\\s', 'Confundirlo con lookahead (?=...) que falla en RE2'],
          ['{n,m}', 'Cuantificador de repetición mínima y máxima', '^\\S+(?:\\s+\\S+){2,4}$', 'Aplicar {3,} a letras sueltas en vez de palabras'],
          ['(?i)', 'Bandera inline sin distinción de mayúsculas', '(?i)/es/blog/', 'Escribir modificador /i al final estilo JavaScript'],
          ['\\', 'Escape literal de metacaracteres', '\\?utm_source=', 'Dejar ? sin barra al auditar parámetros URL'],
        ],
      },
    },
    asciiUnicodeAccents: {
      id: 'por-que-fallan-regex-tildes',
      heading: '¿Por qué fallan algunas expresiones Regex con palabras acentuadas?',
      paragraphs: [
        'Uno de los fallos más frecuentes en guías de SEO en español y portugués es copiar directamente expresiones pensadas para el inglés como ^\\w+(?:\\s+\\w+){3,}$. Muchos analistas asumen que \\w significa "cualquier letra en cualquier idioma", pero en la especificación real de Google RE2, \\w es estrictamente ASCII: equivale solo a [0-9A-Za-z_].',
        'Cualquier letra acentuada o carácter propio del idioma —á, é, í, ó, ú, ü, ñ, ç, ã— pertenece a \\W en RE2 y no a \\w. Por ello, una expresión anclada que exige \\w+ en cada palabra excluye silenciosamente consultas reales como "cómo mejorar el posicionamiento orgánico" o "agência de seo técnico".',
        'Comprobamos este comportamiento directamente sobre el motor Google RE2 (re2js) integrado en esta página:',
        '• "como fazer auditoria seo" (4 bloques ASCII): coincide en ^\\w+(?:\\s+\\w+){3,}$ y en ^\\S+(?:\\s+\\S+){3,}$.',
        '• "como melhorar posição orgânica" (4 bloques con tildes/cedilla): FALLA en ^\\w+(?:\\s+\\w+){3,}$, COINCIDE en ^\\S+(?:\\s+\\S+){3,}$.',
        '• "agência de seo técnico" (4 bloques con tildes): FALLA en ^\\w+(?:\\s+\\w+){3,}$, COINCIDE en ^\\S+(?:\\s+\\S+){3,}$.',
        '• "consultoria seo para empresas" (4 bloques ASCII): coincide en ambas expresiones.',
        'La solución recomendada sustituye \\w+ por \\S+ (cualquier carácter distinto de espacio en blanco) o emplea la propiedad Unicode \\p{L}+. Técnicamente, conviene mantener precisión conceptual: \\S no define "palabras lingüísticas", sino caracteres fuera de la clase de espacios de RE2, mientras que \\s abarca los espacios ASCII estándar — suficiente y seguro para segmentar consultas reales separadas por espacio en español y portugués.',
        'La captura real inferior (PRINT 03, recogida el 02/12/2026) ilustra la aplicación del filtro en el informe de 3 meses de Auditoria SEO (18 clics, 1,85 mil impresiones, CTR de 1,0% y posición media de 48,8). Durante esa captura se aplicó ^\\w+(?:\\s+\\w+){3,}$. Dado que la etiqueta resumida de Search Console recorta el texto a "Consulta: Personalizada (re...", documentamos con transparencia esta limitación metodológica: la imagen acredita el funcionamiento real del filtro con \\w, mientras que la ventaja de \\S frente a tildes se fundamenta en la documentación oficial de RE2 y las pruebas locales reproducibles.',
      ],
      table: {
        caption: 'Comparativa técnica verificada según especificación RE2 y pruebas reales en re2js',
        headers: ['Clase / Expresión', 'Alcance en RE2', '"como fazer auditoria seo"', '"como melhorar posição orgânica"', '"agência de seo técnico"'],
        rows: [
          ['\\w / \\W', 'ASCII [0-9A-Za-z_] frente a no-ASCII', 'Todas las letras entran en \\w', 'ç, ã, â caen en \\W (rompen \\w+)', 'ê, é caen en \\W (rompen \\w+)'],
          ['\\s / \\S', 'Espacio ASCII frente a no-espacio', 'Bloques en \\S+', 'Tildes y ç preservados en \\S+', 'Tildes preservados en \\S+'],
          ['\\d y \\p{L}', 'Dígitos [0-9] y letras Unicode', 'Acepta todas las letras', 'Acepta letras acentuadas', 'Acepta letras acentuadas'],
          ['^\\w+(?:\\s+\\w+){3,}$', 'Exige 4+ bloques ASCII estrictos', 'Coincide (true)', 'Excluida (false)', 'Excluida (false)'],
          ['^\\S+(?:\\s+\\S+){3,}$', 'Exige 4+ bloques por espacio', 'Coincide (true)', 'Coincide (true)', 'Coincide (true)'],
        ],
      },
    },
    longTailVsLength: {
      id: 'descubrir-long-tail-regex',
      heading: 'Cómo descubrir palabras clave de cola larga con Regex',
      paragraphs: [
        'Conviene evitar la simplificación de equiparar automáticamente "consulta de 4 o más palabras" con palabra clave de cola larga (long-tail). En recuperación de información, la cola larga describe consultas con menor volumen individual en la curva de demanda global, independientemente del número exacto de vocablos.',
        'Aun así, segmentar por longitud mediante ^\\S+(?:\\s+\\S+){3,}$ (4+ palabras), ^\\S+(?:\\s+\\S+){4,}$ (5+ palabras) o intervalos como ^\\S+(?:\\s+\\S+){2,4}$ resulta altamente efectivo en Search Console para descartar términos genéricos de una palabra y descubrir consultas específicas listas para optimizar.',
      ],
      codeExamples: [
        { label: 'Exactamente 3 palabras (con tildes)', code: '^\\S+(?:\\s+\\S+){2}$' },
        { label: '4 o más palabras (con tildes)', code: '^\\S+(?:\\s+\\S+){3,}$' },
        { label: 'Rango de 3 a 5 palabras', code: '^\\S+(?:\\s+\\S+){2,4}$' },
      ],
    },
    commercialOpportunities: {
      id: 'oportunidades-comerciales-gsc',
      heading: 'Cómo identificar oportunidades comerciales en Google Search Console',
      paragraphs: [
        'Filtrar modificadores de contratación, presupuesto o asesoría —como contratar, consultoría, presupuesto, precio, especialista, agencia y servicios en español, junto a sus equivalentes en inglés y portugués— permite aislar búsquedas próximas a la decisión comercial.',
        'Recuerda validar siempre la intención real examinando la consulta completa, la URL asociada en Search Console y la SERP activa: un término como "precio auditoría seo" puede aparecer tanto en compradores activos como en artículos informativos comparativos.',
      ],
      codeExamples: [
        { label: 'Intención comercial (Español)', code: '(?i)(contratar|consultoría|consultoria|presupuesto|precio|especialista|agencia|servicios)' },
        { label: 'Intención comercial (Inglés)', code: '(?i)(hire|consultant|agency|pricing|quote|services)' },
        { label: 'Intención comercial (Portugués)', code: '(?i)(contratar|consultoria|orçamento|preço|especialista|serviços)' },
      ],
    },
    contentOpportunities: {
      id: 'oportunidades-contenido-gsc',
      heading: 'Cómo identificar oportunidades de contenido',
      paragraphs: [
        'Las consultas interrogativas iniciales (cómo, cuál, cuándo, dónde, por qué, qué) y los modificadores de formato (checklist, guía, tutorial, plantilla, comparativa, ejemplos) revelan dudas reales aún no respondidas en profundidad dentro de tus contenidos.',
      ],
      codeExamples: [
        { label: 'Consultas interrogativas (Español)', code: '(?i)^(cómo|como|cuál|cual|cuándo|cuando|dónde|donde|por qué|cuánto|qué|que)(\\s|$)' },
        { label: 'Guías, checklists y recursos técnicos', code: '(?i)(checklist|audit|report|guide|template|guía|tutorial|plantilla)' },
      ],
    },
    brandedVsNonBranded: {
      id: 'consultas-marca-y-sin-marca',
      heading: 'Cómo separar consultas de marca y sin marca',
      paragraphs: [
        'Medir en conjunto consultas de marca y descubrimiento genérico oculta si la captación de nuevos usuarios realmente crece. Dado que RE2 no soporta lookahead negativo (?!...), crea un único patrón de marca con operador OR: úsalo con "Coincide con la regex" para tráfico de marca y con "No coincide con la regex" para aislar consultas sin marca.',
      ],
      codeExamples: [
        { label: 'Patrón editable de marca', code: '(?i)(auditoria ?seo|auditoriaseo|wesley vieira)' },
      ],
    },
    urlAnalysis: {
      id: 'regex-analizar-urls',
      heading: 'Cómo usar Regex para analizar URLs',
      paragraphs: [
        'Aplicar Regex en la dimensión Página permite comparar métricas del blog frente a páginas comerciales, aislar subcarpetas de idioma (/en/, /es/) y auditar URLs parametrizadas (\\?) o paginaciones indexadas innecesariamente.',
      ],
      codeExamples: [
        { label: 'Subcarpetas internacionales (/en/ y /es/)', code: '^https?://[^/]+/(en|es)(/|$)' },
        { label: 'URLs con parámetros (?)', code: '\\?' },
      ],
    },
    librarySection: {
      id: 'biblioteca-regex-seo',
      heading: 'Biblioteca de expresiones Regex para SEO',
      lead:
        'Explora 28 expresiones regulares documentadas en 11 categorías prácticas y validadas en RE2. Cópialas con un clic o cárgalas en el Probador inferior.',
    },
    testerSection: {
      id: 'probador-regex-gsc',
      heading: 'Probador de Regex para Google Search Console',
      lead:
        'Comprueba tu expresión localmente frente a listas reales de consultas antes de aplicarla en Search Console, utilizando re2js directamente en tu navegador.',
    },
    postMiningGrowth: {
      id: 'convertir-consultas-crecimiento',
      heading: 'Cómo transformar consultas en oportunidades de crecimiento orgánico',
      paragraphs: [
        'Detectar una consulta no implica publicar automáticamente un artículo nuevo. Cruza siempre impresiones, posición media, CTR y URL vinculada antes de actuar.',
        'Recuerda que las impresiones de Search Console reflejan visibilidad de tu propiedad —no el volumen total de búsqueda del mercado— y que las consultas anonimizadas por privacidad no pueden recuperarse mediante Regex.',
      ],
      bullets: [
        'Consultas con impresiones relevantes en posiciones 6–20: candidatas inmediatas para mejorar título, H2s y enlaces internos en la URL existente.',
        'Consultas comerciales vinculadas a artículos informativos: refuerza enlaces contextuales hacia páginas de servicio.',
        'Subintenções repetidas dentro de un artículo: amplía el contenido actual con una sección clara antes de crear páginas redundantes.',
      ],
    },
    prioritizationMatrix: {
      id: 'matriz-priorizacion-palabras-clave',
      heading: 'Cómo priorizar palabras clave encontradas en Search Console',
      paragraphs: [
        'Evalúa cada grupo de consultas bajo 12 criterios objetivos: impresiones, clics, CTR, posición media, intención de búsqueda, relevancia comercial, URL asociada, adecuación del contenido actual, competitividad, potencial de conversión, esfuerzo necesario y riesgo de superposición editorial.',
      ],
      table: {
        caption: 'Matriz práctica de priorización tras la minería con Regex',
        headers: ['Escenario en GSC', 'Señales observadas', 'Riesgo de superposición', 'Acción recomendada'],
        rows: [
          ['Quick Win de CTR / Posición 4–12', 'Impresiones altas + URL alineada + CTR mejorable', 'Bajo (misma URL)', 'Optimizar Title, Meta Description, H2 y enlazado interno'],
          ['Desalineación comercial', 'Búsqueda de contratación aterrizando en guía básica', 'Medio si duplica tema', 'Conectar mediante enlaces internos hacia la página comercial'],
          ['Subintención sin respuesta clara', 'Preguntas concretas ausentes en el texto actual', 'Bajo al ampliar sección', 'Añadir sección H2/H3, tabla comparativa y ejemplos'],
          ['Brecha temática autónoma', 'Intención distinta no cubierta en ninguna URL', 'Bajo si intención es única', 'Planificar nueva URL vinculada al clúster semántico'],
        ],
      },
    },
    cannibalizationMapping: {
      id: 'evitar-canibalizacion-palabras-clave',
      heading: 'Cómo evitar la canibalización de palabras clave',
      paragraphs: [
        'La aparición de varias URLs para una misma consulta en Search Console no demuestra por sí sola canibalización; puede reflejar intenciones complementarias o consultas amplias. Solo existe conflicto cuando hay alternancia inestable para una misma intención, superposición de contenido y caída de rendimiento.',
      ],
      bullets: [
        '1. Identificar consulta relevante mediante Regex.',
        '2. Filtrar la consulta exacta en Rendimiento.',
        '3. Abrir la pestaña Páginas manteniendo el filtro activo.',
        '4. Revisar todas las URLs asociadas.',
        '5. Analizar la intención real en la SERP.',
        '6. Verificar si existe cobertura adecuada.',
        '7. Priorizar la optimización de la página existente cuando la intención coincida.',
        '8. Crear página nueva únicamente cuando haya clara justificación semántica.',
      ],
    },
    calculatorSection: {
      id: 'calculadora-potencial-organico',
      heading: 'Calculadora de potencial de tráfico orgánico',
      lead:
        'Introduce impresiones y clics reales de tu segmento Regex para calcular variaciones matemáticas de clics bajo impresiones constantes.',
    },
    videoSection: {
      id: 'tutorial-complementario-video',
      heading: 'Tutorial complementario en vídeo',
      lead:
        'Incorporamos como referencia audiovisual externa el tutorial en inglés "How To Use Regex (Regular Expression) In Google Search Console". Su carga ocurre únicamente al pulsar reproducir.',
      videoTitle: 'How To Use Regex (Regular Expression) In Google Search Console',
      attributionNote:
        'Vídeo externo de creador internacional en inglés (ID: 39dJubawn0U). No pertenece a Auditoria SEO; actúa únicamente como complemento didáctico.',
      timestampsHeading: 'Temas del vídeo (referencia orientativa):',
      timestampsSummaryNote:
        'Nota transparente: estos marcadores provienen de un resumen complementario generado en Gemini para facilitar la consulta y no constituyen una transcripción íntegra verificada.',
      timestamps: [
        { time: '02:48', label: 'Consultas que comienzan por un término' },
        { time: '03:36', label: 'Consultas que terminan por un término' },
        { time: '04:17', label: 'Operador OR' },
        { time: '04:38', label: 'Agrupación de expresiones' },
        { time: '05:50', label: 'Segmentación por longitud de consulta' },
        { time: '07:03', label: 'Indicadores de intención de búsqueda' },
        { time: '09:23', label: 'Consultas de marca y sin marca' },
        { time: '10:15', label: 'Filtrado de URLs' },
      ],
      watchOnYoutubeLabel: 'Ver en YouTube',
      playButtonLabel: 'Cargar y reproducir vídeo de YouTube (en inglés)',
    },
    limitationsAndMistakes: {
      id: 'limitaciones-errores-comunes',
      heading: 'Limitaciones y errores frecuentes al utilizar Regex',
      paragraphs: [
        'Tener presentes las reglas reales de Google RE2 evita errores de lectura y bloqueos de filtro:',
      ],
      bullets: [
        'Usar lookaheads (?= / ?!), lookbehinds (?<= / ?<!) o retroreferencias (\\1): RE2 los rechaza. Usa "No coincide con la regex" para exclusiones.',
        'Usar \\w+ en idiomas con tildes o ñ: cambia a \\S+ o \\p{L}+ para no descartar consultas reales.',
        'Olvidar la coincidencia parcial por defecto sin anclas ^ y $.',
        'Omitir el escape \\? o \\. en filtros de URL.',
        'Superar el límite máximo de 4.096 caracteres por expresión.',
        'Confundir impresiones de GSC con volumen global o esperar recuperación de consultas anonimizadas.',
      ],
    },
    faqSection: {
      id: 'preguntas-frecuentes-regex-gsc',
      heading: 'Preguntas frecuentes',
      lead: 'Dudas habituales sobre compatibilidad RE2, acentos y límites en Google Search Console.',
      items: [
        {
          question: '¿Google Search Console admite expresiones regulares de JavaScript o Python?',
          answer:
            'No. Utiliza el motor Google RE2 de tiempo lineal, que no admite lookaheads, lookbehinds ni retroreferencias, además de establecer un límite de 4.096 caracteres por filtro.',
        },
        {
          question: '¿Por qué ^\\S+(?:\\s+\\S+){3,}$ funciona mejor que ^\\w+(?:\\s+\\w+){3,}$ en español?',
          answer:
            'Porque \\w en RE2 solo contempla caracteres ASCII ([0-9A-Za-z_]). Cualquier palabra con tilde o ñ rompe el patrón \\w+, mientras que \\S+ conserva intactos los caracteres Unicode acentuados.',
        },
        {
          question: '¿Cómo excluyo consultas con mi marca sin usar lookahead negativo?',
          answer:
            'Agrupa las variaciones de tu marca con operador OR —por ejemplo (?i)(tumarca|tu marca)— y selecciona "No coincide con la regex" dentro del filtro Consulta.',
        },
        {
          question: '¿Los filtros Regex en Search Console distinguen mayúsculas de minúsculas?',
          answer:
            'Sí, por defecto (especialmente relevante en la pestaña Página para URLs). Añade (?i) al inicio para activar la coincidencia insensible a mayúsculas.',
        },
        {
          question: '¿El generador y el probador envían o almacenan mis consultas?',
          answer:
            'No. Todo el cálculo y la ejecución de re2js se realizan localmente en tu navegador sin enviar consultas ni expresiones a servidores o herramientas de analítica.',
        },
      ],
    },
    referencesSection: {
      id: 'referencias-tecnicas',
      heading: 'Referencias técnicas',
      lead: 'Documentación oficial primaria empleada en la elaboración técnica de este recurso:',
      items: [
        {
          title: 'Google Search Console — Informe de rendimiento',
          source: 'Ayuda de Google Search Console',
          url: 'https://support.google.com/webmasters/answer/7576553',
          note: 'Especificación oficial de métricas, filtros Regex personalizados y límite de 4.096 caracteres.',
        },
        {
          title: 'Google RE2 — Sintaxis oficial',
          source: 'GitHub Google RE2 Wiki',
          url: 'https://github.com/google/re2/wiki/Syntax',
          note: 'Documentación oficial sobre \\w ASCII, \\p{L} Unicode, (?i) y ausencia de lookarounds.',
        },
        {
          title: 'Regex filters in the Performance report',
          source: 'Google Search Central Blog',
          url: 'https://developers.google.com/search/blog/2021/04/search-console-performance-report-regex',
          note: 'Anuncio técnico sobre coincidencia parcial por defecto y aplicaciones iniciales.',
        },
        {
          title: 'Creating helpful, reliable, people-first content',
          source: 'Google Search Central',
          url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
          note: 'Directrices de utilidad editorial centrada en el usuario.',
        },
        {
          title: 'Search Engine Optimization (SEO) Starter Guide',
          source: 'Google Search Central',
          url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
          note: 'Fundamentos técnicos sobre URLs, arquitectura y consolidación temática.',
        },
      ],
    },
  },
  prints: {
    zoomLabel: 'Ampliar captura real',
    closeLabel: 'Cerrar vista',
    print1: {
      id: 'print1',
      src: '/images/tools/gsc-relatorio-desempenho-auditoria-seo.webp',
      width: 1672,
      height: 940,
      alt: 'Panel de Rendimiento de Google Search Console de auditoriaseo.com.br mostrando 103 clics, 4,31 mil impresiones, CTR medio de 2,4% y posición media de 46,5',
      caption:
        'CAPTURA 01 — Informe real de Rendimiento (3 meses: 31/08/2026 al 02/12/2026) de auditoriaseo.com.br en Google Search Console (interfaz en portugués): 103 clics, 4,31 mil impresiones, CTR de 2,4% y posición media de 46,5.',
    },
    print2: {
      id: 'print2',
      src: '/images/tools/gsc-filtro-personalizado-regex.webp',
      width: 1366,
      height: 768,
      alt: 'Ventana Consulta en Google Search Console con Personalizada (regex) y Corresponde à regex seleccionados',
      caption:
        'CAPTURA 02 — Modal Consulta en Search Console donde se selecciona "Personalizada (regex)" y se elige entre inclusión ("Coincide con la regex") o exclusión ("No coincide con la regex").',
    },
    print3: {
      id: 'print3',
      src: '/images/tools/gsc-resultado-filtro-regex-auditoria-seo.webp',
      width: 1672,
      height: 940,
      alt: 'Informe de Rendimiento en Search Console con filtro Regex aplicado mostrando 18 clics, 1,85 mil impresiones, CTR de 1,0% y posición media de 48,8',
      caption:
        'CAPTURA 03 — Captura recogida el 02/12/2026 tras aplicar el filtro Regex de 3 meses: 18 clics, 1,85 mil impresiones, CTR de 1,0% y posición media de 48,8. Nota metodológica: durante la captura se aplicó ^\\w+(?:\\s+\\w+){3,}$, pero el selector visual recorta el texto completo. Regex segmenta datos existentes y no genera tráfico directamente.',
    },
  },
  authorBox: {
    heading: 'Sobre el autor',
    name: 'Wesley Vieira',
    role: 'Fundador de Auditoria SEO & Especialista en SEO y Tráfico',
    bio: 'Fundador de Auditoria SEO, agencia de marketing digital especializada en Google Ads y SEO. Más de 4 años como gestor de tráfico y SEO, certificado por Google.',
  },
  contextualCta: {
    kicker: 'Del Análisis a la Ejecución Técnica',
    heading: '¿Detectaste oportunidades en Search Console y necesitas convertirlas en crecimiento real?',
    description:
      'Nuestro generador, probador y biblioteca de Regex siguen siendo 100% gratuitos y sin registro. Si necesitas auditorías técnicas profundas o acompañamiento SEO continuo, conoce los planes de Auditoria SEO.',
    primaryLabel: 'Conocer Auditorías y Planes SEO',
    secondaryLabel: 'SEO Local & Google Maps',
    secondaryRouteKey: 'localSeo',
  },
  relatedLinks: {
    heading: 'Recursos relacionados de SEO técnico',
    items: [
      {
        title: 'Auditoría Técnica SEO: guía completa de rastreo e indexación',
        description:
          'Detecta bloqueos técnicos, errores HTTP, problemas de indexación y Core Web Vitals.',
        to: '/es/blog/auditoria-tecnica-seo',
      },
      {
        title: 'Auditoría SEO On-Page: títulos, intención y cobertura semántica',
        description:
          'Convierte los hallazgos de Search Console en mejoras prácticas de encabezados y enlazado interno.',
        to: '/es/blog/auditoria-seo-on-page',
      },
      {
        title: 'SEO Local y optimización en Google Maps',
        description:
          'Conecta búsquedas geolocalizadas de Search Console con el Perfil de Empresa en Google.',
        to: '/es/seo-local',
      },
    ],
  },
};
