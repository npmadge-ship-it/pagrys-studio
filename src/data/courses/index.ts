import type { CourseData, CourseId, CourseRegistryEntry } from '../../types/study';

export const COURSE_REGISTRY: CourseRegistryEntry[] = [
  {
    meta: {
      id: 'c1',
      slug: 'introduccion-seguros',
      order: 1,
      code: 'Curso 1',
      title: 'Introducción a los Seguros',
      shortTitle: 'Introducción',
      program: 'PAGRYS (ESSEG – APECOSE)',
      instructor: 'Esp. Daniel Orbegozo B.',
      editionOrDate: 'Noviembre 2026',
      focus:
        'Sistema asegurador peruano, cifras SBS 2025–2026, historia, teoría del riesgo y ramos, marco jurídico LCS/SBS, fundamentos matemáticos y terminología técnica.',
      sources: [
        'Intro a Seguros VF.pdf (103 láminas)',
        'Guía de Estudio - Introducción a los Seguros (PAGRYS - VF)',
      ],
      caseThread: {
        title: 'Incendio en planta industrial de Alicorp (Lima)',
        protagonist: 'Alicorp · Marsh (Bróker) · Rímac/La Positiva · Charles Taylor (Ajustador)',
        summary:
          'Un cortocircuito en el almacén de insumos quema la nave industrial, paraliza la producción por 15 días, hiere a un operario y genera humo que daña la mercadería de un almacén vecino.',
        sourceRef: 'Guía Módulo I + Lámina 17',
      },
      stats: {
        modules: 4,
        tables: 7,
        trapCases: 10,
        flashcards: 20,
        mcqQuestions: 20,
        errata: 6,
      },
    },
    load: async () => (await import('./intro')).COURSE_1_INTRO,
  },
  {
    meta: {
      id: 'c2',
      slug: 'marco-normativo',
      order: 2,
      code: 'Curso 2',
      title: 'Marco Normativo de los Seguros',
      shortTitle: 'Marco Normativo',
      program: 'PAGRYS (ESSEG – APECOSE)',
      instructor: 'Víctor Custodio',
      editionOrDate: 'Noviembre 2026',
      focus:
        'Dominio legal y operativo del contrato de seguro (Ley N° 29946 y reglamentos SBS), plazos perentorios, transparencia, primas, siniestros y supervisión de corredores.',
      sources: [
        'Marco Normativo de los seguros.pdf (70 láminas)',
        'Guía de Estudio - Marco Normativo de los Seguros (PAGRYS)',
      ],
      caseThread: {
        title: 'Distribuidora Andina S.A.C. (Almacén Ate)',
        protagonist: 'Carlos Mendoza · Riesgo Seguro Corredores S.A.C.',
        summary:
          'Contrata Todo Riesgo Incendio (con garantía de rociadores y renovación automática), SCTR, Vida Ley y Seguro de Vida Individual ofrecido por un promotor en un café; enfrenta cambios en renovación, atraso en una cuota, un incendio y un intento de rechazo.',
        sourceRef: 'Guía Curso 2 · Lám. 1',
      },
      stats: {
        modules: 9,
        tables: 5,
        trapCases: 10,
        flashcards: 20,
        mcqQuestions: 20,
        errata: 5,
      },
    },
    load: async () => (await import('./marco')).COURSE_2_MARCO,
  },
  {
    meta: {
      id: 'c3',
      slug: 'microseguros',
      order: 3,
      code: 'Curso 3',
      title: 'Microseguros',
      shortTitle: 'Microseguros',
      program: 'PAGRYS (ESSEG – APECOSE)',
      instructor: 'MBA Víctor Hugo Murga Tisoc',
      editionOrDate: 'Actualizado al 13/04/2026',
      focus:
        'Reglamento de Microseguros (25 artículos de Res. SBS N° 2829-2016 + Res. SBS N° 01438-2024), tope 0.60% UIT, capitales 2026 y estadísticas SBS dic-2025.',
      sources: [
        '3113Guía de estudios - Microseguros 2026.pdf (18 págs.)',
        'Presentación de PowerPoint.pdf (29 láminas)',
      ],
      stats: {
        modules: 5,
        tables: 5,
        trapCases: 10,
        flashcards: 20,
        mcqQuestions: 20,
        errata: 0,
      },
    },
    load: async () => (await import('./micro')).COURSE_3_MICRO,
  },
  {
    meta: {
      id: 'c4',
      slug: 'seguros-obligatorios',
      order: 4,
      code: 'Curso 4',
      title: 'Seguros Obligatorios en el Perú',
      shortTitle: 'Obligatorios',
      program: 'PAGRYS (ESSEG – APECOSE)',
      instructor: 'MBA Víctor Hugo Murga Tisoc',
      editionOrDate: 'Edición 2026',
      focus:
        'Definición legal, 29 seguros obligatorios completos por grupo (A, B.1, B.2, B.3 y C), Top 5 2025, penetración MAPFRE 2024 (19 países) y 25 siglas.',
      sources: [
        '3112Guía de estudios - Obligatorios 2026.pdf (8 págs.)',
        'Seguros Obligatorios en el Perú.pdf (25 láminas)',
      ],
      stats: {
        modules: 3,
        tables: 5,
        trapCases: 10,
        flashcards: 20,
        mcqQuestions: 20,
        errata: 4,
        mandatoryInsurances: 29,
      },
    },
    load: async () => (await import('./obligatorios')).COURSE_4_OBLIGATORIOS,
  },
  {
    meta: {
      id: 'c5',
      slug: 'seguros-laborales',
      order: 5,
      code: 'Curso 5',
      title: 'Seguros Laborales: Vida Ley y SCTR',
      shortTitle: 'Seguros Laborales',
      program: 'PAGRYS (ESSEG – APECOSE)',
      instructor: 'Esp. Daniel Orbegozo B.',
      editionOrDate: 'Diciembre 2026',
      focus:
        'Seguro de Vida Ley (D. Leg. 688, D.U. 044-2019, D.S. 009-2020-TR, Ley 31149, D.S. 003-2025-TR): derecho desde día 1, prelación de beneficiarios, remuneración asegurable, liquidación, SUNAFIL y caso Transportes Sur Andino; más malla oficial del Syllabus SCTR.',
      sources: [
        '3123Syllabus Seguros Laborales VL-SCTR (1).pdf (2 págs.)',
        'Seguro de Vida Ley: marco normativo, beneficios y casuística.pdf (43 láminas)',
      ],
      caseThread: {
        title: 'Luis, chofer de Transportes Sur Andino S.A.C. (ficticia)',
        protagonist: 'Luis (52 años, 9 años planilla) · Carmen · Julia · Pedro, Lucía, Mateo · Elena',
        summary:
          'Luis fallece el 14/10/2026 en accidente de tránsito durante su ruta. La empresa subdeclaró solo el sueldo básico (S/ 2,800 vs. S/ 3,363 reales), la declaración jurada de 2014 omite a Mateo (8 años) y fue entregada 5 días después del deceso.',
        sourceRef: 'PPT Láms. 4, 34–39',
      },
      stats: {
        modules: 5,
        tables: 5,
        trapCases: 10,
        flashcards: 20,
        mcqQuestions: 20,
        errata: 3,
      },
    },
    load: async () => (await import('./laborales')).COURSE_5_LABORALES,
  },
];

const cache = new Map<CourseId, CourseData>();

export async function loadCourseById(id: CourseId): Promise<CourseData | null> {
  const cached = cache.get(id);
  if (cached) return cached;
  const entry = COURSE_REGISTRY.find((c) => c.meta.id === id);
  if (!entry) return null;
  const data = await entry.load();
  cache.set(id, data);
  return data;
}

export async function loadAllCourses(): Promise<CourseData[]> {
  const results = await Promise.all(COURSE_REGISTRY.map((entry) => loadCourseById(entry.meta.id)));
  return results.filter((c): c is CourseData => c !== null);
}
