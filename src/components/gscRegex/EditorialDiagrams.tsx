import React, { useEffect, useState } from 'react';
import type { Language } from '../../i18n/types';
import { trackAnalyticsEvent } from '../../lib/analytics';
import { Maximize2, X, Play, ExternalLink } from 'lucide-react';

interface GscScreenshotFigureProps {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  zoomLabel: string;
  closeLabel: string;
}

export const GscScreenshotFigure: React.FC<GscScreenshotFigureProps> = ({
  src,
  alt,
  caption,
  width,
  height,
  zoomLabel,
  closeLabel,
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <figure className="my-8 rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden shadow-sm">
        <div className="relative group">
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            className="w-full h-auto block object-cover"
          />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={zoomLabel}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/85 hover:bg-slate-900 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{zoomLabel}</span>
          </button>
        </div>
        <figcaption className="px-5 py-3.5 text-xs sm:text-sm text-slate-600 border-t border-slate-200/80 leading-relaxed bg-white">
          {caption}
        </figcaption>
      </figure>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-50 bg-slate-950/90 p-4 sm:p-8 flex items-center justify-center"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50">
              <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate pr-4">{alt}</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={closeLabel}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-xs font-semibold text-slate-800"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>{closeLabel}</span>
              </button>
            </div>
            <div className="p-2 sm:p-4 bg-slate-900 max-h-[80vh] overflow-auto">
              <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                className="w-full h-auto rounded-lg"
              />
            </div>
            <p className="px-5 py-3 text-xs text-slate-600 bg-white border-t border-slate-200">
              {caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export const RegexAnatomyDiagram: React.FC<{ lang: Language }> = ({ lang }) => {
  const title =
    lang === 'en'
      ? 'Visual Anatomy of a 4+ Word Regex Pattern in RE2'
      : lang === 'es'
      ? 'Anatomía visual de una Regex de 4+ palabras compatible con RE2'
      : 'Anatomia visual de uma Regex de 4+ palavras compatível com RE2';

  const parts =
    lang === 'en'
      ? [
          { token: '^', label: 'Start anchor', desc: 'Forces matching from first character' },
          { token: '\\S+', label: '1st word block', desc: '1+ non-space chars (preserves accents)' },
          { token: '(?:...)', label: 'Non-capturing group', desc: 'Groups separator + next word cleanly' },
          { token: '\\s+\\S+', label: 'Space + next word', desc: 'Requires whitespace then non-space word' },
          { token: '{3,}', label: 'Quantifier', desc: 'Repeats the group 3 or more times' },
          { token: '$', label: 'End anchor', desc: 'Prevents trailing noise outside string' },
        ]
      : lang === 'es'
      ? [
          { token: '^', label: 'Ancla inicial', desc: 'Exige coincidencia desde el primer carácter' },
          { token: '\\S+', label: '1.er bloque', desc: '1+ caracteres sin espacio (incluye tildes)' },
          { token: '(?:...)', label: 'Grupo no capturante', desc: 'Agrupa espacio + siguiente palabra' },
          { token: '\\s+\\S+', label: 'Espacio + palabra', desc: 'Exige separador y término no vacío' },
          { token: '{3,}', label: 'Cuantificador', desc: 'Repite el grupo 3 o más veces' },
          { token: '$', label: 'Ancla final', desc: 'Cierra la evaluación al final exacto' },
        ]
      : [
          { token: '^', label: 'Âncora inicial', desc: 'Exige início no primeiro caractere' },
          { token: '\\S+', label: '1º bloco', desc: '1+ caracteres sem espaço (preserva acentos)' },
          { token: '(?:...)', label: 'Grupo não capturante', desc: 'Agrupa espaço + próximo bloco sem memória extra' },
          { token: '\\s+\\S+', label: 'Espaço + bloco', desc: 'Exige separador e nova palavra não vazia' },
          { token: '{3,}', label: 'Quantificador', desc: 'Repete o grupo 3 ou mais vezes (1+3 = 4+)' },
          { token: '$', label: 'Âncora final', desc: 'Fecha a correspondência no término exato' },
        ];

  return (
    <figure className="my-8 rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
      <figcaption className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-4">
        {title}
      </figcaption>
      <div className="mb-5 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-lg sm:text-xl text-emerald-400 overflow-x-auto">
        ^\S+(?:\s+\S+){'{3,}'}$
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {parts.map((part) => (
          <div key={part.token} className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
            <code className="text-base font-mono font-bold text-amber-300 block mb-1">
              {part.token}
            </code>
            <span className="text-xs font-bold text-white block mb-0.5">{part.label}</span>
            <span className="text-xs text-slate-300 leading-relaxed block">{part.desc}</span>
          </div>
        ))}
      </div>
    </figure>
  );
};

export const PrioritizationFlowDiagram: React.FC<{ lang: Language }> = ({ lang }) => {
  const title =
    lang === 'en'
      ? 'Keyword Prioritization Workflow After Regex Filtering'
      : lang === 'es'
      ? 'Flujo de priorización tras el filtrado con Regex'
      : 'Fluxo de priorização após a filtragem com Regex';

  const stages =
    lang === 'en'
      ? [
          {
            step: '01',
            title: 'GSC Segment',
            desc: 'Filter by intent, length, or non-branded pattern in Performance.',
          },
          {
            step: '02',
            title: 'Check Paired URLs',
            desc: 'Inspect Impressions, CTR, Average Position, and Pages tab mapping.',
          },
          {
            step: '03',
            title: 'Verify Real SERP',
            desc: 'Confirm live search intent and commercial relevance manually.',
          },
          {
            step: '04',
            title: 'Execute Action',
            desc: 'Optimize matching page or create net-new page only for true gaps.',
          },
        ]
      : lang === 'es'
      ? [
          {
            step: '01',
            title: 'Segmento GSC',
            desc: 'Filtra por intención, longitud o consultas sin marca.',
          },
          {
            step: '02',
            title: 'Cruce con URLs',
            desc: 'Evalúa Impresiones, CTR, Posición Media y pestaña Páginas.',
          },
          {
            step: '03',
            title: 'Validar SERP real',
            desc: 'Confirma intención de búsqueda y potencial comercial real.',
          },
          {
            step: '04',
            title: 'Decisión editorial',
            desc: 'Optimiza URL existente o crea nueva página ante brecha real.',
          },
        ]
      : [
          {
            step: '01',
            title: 'Segmento no GSC',
            desc: 'Aplique filtro Regex por intenção, extensão ou non-branded.',
          },
          {
            step: '02',
            title: 'Cruzamento de URLs',
            desc: 'Leia Impressões, Cliques, CTR, Posição e aba Páginas.',
          },
          {
            step: '03',
            title: 'Validação na SERP',
            desc: 'Confirme intenção real, relevância comercial e competitividade.',
          },
          {
            step: '04',
            title: 'Ação priorizada',
            desc: 'Otimize página existente ou crie nova página só se houver lacuna.',
          },
        ];

  return (
    <figure className="my-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
      <figcaption className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-4">
        {title}
      </figcaption>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {stages.map((s) => (
          <div key={s.step} className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
            <span className="text-xs font-mono font-bold text-[#1A73E8] block mb-1">
              {s.step}
            </span>
            <strong className="text-sm text-slate-900 block mb-1">{s.title}</strong>
            <span className="text-xs text-slate-600 leading-relaxed block">{s.desc}</span>
          </div>
        ))}
      </div>
    </figure>
  );
};

export const CannibalizationDecisionDiagram: React.FC<{ lang: Language }> = ({ lang }) => {
  const title =
    lang === 'en'
      ? 'Decision Matrix: Optimize Existing Page vs. Create New Page'
      : lang === 'es'
      ? 'Matriz de decisión: Optimizar página existente vs. Crear contenido nuevo'
      : 'Fluxograma de decisão: Otimizar página existente vs. Criar novo conteúdo';

  const steps =
    lang === 'en'
      ? [
          '1. Identify target query via Regex -> 2. Apply Query filter -> 3. Open Pages tab -> 4. Inspect associated URLs.',
          'Case A — Dedicated URL matches intent closely: strengthen H2s, internal links, and semantic clarity on existing URL.',
          'Case B — Query points to a misaligned page AND represents a distinct search intent: create a dedicated page + link contextually.',
          'Case C — 2+ URLs rotate unpredictably on the exact same intent & topic: consolidate overlapping copy, canonical/301 or differentiate intent clearly.',
        ]
      : lang === 'es'
      ? [
          '1. Detecta la consulta vía Regex -> 2. Filtra la consulta exacta -> 3. Abre pestaña Páginas -> 4. Revisa las URLs asociadas.',
          'Escenario A — Existe una URL alineada a la intención: profundiza H2, cobertura semántica y enlazado interno sobre la página actual.',
          'Escenario B — Una página inadecuada capta una subintención distinta sin cobertura propia: crea página dedicada y enlázala.',
          'Escenario C — Dos o más URLs alternan para la misma intención exacta: audita superposición antes de consolidar o diferenciar.',
        ]
      : [
          '1. Identificar consulta via Regex -> 2. Aplicar filtro exato de Consulta -> 3. Abrir aba Páginas -> 4. Inspecionar URLs associadas.',
          'Cenário A — URL adequada já atende à intenção: aprofunde subtópicos H2, cobertura semântica e links internos na página atual.',
          'Cenário B — Página inadequada atrai subintenção distinta sem cobertura própria: crie nova URL com justificativa editorial e conecte internamente.',
          'Cenário C — Duas ou mais URLs alternam com a mesma intenção e conteúdo sobreposto: audite histórico e arquitetura antes de consolidar ou diferenciar.',
        ];

  return (
    <figure className="my-8 rounded-2xl border border-blue-200/80 bg-blue-50/40 p-6">
      <figcaption className="text-xs font-bold uppercase tracking-wider text-[#174EA6] mb-4">
        {title}
      </figcaption>
      <ol className="space-y-2.5 text-xs sm:text-sm text-slate-800">
        {steps.map((line, i) => (
          <li key={i} className="p-3 rounded-xl bg-white border border-blue-100 leading-relaxed">
            {line}
          </li>
        ))}
      </ol>
    </figure>
  );
};

interface YouTubeFacadeEmbedProps {
  lang: Language;
  videoId?: string;
  videoTitle: string;
  attributionNote: string;
  timestampsHeading: string;
  timestampsSummaryNote: string;
  timestamps: Array<{ time: string; label: string }>;
  watchOnYoutubeLabel: string;
  playButtonLabel: string;
}

export const YouTubeFacadeEmbed: React.FC<YouTubeFacadeEmbedProps> = ({
  lang,
  videoId = '39dJubawn0U',
  videoTitle,
  attributionNote,
  timestampsHeading,
  timestampsSummaryNote,
  timestamps,
  watchOnYoutubeLabel,
  playButtonLabel,
}) => {
  const [activated, setActivated] = useState(false);
  const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;

  const handleActivate = () => {
    setActivated(true);
    trackAnalyticsEvent('regex_video_play', {
      page_language: lang,
      action_type: 'youtube_facade_click',
    });
  };

  return (
    <div className="my-8 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      <div className="relative aspect-video bg-slate-950">
        {activated ? (
          <iframe
            className="w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={videoTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={handleActivate}
            aria-label={playButtonLabel}
            className="w-full h-full relative group text-left flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#1A73E8]"
          >
            <img
              src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt={videoTitle}
              width={480}
              height={360}
              loading="lazy"
              className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
            <div className="relative z-10 flex flex-col items-center gap-3 px-4 text-center">
              <span className="w-16 h-16 rounded-full bg-[#1A73E8] group-hover:bg-blue-500 text-white flex items-center justify-center shadow-lg transition-colors">
                <Play className="w-7 h-7 ml-1 fill-current" aria-hidden="true" />
              </span>
              <span className="text-sm sm:text-base font-bold text-white max-w-xl">
                {videoTitle}
              </span>
              <span className="text-xs text-slate-200 font-medium">{playButtonLabel}</span>
            </div>
          </button>
        )}
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">{attributionNote}</p>
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A73E8] hover:underline shrink-0"
          >
            <span>{watchOnYoutubeLabel}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            {timestampsHeading}
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700">
            {timestamps.map((item) => (
              <li
                key={item.time}
                className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200/70"
              >
                <span className="font-mono font-bold text-[#1A73E8] shrink-0">{item.time}</span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500 leading-relaxed">{timestampsSummaryNote}</p>
        </div>
      </div>
    </div>
  );
};
