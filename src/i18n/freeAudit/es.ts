import { FreeAuditPageContent } from './types';

export const FREE_AUDIT_ES: FreeAuditPageContent = {
  htmlLang: 'es',
  ogLocale: 'es_ES',
  ogLocaleAlternates: ['pt_BR', 'en_US'],
  meta: {
    title: 'Auditoría SEO Gratuita de URL | Auditoria SEO',
    description:
      'Haz una auditoría SEO gratuita de una página. Revisa estado HTTP, redirecciones, canonical, meta robots, título y H1.',
    ogTitle: 'Auditoría SEO Gratuita de URL | Auditoria SEO',
    ogDescription:
      'Haz una auditoría SEO gratuita de una página. Revisa estado HTTP, redirecciones, canonical, meta robots, título y H1.',
    ogImageAlt: 'Auditoría SEO Gratuita — Inspección técnica de una página por URL',
    breadcrumbHome: 'Inicio',
    breadcrumbTools: 'Herramientas',
    breadcrumbCurrent: 'Auditoría SEO Gratuita',
    schemaAppName: 'Auditoría SEO Gratuita de URL — Auditoria SEO',
    schemaAppDescription:
      'Haz una auditoría SEO gratuita de una página. Revisa estado HTTP, redirecciones, canonical, meta robots, título y H1.',
  },
  hero: {
    kicker: 'Herramienta Técnica · Inspección On-Page',
    h1: 'Auditoría SEO Gratuita',
    subtitle:
      'Pega la URL de una página para revisar el título, la meta description, la etiqueta canonical y las señales que pueden afectar la indexación en Google. Consulta también el código de estado HTTP y hacia dónde redirige la página.',
    ctaButtonLabel: 'Analizar una URL',
    scopeNoteTitle: 'Alcance de la consulta',
    scopeNoteBody: 'Inspección puntual de una URL por consulta, sin rastrear todo el dominio.',
  },
  tool: {
    formTitle: 'Inspeccionar URL de la página',
    urlLabel: 'URL de la página para analizar',
    urlPlaceholder: 'https://www.ejemplo.com/pagina',
    urlHint: 'Ingresa una URL pública con http:// o https://.',
    submitButton: 'Analizar página',
    analyzingButton: 'Analizando página...',
    singlePageRule:
      'La herramienta analiza una página por vez y muestra el resultado en esta pantalla.',
    previewDisabledTitle: 'Envío deshabilitado en el entorno de vista previa',
    previewDisabledBody:
      'El envío de consultas está deshabilitado en este entorno de vista previa. No se muestran datos simulados como resultados reales.',
    previewEndpointLabel: 'Endpoint configurado:',
    emptyStateTitle: 'Qué verifica el análisis',
    emptyStateBody:
      'Tras la consulta, verás los datos recopilados de la URL en los campos siguientes.',
    loadingLabel: 'Consultando cabeceras HTTP, redirecciones y metadatos de la URL...',
    turnstile: {
      label: 'Verificación de seguridad (Cloudflare Turnstile)',
      pendingHint: 'Completa la verificación de Cloudflare Turnstile antes de analizar la página.',
      verifiedHint: 'Verificación completada. Ya puedes analizar una página.',
      disabledPreviewNotice:
        'La verificación Cloudflare Turnstile y el envío del formulario permanecen deshabilitados en este entorno de vista previa.',
      missingKeyNotice:
        'La verificación Cloudflare Turnstile requiere configurar la clave pública del sitio.',
      requiredError:
        'Completa la verificación de seguridad (Cloudflare Turnstile) antes de enviar.',
      widgetError: 'No se pudo validar la verificación de seguridad. Inténtalo de nuevo.',
      resetNotice:
        'La verificación se restableció tras el intento anterior. Confirma de nuevo para otra consulta.',
    },
    validationErrors: {
      empty: 'Ingresa una URL válida para analizar.',
      protocol: 'Utiliza únicamente URLs con protocolo http:// o https://.',
      invalid: 'Formato de URL inválido. Revisa el dominio e inténtalo de nuevo.',
      private_host: 'Ingresa un dominio público accesible desde internet.',
    },
    apiErrors: {
      API_NOT_CONFIGURED:
        'El envío de consultas está deshabilitado en este entorno de vista previa.',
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
    missingInHtmlLabel: 'Campo ausente o vacío en el HTML analizado.',
    noRedirectsLabel: 'Sin redirecciones (respuesta directa)',
    redirectCountLabel: 'redirección(es)',
    titleMetaGuidance:
      'Revisa si la información principal aparece al inicio. El texto puede recortarse en los resultados de búsqueda según el espacio disponible.',
    http200Note:
      'La URL respondió correctamente a la consulta. La indexación en Google debe verificarse por separado.',
    redirectDestinationPrefix: 'Destino final:',
    redirectDestinationSuffix: 'Verifica si esta es la dirección esperada.',
    redirectDestinationFallbackNote:
      'Hubo redirecciones en la consulta. Verifica si el destino final es el esperado.',
    canonicalElsewhereNote:
      'La canonical declarada apunta a otra URL. Verifica si esa es la dirección preferida.',
    h1NoneLabel: 'No se encontró ningún H1 en el HTML analizado.',
    h1SingleLabel: '1 H1 encontrado',
    multipleH1Note: 'H1 encontrados',
    multipleH1Guidance:
      'Verifica si el título principal es claro y si los subtítulos siguen una jerarquía coherente.',
    h1CountUnavailableLabel: 'Recuento de H1 no disponible en la respuesta de la API.',
    h1PartialListTemplate: 'Lista parcial: se muestran {shown} de {total} H1 informados.',
    h1PartialEmptyTemplate:
      'Lista parcial: la API informó {total} H1, pero no devolvió ningún texto.',
    htmlPartialNotice:
      'Análisis parcial. Mostramos los datos encontrados en el fragmento leído. El recuento de H1 requiere la lectura completa de la página.',
    missingInPartialHtmlLabel: 'No identificado en el fragmento analizado',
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
      eyebrow: 'Siguiente paso',
      heading: '¿Quieres saber qué corregir primero en el SEO de tu sitio web?',
      description:
        'Si encontraste un problema o quieres entender por qué tus páginas más importantes no aparecen en las búsquedas, una auditoría profesional evalúa todo el sitio y entrega un plan de correcciones priorizadas por impacto en el negocio.',
      primaryLinkLabel: 'Solicitar auditoría SEO profesional',
      secondaryLinkLabel: 'Hablar con un especialista por WhatsApp',
    },
  },
  editorial: {
    whatWeCheckTitle: 'Qué revisa esta auditoría gratuita en cada consulta',
    whatWeCheckLead:
      'Cada consulta lee la respuesta HTTP y el HTML recibido de la URL indicada, mostrando los nueve elementos esenciales para diagnosticar respuesta, redirecciones, directivas de indexación y metadatos de la página.',
    checks: [
      {
        signal: 'Estado HTTP',
        summary:
          'Código de respuesta devuelto por la URL final tras posibles redirecciones (como 200, 404 o 500).',
        whyItMatters:
          'Este código indica cómo respondió el destino final; los códigos previos 301, 302, 307 o 308 se registran aparte en la etapa de redirecciones.',
      },
      {
        signal: 'Redirecciones y URL final',
        summary: 'Cantidad de saltos en la cadena de redirección hasta llegar a la URL final.',
        whyItMatters:
          'Revisar la cadena de redirecciones permite detectar saltos innecesarios, bucles de ruta y destinos inesperados que aumentan la latencia.',
      },
      {
        signal: 'Canonical',
        summary:
          'URL preferida declarada por el propio sitio en la etiqueta <link rel="canonical"> del HTML recibido.',
        whyItMatters:
          'Funciona como señal de consolidación entre variantes de URL, aunque Google puede seleccionar otra URL como canónica según las demás señales.',
      },
      {
        signal: 'Meta robots y X-Robots-Tag',
        summary:
          'Directivas de indexación y seguimiento de enlaces extraídas de la etiqueta meta HTML y de la cabecera HTTP.',
        whyItMatters:
          'Una directiva noindex indica que la página no debe mostrarse en los resultados, pero Google necesita poder acceder a la URL para leer esa instrucción.',
      },
      {
        signal: 'Título (Title) y Meta description',
        summary:
          'Texto exacto de las etiquetas <title> y meta description extraído del HTML recibido.',
        whyItMatters:
          'Permite comprobar si el título y el resumen de la página están definidos correctamente y sin omisiones en el HTML entregado por el servidor.',
      },
      {
        signal: 'H1',
        summary: 'Encabezado(s) <h1> extraído(s) directamente del HTML recibido en la consulta.',
        whyItMatters:
          'Ayuda a verificar la presencia, la cantidad y la claridad del título estructural principal dentro del HTML devuelto por la URL.',
      },
    ],
    scopeTitle: 'Qué entrega la inspección gratuita y qué entrega la auditoría profesional',
    scopeLead:
      'Compara lo que ofrece cada opción para elegir el análisis más adecuado para tu sitio.',
    scopeComparison: {
      freeLabel: 'Auditoría SEO Gratuita (1 página por consulta)',
      freeItems: [
        'Entrega una inspección puntual de 1 URL por consulta en la misma pantalla.',
        'Muestra el estado HTTP final, la URL de destino y la cantidad de redirecciones.',
        'Extrae canonical, meta robots, X-Robots-Tag, title, meta description y H1 del HTML recibido.',
        'Resulta útil para verificaciones rápidas tras publicar, actualizar o migrar una página.',
      ],
      proLabel: 'Auditoría SEO Profesional (Conducida por Especialista)',
      proItems: [
        'Entrega el mapeo de todo el dominio: arquitectura, enlazado interno, URLs huérfanas y duplicidad.',
        'Evalúa Core Web Vitals, renderizado, sitemaps y reglas de rastreo en robots.txt.',
        'Identifica canibalización de palabras clave, brechas de intención de búsqueda y cuellos técnicos.',
        'Entrega un plan de acción con correcciones priorizadas por impacto en el negocio.',
      ],
    },
    faqTitle: 'Preguntas frecuentes sobre la Auditoría SEO Gratuita',
    faqLead: 'Respuestas claras sobre el alcance, los códigos HTTP y el uso de la herramienta.',
    faqs: [
      {
        question: '¿La herramienta analiza todo el sitio web de una sola vez?',
        answer:
          'No. La herramienta analiza una página por consulta — la URL ingresada y sus posibles redirecciones hasta el destino final. Para evaluar todas las URL de un dominio en conjunto se requiere un rastreo completo del sitio o una auditoría técnica integral.',
      },
      {
        question: '¿Los resultados generan URLs públicas indexables?',
        answer:
          'No. El resultado se muestra únicamente en esta misma pantalla durante tu consulta, sin crear páginas con parámetros de búsqueda ni rutas públicas.',
      },
      {
        question: '¿Un estado HTTP 200 significa que mi página está indexada?',
        answer:
          'El estado 200 indica que la URL respondió correctamente a la consulta. Para saber si una URL de tu sitio está indexada, revisa la herramienta de inspección de URL en Google Search Console.',
      },
      {
        question: '¿Cuál es la diferencia entre Meta robots y X-Robots-Tag?',
        answer:
          'Meta robots se incluye dentro del código HTML (<meta name="robots">), mientras que X-Robots-Tag se envía en la cabecera HTTP de la respuesta. En ambos casos, Google debe poder acceder a la URL sin bloqueos para leer directivas como noindex.',
      },
    ],
  },
  footerLabel: 'Auditoría SEO Gratuita (URL)',
};
