#!/usr/bin/env node
/**
 * PAGRYS Studio — Auditoría Adversarial de Integridad de Datos, Lógica y Persistencia.
 * Importa y ejecuta los módulos TypeScript reales de src/ vía esbuild en memoria (0 impacto en dist/).
 * Falla con process.exit(1) ante cualquier aserción incumplida.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');

const results = [];
let failures = 0;

function check(block, name, condition, evidence) {
  const status = condition ? 'PASS' : 'FAIL';
  if (!condition) failures += 1;
  results.push({ block, name, evidence, status });
  const icon = condition ? '✓' : '✗';
  console.log(`[${status}] ${icon} (${block}) ${name} :: ${evidence}`);
}

async function importTsModule(relPath) {
  const entry = path.join(ROOT, relPath);
  const built = await esbuild.build({
    entryPoints: [entry],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    target: 'es2020',
  });
  const code = built.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  return import(dataUrl);
}

function collectFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectFiles(full));
    else out.push(full);
  }
  return out;
}

function normalize(str) {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

async function main() {
  // Importar módulos reales de producción desde src/
  const { COURSE_1_INTRO } = await importTsModule('src/data/courses/intro.ts');
  const { COURSE_2_MARCO } = await importTsModule('src/data/courses/marco.ts');
  const { COURSE_3_MICRO } = await importTsModule('src/data/courses/micro.ts');
  const { COURSE_4_OBLIGATORIOS } = await importTsModule('src/data/courses/obligatorios.ts');
  const { COURSE_5_LABORALES } = await importTsModule('src/data/courses/laborales.ts');
  const { INTER_COURSE_CONTRASTS } = await importTsModule('src/data/crossCourse.ts');
  const { calcEpsLatency, calcBrokerRc, convertUit2026, calcVidaLey } = await importTsModule(
    'src/utils/calculators.ts'
  );
  const { applyErrorBankOutcome } = await importTsModule('src/utils/errorBank.ts');
  const {
    STORAGE_KEY,
    buildExportPayload,
    createDefaultState,
    loadProgressState,
    validateImportJson,
  } = await importTsModule('src/utils/storage.ts');
  const { buildSearchIndex, filterSearchIndex } = await importTsModule('src/utils/search.ts');

  const courses = [
    COURSE_1_INTRO,
    COURSE_2_MARCO,
    COURSE_3_MICRO,
    COURSE_4_OBLIGATORIOS,
    COURSE_5_LABORALES,
  ];

  /* =========================================================================
   * BLOQUE 1 — INTEGRIDAD DE DATOS (CONTRA TRUNCAMIENTO)
   * ======================================================================= */

  // --- Curso 1 (intro) ---
  const c1LastModJson = JSON.stringify(COURSE_1_INTRO.modules[COURSE_1_INTRO.modules.length - 1]);
  const c1Formulas = COURSE_1_INTRO.modules
    .flatMap((m) => m.subsections)
    .flatMap((s) => s.blocks)
    .filter((b) => b.kind === 'formula');
  const hasProbFormula = c1Formulas.some(
    (f) => /Probabilidad/i.test(f.label) && /desfavorables/i.test(f.numerator)
  );
  const hasLgnFormula = c1Formulas.some(
    (f) => /Grandes Números/i.test(f.label) && f.numerator.includes('12,012') && f.result === '50.05%'
  );

  check(
    'B1 · Curso 1',
    'Conteos exactos intro.ts',
    COURSE_1_INTRO.modules.length === 4 &&
      COURSE_1_INTRO.comparisons.length === 7 &&
      COURSE_1_INTRO.trapCases.length === 10 &&
      COURSE_1_INTRO.flashcards.length === 20 &&
      COURSE_1_INTRO.errata.length === 6 &&
      COURSE_1_INTRO.mcqQuestions.length >= 20,
    `mod=${COURSE_1_INTRO.modules.length}, cmp=${COURSE_1_INTRO.comparisons.length}, trap=${COURSE_1_INTRO.trapCases.length}, fc=${COURSE_1_INTRO.flashcards.length}, err=${COURSE_1_INTRO.errata.length}, mcq=${COURSE_1_INTRO.mcqQuestions.length}`
  );
  check(
    'B1 · Curso 1',
    'Latencia EPS en módulo final + 2 fórmulas nativas',
    /Latencia/i.test(c1LastModJson) &&
      c1LastModJson.includes('eps-latency') &&
      c1Formulas.length === 2 &&
      hasProbFormula &&
      hasLgnFormula,
    `epsEnM4=${/Latencia/i.test(c1LastModJson)}, formulas=${c1Formulas.length} (Prob=${hasProbFormula}, LGN=${hasLgnFormula})`
  );

  // --- Curso 2 (marco) ---
  const c2Plazos = COURSE_2_MARCO.masterFacts.filter((f) => f.category === 'plazo');
  const c2Cifras = COURSE_2_MARCO.masterFacts.filter((f) => f.category === 'cifra');
  const c2Mod9Json = JSON.stringify(COURSE_2_MARCO.modules[8] ?? {});
  const c2HasMuyGrave809 =
    /Inducir al contratante/i.test(c2Mod9Json) && /Muy Grave/i.test(c2Mod9Json);
  const c2HasParentesco =
    /2° grado de consanguinidad/i.test(c2Mod9Json) && /1° grado de afinidad/i.test(c2Mod9Json);

  check(
    'B1 · Curso 2',
    'Conteos exactos marco.ts',
    COURSE_2_MARCO.modules.length === 9 &&
      c2Plazos.length >= 32 &&
      c2Cifras.length === 16 &&
      COURSE_2_MARCO.comparisons.length === 5 &&
      COURSE_2_MARCO.trapCases.length === 10 &&
      COURSE_2_MARCO.flashcards.length === 20 &&
      COURSE_2_MARCO.errata.length === 5 &&
      COURSE_2_MARCO.mcqQuestions.length >= 20,
    `mod=${COURSE_2_MARCO.modules.length}, plazos=${c2Plazos.length} (>=32), cifras=${c2Cifras.length}, cmp=${COURSE_2_MARCO.comparisons.length}, trap=${COURSE_2_MARCO.trapCases.length}, fc=${COURSE_2_MARCO.flashcards.length}, err=${COURSE_2_MARCO.errata.length}, mcq=${COURSE_2_MARCO.mcqQuestions.length}`
  );
  check(
    'B1 · Curso 2',
    'Módulo IX: Muy Grave 809-2019 y parentesco (2° consang. / 1° afinidad)',
    c2HasMuyGrave809 && c2HasParentesco,
    `muyGrave809=${c2HasMuyGrave809}, parentesco=${c2HasParentesco}`
  );

  // --- Curso 3 (micro) ---
  const c3FullJson = JSON.stringify(COURSE_3_MICRO.modules);
  const foundArts = new Set();
  for (const m of c3FullJson.matchAll(/Art(?:s)?\.\s*(\d+)(?:°)?(?:\s*y\s*(\d+)°?)?/g)) {
    foundArts.add(Number(m[1]));
    if (m[2]) foundArts.add(Number(m[2]));
  }
  const missingArts = Array.from({ length: 25 }, (_, i) => i + 1).filter((n) => !foundArts.has(n));
  const art25Blocks = COURSE_3_MICRO.modules
    .flatMap((m) => m.subsections)
    .flatMap((s) => s.blocks)
    .filter((b) => b.kind === 'article' && /25/.test(b.number));
  const art25ExcludesVidaSalud =
    art25Blocks.length === 1 &&
    /VIDA Y SALUD/i.test(art25Blocks[0].body);
  const c3TopComChart = COURSE_3_MICRO.modules
    .flatMap((m) => m.subsections)
    .flatMap((s) => s.blocks)
    .find((b) => b.kind === 'chart' && b.id === 'c3-ch-top5-com');
  const cmac5 = c3TopComChart?.items?.[4];
  const hasCmacHuancayo5 =
    Boolean(cmac5) && /CMAC Huancayo/i.test(cmac5.label) && cmac5.value === 307;

  check(
    'B1 · Curso 3',
    'Conteos exactos micro.ts',
    COURSE_3_MICRO.modules.length === 5 &&
      missingArts.length === 0 &&
      COURSE_3_MICRO.masterFacts.length >= 27 &&
      COURSE_3_MICRO.comparisons.length === 5 &&
      COURSE_3_MICRO.trapCases.length === 10 &&
      COURSE_3_MICRO.flashcards.length === 20 &&
      COURSE_3_MICRO.mcqQuestions.length >= 20,
    `mod=${COURSE_3_MICRO.modules.length}, arts=${25 - missingArts.length}/25, masterFacts=${COURSE_3_MICRO.masterFacts.length} (>=27), cmp=${COURSE_3_MICRO.comparisons.length}, trap=${COURSE_3_MICRO.trapCases.length}, fc=${COURSE_3_MICRO.flashcards.length}, mcq=${COURSE_3_MICRO.mcqQuestions.length}`
  );
  check(
    'B1 · Curso 3',
    'Art. 25 (excluye vida y salud) + #5 CMAC Huancayo (307 miles)',
    art25ExcludesVidaSalud && hasCmacHuancayo5,
    `art25ExclVidaSalud=${art25ExcludesVidaSalud}, com#5=${cmac5?.label} (${cmac5?.value})`
  );

  // --- Curso 4 (obligatorios) ---
  const segs = COURSE_4_OBLIGATORIOS.mandatoryInsurances ?? [];
  const seg01 = segs[0];
  const seg29 = segs[segs.length - 1];
  const siglasBlock = COURSE_4_OBLIGATORIOS.modules
    .flatMap((m) => m.subsections)
    .flatMap((s) => s.blocks)
    .find((b) => b.kind === 'glossary' && b.id === 'c4-glo-siglas');
  const siglasCount = siglasBlock?.items?.length ?? 0;

  check(
    'B1 · Curso 4',
    'Conteos exactos obligatorios.ts (29 seguros y 25 siglas)',
    COURSE_4_OBLIGATORIOS.modules.length === 3 &&
      segs.length === 29 &&
      siglasCount === 25 &&
      COURSE_4_OBLIGATORIOS.comparisons.length === 5 &&
      COURSE_4_OBLIGATORIOS.trapCases.length === 10 &&
      COURSE_4_OBLIGATORIOS.flashcards.length === 20 &&
      COURSE_4_OBLIGATORIOS.mcqQuestions.length >= 20,
    `bloques=${COURSE_4_OBLIGATORIOS.modules.length}, seguros=${segs.length}, siglas=${siglasCount}, cmp=${COURSE_4_OBLIGATORIOS.comparisons.length}, trap=${COURSE_4_OBLIGATORIOS.trapCases.length}, fc=${COURSE_4_OBLIGATORIOS.flashcards.length}, mcq=${COURSE_4_OBLIGATORIOS.mcqQuestions.length}`
  );
  check(
    'B1 · Curso 4',
    '#01 SCTR Pensiones hasta #29 Canes potencialmente peligrosos (Ley N° 27596)',
    seg01?.number === 1 &&
      /SCTR Pensiones/i.test(seg01.name) &&
      seg29?.number === 29 &&
      /canes potencialmente peligrosos/i.test(seg29.name) &&
      /27596/.test(seg29.legalBasis),
    `#01="${seg01?.name}", #29="${seg29?.name}" (${seg29?.legalBasis})`
  );

  // --- Curso 5 (laborales) ---
  const c5FullJson = JSON.stringify(COURSE_5_LABORALES.modules);
  const c5HasCasoLuis =
    /Transportes Sur Andino/i.test(c5FullJson) &&
    c5FullJson.includes('107,616') &&
    c5FullJson.includes('18,016') &&
    c5FullJson.includes('vida-ley');
  const c5HasSctrSyllabus =
    COURSE_5_LABORALES.modules[4]?.subsections.every((s) => s.badge?.kind === 'syllabus-only') ??
    false;

  check(
    'B1 · Curso 5',
    'Conteos exactos laborales.ts (5 mód., 5 cmp., 10 trampas, 20 fc., 20 mcq., 3 errata)',
    COURSE_5_LABORALES.modules.length === 5 &&
      COURSE_5_LABORALES.masterFacts.length >= 20 &&
      COURSE_5_LABORALES.comparisons.length === 5 &&
      COURSE_5_LABORALES.trapCases.length === 10 &&
      COURSE_5_LABORALES.flashcards.length === 20 &&
      COURSE_5_LABORALES.mcqQuestions.length >= 20 &&
      COURSE_5_LABORALES.errata.length === 3,
    `mod=${COURSE_5_LABORALES.modules.length}, facts=${COURSE_5_LABORALES.masterFacts.length}, cmp=${COURSE_5_LABORALES.comparisons.length}, trap=${COURSE_5_LABORALES.trapCases.length}, fc=${COURSE_5_LABORALES.flashcards.length}, err=${COURSE_5_LABORALES.errata.length}, mcq=${COURSE_5_LABORALES.mcqQuestions.length}`
  );
  check(
    'B1 · Curso 5',
    'Caso Luis (S/ 107,616 / S/ 18,016) + calculadora vida-ley + módulo SCTR syllabus-only',
    c5HasCasoLuis && c5HasSctrSyllabus,
    `casoLuis=${c5HasCasoLuis}, sctrSyllabusOnly=${c5HasSctrSyllabus}`
  );

  // --- Inter-curso (crossCourse + Matriz Maestra) ---
  const allMasterFacts = courses.flatMap((c) => c.masterFacts);
  const factCourses = new Set(allMasterFacts.map((f) => f.courseId));
  check(
    'B1 · Inter-curso',
    '8 contrastes inter-curso + Matriz Maestra con los 5 cursos',
    INTER_COURSE_CONTRASTS.length === 8 &&
      ['c1', 'c2', 'c3', 'c4', 'c5'].every((id) => factCourses.has(id)),
    `contrastes=${INTER_COURSE_CONTRASTS.length}, cursosEnMatriz=[${[...factCourses].join(',')}], totalFilas=${allMasterFacts.length}`
  );

  // --- Integridad del Simulador ---
  const allMcqs = courses.flatMap((c) => c.mcqQuestions);
  const BINARY_TOKENS = new Set(['si', 'no', 'verdadero', 'falso']);
  const badOptionCount = allMcqs.filter((q) => q.options.length !== 4);
  const badCorrectKey = allMcqs.filter(
    (q) => !q.options.some((o) => o.key === q.correctKey)
  );
  const binaryQuestions = allMcqs.filter((q) =>
    q.options.some((o) => BINARY_TOKENS.has(normalize(o.text).replace(/[.!?,]/g, '')))
  );
  const missingExplOrRef = allMcqs.filter(
    (q) => !q.explanation?.trim() || !q.sourceRef?.trim()
  );

  check(
    'B1 · Simulador',
    '≥100 MCQ (≥20/curso), 4 opciones, 0 binarias, 100% explicación y sustento',
    allMcqs.length >= 100 &&
      courses.every((c) => c.mcqQuestions.length >= 20) &&
      badOptionCount.length === 0 &&
      badCorrectKey.length === 0 &&
      binaryQuestions.length === 0 &&
      missingExplOrRef.length === 0,
    `total=${allMcqs.length}, badOpts=${badOptionCount.length}, badKey=${badCorrectKey.length}, binarias=${binaryQuestions.length}, sinSustento=${missingExplOrRef.length}`
  );

  // --- IDs semánticos únicos ---
  const allIds = [
    ...courses.flatMap((c) => c.modules.map((m) => m.id)),
    ...courses.flatMap((c) => c.comparisons.map((x) => x.id)),
    ...courses.flatMap((c) => c.trapCases.map((x) => x.id)),
    ...courses.flatMap((c) => c.flashcards.map((x) => x.id)),
    ...allMcqs.map((x) => x.id),
    ...courses.flatMap((c) => c.errata.map((x) => x.id)),
    ...allMasterFacts.map((x) => x.id),
    ...segs.map((x) => x.id),
    ...INTER_COURSE_CONTRASTS.map((x) => x.id),
  ];
  const seen = new Set();
  const duplicates = [];
  const purelyNumeric = [];
  for (const id of allIds) {
    if (seen.has(id)) duplicates.push(id);
    seen.add(id);
    if (/^\d+$/.test(String(id))) purelyNumeric.push(id);
  }
  check(
    'B1 · IDs',
    'IDs semánticos únicos (0 duplicados, 0 numéricos puros)',
    duplicates.length === 0 && purelyNumeric.length === 0,
    `totalIDs=${allIds.length}, duplicados=${duplicates.length}, numericosPuros=${purelyNumeric.length}`
  );

  // --- Higiene sobre src/ y package.json ---
  const srcFiles = collectFiles(SRC_DIR);
  const hygienePatterns = [
    { label: '$$', re: /\$\$/ },
    { label: 'TODO', re: /\bTODO\b/ },
    { label: 'FIXME', re: /\bFIXME\b/ },
    { label: 'Lorem', re: /\bLorem\b/ },
    { label: 'placeholder', re: /\bplaceholder\b/i },
  ];
  const hygieneHits = {};
  for (const { label, re } of hygienePatterns) {
    hygieneHits[label] = [];
    for (const f of srcFiles) {
      const content = fs.readFileSync(f, 'utf8');
      if (re.test(content)) hygieneHits[label].push(path.relative(ROOT, f));
    }
  }
  const totalHygieneHits = Object.values(hygieneHits).reduce((a, b) => a + b.length, 0);
  check(
    'B1 · Higiene',
    '0 ocurrencias de $$, TODO, FIXME, Lorem, placeholder en src/',
    totalHygieneHits === 0,
    Object.entries(hygieneHits)
      .map(([k, v]) => `${k}=${v.length}`)
      .join(', ')
  );

  const bannedLibs = ['chart.js', 'recharts', 'd3', 'katex', 'mathjax'];
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const pkgDeps = Object.keys({ ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) });
  const bannedImports = [];
  for (const lib of bannedLibs) {
    if (pkgDeps.some((d) => d.toLowerCase() === lib)) bannedImports.push(`package.json:${lib}`);
    for (const f of srcFiles) {
      const content = fs.readFileSync(f, 'utf8');
      if (new RegExp(`from\\s+['"]${lib}`, 'i').test(content)) {
        bannedImports.push(`${path.relative(ROOT, f)}:${lib}`);
      }
    }
  }
  check(
    'B1 · Higiene',
    '0 imports/dependencias de librerías prohibidas',
    bannedImports.length === 0,
    `banned=${bannedImports.length}`
  );

  const rawNoConstaInData = collectFiles(path.join(SRC_DIR, 'data')).filter((f) =>
    fs.readFileSync(f, 'utf8').includes('NO CONSTA EN LA FUENTE BASE')
  );
  const segsWithCompactMissing = segs.filter((s) => Array.isArray(s.missingInSource) && s.missingInSource.length > 0);
  check(
    'B1 · Higiene',
    'NO CONSTA EN LA FUENTE BASE gestionado como badge compacto (0 párrafos repetitivos)',
    rawNoConstaInData.length === 0 && segsWithCompactMissing.length === 29,
    `parrafosCrudosEnData=${rawNoConstaInData.length}, fichasConBadgeCompacto=${segsWithCompactMissing.length}/29`
  );

  /* =========================================================================
   * BLOQUE 2 — PRUEBAS UNITARIAS DE LÓGICA Y PERSISTENCIA
   * ======================================================================= */

  // 1. Calculadora Latencia EPS
  const eps4 = calcEpsLatency(4).latencyMonths;
  const eps5 = calcEpsLatency(5).latencyMonths;
  const eps14 = calcEpsLatency(14).latencyMonths;
  const eps35 = calcEpsLatency(35).latencyMonths;
  check(
    'B2 · Calc EPS',
    'Latencia EPS: 4→0, 5→2, 14→4, 35→12',
    eps4 === 0 && eps5 === 2 && eps14 === 4 && eps35 === 12,
    `4→${eps4}, 5→${eps5}, 14→${eps14}, 35→${eps35}`
  );

  // 2. Calculadora RC Profesional
  const rc40k = calcBrokerRc(40000).requiredSumPen;
  const rc100k = calcBrokerRc(100000).requiredSumPen;
  const rc200m = calcBrokerRc(200000000).requiredSumPen;
  check(
    'B2 · Calc RC',
    'RC Profesional: 40k→15k (piso), 100k→30k, 200M→40M (tope)',
    rc40k === 15000 && rc100k === 30000 && rc200m === 40000000,
    `40k→S/${rc40k}, 100k→S/${rc100k}, 200M→S/${rc200m}`
  );

  // 3. Conversor UIT 2026
  const u1 = convertUit2026(1).pen;
  const u006 = convertUit2026(0.006).pen;
  const u5 = convertUit2026(5).pen;
  const u4 = convertUit2026(4).pen;
  check(
    'B2 · Calc UIT',
    'Conversor UIT 2026: 1→5500, 0.60%→33, 5→27500, 4→22000',
    u1 === 5500 && u006 === 33 && u5 === 27500 && u4 === 22000,
    `1→S/${u1}, 0.60%→S/${u006}, 5→S/${u5}, 4→S/${u4}`
  );

  // 3b. Calculadora Vida Ley (Caso Luis + Lám. 12)
  const vlLuis = calcVidaLey('muerte-accidental', 3363, 2800, 4);
  const vlNat = calcVidaLey('muerte-natural', 2500, 2500, 2);
  check(
    'B2 · Calc Vida Ley',
    'Caso Luis: 3363/2800 (32×) → 107616 (89600+18016), 26904 c/u; Natural 2500→40000',
    vlLuis.totalCapitalPen === 107616 &&
      vlLuis.insurerCoversPen === 89600 &&
      vlLuis.employerGapPen === 18016 &&
      vlLuis.sharePerBeneficiaryPen === 26904 &&
      vlNat.totalCapitalPen === 40000 &&
      vlNat.employerGapPen === 0,
    `luisTotal=${vlLuis.totalCapitalPen}, poliza=${vlLuis.insurerCoversPen}, emp=${vlLuis.employerGapPen}, cu=${vlLuis.sharePerBeneficiaryPen}, nat=${vlNat.totalCapitalPen}`
  );

  // 4. Banco de Errores
  let bank = {};
  bank = applyErrorBankOutcome(bank, { itemId: 'c1-q-01', kind: 'mcq', courseId: 'c1', isCorrect: false });
  const entered = Boolean(bank['c1-q-01']) && bank['c1-q-01'].consecutiveCorrect === 0;
  bank = applyErrorBankOutcome(bank, { itemId: 'c1-q-01', kind: 'mcq', courseId: 'c1', isCorrect: true });
  const streak1 = bank['c1-q-01']?.consecutiveCorrect === 1;
  bank = applyErrorBankOutcome(bank, { itemId: 'c1-q-01', kind: 'mcq', courseId: 'c1', isCorrect: false });
  const reset0 = bank['c1-q-01']?.consecutiveCorrect === 0 && bank['c1-q-01']?.wrongCount === 2;
  bank = applyErrorBankOutcome(bank, { itemId: 'c1-q-01', kind: 'mcq', courseId: 'c1', isCorrect: true });
  const streak1Again = bank['c1-q-01']?.consecutiveCorrect === 1;
  bank = applyErrorBankOutcome(bank, { itemId: 'c1-q-01', kind: 'mcq', courseId: 'c1', isCorrect: true });
  const graduated = bank['c1-q-01'] === undefined;

  check(
    'B2 · Error Bank',
    'Ciclo: fallo→entra, 1 acierto→streak=1, fallo→0, 2 aciertos→egresa',
    entered && streak1 && reset0 && streak1Again && graduated,
    `entered=${entered}, s1=${streak1}, reset0=${reset0}, s1b=${streak1Again}, graduated=${graduated}`
  );

  // 5. Persistencia (pagrys_studio_v1): JSON corrupto + Export/Import round-trip
  const memStore = new Map([[STORAGE_KEY, '{broken']]);
  globalThis.window = {
    localStorage: {
      getItem: (k) => memStore.get(k) ?? null,
      setItem: (k, v) => memStore.set(k, String(v)),
    },
  };
  const recovered = loadProgressState();
  const corruptImport = validateImportJson('{broken');

  const richState = {
    ...createDefaultState(),
    theme: 'dark',
    completedModules: { 'c1-m1': true, 'c2-m3': true, 'c5-m1': true },
    flashcards: {
      'c1-fc-01': {
        status: 'mastered',
        ease: 2.65,
        intervalDays: 3,
        repetitions: 1,
        dueAt: '2026-12-14T00:00:00.000Z',
        lastRating: 4,
        updatedAt: '2026-12-11T00:00:00.000Z',
      },
    },
    errorBank: {
      'c3-trap-01': {
        itemId: 'c3-trap-01',
        kind: 'trap',
        courseId: 'c3',
        consecutiveCorrect: 1,
        wrongCount: 1,
        lastWrongAt: '2026-12-11T00:00:00.000Z',
      },
    },
  };
  const exportedJson = JSON.stringify(buildExportPayload(richState));
  const imported = validateImportJson(exportedJson);
  const roundTripOk =
    imported.ok &&
    imported.state.theme === 'dark' &&
    imported.state.completedModules['c1-m1'] === true &&
    imported.state.completedModules['c2-m3'] === true &&
    imported.state.completedModules['c5-m1'] === true &&
    imported.state.flashcards['c1-fc-01']?.status === 'mastered' &&
    imported.state.errorBank['c3-trap-01']?.consecutiveCorrect === 1;

  check(
    'B2 · Persistencia',
    'JSON corrupto ("{broken") no crashea y devuelve estado limpio',
    recovered.version === 1 &&
      recovered.theme === 'light' &&
      Object.keys(recovered.completedModules).length === 0 &&
      corruptImport.ok === false,
    `key=${STORAGE_KEY}, recoveredVersion=${recovered.version}, corruptImportOk=${corruptImport.ok}`
  );
  check(
    'B2 · Persistencia',
    'Export → Import preserva módulos (incl. C5), flashcards, Banco de Errores y tema',
    roundTripOk,
    `ok=${imported.ok}, theme=${imported.ok ? imported.state.theme : 'err'}, mods=${imported.ok ? Object.keys(imported.state.completedModules).length : 0}, fc=${imported.ok ? Object.keys(imported.state.flashcards).length : 0}, bank=${imported.ok ? Object.keys(imported.state.errorBank).length : 0}`
  );

  // Extra B2: Verificar motor Cmd+K ("SOED" -> #15, "15 días hábiles" -> Art. 14 Microseguros, "ROCSVL" -> C5)
  const searchIndex = buildSearchIndex(courses, INTER_COURSE_CONTRASTS);
  const resSoed = filterSearchIndex(searchIndex, 'SOED', 10);
  const res15Hab = filterSearchIndex(searchIndex, '15 días hábiles', 10);
  const resRocsvl = filterSearchIndex(searchIndex, 'ROCSVL', 10);
  const soedHits15 = resSoed.some((r) => r.target.itemId === 'c4-seg-15');
  const habHitsArt14 = res15Hab.some(
    (r) =>
      r.courseId === 'c3' &&
      (/Art\.\s*14/i.test(r.title) || /Art\.\s*14/i.test(r.sourceRef ?? ''))
  );
  const rocsvlHitsC5 = resRocsvl.some((r) => r.courseId === 'c5');
  check(
    'B2 · Search',
    'Motor Cmd+K: "SOED" → #15, "15 días hábiles" → Art. 14 y "ROCSVL" → Curso 5',
    soedHits15 && habHitsArt14 && rocsvlHitsC5,
    `index=${searchIndex.length}, SOED_top="${resSoed[0]?.title}", 15hab_top="${res15Hab[0]?.title}", ROCSVL_top="${resRocsvl[0]?.title}"`
  );

  console.log('\n----------------------------------------------------------------');
  console.log(`TOTAL CHECKS: ${results.length} | PASS: ${results.length - failures} | FAIL: ${failures}`);
  console.log('----------------------------------------------------------------');

  if (failures > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('QA AUDIT FATAL ERROR:', err);
  process.exit(1);
});
