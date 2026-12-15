import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import type { CalculatorId } from '../../types/study';
import {
  UIT_2026_TC,
  calcBrokerRc,
  calcEpsLatency,
  calcVidaLey,
  convertUit2026,
  type VidaLeyContingency,
} from '../../utils/calculators';

const fmtPEN = (n: number) =>
  `S/ ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const fmtUSD = (n: number) =>
  `US$ ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const EpsLatencyCalculator: React.FC = () => {
  const [months, setMonths] = useState<number>(15);
  const res = calcEpsLatency(months);

  return (
    <div className="exec-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
          <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            Mini-Calculadora: Período de Latencia EPS
          </h4>
        </div>
        <span className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
          Curso 1 · Lám. 102
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
        <div>
          <label
            htmlFor="calc-eps-months"
            className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-1.5"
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
              className="legal-mono w-28 min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#F1F5F9]"
            />
            <input
              type="range"
              min={0}
              max={36}
              value={res.monthsInput}
              onChange={(e) => setMonths(Number(e.target.value))}
              aria-label="Meses aportados EPS"
              className="flex-1 accent-[#2563EB] dark:accent-[#60A5FA]"
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[4, 5, 14, 30, 35].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setMonths(preset)}
                className="legal-mono rounded-md border border-[#E2E8F0] bg-white px-2 py-1 text-[11px] text-[#475569] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]"
              >
                {preset}m
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-[#1F2937] dark:bg-[#0D1117]/70">
          <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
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
          <p className="mt-1.5 text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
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
    <div className="exec-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 text-[#9F1239] dark:text-[#FB7185]" />
          <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            Mini-Calculadora: RC Profesional del Corredor de Seguros
          </h4>
        </div>
        <span className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
          Cursos 2 y 4 · Res. SBS N° 809-2019
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
        <div>
          <label
            htmlFor="calc-rc-income"
            className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-1.5"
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
            className="legal-mono w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#F1F5F9]"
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
                className="legal-mono rounded-md border border-[#E2E8F0] bg-white px-2 py-1 text-[11px] text-[#475569] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-[#1F2937] dark:bg-[#0D1117]/70">
          <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            Suma asegurada mínima exigida
          </div>
          <div className="legal-mono text-xl sm:text-2xl font-bold text-[#9F1239] dark:text-[#FB7185] mt-0.5">
            {fmtPEN(res.requiredSumPen)}
          </div>
          <div className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-1">
            30% calculado: {fmtPEN(res.thirtyPercentPen)} · Piso: S/ 15,000 · Tope: S/ 40,000,000
          </div>
          <p className="mt-1 text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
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
    <div className="exec-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF]" />
          <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            Mini-Calculadora: Conversor Rápido UIT 2026
          </h4>
        </div>
        <span className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
          1 UIT = S/ 5,500 · US$ 1,620.51 (TC {UIT_2026_TC})
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <div>
          <label
            htmlFor="calc-uit-val"
            className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-1.5"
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
            className="legal-mono w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#F1F5F9]"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {presets.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setUitAmount(p.val)}
                className="rounded-md border border-[#E2E8F0] bg-white px-2 py-1 text-[11px] text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#CBD5E1] dark:hover:bg-[#1F2937]"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-[#1F2937] dark:bg-[#0D1117]/70 space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">Equivalente en Soles</span>
            <span className="legal-mono text-lg font-bold text-[#0F766E] dark:text-[#2DD4BF]">
              {fmtPEN(res.pen)}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">Equivalente en Dólares</span>
            <span className="legal-mono text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
              {fmtUSD(res.usd)}
            </span>
          </div>
          <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#1F2937] grid grid-cols-2 gap-2 text-[11px] text-[#475569] dark:text-[#94A3B8]">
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

export const VidaLeyCalculator: React.FC = () => {
  const [contingency, setContingency] = useState<VidaLeyContingency>('muerte-accidental');
  const [realRem, setRealRem] = useState<number>(3363);
  const [declaredRem, setDeclaredRem] = useState<number>(2800);
  const [beneficiaries, setBeneficiaries] = useState<number>(4);

  const res = calcVidaLey(contingency, realRem, declaredRem, beneficiaries);

  const applyPreset = (
    c: VidaLeyContingency,
    real: number,
    declared: number,
    ben: number
  ) => {
    setContingency(c);
    setRealRem(real);
    setDeclaredRem(declared);
    setBeneficiaries(ben);
  };

  return (
    <div className="exec-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 text-[#6D28D9] dark:text-[#A78BFA]" />
          <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            Mini-Calculadora: Liquidación y Subdeclaración Vida Ley
          </h4>
        </div>
        <span className="legal-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
          Curso 5 · D. Leg. 688 Arts. 7, 12 y 14
        </span>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => applyPreset('muerte-accidental', 3363, 2800, 4)}
          className="rounded-md border border-[#DDD6FE] bg-[#F5F3FF] px-2.5 py-1 text-[11px] font-medium text-[#6D28D9] hover:bg-[#EDE9FE] dark:border-[#A78BFA]/35 dark:bg-[#6D28D9]/20 dark:text-[#C4B5FD]"
        >
          Caso Luis (Láms. 38–39): S/ 3,363 vs. S/ 2,800 · 4 benef.
        </button>
        <button
          type="button"
          onClick={() => applyPreset('muerte-natural', 2500, 2500, 3)}
          className="rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#CBD5E1]"
        >
          Ejemplo Lám. 12: S/ 2,500 (Natural · 16 rem.)
        </button>
        <button
          type="button"
          onClick={() => applyPreset('invalidez-accidental', 2500, 2500, 1)}
          className="rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#CBD5E1]"
        >
          Ejemplo Lám. 12: S/ 2,500 (Invalidez · 32 rem.)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        <div className="space-y-3">
          <div>
            <span className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-1.5">
              Contingencia (Art. 12 D. Leg. 688)
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'muerte-natural', label: 'Natural (16×)' },
                  { id: 'muerte-accidental', label: 'Accidente (32×)' },
                  { id: 'invalidez-accidental', label: 'Invalidez (32×)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setContingency(opt.id)}
                  className={`min-h-[38px] rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors ${
                    contingency === opt.id
                      ? 'border-[#6D28D9] bg-[#F5F3FF] text-[#6D28D9] font-semibold dark:border-[#A78BFA] dark:bg-[#6D28D9]/25 dark:text-[#C4B5FD]'
                      : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-slate-50 dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#CBD5E1]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label
                htmlFor="calc-vl-real"
                className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-1"
              >
                Rem. asegurable real (S/)
              </label>
              <input
                id="calc-vl-real"
                type="number"
                min={0}
                step={50}
                value={realRem}
                onChange={(e) => setRealRem(Number(e.target.value))}
                className="legal-mono w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#F1F5F9]"
              />
            </div>

            <div>
              <label
                htmlFor="calc-vl-declared"
                className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-1"
              >
                Declarada en póliza (S/)
              </label>
              <input
                id="calc-vl-declared"
                type="number"
                min={0}
                step={50}
                value={declaredRem}
                onChange={(e) => setDeclaredRem(Number(e.target.value))}
                className="legal-mono w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#F1F5F9]"
              />
            </div>

            <div>
              <label
                htmlFor="calc-vl-ben"
                className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-1"
              >
                Beneficiarios mismo orden
              </label>
              <input
                id="calc-vl-ben"
                type="number"
                min={1}
                max={20}
                disabled={contingency === 'invalidez-accidental'}
                value={res.beneficiariesCount}
                onChange={(e) => setBeneficiaries(Number(e.target.value))}
                className="legal-mono w-full min-h-[42px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] disabled:opacity-50 dark:border-[#30363D] dark:bg-[#0D1117] dark:text-[#F1F5F9]"
              />
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-[#1F2937] dark:bg-[#0D1117]/70 space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Capital legal ({res.multiplier} × {fmtPEN(res.realRemunerationPen)})
            </span>
            <span className="legal-mono whitespace-nowrap shrink-0 text-lg font-bold text-[#6D28D9] dark:text-[#A78BFA]">
              {fmtPEN(res.totalCapitalPen)}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">Cubre la póliza</span>
            <span className="legal-mono whitespace-nowrap shrink-0 text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
              {fmtPEN(res.insurerCoversPen)}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Paga empleador por subdeclaración (Art. 7)
            </span>
            <span
              className={`legal-mono whitespace-nowrap shrink-0 text-sm font-bold ${
                res.employerGapPen > 0
                  ? 'text-[#DC2626] dark:text-red-400'
                  : 'text-[#059669] dark:text-emerald-400'
              }`}
            >
              {fmtPEN(res.employerGapPen)}
            </span>
          </div>
          <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#1F2937] text-xs text-[#334155] dark:text-[#CBD5E1]">
            {contingency === 'invalidez-accidental' ? (
              <span>
                Se abona <strong className="font-semibold">directamente al trabajador</strong> (Art.
                12 c) en sustitución del capital por fallecimiento (Art. 4).
              </span>
            ) : (
              <span>
                Concurrencia ({res.beneficiariesCount} benef.):{' '}
                <strong className="legal-mono font-semibold">
                  {fmtPEN(res.sharePerBeneficiaryPen)}
                </strong>{' '}
                c/u
                {res.employerGapPen > 0 && (
                  <>
                    {' '}
                    (incluye{' '}
                    <span className="legal-mono font-medium">
                      {fmtPEN(res.employerSharePerBeneficiaryPen)}
                    </span>{' '}
                    del empleador)
                  </>
                )}
                .
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const MiniCalculatorById: React.FC<{ id: CalculatorId }> = ({ id }) => {
  if (id === 'eps-latency') return <EpsLatencyCalculator />;
  if (id === 'broker-rc') return <BrokerRcCalculator />;
  if (id === 'vida-ley') return <VidaLeyCalculator />;
  return <Uit2026Calculator />;
};
