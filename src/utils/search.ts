import type {
  CourseData,
  InterCourseContrast,
  SearchIndexItem,
} from '../types/study';

function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function buildSearchIndex(
  courses: CourseData[],
  contrasts: InterCourseContrast[]
): SearchIndexItem[] {
  const items: SearchIndexItem[] = [];

  for (const course of courses) {
    // Módulos
    for (const mod of course.modules) {
      items.push({
        id: `idx-mod-${mod.id}`,
        kind: 'module',
        courseId: course.id,
        title: `${mod.code}: ${mod.title}`,
        subtitle: mod.summary,
        keywords: normalize(
          [
            course.meta.title,
            mod.code,
            mod.title,
            mod.summary,
            mod.sourceRef,
            ...mod.syllabusTopics,
            ...mod.subsections.map((s) => s.title),
          ].join(' ')
        ),
        sourceRef: mod.sourceRef,
        target: { view: 'guide', courseId: course.id, moduleId: mod.id },
      });

      // Siglas / glosario y artículos normativos dentro de módulos
      for (const sub of mod.subsections) {
        for (const blk of sub.blocks) {
          if (blk.kind === 'glossary') {
            for (const g of blk.items) {
              items.push({
                id: `idx-glo-${mod.id}-${g.term}`,
                kind: 'acronym',
                courseId: course.id,
                title: g.term,
                subtitle: g.definition,
                keywords: normalize(`${g.term} ${g.definition} ${g.sourceRef ?? ''}`),
                sourceRef: g.sourceRef ?? sub.sourceRef,
                target: { view: 'guide', courseId: course.id, moduleId: mod.id, itemId: sub.id },
              });
            }
          } else if (blk.kind === 'article') {
            items.push({
              id: `idx-art-${mod.id}-${blk.number}`,
              kind: 'module',
              courseId: course.id,
              title: `${blk.number} — ${blk.title}`,
              subtitle: blk.body,
              keywords: normalize(
                `${blk.number} ${blk.title} ${blk.body} ${blk.updatedBy ?? ''} ${(blk.keyPoints ?? []).join(' ')} ${blk.sourceRef}`
              ),
              sourceRef: blk.sourceRef,
              target: { view: 'guide', courseId: course.id, moduleId: mod.id, itemId: sub.id },
            });
          }
        }
      }
    }

    // Seguros obligatorios (Curso 4)
    if (course.mandatoryInsurances) {
      for (const ins of course.mandatoryInsurances) {
        items.push({
          id: `idx-ins-${ins.id}`,
          kind: 'insurance',
          courseId: course.id,
          title: `${ins.code} ${ins.name}`,
          subtitle: `${ins.legalBasis} · ${ins.insuredSum}`,
          keywords: normalize(
            [
              ins.code,
              ins.name,
              ins.groupLabel,
              ins.legalBasis,
              ins.objectAndCoverage,
              ins.obligatedParty,
              ins.insuredSum,
              ...ins.units,
            ].join(' ')
          ),
          sourceRef: ins.sourceRef,
          target: { view: 'guide', courseId: course.id, moduleId: 'c4-m2', itemId: ins.id },
        });
      }
    }

    // Matriz maestra (plazos, cifras, normas)
    for (const fact of course.masterFacts) {
      items.push({
        id: `idx-fact-${fact.id}`,
        kind: 'fact',
        courseId: course.id,
        title: `${fact.concept}: ${fact.value}`,
        subtitle: fact.triggerOrRule,
        keywords: normalize(
          `${fact.concept} ${fact.value} ${fact.triggerOrRule} ${fact.normAndSource}`
        ),
        sourceRef: fact.normAndSource,
        target: { view: 'radar', courseId: course.id, radarTab: 'matrix', itemId: fact.id },
      });
    }

    // Tablas comparativas
    for (const cmp of course.comparisons) {
      items.push({
        id: `idx-cmp-${cmp.id}`,
        kind: 'comparison',
        courseId: course.id,
        title: cmp.title,
        subtitle: cmp.takeaway ?? cmp.headers.join(' vs. '),
        keywords: normalize(
          `${cmp.title} ${cmp.headers.join(' ')} ${cmp.rows.map((r) => `${r.criterion} ${r.values.join(' ')}`).join(' ')}`
        ),
        sourceRef: cmp.sourceRef,
        target: { view: 'guide', courseId: course.id, itemId: cmp.id },
      });
    }

    // Casos trampa
    for (const trap of course.trapCases) {
      items.push({
        id: `idx-trap-${trap.id}`,
        kind: 'trap',
        courseId: course.id,
        title: `Caso Trampa #${trap.number}: ${trap.title}`,
        subtitle: trap.situation,
        keywords: normalize(
          `${trap.title} ${trap.situation} ${trap.commonError} ${trap.correctAnswer} ${trap.sourceRef}`
        ),
        sourceRef: trap.sourceRef,
        target: { view: 'traps', courseId: course.id, itemId: trap.id },
      });
    }

    // Flashcards
    for (const fc of course.flashcards) {
      items.push({
        id: `idx-fc-${fc.id}`,
        kind: 'flashcard',
        courseId: course.id,
        title: fc.question,
        subtitle: fc.answer,
        keywords: normalize(`${fc.question} ${fc.answer} ${fc.sourceRef} ${fc.tags.join(' ')}`),
        sourceRef: fc.sourceRef,
        target: { view: 'flashcards', courseId: course.id, itemId: fc.id },
      });
    }
  }

  // Contrastes inter-curso
  for (const c of contrasts) {
    items.push({
      id: `idx-xc-${c.id}`,
      kind: 'contrast',
      courseId: 'cross',
      title: `Contraste #${c.number}: ${c.title}`,
      subtitle: c.examTakeaway,
      keywords: normalize(
        `${c.title} ${c.examTakeaway} ${c.sides.map((s) => `${s.label} ${s.rule} ${s.sourceRef}`).join(' ')}`
      ),
      target: { view: 'radar', radarTab: 'contrasts', itemId: c.id },
    });
  }

  return items;
}

export function filterSearchIndex(
  index: SearchIndexItem[],
  query: string,
  limit = 28
): SearchIndexItem[] {
  const q = normalize(query.trim());
  if (!q) return index.slice(0, 14);
  const tokens = q.split(/\s+/).filter(Boolean);

  const scored: { item: SearchIndexItem; score: number }[] = [];
  for (const item of index) {
    const titleNorm = normalize(item.title);
    let matchesAll = true;
    let score = 0;

    for (const tok of tokens) {
      if (titleNorm.includes(tok)) {
        score += 4;
      } else if (item.keywords.includes(tok)) {
        score += 1;
      } else {
        matchesAll = false;
        break;
      }
    }

    if (matchesAll) {
      if (item.kind === 'insurance' || item.kind === 'module' || item.kind === 'contrast') {
        score += 1;
      }
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}
