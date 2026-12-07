import { FreeAuditPageContent } from './types';

export const FREE_AUDIT_ES: FreeAuditPageContent = {
  htmlLang: 'es',
  ogLocale: 'es_ES',
  ogLocaleAlternates: ['pt_BR', 'en_US'],
  meta: {
    title: 'Auditoría SEO Gratuita de URL | Inspección Técnica | Auditoria SEO',
    description:
      'Analiza una página por consulta: revisa estado HTTP, URL final, redirecciones, title, meta description, canonical, meta robots, X-Robots-Tag y H1.',
    ogTitle: 'Auditoría SEO Gratuita de URL | Auditoria SEO',
    ogDescription:
      'Inspecciona señales técnicas clave de una página en la misma pantalla: estado HTTP, redirecciones, canonical, directivas de indexación, title, description y H1.',
    ogImageAlt: 'Auditoría SEO Gratuita — Inspección técnica de una página por URL',
    breadcrumbHome: 'Inicio',
    breadcrumbTools: 'Herramientas',
    breadcrumbCurrent: 'Auditoría SEO Gratuita',
    schemaAppName: 'Auditoría SEO Gratuita por URL — Auditoria SEO',
    schemaAppDescription:
      'Herramienta técnica de inspección puntual de una página por consulta para estado HTTP, redirecciones, canonical, meta robots, X-Robots-Tag, title, meta description y H1.',
  },
  hero: {
    kicker: 'Herramienta Técnica · Inspección On-Page',
    h1: 'Auditoría SEO Gratuita',
    subtitle:
      'Inspecciona las principales señales técnicas y de indexación de una URL específica en una sola consulta, con lectura directa del estado HTTP, cadena de redirecciones, directivas de rastreo y elementos on-page esenciales.',
    scopeNoteTitle: 'Alcance de la consulta',
    scopeNoteBody:
      'Esta herramienta analiza exactamente una página por consulta (la URL ingresada y su posible cadena de redirecciones hasta la URL final), sin rastrear todo el dominio.',
  },
  tool: {
    formTitle: 'Inspeccionar URL de la página',
    urlLabel: 'URL de la página para analizar',
    urlPlaceholder: 'https://www.ejemplo.com/pagina',
    urlHint:
      'Ingresa una URL pública con http:// o https://. La herramienta analiza una página por consulta y muestra el resultado en esta misma pantalla.',
    submitButton: 'Analizar página',
    analyzingButton: 'Analizando página...',
    singlePageRule: '1 página por consulta · Resultado mostrado en pantalla sin generar URLs indexables',
    previewDisabledTitle: 'Envío deshabilitado en el entorno de vista previa',
    previewDisabledBody:
      'La integración con POST /v1/audit está preparada para una dirección de API configurable, pero el envío permanece deshabilitado mientras la API pública no esté disponible en este entorno. No se muestran datos simulados como resultados reales.',
    previewEndpointLabel: 'Endpoint configurado:',
    emptyStateTitle: 'Señales mostradas tras un análisis real',
    emptyStateBody:
      'Cuando la API pública de auditoría esté disponible y pulses Analizar página, esta sección mostrará únicamente los datos reales extraídos como texto para las 9 señales.',
    loadingLabel: 'Consultando cabeceras HTTP, redirecciones y metadatos de la URL...',
    turnstile: {
      label: 'Verificación de seguridad (Cloudflare Turnstile)',
      pendingHint: 'Completa la verificación de Cloudflare Turnstile antes de analizar la página.',
      verifiedHint: 'Verificación completada. Ya puedes analizar una página.',
      disabledPreviewNotice:
        'La verificación Cloudflare Turnstile y el envío del formulario permanecen deshabilitados mientras la URL de la API pública no esté configurada.',
      missingKeyNotice:
        'La verificación Cloudflare Turnstile requiere configurar la clave pública del sitio.',
      requiredError: 'Completa la verificación de seguridad (Cloudflare Turnstile) antes de enviar.',
      widgetError: 'No se pudo validar la verificación de seguridad. Inténtalo de nuevo.',
      resetNotice: 'La verificación se restableció tras el intento anterior. Confirma de nuevo para otra consulta.',
    },
    validationErrors: {
      empty: 'Ingresa una URL válida para analizar.',
      protocol: 'Utiliza únicamente URLs con protocolo http:// o https://.',
      invalid: 'Formato de URL inválido. Revisa el dominio e inténtalo de nuevo.',
      private_host: 'Ingresa un dominio público accesible desde internet.',
    },
    apiErrors: {
      API_NOT_CONFIGURED:
        'La API pública de auditoría aún no está disponible en este entorno de vista previa.',
      TURNSTILE_REQUIRED: 'Completa la verificación de Cloudflare Turnstile antes de enviar.',
      INVALID_URL: 'No fue posible validar la URL ingresada.',
      TIMEOUT: 'La página tardó demasiado en responder.',
      NETWORK: 'No fue posible conectarse al servidor de auditoría en este momento.',
      HTTP_ERROR: 'El servicio de auditoría devolvió un error al consultar la URL.',
      INVALID_RESPONSE: 'La respuesta del servidor no pudo interpretarse de forma segura.',
    },
  },
  results: {
    heading: 'Resultado técnico de la página analizada',
    analyzedLabel: 'URL consultada',
    charactersUnit: 'caracteres',
    emptyFieldLabel: 'No encontrado / no definido',
    noRedirectsLabel: 'Sin redirecciones (respuesta directa)',
    redirectCountLabel: 'redirección(es)',
    multipleH1Note: 'H1 encontrados en la página',
    htmlUnavailableTitle: 'Análisis HTML no disponible para esta respuesta',
    htmlUnavailableReasonLabel: 'Motivo:',
    htmlUnavailableFallbackReason:
      'El servidor devolvió únicamente los datos HTTP de esta URL, sin contenido HTML analizable.',
    htmlUnavailableNote:
      'Los datos HTTP anteriores se han conservado; título, meta description, canonical, meta robots y H1 no se muestran porque no hubo extracción de HTML.',
    fields: {
      httpStatus: 'Estado HTTP',
      finalUrl: 'URL final',
      redirects: 'Redirecciones',
      title: 'Título',
      metaDescription: 'Meta description',
      canonical: 'Canonical',
      metaRobots: 'Meta robots',
      xRobotsTag: 'X-Robots-Tag',
      h1: 'H1',
    },
    proAuditCta: {
      eyebrow: '¿Necesitas ir más allá de una página aislada?',
      heading: 'Solicita una auditoría SEO profesional completa de tu sitio web',
      description:
        'La revisión gratuita analiza señales puntuales de una URL por consulta. En la auditoría conducida por especialista evaluamos rastreo completo del dominio, arquitectura, Core Web Vitals, intención de búsqueda y plan de acción priorizado.',
      primaryLinkLabel: 'Solicitar auditoría profesional',
      secondaryLinkLabel: 'Hablar con un especialista por WhatsApp',
    },
  },
  editorial: {
    whatWeCheckTitle: 'Qué revisa esta auditoría gratuita en cada consulta',
    whatWeCheckLead:
      'Cada consulta lee la respuesta HTTP y el HTML de la página indicada, mostrando los nueve elementos esenciales para diagnosticar indexación, redirecciones y señales on-page.',
    checks: [
      {
        signal: 'Estado HTTP',
        summary: 'Código devuelto por la URL final (como 200, 301, 404 o 500).',
        whyItMatters:
          'Las respuestas 4xx o 5xx impiden la indexación; un código 200 confirma la entrega correcta del documento.',
      },
      {
        signal: 'Redirecciones y URL final',
        summary: 'Cadena paso a paso de saltos 301/302/307/308 hasta el destino definitivo.',
        whyItMatters:
          'Las cadenas largas consumen presupuesto de rastreo, suman latencia y diluyen señales de autoridad.',
      },
      {
        signal: 'Canonical',
        summary: 'Valor declarado en la etiqueta <link rel="canonical"> del HTML.',
        whyItMatters:
          'Indica a Google qué URL consolidar en el índice, evitando contenido duplicado por parámetros o rutas alternativas.',
      },
      {
        signal: 'Meta robots y X-Robots-Tag',
        summary: 'Directivas index/noindex y follow/nofollow tanto en HTML como en cabecera HTTP.',
        whyItMatters:
          'Un noindex accidental —en el HTML o en X-Robots-Tag— bloquea la aparición completa de la página en Google.',
      },
      {
        signal: 'Título (Title) y Meta description',
        summary: 'Texto de la etiqueta <title> y descripción resumida de la página.',
        whyItMatters:
          'Define la relevancia temática del documento e influye directamente en el CTR dentro de los resultados de búsqueda.',
      },
      {
        signal: 'H1',
        summary: 'Encabezado principal (<h1>) extraído de la página.',
        whyItMatters:
          'Confirma la jerarquía semántica principal del contenido para usuarios y motores de búsqueda.',
      },
    ],
    scopeTitle: 'Diferencia entre inspección gratuita puntual y auditoría profesional',
    scopeLead:
      'Comprender cuándo basta validar una página individual y cuándo hace falta auditar todo el sitio ayuda a priorizar mejoras reales.',
    scopeComparison: {
      freeLabel: 'Auditoría SEO Gratuita (1 página por consulta)',
      freeItems: [
        'Inspecciona exactamente 1 URL por consulta en la misma pantalla.',
        'Comprueba código HTTP, redirecciones, canonical y directivas robots.',
        'Extrae title, meta description y encabezado H1 tal como responde la página.',
        'Útil para verificaciones rápidas tras publicar o migrar una URL.',
      ],
      proLabel: 'Auditoría SEO Profesional (Conducida por Especialista)',
      proItems: [
        'Evalúa todo el sitio web: arquitectura, enlazado interno y URLs huérfanas.',
        'Revisa Core Web Vitals, renderizado JavaScript, sitemaps y robots.txt.',
        'Detecta canibalización de palabras clave y oportunidades de negocio.',
        'Incluye informe técnico con acciones priorizadas por impacto.',
      ],
    },
    faqTitle: 'Preguntas frecuentes sobre la Auditoría SEO Gratuita',
    faqLead: 'Respuestas claras sobre el alcance y uso de la herramienta.',
    faqs: [
      {
        question: '¿La herramienta analiza todo el sitio web de una sola vez?',
        answer:
          'No. La Auditoría SEO Gratuita analiza exactamente una página por consulta — la URL ingresada y sus posibles redirecciones hasta la URL final. Para auditar todo un dominio se requiere una auditoría técnica profesional.',
      },
      {
        question: '¿Los resultados generan URLs públicas indexables?',
        answer:
          'No. El resultado se muestra únicamente en esta misma pantalla durante tu consulta, sin crear páginas con parámetros de búsqueda ni rutas públicas.',
      },
      {
        question: '¿Por qué el botón puede aparecer deshabilitado en la vista previa?',
        answer:
          'Mientras la API pública (/v1/audit) no esté habilitada en este entorno de vista previa, el envío permanece deshabilitado para no presentar datos simulados como si fueran reales.',
      },
      {
        question: '¿Cuál es la diferencia entre Meta robots y X-Robots-Tag?',
        answer:
          'Meta robots vive dentro del código HTML de la página, mientras que X-Robots-Tag se envía como cabecera HTTP del servidor. Ambos controlan la indexación y conviene verificar los dos.',
      },
    ],
  },
  footerLabel: 'Auditoría SEO Gratuita (URL)',
};
