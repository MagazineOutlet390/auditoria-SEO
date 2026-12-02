import React, { useState } from 'react';
import type { Language } from '../../i18n/types';
import { trackAnalyticsEvent } from '../../lib/analytics';
import { Calculator, AlertTriangle } from 'lucide-react';

interface OrganicPotentialCalculatorProps {
  lang: Language;
}

const COPY: Record<
  Language,
  {
    header: string;
    subtitle: string;
    impressionsLabel: string;
    currentClicksLabel: string;
    targetCtrLabel: string;
    currentCtrCalculated: string;
    currentClicksOut: string;
    estimatedClicksOut: string;
    absDeltaOut: string;
    pctDeltaOut: string;
    chartTitle: string;
    currentBarLabel: string;
    estimatedBarLabel: string;
    disclaimer: string;
    errNegative: string;
    errZeroImpressions: string;
    errClicksGtImpressions: string;
    errCtrOver100: string;
  }
> = {
  pt: {
    header: 'Simulador Matemático de Potencial Orgânico (Impressões Constantes)',
    subtitle:
      'Calcule a variação hipotética de cliques mantendo as impressões atuais constantes ao testar metas de CTR.',
    impressionsLabel: 'Impressões atuais',
    currentClicksLabel: 'Cliques atuais',
    targetCtrLabel: 'CTR hipotético desejado (%)',
    currentCtrCalculated: 'CTR atual calculado',
    currentClicksOut: 'Cliques atuais',
    estimatedClicksOut: 'Cliques estimados',
    absDeltaOut: 'Variação absoluta',
    pctDeltaOut: 'Variação percentual',
    chartTitle: 'Comparação visual de volume de cliques',
    currentBarLabel: 'Cliques atuais',
    estimatedBarLabel: 'Cliques simulados',
    disclaimer:
      'Aviso metodológico: esta ferramenta realiza uma simulação matemática mantendo o número de impressões constantes. Não constitui previsão nem garantia de tráfego, pois o CTR real depende de intenção de busca, layout da SERP, concorrência e posicionamento.',
    errNegative: 'Valores negativos não são permitidos.',
    errZeroImpressions: 'Informe impressões maiores que zero para calcular o CTR.',
    errClicksGtImpressions: 'Cliques atuais não podem ser maiores que o total de impressões.',
    errCtrOver100: 'O CTR hipotético deve estar entre 0% e 100%.',
  },
  en: {
    header: 'Organic Click Potential Simulator (Constant Impressions)',
    subtitle:
      'Model hypothetical click delta while holding current Search Console impressions fixed across target CTR scenarios.',
    impressionsLabel: 'Current impressions',
    currentClicksLabel: 'Current clicks',
    targetCtrLabel: 'Hypothetical target CTR (%)',
    currentCtrCalculated: 'Calculated current CTR',
    currentClicksOut: 'Current clicks',
    estimatedClicksOut: 'Estimated clicks',
    absDeltaOut: 'Absolute delta',
    pctDeltaOut: 'Percentage delta',
    chartTitle: 'Visual click volume comparison',
    currentBarLabel: 'Current clicks',
    estimatedBarLabel: 'Simulated clicks',
    disclaimer:
      'Methodological notice: this calculator runs a pure mathematical simulation with constant impressions. It is not a traffic forecast or guarantee—real CTR depends on search intent, SERP features, snippets, and live ranking competition.',
    errNegative: 'Negative numbers are not permitted.',
    errZeroImpressions: 'Enter impressions greater than zero to calculate CTR.',
    errClicksGtImpressions: 'Current clicks cannot exceed total impressions.',
    errCtrOver100: 'Target CTR must be between 0% and 100%.',
  },
  es: {
    header: 'Simulador Matemático de Potencial Orgánico (Impresiones Constantes)',
    subtitle:
      'Calcula la variación hipotética de clics manteniendo las impresiones actuales constantes al evaluar un CTR objetivo.',
    impressionsLabel: 'Impresiones actuales',
    currentClicksLabel: 'Clics actuales',
    targetCtrLabel: 'CTR hipotético deseado (%)',
    currentCtrCalculated: 'CTR actual calculado',
    currentClicksOut: 'Clics actuales',
    estimatedClicksOut: 'Clics estimados',
    absDeltaOut: 'Variación absoluta',
    pctDeltaOut: 'Variación porcentual',
    chartTitle: 'Comparación visual de volumen de clics',
    currentBarLabel: 'Clics actuales',
    estimatedBarLabel: 'Clics simulados',
    disclaimer:
      'Nota metodológica: esta calculadora realiza una simulación matemática con impresiones constantes. No representa una garantía de tráfico; el CTR real varía según intención, SERP y competencia.',
    errNegative: 'No se permiten valores negativos.',
    errZeroImpressions: 'Ingresa impresiones mayores a cero para calcular el CTR.',
    errClicksGtImpressions: 'Los clics actuales no pueden superar las impresiones totales.',
    errCtrOver100: 'El CTR hipotético debe situarse entre 0% y 100%.',
  },
};

export interface CalculatorComputation {
  isValid: boolean;
  error?: string;
  impressions: number;
  currentClicks: number;
  currentCtr: number;
  targetCtr: number;
  estimatedClicks: number;
  absoluteDelta: number;
  percentageDelta: number | null;
}

export function computeOrganicPotential(
  impressionsRaw: number,
  currentClicksRaw: number,
  targetCtrRaw: number,
  errMessages: {
    errNegative: string;
    errZeroImpressions: string;
    errClicksGtImpressions: string;
    errCtrOver100: string;
  }
): CalculatorComputation {
  const impressions = Number.isFinite(impressionsRaw) ? impressionsRaw : 0;
  const currentClicks = Number.isFinite(currentClicksRaw) ? currentClicksRaw : 0;
  const targetCtr = Number.isFinite(targetCtrRaw) ? targetCtrRaw : 0;

  if (impressions < 0 || currentClicks < 0 || targetCtr < 0) {
    return {
      isValid: false,
      error: errMessages.errNegative,
      impressions,
      currentClicks,
      currentCtr: 0,
      targetCtr,
      estimatedClicks: 0,
      absoluteDelta: 0,
      percentageDelta: null,
    };
  }

  if (impressions === 0) {
    return {
      isValid: false,
      error: errMessages.errZeroImpressions,
      impressions,
      currentClicks,
      currentCtr: 0,
      targetCtr,
      estimatedClicks: 0,
      absoluteDelta: 0,
      percentageDelta: null,
    };
  }

  if (currentClicks > impressions) {
    return {
      isValid: false,
      error: errMessages.errClicksGtImpressions,
      impressions,
      currentClicks,
      currentCtr: 0,
      targetCtr,
      estimatedClicks: 0,
      absoluteDelta: 0,
      percentageDelta: null,
    };
  }

  if (targetCtr > 100) {
    return {
      isValid: false,
      error: errMessages.errCtrOver100,
      impressions,
      currentClicks,
      currentCtr: (currentClicks / impressions) * 100,
      targetCtr,
      estimatedClicks: 0,
      absoluteDelta: 0,
      percentageDelta: null,
    };
  }

  const currentCtr = (currentClicks / impressions) * 100;
  const estimatedClicks = (impressions * targetCtr) / 100;
  const absoluteDelta = estimatedClicks - currentClicks;
  const percentageDelta = currentClicks > 0 ? (absoluteDelta / currentClicks) * 100 : null;

  return {
    isValid: true,
    impressions,
    currentClicks,
    currentCtr,
    targetCtr,
    estimatedClicks,
    absoluteDelta,
    percentageDelta,
  };
}

export const OrganicPotentialCalculator: React.FC<OrganicPotentialCalculatorProps> = ({ lang }) => {
  const copy = COPY[lang];
  const [impressionsStr, setImpressionsStr] = useState<string>('1850');
  const [clicksStr, setClicksStr] = useState<string>('18');
  const [targetCtrStr, setTargetCtrStr] = useState<string>('2.4');
  const [trackedOnce, setTrackedOnce] = useState(false);

  const impressions = impressionsStr === '' ? 0 : Number(impressionsStr);
  const currentClicks = clicksStr === '' ? 0 : Number(clicksStr);
  const targetCtr = targetCtrStr === '' ? 0 : Number(targetCtrStr);

  const result = computeOrganicPotential(impressions, currentClicks, targetCtr, copy);

  const handleFieldChange = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
    setter(value);
    if (!trackedOnce) {
      setTrackedOnce(true);
      trackAnalyticsEvent('organic_ctr_calculator_use', {
        page_language: lang,
        action_type: 'simulate_ctr',
      });
    }
  };

  const localeStr = lang === 'en' ? 'en-US' : lang === 'es' ? 'es-ES' : 'pt-BR';
  const formatNum = (val: number, decimals = 0) =>
    new Intl.NumberFormat(localeStr, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(val);

  const maxBar = Math.max(1, result.currentClicks, result.estimatedClicks);
  const currentBarPct = Math.min(100, (result.currentClicks / maxBar) * 100);
  const estimatedBarPct = Math.min(100, (result.estimatedClicks / maxBar) * 100);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2.5">
        <Calculator className="w-4 h-4 text-[#1A73E8]" aria-hidden="true" />
        <h3 className="text-sm font-bold text-slate-900">{copy.header}</h3>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        <p className="text-sm text-slate-600">{copy.subtitle}</p>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label
              htmlFor="calc-impressions"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
            >
              {copy.impressionsLabel}
            </label>
            <input
              id="calc-impressions"
              type="number"
              min={0}
              step={1}
              value={impressionsStr}
              onChange={(e) => handleFieldChange(setImpressionsStr, e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
            />
          </div>

          <div>
            <label
              htmlFor="calc-current-clicks"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
            >
              {copy.currentClicksLabel}
            </label>
            <input
              id="calc-current-clicks"
              type="number"
              min={0}
              step={1}
              value={clicksStr}
              onChange={(e) => handleFieldChange(setClicksStr, e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
            />
          </div>

          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              {copy.currentCtrCalculated}
            </span>
            <div className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-mono tabular-nums font-bold text-slate-800">
              {result.isValid ? `${formatNum(result.currentCtr, 2)}%` : '—'}
            </div>
          </div>

          <div>
            <label
              htmlFor="calc-target-ctr"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
            >
              {copy.targetCtrLabel}
            </label>
            <input
              id="calc-target-ctr"
              type="number"
              min={0}
              max={100}
              step={0.1}
              value={targetCtrStr}
              onChange={(e) => handleFieldChange(setTargetCtrStr, e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
            />
          </div>
        </div>

        {/* Validation Alert */}
        {!result.isValid && result.error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-4 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800"
          >
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{result.error}</span>
          </div>
        )}

        {/* Output Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="block text-xs text-slate-500 mb-1">{copy.currentClicksOut}</span>
            <span className="text-2xl font-extrabold font-mono tabular-nums text-slate-900">
              {result.isValid ? formatNum(result.currentClicks, 0) : '—'}
            </span>
          </div>
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80">
            <span className="block text-xs text-blue-900 mb-1">{copy.estimatedClicksOut}</span>
            <span className="text-2xl font-extrabold font-mono tabular-nums text-[#1A73E8]">
              {result.isValid ? formatNum(result.estimatedClicks, 1) : '—'}
            </span>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="block text-xs text-slate-500 mb-1">{copy.absDeltaOut}</span>
            <span
              className={`text-2xl font-extrabold font-mono tabular-nums ${
                !result.isValid
                  ? 'text-slate-400'
                  : result.absoluteDelta >= 0
                  ? 'text-emerald-700'
                  : 'text-rose-700'
              }`}
            >
              {result.isValid
                ? `${result.absoluteDelta >= 0 ? '+' : ''}${formatNum(result.absoluteDelta, 1)}`
                : '—'}
            </span>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="block text-xs text-slate-500 mb-1">{copy.pctDeltaOut}</span>
            <span
              className={`text-2xl font-extrabold font-mono tabular-nums ${
                !result.isValid || result.percentageDelta === null
                  ? 'text-slate-400'
                  : result.percentageDelta >= 0
                  ? 'text-emerald-700'
                  : 'text-rose-700'
              }`}
            >
              {result.isValid && result.percentageDelta !== null
                ? `${result.percentageDelta >= 0 ? '+' : ''}${formatNum(result.percentageDelta, 1)}%`
                : '—'}
            </span>
          </div>
        </div>

        {/* Accessible Visual Bar Comparison */}
        {result.isValid && (
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-4">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              {copy.chartTitle}
            </span>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>{copy.currentBarLabel}</span>
                  <span className="font-mono tabular-nums">{formatNum(result.currentClicks, 0)}</span>
                </div>
                <div className="w-full h-3.5 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-slate-600 transition-all duration-300"
                    style={{ width: `${currentBarPct}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>{copy.estimatedBarLabel}</span>
                  <span className="font-mono tabular-nums text-[#1A73E8] font-bold">
                    {formatNum(result.estimatedClicks, 1)}
                  </span>
                </div>
                <div className="w-full h-3.5 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#1A73E8] transition-all duration-300"
                    style={{ width: `${estimatedBarPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
          {copy.disclaimer}
        </p>
      </div>
    </div>
  );
};
