import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import type { CalculatorId } from '../../types/study';
import {
  UIT_2026_TC,
  calcBrokerRc,
  calcEpsLatency,
  convertUit2026,
} from '../../utils/calculators';

const fmtPEN = (n: number) =>
  `S/ ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const fmtUSD = (n: number) =>
  `US$ ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const EpsLatencyCalculator: React.FC = () => {
  const [months, setMonths] = useState<number>(15);
  const res = calcEpsLatency(months);

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 text-[#1E3A8A] dark:text-[#60A5FA]" />
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Mini-Calculadora: Período de Latencia EPS
          </h4>
        </div>
        <span className="legal-mono text-[11px] text-slate-500 dark:text-slate-400">
          Curso 1 · Lám. 102
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
        <div>
          <label
            htmlFor="calc-eps-months"
            className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
          >
            Meses aportados en los últimos 3 años (0–36)
          </label>
          <div className="flex items-center gap-2">
            <input
              id="calc-eps-months"
              type="number"
              min={0}
              max={36}
              value={res.monthsInput}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="legal-mono w-28 min-h-[44px] rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            <input
              type="range"
              min={0}
              max={36}
              value={res.monthsInput}
              onChange={(e) => setMonths(Number(e.target.value))}
              aria-label="Meses aportados EPS"
              className="flex-1 accent-[#1E3A8A] dark:accent-[#60A5FA]"
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[4, 5, 14, 30, 35].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setMonths(preset)}
                className="legal-mono rounded border border-slate-200 px-2 py-1 text-[11px] text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {preset}m
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Derecho de latencia calculado
          </div>
          <div
            className={`legal-mono text-2xl font-bold mt-0.5 ${
              res.latencyMonths === 0
                ? 'text-[#DC2626] dark:text-red-400'
                : 'text-[#059669] dark:text-emerald-400'
            }`}
          >
            {res.latencyMonths} {res.latencyMonths === 1 ? 'mes' : 'meses'}
          </div>
          <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {!res.eligible ? (
              <>
                No alcanza el mínimo de <span className="legal-mono font-medium">5</span>{' '}
                aportaciones en los últimos <span className="legal-mono font-medium">3</span> años.
              </>
            ) : res.capped ? (
              <>
                <span className="legal-mono">
                  {res.blocksOfFive} tramos × 2 = {res.rawLatencyMonths} meses
                </span>{' '}
                → se aplica tope legal máximo de{' '}
                <span className="legal-mono font-semibold">12 meses</span>.
              </>
            ) : (
              <>
                <span className="legal-mono">
                  {res.blocksOfFive} tramos completos de 5 meses × 2 meses
                </span>{' '}
                (tope máximo: <span className="legal-mono">12 meses</span>).
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export const BrokerRcCalculator: React.FC = () => {
  const [income, setIncome] = useState<number>(40000);
  const res = calcBrokerRc(income);

  const ruleApplied =
    res.appliedRule === 'floor'
      ? 'Aplica piso mínimo obligatorio de S/ 15,000'
      : res.appliedRule === 'cap'
      ? 'Aplica tope máximo legal de S/ 40,000,000'
      : 'Aplica 30% exacto de ingresos operativos anuales previos';

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 text-[#1E3A8A] dark:text-[#60A5FA]" />
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Mini-Calculadora: RC Profesional del Corredor de Seguros
          </h4>
        </div>
        <span className="legal-mono text-[11px] text-slate-500 dark:text-slate-400">
          Cursos 2 y 4 · Res. SBS N° 809-2019
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
        <div>
          <label
            htmlFor="calc-rc-income"
            className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
          >
            Ingresos operativos anuales previos (S/)
          </label>
          <input
            id="calc-rc-income"
            type="number"
            min={0}
            step={5000}
            value={res.annualIncomePen}
            onChange={(e) => setIncome(Number(e.target.value))}
            className="legal-mono w-full min-h-[44px] rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[
              { label: 'S/ 40,000', val: 40000 },
              { label: 'S/ 100,000', val: 100000 },
              { label: 'S/ 500,000', val: 500000 },
              { label: 'S/ 200M', val: 200000000 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setIncome(p.val)}
                className="legal-mono rounded border border-slate-200 px-2 py-1 text-[11px] text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Suma asegurada mínima exigida
          </div>
          <div className="legal-mono text-xl sm:text-2xl font-bold text-[#1E3A8A] dark:text-[#60A5FA] mt-0.5">
            {fmtPEN(res.requiredSumPen)}
          </div>
          <div className="legal-mono text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            30% calculado: {fmtPEN(res.thirtyPercentPen)} · Piso: S/ 15,000 · Tope: S/ 40,000,000
          </div>
          <p className="mt-1 text-xs font-medium text-slate-700 dark:text-slate-300">
            {ruleApplied}
          </p>
        </div>
      </div>
    </div>
  );
};

export const Uit2026Calculator: React.FC = () => {
  const [uitAmount, setUitAmount] = useState<number>(5);
  const res = convertUit2026(uitAmount);

  const presets = [
    { label: '0.60% UIT (Microseguro)', val: 0.006 },
    { label: '1 UIT (SOAT Sep./Incap.)', val: 1 },
    { label: '4 UIT (SOAT/SOED Muerte)', val: 4 },
    { label: '5 UIT (SOAT/SOED Méd.)', val: 5 },
    { label: '150 UIT (Microempresa)', val: 150 },
  ];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 text-[#1E3A8A] dark:text-[#60A5FA]" />
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Mini-Calculadora: Conversor Rápido UIT 2026
          </h4>
        </div>
        <span className="legal-mono text-[11px] text-slate-500 dark:text-slate-400">
          1 UIT = S/ 5,500 · US$ 1,620.51 (TC {UIT_2026_TC})
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <div>
          <label
            htmlFor="calc-uit-val"
            className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
          >
            Cantidad en UIT (admite decimales, ej. 0.006 = 0.60% UIT)
          </label>
          <input
            id="calc-uit-val"
            type="number"
            min={0}
            step="any"
            value={res.uit}
            onChange={(e) => setUitAmount(Number(e.target.value))}
            className="legal-mono w-full min-h-[44px] rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {presets.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setUitAmount(p.val)}
                className="rounded border border-slate-200 px-2 py-1 text-[11px] text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70 space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">Equivalente en Soles</span>
            <span className="legal-mono text-lg font-bold text-[#1E3A8A] dark:text-[#60A5FA]">
              {fmtPEN(res.pen)}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">Equivalente en Dólares</span>
            <span className="legal-mono text-sm font-semibold text-slate-800 dark:text-slate-200">
              {fmtUSD(res.usd)}
            </span>
          </div>
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-400">
            <div>
              Tope Microseguros: <span className="legal-mono font-semibold">0.60% UIT = S/ 33/mes</span>
            </div>
            <div>
              Microempresa: <span className="legal-mono font-semibold">150 UIT = S/ 825,000</span>
            </div>
            <div className="col-span-2">
              Topes SOAT/SOED:{' '}
              <span className="legal-mono font-semibold">
                5 UIT (S/ 27,500) · 4 UIT (S/ 22,000) · 1 UIT (S/ 5,500)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const MiniCalculatorById: React.FC<{ id: CalculatorId }> = ({ id }) => {
  if (id === 'eps-latency') return <EpsLatencyCalculator />;
  if (id === 'broker-rc') return <BrokerRcCalculator />;
  return <Uit2026Calculator />;
};
