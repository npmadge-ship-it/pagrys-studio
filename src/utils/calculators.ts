/**
 * Lógica pura de las 3 Mini-Calculadoras didácticas (100% reglas de la fuente base).
 */

export const UIT_2026_PEN = 5500;
export const UIT_2026_USD = 1620.51;
export const UIT_2026_TC = 3.394;

export const BROKER_RC_RATE = 0.3;
export const BROKER_RC_FLOOR = 15000;
export const BROKER_RC_CAP = 40000000;

export interface EpsLatencyResult {
  monthsInput: number;
  eligible: boolean;
  blocksOfFive: number;
  rawLatencyMonths: number;
  latencyMonths: number;
  capped: boolean;
}

/**
 * Curso 1 (Lám. 102) — Período de Latencia en EPS:
 * - Mínimo 5 aportaciones en los últimos 3 años (<5 => 0 meses).
 * - 2 meses de latencia por cada 5 meses completos de aportación.
 * - Tope máximo legal: 12 meses.
 */
export function calcEpsLatency(monthsContributed: number): EpsLatencyResult {
  const safe = Number.isFinite(monthsContributed) ? Math.floor(monthsContributed) : 0;
  const clamped = Math.max(0, Math.min(36, safe));
  const eligible = clamped >= 5;
  const blocksOfFive = eligible ? Math.floor(clamped / 5) : 0;
  const rawLatencyMonths = blocksOfFive * 2;
  const latencyMonths = Math.min(12, rawLatencyMonths);
  return {
    monthsInput: clamped,
    eligible,
    blocksOfFive,
    rawLatencyMonths,
    latencyMonths,
    capped: rawLatencyMonths > 12,
  };
}

export interface BrokerRcResult {
  annualIncomePen: number;
  thirtyPercentPen: number;
  requiredSumPen: number;
  appliedRule: 'floor' | 'percentage' | 'cap';
}

/**
 * Cursos 2 y 4 (Res. SBS N° 809-2019, Lám. 64; Guía C4 Pág. 5) — Póliza RC Profesional Corredor:
 * - Mayor entre S/ 15,000 (piso) y 30% de ingresos operativos anuales previos.
 * - Tope máximo: S/ 40,000,000.
 */
export function calcBrokerRc(annualOperatingIncomePen: number): BrokerRcResult {
  const safeIncome =
    Number.isFinite(annualOperatingIncomePen) && annualOperatingIncomePen > 0
      ? annualOperatingIncomePen
      : 0;
  const thirtyPercentPen = Number((safeIncome * BROKER_RC_RATE).toFixed(2));
  const requiredSumPen = Math.min(BROKER_RC_CAP, Math.max(BROKER_RC_FLOOR, thirtyPercentPen));
  const appliedRule =
    thirtyPercentPen < BROKER_RC_FLOOR
      ? 'floor'
      : thirtyPercentPen > BROKER_RC_CAP
      ? 'cap'
      : 'percentage';

  return {
    annualIncomePen: safeIncome,
    thirtyPercentPen,
    requiredSumPen,
    appliedRule,
  };
}

export interface UitConversionResult {
  uit: number;
  pen: number;
  usd: number;
}

/**
 * Cursos 3 y 4 — Conversor rápido UIT 2026:
 * - 1 UIT = S/ 5,500 / US$ 1,620.51 (TC 3.394).
 */
export function convertUit2026(uitAmount: number): UitConversionResult {
  const safeUit = Number.isFinite(uitAmount) && uitAmount > 0 ? uitAmount : 0;
  return {
    uit: safeUit,
    pen: Number((safeUit * UIT_2026_PEN).toFixed(2)),
    usd: Number((safeUit * UIT_2026_USD).toFixed(2)),
  };
}
