import type { InterCourseContrast } from '../types/study';

/**
 * Panel de 7 Contrastes Inter-Curso obligatorios y verificados en la fuente base.
 * Cada afirmación, artículo, plazo y cifra proviene estrictamente del .docx oficial.
 */
export const INTER_COURSE_CONTRASTS: InterCourseContrast[] = [
  {
    id: 'xc-01',
    number: 1,
    title: 'Suspensión de cobertura por impago de prima',
    category: 'Plazos',
    sides: [
      {
        courseId: 'c3',
        label: 'Microseguros (Art. 5° Res. SBS N° 2829-2016)',
        rule: '**Suspensión automática en Día 0** (fecha de vencimiento) **sin necesidad de comunicación previa**, salvo plazo adicional pactado expresamente en la póliza simplificada o solicitud-certificado. La empresa no responde por siniestros en suspenso.',
        sourceRef: 'Curso 3 · Art. 5° · Guía pág. 6 · PPT Lám. 19',
      },
      {
        courseId: 'c2',
        label: 'Régimen General LCS (Art. 21° Ley N° 29946)',
        rule: 'Período de gracia de **30 días calendario** desde vencimiento + **doble filtro obligatorio**: (1) **comunicación cierta** indicando incumplimiento, consecuencias y plazo, y (2) **no aplica** si el contratante ya pagó proporcionalmente una prima **igual o mayor al período corrido**.',
        sourceRef: 'Curso 2 · Art. 21° LCS · Láms. 30–32',
      },
    ],
    examTakeaway:
      'En Microseguros la mora suspende al Día 0 sin aviso; en la LCS requiere 30 días calendario, carta cierta y verificar el filtro de prima proporcional.',
  },
  {
    id: 'xc-02',
    number: 2,
    title: 'Plazo de pago de indemnización tras siniestro e interés moratorio',
    category: 'Plazos',
    sides: [
      {
        courseId: 'c3',
        label: 'Microseguros (Art. 23° Res. SBS N° 2829-2016)',
        rule: 'Pago en un plazo máximo de **20 días calendario** contados desde la recepción de la documentación completa (referida únicamente a comprobar la ocurrencia). **Mora:** **1.5× tasa promedio anual activa**.',
        sourceRef: 'Curso 3 · Art. 23° · Guía pág. 16 · PPT Lám. 21',
      },
      {
        courseId: 'c2',
        label: 'Régimen General LCS / Res. SBS N° 3202-2013',
        rule: 'Pago en un plazo máximo de **30 días calendario** contados desde que el siniestro queda **consentido** (30d sin ajustador o 20d informe + 10d aseguradora con ajustador). **Mora:** **1.5× tasa promedio activa**.',
        sourceRef: 'Curso 2 · Res. SBS 3202-2013 · Láms. 37, 41–42',
      },
    ],
    examTakeaway:
      '20d desde docs. completos en Microseguros vs. 30d desde consentimiento en LCS; ambos comparten el mismo interés moratorio de 1.5× la tasa promedio activa.',
  },
  {
    id: 'xc-03',
    number: 3,
    title: 'Resolución sin expresión de causa (preaviso 30d): ramos excluidos',
    category: 'Normativa',
    sides: [
      {
        courseId: 'c2',
        label: 'Régimen General (Art. 50° LCS + Art. 34.4 Res. SBS N° 4143-2019)',
        rule: 'Preaviso mínimo de **30 días calendario** cuando resuelve la aseguradora. **Excluye 3 ramos** para la aseguradora: **Vida, Salud y Cauciones** (solo puede invocarla el asegurado y/o contratante).',
        sourceRef: 'Curso 2 · Art. 50° LCS; Art. 34.4 Res. 4143-2019 · Lám. 17',
      },
      {
        courseId: 'c3',
        label: 'Microseguros (Art. 25° Res. SBS N° 2829-2016, inc. Res. SBS N° 01438-2024)',
        rule: 'Preaviso mínimo de **30 días calendario** cuando resuelve la empresa. **Excluye expresamente 2 ramos:** **Vida y Salud** (no menciona Cauciones en el texto del Art. 25°).',
        sourceRef: 'Curso 3 · Art. 25° Res. SBS 01438-2024 · Guía pág. 16',
      },
    ],
    examTakeaway:
      'Fíjate en la norma preguntada: Res. SBS 4143-2019 (Curso 2) excluye Vida, Salud y Cauciones; Art. 25° de Microseguros (Curso 3) excluye Vida y Salud.',
  },
  {
    id: 'xc-04',
    number: 4,
    title: 'Res. SBS N° 808-2019 (Registro) vs. Res. SBS N° 809-2019 (Supervisión y Control)',
    category: 'Normativa',
    sides: [
      {
        courseId: 'c1',
        label: 'Res. SBS N° 808-2019 — Registro (24 arts., 13 disp.)',
        rule: 'Regula Secciones I–IV, requisitos PN (350/250/150h; 60d hábiles) y PJ (≥5 UIT; 90d hábiles), y habilitación (6 meses). **Infracciones:** **GRAVE Num. 106** (no comunicar/reportar tarde impedimento sobreviniente) y **MUY GRAVE Num. 4** (documentación falsa para inscribirse).',
        sourceRef: 'Curso 1 Láms. 78–80 · Curso 2 Láms. 48–58',
      },
      {
        courseId: 'c2',
        label: 'Res. SBS N° 809-2019 — Supervisión y Control (24 arts., 10 disp.)',
        rule: 'Regula 4 modalidades, deberes, segmentación, RC Profesional (30% ing., piso S/ 15,000, tope S/ 40M), capacitación anual y referenciación. **Infracciones:** **2 Leves** (registros SBS / Anexo informativo), **6 Graves** y **MUY GRAVE Num. 3** (inducir al contratante/asegurado a ocultar o falsear información para lograr cobertura).',
        sourceRef: 'Curso 1 Láms. 81–82 · Curso 2 Láms. 59–69',
      },
    ],
    examTakeaway:
      '808 = Registro (Grave 106 / Muy Grave 4); 809 = Supervisión diaria (Leves, Graves y Muy Grave 3: inducir a ocultar información). Ambas emitidas 27.02.2019 y publicadas 07.03.2019.',
  },
  {
    id: 'xc-05',
    number: 5,
    title: 'SOAT (#28) vs. SOED (#15): diferencia clave en Incapacidad Temporal',
    category: 'Cifras/UIT',
    sides: [
      {
        courseId: 'c4',
        label: 'SOAT (#28 — Grupo C · Ley N° 27181 / DS N° 024-2002-MTC)',
        rule: 'Gastos médicos: **5 UIT** (S/ 27,500); Muerte o invalidez permanente: **4 UIT** (S/ 22,000); **Incapacidad temporal** o gastos de sepelio: **1 UIT** (S/ 5,500 / US$ 1,621).',
        sourceRef: 'Curso 4 · Guía Pág. 7 · PPT Lám. 14',
      },
      {
        courseId: 'c4',
        label: 'SOED (#15 — Grupo B.1 · Ley N° 30037 / DS N° 007-2016-IN)',
        rule: 'Gastos médicos: **5 UIT** (US$ 8,103); Muerte, invalidez permanente o **incapacidad temporal**: **4 UIT** (US$ 6,482); Gastos de sepelio: **1 UIT** (US$ 1,621).',
        sourceRef: 'Curso 4 · Guía Pág. 5 · PPT Lám. 11',
      },
    ],
    examTakeaway:
      'Trampa clásica de examen: coinciden en 5 UIT (médicos), 4 UIT (muerte/inv. perm.) y 1 UIT (sepelio), pero Incapacidad Temporal es 1 UIT en SOAT frente a 4 UIT (agrupada) en SOED.',
  },
  {
    id: 'xc-06',
    number: 6,
    title: 'SCTR Pensiones (#01) vs. Vida Ley Trabajadores (#02)',
    category: 'Cifras/UIT',
    sides: [
      {
        courseId: 'c4',
        label: 'SCTR Pensiones (#01 — Ley N° 26790 / DS N° 003-98-SA / DS N° 008-2022-SA)',
        rule: 'Aplica a empleadores en **270 actividades de alto riesgo** (subió de 200 el 03.07.2022); cubre **solo accidentes de trabajo y enfermedades profesionales** (pensiones + sepelio). **2025:** **US$ 251M** primas (2.°), 6 cias. privadas, líder **La Positiva Vida** (**ONP fuera de cifra**).',
        sourceRef: 'Curso 4 · Guía Pág. 1–2 · PPT Láms. 9, 19',
      },
      {
        courseId: 'c4',
        label: 'Vida Ley Trabajadores (#02 — DL N° 688-91 / DU N° 044-2019 / DS N° 009-2020-TR)',
        rule: 'Obligatorio para **todos los trabajadores desde el día 1** (desde 12.02.2020; cobertura total desde 01.01.2021), cubriendo 24/7: **muerte natural (16 sueldos)**, **muerte accidental (32 sueldos)** e **invalidez total/permanente por accidente (32 sueldos)**. **2025:** **US$ 123M** primas (4.°), 8 cias., líder **Mapfre**.',
        sourceRef: 'Curso 4 · Guía Pág. 1–2 · PPT Láms. 9, 19',
      },
    ],
    examTakeaway:
      'SCTR Pensiones = 270 actividades de alto riesgo (solo laboral, US$ 251M, La Positiva Vida, ONP excluida de la cifra). Vida Ley = todo trabajador desde día 1, incluye muerte natural 16 sueldos / accidental 32 sueldos (US$ 123M, Mapfre).',
  },
  {
    id: 'xc-07',
    number: 7,
    title: 'Cifras de mercado entre fuentes (Penetración, Siniestralidad y Caso Moto a la Fuga)',
    category: 'Conceptos',
    sides: [
      {
        courseId: 'c1',
        label: 'Curso 1 (SBS 2025) y Curso 3 (Microseguros SBS Dic-2025)',
        rule: 'Penetración Perú **2.04% del PBI** (SBS 2025, C1 Lám. 24). Siniestralidad Directa 2025 del mercado total: **39.4%** (C1 Lám. 22) vs. **16.4%** en Microseguros (C3 PPT Lám. 23). Normativa del Fondo de Compensación del SOAT citada en C1 Lám. 76: **D.S. N° 024-2004-MTC** y **D.S. N° 017-2022-MTC**.',
        sourceRef: 'Curso 1 Láms. 22, 24, 76 · Curso 3 PPT Lám. 23',
      },
      {
        courseId: 'c4',
        label: 'Curso 4 (MAPFRE Economics 2024 y Caso Moto a la Fuga)',
        rule: 'Penetración Perú **2,0%** (`1,7%` ajustada + `0,4%` seguridad social) frente a **3,2%** promedio América Latina (MAPFRE 2024, C4 PPT Lám. 18). En el caso *"moto sin SOAT atropella peatón y huye"* (PPT Lám. 21), la respuesta técnica sobre el Fondo de Compensación del SOAT **no consta en la fuente base de Curso 4** (referencia cruzada en Curso 1 Lám. 76).',
        sourceRef: 'Curso 4 · PPT Láms. 18 y 21 · Guía Pág. 7',
      },
    ],
    examTakeaway:
      'Cita siempre la fuente exacta del año: 2.04% (SBS 2025, C1) vs. 2.0% (MAPFRE 2024, C4); siniestralidad 39.4% mercado total vs. 16.4% Microseguros; y en Curso 4 el caso moto a la fuga queda abierto (referencia normativa en C1 Lám. 76).',
  },
  {
    id: 'xc-08',
    number: 8,
    title: 'Pago de indemnización a menores de edad: Seguro de Vida Ley vs. Otros Seguros de Vida',
    category: 'Normativa',
    sides: [
      {
        courseId: 'c5',
        label: 'Seguro de Vida Ley (Art. 14 D. Leg. 688)',
        rule: 'La parte que corresponde a beneficiarios menores de edad se entrega **directamente al padre sobreviviente, tutor o apoderado**, quien la administra conforme a las normas del Código Civil. La Circular SBS 582-2000 **excluye expresamente al Vida Ley**.',
        sourceRef: 'Curso 5 · PPT Láms. 10, 27 y 39',
      },
      {
        courseId: 'c2',
        label: 'Otros Seguros de Vida (Circular SBS 582-2000 + Arts. 451 y 452 CC)',
        rule: 'Las aseguradoras pagan el beneficio de menores mediante **depósito en una institución de crédito a nombre del menor** (Art. 451 CC). Ese dinero **no puede ser retirado sino con autorización judicial** (Art. 452 CC).',
        sourceRef: 'Curso 5 · PPT Lám. 27 (referencia Circular SBS 582-2000 y CC)',
      },
    ],
    examTakeaway:
      'En Vida Ley (Art. 14 D. Leg. 688) se paga al padre sobreviviente, tutor o apoderado (ej. Lucía vía Carmen y Mateo vía Julia); en los demás seguros de vida rige la Circular SBS 582-2000 con depósito a nombre del menor y retiro solo con autorización judicial.',
  },
];
