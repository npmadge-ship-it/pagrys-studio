import React from 'react';

/**
 * Resalta automáticamente tokens jurídicos/numéricos en JetBrains Mono
 * (artículos, normas, plazos, montos S/, US$, UIT, DEG, porcentajes)
 * y soporta **negrita** inline de la fuente.
 */
const MONO_TOKEN_REGEX =
  /(\b(?:Art(?:s)?\.?\s*\d+[°º]?[\w.-]*|Num(?:eral)?\.?\s*\d+[\w.-]*|Ley\s+N°\s*[\d-]+|Res\.\s*SBS\s*(?:N°\s*)?[\d-]+|D\.S\.\s*N°\s*[\dA-Z-]+|D\.L\.\s*N°\s*[\d-]+|D\.U\.\s*N°\s*[\d-]+|DU\s*N°\s*[\d-]+|DS\s*N°\s*[\dA-Z-]+|S\/\s*[\d.,]+(?:\s*(?:millones|M|mil))?|US\$\s*[\d.,]+(?:\s*(?:millones|M))?|£\s*[\d.,]+\s*(?:millones|M)?|\d+(?:[.,]\d+)?%\s*(?:UIT|del\s+PBI|PN|PJ)?|\d+(?:[.,]\d+)?\s*(?:UIT|DEG|días\s+(?:calendario|hábiles)|d\s+(?:cal\.|háb\.)))\b)/g;

function renderMonoTokens(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(MONO_TOKEN_REGEX);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (idx % 2 === 1) {
      return (
        <span
          key={`${keyPrefix}-m-${idx}`}
          className="legal-mono text-[0.92em] font-medium text-slate-900 dark:text-slate-100"
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
  });
}

export const RichText: React.FC<{ text: string; className?: string }> = ({
  text,
  className,
}) => {
  // Soporta **negrita** y `código`
  const segments = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <span className={className}>
      {segments.map((seg, i) => {
        if (seg.startsWith('**') && seg.endsWith('**')) {
          return (
            <strong
              key={`b-${i}`}
              className="font-semibold text-slate-900 dark:text-slate-50"
            >
              {renderMonoTokens(seg.slice(2, -2), `b-${i}`)}
            </strong>
          );
        }
        if (seg.startsWith('`') && seg.endsWith('`')) {
          return (
            <code
              key={`c-${i}`}
              className="legal-mono break-all rounded bg-slate-100 px-1.5 py-0.5 text-[0.88em] text-[#1E3A8A] dark:bg-slate-800 dark:text-[#60A5FA]"
            >
              {seg.slice(1, -1)}
            </code>
          );
        }
        return <React.Fragment key={`p-${i}`}>{renderMonoTokens(seg, `p-${i}`)}</React.Fragment>;
      })}
    </span>
  );
};
