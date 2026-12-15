import type { CourseData } from '../../types/study';
import { COURSE_REGISTRY } from './index';

export const COURSE_5_LABORALES: CourseData = {
  id: 'c5',
  meta: COURSE_REGISTRY[4].meta,
  modules: [
    /* =====================================================================
     * MÓDULO I: CONCEPTOS TÉCNICOS DEL SEGURO DE VIDA LEY (Syllabus + Láms. 1–13)
     * =================================================================== */
    {
      id: 'c5-m1',
      courseId: 'c5',
      order: 1,
      code: 'Módulo I',
      title: 'Conceptos Técnicos del Seguro de Vida Ley',
      sourceRef: 'Syllabus págs. 1–2 · PPT Láms. 1–13',
      summary:
        'Naturaleza jurídica como beneficio social obligatorio (D. Leg. 688), derecho desde el primer día de labores (D.U. 044-2019 y D.S. 009-2020-TR), tres órdenes de beneficiarios, obligaciones del trabajador y empleador, invalidez total y permanente por accidente, montos (16 y 32 remuneraciones) y continuidad durante suspensión laboral.',
      syllabusTopics: [
        'Ficha operativa, sumilla, competencias y sistema de evaluación (Syllabus págs. 1–2)',
        '1.1 Naturaleza jurídica del Seguro de Vida Ley (PPT Lám. 3)',
        '1.2 Quién tiene derecho al seguro: antes vs. vigente desde el 11.02.2020 (PPT Láms. 5–6)',
        '1.3 Quiénes se benefician: 3 órdenes, prelación y concurrencia (PPT Láms. 7–8)',
        '1.4 Obligaciones del trabajador y empleador, pago del beneficio y solidaridad (PPT Láms. 9–10)',
        '1.5 Beneficio sustitutorio por invalidez total y permanente por accidente (PPT Lám. 11)',
        '1.6 Cuánto paga el seguro (Art. 12) y cobertura en suspensión laboral (PPT Láms. 12–13)',
      ],
      subsections: [
        {
          id: 'c5-m1-ficha',
          code: 'Ficha',
          title: 'Ficha Operativa del Curso (Syllabus Oficial 2026)',
          sourceRef: 'Syllabus págs. 1–2 · PPT Láms. 1–2',
          blocks: [
            {
              kind: 'bullets',
              items: [
                {
                  label: 'Programa y Docente',
                  text: 'PAGRYS (ESSEG – APECOSE). Área: **Seguros** · Competencia: **Riesgos de Personas** · Curso: **VIDA LEY Y SCTR** · Especialista: **Esp. Daniel Orbegozo B.** (Miraflores, diciembre 2026).',
                  sourceRef: 'Syllabus págs. 1–2 · PPT Lám. 1',
                },
                {
                  label: 'Estructura de sesiones',
                  text: '**4 sesiones de clases** en total: **Vida Ley (02 sesiones)** — Sesión 1: Bloques I y II; Sesión 2: Bloque III, bonus track y caso — y **SCTR (02 sesiones)**.',
                  sourceRef: 'Syllabus págs. 1–2 · PPT Lám. 2',
                },
                {
                  label: 'Sistema de evaluación',
                  text: 'Asistencia **10%** · Examen General **50%** · Nota de Trabajo **40%**.',
                  sourceRef: 'Syllabus pág. 2',
                  badge: {
                    kind: 'errata',
                    label: 'Nota del Syllabus',
                    detail:
                      'El Syllabus imprime "El promedio simple constituye la notal final" pese a detallar pesos de 10%, 50% y 40%.',
                  },
                },
                {
                  label: 'Óptica del curso',
                  text: 'Seguros laborales son pólizas que deben ser **contratadas y asumidas por la entidad empleadora como parte del costo laboral**, analizadas desde la óptica de **Trabajador, Empleador y Aseguradora**.',
                  sourceRef: 'Syllabus pág. 1',
                },
              ],
            },
          ],
        },
        {
          id: 'c5-m1-s1',
          code: '1.1',
          title: 'Naturaleza Jurídica del Seguro de Vida Ley',
          sourceRef: 'PPT Lám. 3 · Syllabus pág. 1',
          blocks: [
            {
              kind: 'callout',
              tone: 'info',
              title: '"Vida Ley" es una Ley de Consolidación de Beneficios Sociales',
              body: 'A diferencia de una póliza facultativa, su origen es laboral: el **D. Leg. 688 (1991)** crea un **beneficio social obligatorio** que se instrumenta mediante una póliza de grupo o colectiva pagada por el empleador.',
              sourceRef: 'PPT Lám. 3',
            },
            {
              kind: 'bullets',
              items: [
                {
                  label: 'Fuente laboral',
                  text: 'Beneficio social obligatorio creado por el **D. Leg. 688 (1991)** para proteger al trabajador en caso de invalidez accidental y sobre todo a sus deudos ante fallecimiento natural o accidental.',
                  sourceRef: 'PPT Lám. 3 · Syllabus pág. 1',
                },
                {
                  label: 'Instrumento asegurador',
                  text: 'Se cumple con una **póliza de grupo o colectiva**; la prima la paga íntegramente el **empleador**.',
                  sourceRef: 'PPT Lám. 3',
                },
                {
                  label: 'Garantía de cumplimiento (Art. 7)',
                  text: 'Si no hay póliza contratada (o existe incumplimiento/subdeclaración), **el empleador paga directamente el beneficio** establecido en el Art. 12.',
                  sourceRef: 'PPT Láms. 3, 9 y 38',
                },
              ],
            },
          ],
        },
        {
          id: 'c5-m1-s2',
          code: '1.2',
          title: 'Quién tiene derecho al seguro (D. Leg. 688 · Art. 1)',
          sourceRef: 'PPT Láms. 5–6',
          blocks: [
            {
              kind: 'paragraph',
              text: 'Tres preguntas ordenan todo el seguro: **(1) QUIÉN tiene derecho**, **(2) QUIÉNES se benefician y bajo qué parámetros** y **(3) CUÁNTO paga este seguro (S/)**.',
              sourceRef: 'PPT Lám. 5',
            },
            {
              kind: 'rule',
              id: 'c5-rule-dia1',
              title: 'Derecho al Seguro de Vida Ley desde el primer día (Art. 1 D. Leg. 688)',
              condition:
                'Trabajador del sector privado (cualquiera sea su régimen laboral y modalidad contractual) o de entidades y empresas del sector público sujetas al D. Leg. 728.',
              then: 'Tiene derecho a un seguro de vida a cargo de su empleador **a partir del inicio de la relación laboral** (vigente desde el **11.02.2020** según D.U. 044-2019 y D.S. 009-2020-TR).',
              exception:
                'Antes de la reforma se exigía cumplir **4 años de trabajo** al servicio del mismo empleador (con facultad voluntaria del empleador de tomarlo desde los **3 meses**).',
              deadline: 'Día 1 (vigente desde 11.02.2020)',
              sourceRef: 'PPT Lám. 6 · D.U. 044-2019 · D.S. 009-2020-TR',
              priority: 'high',
            },
          ],
        },
        {
          id: 'c5-m1-s3',
          code: '1.3',
          title: 'Quiénes se benefician: Prelación y Concurrencia (Arts. 1 y 3)',
          sourceRef: 'PPT Láms. 7–8',
          blocks: [
            {
              kind: 'article',
              number: 'Art. 1 D. Leg. 688',
              title: 'Beneficiarios fijados por ley (1.er y 2.º orden)',
              body: 'El seguro de vida es de grupo o colectivo y se toma en beneficio del **cónyuge o conviviente** a que se refiere el **artículo 326 del Código Civil** y de los **descendientes**; **sólo a falta de éstos** corresponde a los **ascendientes y hermanos menores de dieciocho (18) años**.',
              sourceRef: 'PPT Lám. 7',
            },
            {
              kind: 'article',
              number: 'Art. 3 D. Leg. 688',
              title: 'Tercer orden residual: derecho del empleador',
              body: 'El **empleador** tiene derecho a cobrar el capital asegurado en la póliza si, fallecido el trabajador y **vencido el plazo de un (1) año** de ocurrida dicha contingencia, ninguno de los beneficiarios señalados en el artículo 1 hubiera ejercido su derecho. Es de aplicación el **artículo 16** de la presente Ley.',
              sourceRef: 'PPT Lám. 7',
            },
            {
              kind: 'table',
              id: 'c5-t-ordenes',
              title: 'Los 3 órdenes legales de beneficiarios (Prelación y Concurrencia)',
              headers: ['Orden', 'Beneficiarios', 'Regla de desplazamiento y reparto'],
              rows: [
                [
                  '**1.er orden**',
                  'Cónyuge o conviviente (Art. 326 CC) **y** descendientes',
                  'Basta que exista **uno** de ellos para desplazar al 2.º y 3.er orden; **entre ellos concurren en partes iguales**.',
                ],
                [
                  '**2.º orden**',
                  'Ascendientes **y** hermanos menores de 18 años',
                  'Solo **a falta del 1.er orden**. Basta **uno** para desplazar al 3.er orden; concurren en partes iguales.',
                ],
                [
                  '**3.er orden**',
                  'El empleador',
                  'Luego de **1 año** del fallecimiento, si ninguno de los beneficiarios del Art. 1 ejerció su derecho (aplica Art. 16).',
                ],
              ],
              sourceRef: 'PPT Láms. 7–8',
              note: 'Prelación: un orden excluye al siguiente. Concurrencia: dentro de un mismo orden, todos cobran en partes iguales.',
            },
          ],
        },
        {
          id: 'c5-m1-s4',
          code: '1.4',
          title: 'Obligaciones del Trabajador y Empleador · Pago y Solidaridad (Arts. 6, 7, 8, 14 y 15)',
          sourceRef: 'PPT Láms. 9–10',
          blocks: [
            {
              kind: 'bullets',
              title: 'Obligaciones del Trabajador (Art. 6)',
              items: [
                {
                  label: 'Declaración jurada legalizada',
                  text: 'Entregar a su empleador una **declaración jurada con firma legalizada notarialmente** (o por el **juez de paz** a falta de notario) sobre los beneficiarios, con estricta observancia del orden del Art. 1 e indicando el **domicilio** de cada uno.',
                  sourceRef: 'PPT Lám. 9',
                },
                {
                  label: 'Actualización',
                  text: 'Comunicar las **modificaciones** que ocurran. Formato referencial aprobado por **R.D.G. 040-2020-MTPE**.',
                  sourceRef: 'PPT Lám. 9',
                },
              ],
            },
            {
              kind: 'rule',
              id: 'c5-rule-48h',
              title: 'Obligaciones del Empleador: póliza y entrega en 48 horas (Arts. 7 y 8)',
              condition: 'Contratación de póliza y ocurrencia de fallecimiento o invalidez por accidente.',
              then: '**Art. 7:** tomar la póliza y pagar las primas; si incumple, paga él mismo el valor del Art. 12. **Art. 8:** entregar la declaración jurada a la aseguradora, bajo responsabilidad, **dentro de las 48 horas del fallecimiento**.',
              deadline: '48 horas del fallecimiento',
              sourceRef: 'PPT Lám. 9',
              priority: 'high',
            },
            {
              kind: 'article',
              number: 'Art. 14 D. Leg. 688',
              title: 'Pago sin más trámite y exoneración de la aseguradora',
              body: 'Producido el fallecimiento y formulada la solicitud, la aseguradora entrega **sin más trámite** el monto asegurado a los beneficiarios que aparezcan en la **declaración jurada** o en el **testamento por escritura pública si es posterior**. Lo hace **sin responsabilidad** si aparecen después otros beneficiarios con derecho.',
              keyPoints: [
                'Incluso con testamento posterior, **solo cobran los beneficiarios del Art. 1** (el testamento no puede burlar el orden legal).',
                'Si hay **menores de edad**, su parte se entrega al **padre sobreviviente, tutor o apoderado**, quien la administra conforme al Código Civil.',
              ],
              sourceRef: 'PPT Lám. 10',
            },
            {
              kind: 'article',
              number: 'Art. 15 D. Leg. 688',
              title: 'Responsabilidad solidaria de beneficiarios cobradores',
              body: 'Los beneficiarios que cobren la póliza serán **responsables solidariamente entre sí** por el pago de la **alícuota** que corresponda si aparecieran otros beneficiarios con derecho a su cobro.',
              sourceRef: 'PPT Lám. 10',
            },
          ],
        },
        {
          id: 'c5-m1-s5',
          code: '1.5',
          title: 'Beneficio Sustitutorio por Invalidez Total y Permanente por Accidente (Arts. 4, 5 y 12 c)',
          sourceRef: 'PPT Lám. 11',
          blocks: [
            {
              kind: 'bullets',
              items: [
                {
                  label: 'Art. 4 — Carácter sustitutorio y certificación',
                  text: 'Si un **accidente** ocasiona invalidez total y permanente, el trabajador cobra el capital **en sustitución** del que habría originado su fallecimiento. La certificación médica la expide el **Ministerio de Salud (MINSA)** o la **Seguridad Social**.',
                  sourceRef: 'PPT Lám. 11',
                },
                {
                  label: 'Art. 12 c) — Abono directo',
                  text: 'El capital (**32 remuneraciones**) se abona **directamente al trabajador** o, por impedimento de él, a su **cónyuge, curador o apoderado especial**.',
                  sourceRef: 'PPT Lám. 11',
                },
              ],
            },
            {
              kind: 'bullets',
              ordered: true,
              title: 'Supuestos taxativos de invalidez total y permanente por accidente (Art. 5)',
              items: [
                { text: 'La **alienación mental absoluta e incurable**.' },
                { text: 'El **descerebramiento** que impida trabajar el resto de la vida.' },
                {
                  text: 'La **fractura incurable de la columna vertebral** que determine invalidez total y permanente.',
                },
                {
                  text: 'La **pérdida total de la visión de ambos ojos**, de **ambas manos**, de **ambos pies**, o de **una mano y un pie**.',
                },
                { text: 'Otros que se establezcan por **decreto supremo**.' },
              ],
            },
          ],
        },
        {
          id: 'c5-m1-s6',
          code: '1.6',
          title: 'Cuánto paga el seguro (Art. 12) y Cobertura durante Suspensión Laboral (Art. 7)',
          sourceRef: 'PPT Láms. 12–13',
          blocks: [
            {
              kind: 'table',
              id: 'c5-t-montos',
              title: 'Monto y base de cálculo del beneficio (Art. 12 D. Leg. 688)',
              headers: ['Contingencia', 'Capital asegurado', 'Base de cálculo y pago'],
              rows: [
                [
                  '**a) Muerte natural**',
                  '**16 remuneraciones**',
                  'Sobre el **promedio de lo percibido en el último trimestre previo** al fallecimiento.',
                ],
                [
                  '**b) Muerte por accidente**',
                  '**32 remuneraciones**',
                  'Remuneraciones mensuales **percibidas en la fecha previa al accidente**.',
                ],
                [
                  '**c) Invalidez total y permanente por accidente**',
                  '**32 remuneraciones**',
                  'Se abona **directamente al trabajador** (o cónyuge, curador o apoderado especial).',
                ],
              ],
              sourceRef: 'PPT Lám. 12',
              note: 'Ejemplo Lám. 12: con una remuneración asegurable de S/ 2,500, el capital es S/ 40,000 (muerte natural) o S/ 80,000 (muerte accidental o invalidez).',
            },
            {
              kind: 'rule',
              id: 'c5-rule-suspension',
              title: 'Cobertura obligatoria durante suspensión laboral (Art. 7, segundo párrafo)',
              condition:
                'Suspensión de la relación laboral prevista en la Ley de Fomento del Empleo (ej. invalidez temporal, enfermedad o accidente comprobados, descanso pre y posnatal, licencias, descanso vacacional).',
              then: 'El empleador está obligado a **continuar pagando las primas** y las aseguradoras deben **continuar con la cobertura**. La prima se calcula sobre la **última remuneración percibida antes de la suspensión**, dejando constancia del pago en la planilla y boletas.',
              exception: 'Única excepción legal: **inciso j)** de la Ley de Fomento del Empleo.',
              sourceRef: 'PPT Lám. 13',
              priority: 'high',
            },
            {
              kind: 'callout',
              tone: 'exam-tip',
              title: 'Error frecuente de gestión (PPT Lám. 13)',
              body: 'Dar de baja de la póliza al trabajador con **descanso médico prolongado o licencia**: el trabajador **sigue asegurado** mientras la relación laboral esté suspendida (salvo inciso j).',
              sourceRef: 'PPT Lám. 13',
            },
            {
              kind: 'calculator',
              calculatorId: 'vida-ley',
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO II: ASPECTOS LEGALES, CAMBIOS Y CONTINUIDAD TRAS EL CESE (Láms. 14–17)
     * =================================================================== */
    {
      id: 'c5-m2',
      courseId: 'c5',
      order: 2,
      code: 'Módulo II',
      title: 'Aspectos Legales, Cambios Relevantes y Continuidad tras el Cese',
      sourceRef: 'PPT Láms. 14–17',
      summary:
        'Marco normativo completo desde el Art. 10 de la Constitución hasta el D.S. 003-2025-TR, impacto para aseguradoras y corredores (ROCSVL, Res. 0076-2023/SEL-INDECOPI sobre cobro del bróker, normas técnicas SBS) y evolución del Art. 18 sobre continuidad tras el cese laboral.',
      syllabusTopics: [
        '2.1 Base legal actual: de la Constitución al reglamento (PPT Lám. 14)',
        '2.2 Resumen de cambios relevantes para asegurador y corredor (PPT Lám. 15)',
        '2.3 Continuidad del seguro en caso de cese laboral — Art. 18 D. Leg. 688 (PPT Láms. 16–17)',
      ],
      subsections: [
        {
          id: 'c5-m2-s1',
          code: '2.1',
          title: 'Base Legal Actual: de la Constitución al Reglamento',
          sourceRef: 'PPT Lám. 14',
          blocks: [
            {
              kind: 'table',
              id: 'c5-t-base-legal',
              title: 'Normativa vigente del Seguro de Vida Ley',
              headers: ['Norma', 'Fecha', 'Qué aporta al Seguro de Vida Ley'],
              rows: [
                ['**Constitución, art. 10**', 'Vigente', 'Derecho universal y progresivo a la seguridad social.'],
                [
                  '**D. Leg. 688**',
                  '05-11-1991',
                  'Ley de Consolidación de Beneficios Sociales: beneficiarios, coberturas y suma asegurada.',
                ],
                ['**Leyes 26645 y 27770**', 'Modificatorias', 'Modifican los arts. 7 y 18 del D. Leg. 688.'],
                [
                  '**Ley 29549**',
                  '03-07-2010',
                  'Crea el Registro Obligatorio de Contratos (**ROCSVL**); deroga los **arts. 10 y 11** (elimina el costeo regulado de primas).',
                ],
                [
                  '**D.S. 003-2011-TR**',
                  '17-03-2011',
                  'Reglamento de la Ley 29549: registro e información del empleador y vigencia de póliza de cesados.',
                ],
                [
                  '**D.U. 044-2019 y D.S. 009-2020-TR**',
                  '07-02-2020',
                  'Seguro obligatorio desde el primer día (vigente desde 11.02.2020); fórmula de cálculo para menos de 3 meses.',
                ],
                [
                  '**R.D.G. 040-2020-MTPE**',
                  '21-02-2020',
                  'Formato referencial de declaración jurada de beneficiarios.',
                ],
                [
                  '**Ley 31149 y D.S. 003-2025-TR**',
                  '31-03-2021 · 2025',
                  'Remuneración asegurable (**art. 9**) y continuidad tras el cese (**art. 18**).',
                ],
                [
                  '**D.S. 019-2006-TR**',
                  'Vigente',
                  'Reglamento de la Ley General de Inspección del Trabajo: infracciones laborales (SUNAFIL).',
                ],
              ],
              responsiveCards: true,
              sourceRef: 'PPT Lám. 14',
            },
          ],
        },
        {
          id: 'c5-m2-s2',
          code: '2.2',
          title: 'Cambios Relevantes para Aseguradoras y Corredores',
          sourceRef: 'PPT Lám. 15',
          blocks: [
            {
              kind: 'bullets',
              items: [
                {
                  label: 'D.S. 009-2020-TR — Derecho desde el día 1',
                  text: 'Implementa la cobertura desde el inicio de la relación laboral e introduce la fórmula de cálculo para trabajadores con **menos de 3 meses** (y menos de 30 días).',
                  sourceRef: 'PPT Láms. 15 y 22',
                },
                {
                  label: 'Ley 29549 — Registro obligatorio y libre tarifación',
                  text: 'Crea el **ROCSVL** (Registro Obligatorio de Contratos del Seguro Vida Ley) y **elimina el costeo regulado de primas** al derogar los **arts. 10 y 11** del D. Leg. 688.',
                  sourceRef: 'PPT Lám. 15',
                },
                {
                  label: 'R.D.G. 040-2020-MTPE — Formato de declaración jurada',
                  text: 'Aprueba el modelo referencial de declaración jurada de beneficiarios.',
                  sourceRef: 'PPT Lám. 15',
                },
                {
                  label: 'Res. 0076-2023/SEL-INDECOPI — El bróker SÍ puede cobrar',
                  text: 'Declara **barrera burocrática ilegal** el **art. 5 del D.S. 009-2020-TR**: el **MTPE no está facultado** a prohibir la relación económica (comisión/intermediación) del corredor de seguros.',
                  sourceRef: 'PPT Lám. 15',
                },
                {
                  label: 'Normativa técnica y de información SBS',
                  text: '**R. SBS 461-2006** (normas técnicas), **R. SBS 3299-2022** (aspectos actuariales) y **Circular SBS 673-2023** (central de información).',
                  sourceRef: 'PPT Lám. 15',
                },
              ],
            },
          ],
        },
        {
          id: 'c5-m2-s3',
          code: '2.3',
          title: 'Continuidad del Seguro en Caso de Cese Laboral (Art. 18 D. Leg. 688)',
          sourceRef: 'PPT Láms. 16–17',
          blocks: [
            {
              kind: 'table',
              id: 'c5-t-cese-evolucion',
              title: 'Evolución normativa del Art. 18 (Continuidad tras el cese)',
              headers: ['Fecha', 'Norma', 'Hito regulatorio'],
              rows: [
                ['**20-07-2001**', 'D.S. 024-2001-TR', 'Primeras reglas de continuidad tras el cese.'],
                ['**18-04-2002**', 'Ley 27770', 'Modifica de nuevo el art. 18.'],
                ['**03-07-2010**', 'Ley 29549', 'Reglas de remuneración asegurable y continuidad.'],
                ['**17-03-2011**', 'D.S. 003-2011-TR', 'Vigencia de la póliza de cesados y registro.'],
                [
                  '**31-03-2021 · 2025**',
                  'Ley 31149 y D.S. 003-2025-TR',
                  'Régimen vigente para el extrabajador.',
                ],
              ],
              sourceRef: 'PPT Lám. 16',
            },
            {
              kind: 'bullets',
              title: 'Tres condiciones clave del régimen vigente tras el cese',
              items: [
                {
                  label: 'Nuevo contrato individual',
                  text: 'Póliza individual de **vigencia y pago anual renovable**.',
                  sourceRef: 'PPT Lám. 16',
                },
                {
                  label: 'Prima con tope',
                  text: 'No puede ser **mayor a la que pagaba el empleador** antes del cese.',
                  sourceRef: 'PPT Lám. 16',
                },
                {
                  label: 'Mismas condiciones',
                  text: 'Se mantienen **las mismas condiciones** que el extrabajador tenía mientras laboraba.',
                  sourceRef: 'PPT Lám. 16',
                },
              ],
            },
            {
              kind: 'callout',
              tone: 'info',
              title: 'Consignas del trabajo grupal evaluado (Sesión 2 · Lám. 17)',
              body: 'En grupos de **4 a 5 participantes**, entregar una **línea de tiempo comentada** y un **guion de asesoría de 1 minuto**: (1) comparar Art. 18 antes y después de la Ley 31149, (2) identificar qué problema corrigió cada una de las 4 modificaciones, (3) explicar obligaciones del extrabajador y aseguradora, y (4) proponer cómo lo comunica un corredor a un cliente próximo a cesar.',
              sourceRef: 'PPT Lám. 17',
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO III: CASUÍSTICA — REMUNERACIÓN, BENEFICIARIOS Y LIQUIDACIÓN (Láms. 18–28)
     * =================================================================== */
    {
      id: 'c5-m3',
      courseId: 'c5',
      order: 3,
      code: 'Módulo III',
      title: 'Casuística: Remuneración Asegurable, Beneficiarios en Disputa y Liquidación',
      sourceRef: 'PPT Láms. 18–28',
      summary:
        'Los 4 filtros de la remuneración asegurable (Art. 9 D. Leg. 688 / Ley 31149), conceptos excluidos y no remunerativos, reglas especiales para menos de 3 meses y menos de 30 días, formato de cotización del corredor, disputa cónyuge vs. concubina, requisitos del Art. 326 CC, hijos de diferentes madres, pago a menores (Art. 14 vs. Circular SBS 582-2000) y flujo de liquidación en 5 pasos.',
      syllabusTopics: [
        '3.1 Remuneración asegurable: 4 filtros y conceptos excluidos (PPT Láms. 19–21)',
        '3.2 Trabajadores con menos de 3 meses y menos de 30 días (PPT Lám. 22)',
        '3.3 Práctica del corredor: formato estándar de cotización (PPT Lám. 23)',
        '3.4 Beneficiarios en disputa: cónyuge vs. concubina, Art. 326 CC e hijos de distintas madres (PPT Láms. 24–26)',
        '3.5 Pago a menores de edad y flujo de liquidación en 5 pasos (PPT Láms. 27–28)',
      ],
      subsections: [
        {
          id: 'c5-m3-s1',
          code: '3.1',
          title: 'Remuneración Asegurable: 4 Filtros y Qué NO se Declara (Art. 9 D. Leg. 688)',
          sourceRef: 'PPT Láms. 19–21',
          blocks: [
            {
              kind: 'article',
              number: 'Art. 9 D. Leg. 688',
              title: 'Definición de remuneraciones asegurables',
              updatedBy: 'Ley 31149',
              body: 'Están constituidas por aquellas que figuran en los **libros de planillas y boletas de pago**, **percibidas habitualmente** por el trabajador aun cuando sus montos puedan variar en razón de incrementos u otros motivos, **hasta el tope de la remuneración máxima (SPP)**. Para trabajadores remunerados a **comisión o destajo** se considera el promedio de las percibidas en los últimos meses.',
              keyPoints: [
                'Concepto laboral base (TUO D. Leg. 728, Art. 6): íntegro de lo recibido por servicios, en dinero o especie, siempre que sea de **libre disposición**.',
                'Exclusión laboral (Art. 7 TUO D. Leg. 728): **no son remuneración** los conceptos de los **arts. 19 y 20 del TUO del D. Leg. 650**.',
              ],
              sourceRef: 'PPT Lám. 19',
            },
            {
              kind: 'bullets',
              ordered: true,
              title: 'Los 4 filtros para determinar la remuneración asegurable',
              items: [
                {
                  label: '1. Computables',
                  text: 'Lo que el trabajador recibe por sus servicios, de **libre disposición**, en planillas y boletas.',
                },
                {
                  label: '2. Habitualidad',
                  text: 'Percibidas de **forma habitual**, aunque su monto varíe (ej. horas extras pagadas todos los meses).',
                },
                {
                  label: '3. Tope de ley',
                  text: 'Hasta la **remuneración máxima asegurable del SPP** publicada por la SBS (**www.sbs.gob.pe, estadística S-397**; verificar valor del trimestre antes de calcular).',
                },
                {
                  label: '4. Excluidas',
                  text: 'Se retiran los conceptos que por su naturaleza **no se abonan mensualmente**.',
                },
              ],
            },
            {
              kind: 'bullets',
              title: 'Lo que NO se declara en la remuneración asegurable (PPT Lám. 21)',
              items: [
                { label: '1. Gratificaciones', text: 'De julio y diciembre.' },
                { label: '2. Participaciones', text: 'En las utilidades de la empresa.' },
                {
                  label: '3. Compensación vacacional adicional',
                  text: 'Lo que excede la remuneración vacacional.',
                },
                {
                  label: '4. Otros no mensuales',
                  text: 'Todo concepto que por su naturaleza no se abona cada mes.',
                },
                {
                  label: 'Tampoco son remuneración (Arts. 19 y 20 TUO D. Leg. 650)',
                  text: '**Movilidad supeditada a la asistencia**, **condiciones de trabajo** y **bonificaciones extraordinarias otorgadas por única vez**.',
                },
              ],
            },
          ],
        },
        {
          id: 'c5-m3-s2',
          code: '3.2',
          title: 'Reglas para Trabajadores con Menos de 3 Meses o Menos de 30 Días',
          sourceRef: 'PPT Lám. 22 · D.S. 009-2020-TR',
          blocks: [
            {
              kind: 'rule',
              id: 'c5-rule-menos-3m',
              title: 'Cálculo con menos de 3 meses o menos de 30 días de vínculo (D.S. 009-2020-TR)',
              condition:
                'Trabajador que fallece o sufre contingencia sin completar el trimestre previo de boletas.',
              then: '**Menos de 3 meses (Muerte natural):** remuneración mensual **percibida en la fecha previa al fallecimiento**. **Menos de 30 días (Cualquier contingencia):** remuneración mensual **pactada en el contrato de trabajo**.',
              exception:
                'Estas mismas reglas se aplican también a los trabajadores remunerados a **comisión o destajo**, sea cual fuere la contingencia.',
              deadline: '< 3 meses / < 30 días',
              sourceRef: 'PPT Lám. 22 · D.S. 009-2020-TR',
              priority: 'high',
            },
          ],
        },
        {
          id: 'c5-m3-s3',
          code: '3.3',
          title: 'Práctica del Corredor: Formato Estándar de Cotización',
          sourceRef: 'PPT Lám. 23',
          blocks: [
            {
              kind: 'table',
              id: 'c5-t-cotizacion',
              title: 'Ejemplo de planilla para cotizar Vida Ley (PPT Lám. 23)',
              headers: ['N.º', 'DNI', 'Trabajador', 'Nacimiento', 'Sexo', 'Rem. asegurable (S/)'],
              rows: [
                ['1', '4xxxxxx1', 'A. R. T.', '08/09/1979', 'M', '3,200.00'],
                ['2', '7xxxxxx3', 'J. F. M.', '14/05/1994', 'M', '2,500.00'],
                ['3', '4xxxxxx8', 'L. P. C.', '16/12/1989', 'F', '4,850.00'],
                ['4', '7xxxxxx0', 'V. Q. S.', '25/10/1992', 'F', '1,800.00'],
                ['5', '4xxxxxx5', 'H. M. L.', '05/01/1983', 'M', '6,000.00'],
                ['—', '—', '**(A) Total planilla**', '—', '—', '**18,350.00**'],
              ],
              sourceRef: 'PPT Lám. 23',
              note: 'Con una tasa ilustrativa (B) de 0.35% (fijada libremente por cada aseguradora), la prima mensual (A × B) resulta S/ 64.23.',
            },
            {
              kind: 'formula',
              id: 'c5-f-prima',
              label: 'Cálculo de Prima Mensual de Planilla Vida Ley (Ejemplo Lám. 23)',
              lhs: 'Prima mensual',
              numerator: 'Total planilla asegurable (S/ 18,350.00) × Tasa (0.35)',
              denominator: '100',
              result: 'S/ 64.23',
              note: 'Tasa 0.35% es estrictamente ilustrativa; tras la derogación de los arts. 10 y 11 por Ley 29549, cada aseguradora fija su tasa.',
              sourceRef: 'PPT Láms. 15 y 23',
            },
          ],
        },
        {
          id: 'c5-m3-s4',
          code: '3.4',
          title: 'Beneficiarios y Herederos en Disputa (Cónyuge, Concubina e Hijos de Distintas Madres)',
          sourceRef: 'PPT Láms. 24–26 y 43',
          blocks: [
            {
              kind: 'rule',
              id: 'c5-rule-conyuge-concubina',
              title: 'Disputa entre Cónyuge y Concubina (Art. 1 D. Leg. 688 + Art. 326 CC)',
              condition: 'Al momento del siniestro coexisten un cónyuge y una pareja conviviente.',
              then: '**Escenario A (Matrimonio vigente):** el vínculo del cónyuge se mantiene mientras no exista divorcio, **aunque estén separados de hecho**. La concubina **no cobra**, porque no puede haber unión de hecho si uno de sus integrantes está casado.',
              exception:
                '**Escenario B (Solo concubinato):** el conviviente solo cobra si existe una **unión de hecho probada y reconocida (judicial o notarialmente) e inscrita**; sin ello, no hay conviviente beneficiario.',
              sourceRef: 'PPT Lám. 24',
              priority: 'high',
            },
            {
              kind: 'bullets',
              ordered: true,
              title: 'Cuatro requisitos concurrentes para que exista unión de hecho (Art. 326 CC)',
              items: [
                { label: '1. Voluntaria', text: 'Realizada y mantenida por un varón y una mujer.' },
                { label: '2. Sin impedimento', text: 'Ambos **libres de impedimento matrimonial**.' },
                {
                  label: '3. Fines semejantes',
                  text: 'Para alcanzar finalidades y cumplir deberes semejantes a los del matrimonio.',
                },
                {
                  label: '4. Dos años',
                  text: 'De **duración continua, como mínimo**. Produce derechos y deberes sucesorios similares a los del matrimonio (**Ley 30007**, 17-04-2013). Concordancias: **R. 088-2011-SUNARP-SA** y **Oficio SBS 7466-2012**.',
                },
              ],
            },
            {
              kind: 'callout',
              tone: 'info',
              title: 'Hijos de diferentes madres (PPT Lám. 26)',
              body: 'Todos los descendientes pertenecen al **1.er orden** y concurren en partes iguales: (A) Cónyuge + 2 hijos del matrimonio = **1/3 c/u**; (B) Cónyuge + 2 hijos del matrimonio + 1 hijo de otra madre = **1/4 c/u**. La madre del otro hijo **no es beneficiaria** (salvo unión de hecho válida), pero **administra la parte de su hijo menor** (Art. 14).',
              sourceRef: 'PPT Lám. 26',
            },
          ],
        },
        {
          id: 'c5-m3-s5',
          code: '3.5',
          title: 'Pago a Menores de Edad y Flujo de Liquidación del Siniestro',
          sourceRef: 'PPT Láms. 27–28',
          blocks: [
            {
              kind: 'rule',
              id: 'c5-rule-menores',
              title: 'Regla especial de pago a menores: Vida Ley vs. Otros Seguros de Vida',
              condition: 'Uno o más beneficiarios con derecho a cobro son menores de edad.',
              then: 'En **Vida Ley (Art. 14 D. Leg. 688)** se entrega directamente al **padre sobreviviente, tutor o apoderado**, quien la administra conforme al Código Civil.',
              exception:
                'La **Circular SBS 582-2000** (depósito en institución de crédito a nombre del menor según **Art. 451 CC**, retirable solo con autorización judicial según **Art. 452 CC**) aplica a otros seguros de vida y **excluye expresamente al Vida Ley**.',
              sourceRef: 'PPT Lám. 27',
              priority: 'high',
            },
            {
              kind: 'bullets',
              ordered: true,
              title: 'Flujo de liquidación: de la muerte del trabajador al pago (5 pasos)',
              items: [
                {
                  label: 'Paso 1 · 48 horas (Art. 8)',
                  text: 'El empleador entrega la declaración jurada de beneficiarios a la aseguradora.',
                },
                {
                  label: 'Paso 2 · Solicitud',
                  text: 'Se presenta acta de defunción, DNI de los beneficiarios, boletas de pago y, **si es accidente**, **informe policial y necropsia**.',
                },
                {
                  label: 'Paso 3 · Pago sin más trámite (Art. 14)',
                  text: 'La aseguradora paga a quienes figuran en la declaración jurada o en el testamento por escritura pública posterior.',
                },
                {
                  label: 'Paso 4 · Beneficiario omitido (Art. 15)',
                  text: 'Reclama su alícuota directamente a quienes cobraron, quienes son **solidariamente responsables**.',
                },
                {
                  label: 'Paso 5 · Un año sin reclamos (Art. 3)',
                  text: 'Vencido un año desde el fallecimiento sin que ningún beneficiario ejerza su derecho, el **empleador** puede cobrar el capital.',
                },
              ],
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO IV: SUNAFIL, CASO TRANSPORTES SUR ANDINO Y ANEXOS (Láms. 29–43)
     * =================================================================== */
    {
      id: 'c5-m4',
      courseId: 'c5',
      order: 4,
      code: 'Módulo IV',
      title: 'Fiscalización SUNAFIL, Caso Transportes Sur Andino y Anexos',
      sourceRef: 'PPT Láms. 4, 29–43',
      summary:
        'Responsabilidad solidaria en intermediación (Ley 27626) y tercerización (Ley 29245), independencia de seguros facultativos, escala de multas SUNAFIL, campaña de fiscalización 2026, impacto social, proyectos de ley abiertos, solución completa del Caso Luis (Transportes Sur Andino S.A.C.), conclusiones y anexos RAE / Art. 326 CC.',
      syllabusTopics: [
        '4.1 Intermediación, tercerización, seguros facultativos y escala de multas SUNAFIL (PPT Láms. 29–30)',
        '4.2 Fiscalización SUNAFIL 2026, impacto social y debates en el Congreso (PPT Láms. 31–33)',
        '4.3 Caso de estudio integral resuelto: Luis, chofer de Transportes Sur Andino S.A.C. (PPT Láms. 4, 34–39)',
        '4.4 Cinco conclusiones profesionales y Anexos (RAE y Art. 326 CC) (PPT Láms. 40, 42–43)',
      ],
      subsections: [
        {
          id: 'c5-m4-s1',
          code: '4.1',
          title: 'Consideraciones SUNAFIL y Escala de Multas en Relaciones Laborales',
          sourceRef: 'PPT Láms. 29–30',
          blocks: [
            {
              kind: 'bullets',
              items: [
                {
                  label: 'Intermediación laboral y tercerización',
                  text: 'La **responsabilidad solidaria** de la **Ley 27626** (empresas de servicios y cooperativas de trabajadores) y de la **Ley 29245** (tercerización) se aplica a la obligación de **contratar la póliza**, **pagar las primas** y al **pago directo del beneficio** si hay incumplimiento.',
                  sourceRef: 'PPT Lám. 29',
                },
                {
                  label: 'Relación con seguros facultativos',
                  text: 'La obligación del empleador bajo D. Leg. 688 es **independiente** de otros seguros de vida o de accidentes que el trabajador adquiera o haya adquirido de manera facultativa.',
                  sourceRef: 'PPT Lám. 29',
                },
              ],
            },
            {
              kind: 'table',
              id: 'c5-t-multas-sunafil',
              title: 'Escala de Multas SUNAFIL por Infracciones en Relaciones Laborales (S/)',
              headers: ['Régimen / Gravedad', 'Tramo mínimo', 'Tramo medio referencial', 'Tramo máximo'],
              rows: [
                [
                  '**Microempresa — Leve**',
                  '1 trab.: S/ 222.75',
                  '5 trab.: S/ 445.50 · 7 trab.: S/ 693.00',
                  '10 y más: **S/ 1,138.50**',
                ],
                [
                  '**Microempresa — Grave**',
                  '1 trab.: S/ 544.50',
                  '5 trab.: S/ 990.00 · 7 trab.: S/ 1,435.50',
                  '10 y más: **S/ 2,227.50**',
                ],
                [
                  '**Microempresa — Muy grave**',
                  '1 trab.: S/ 1,138.50',
                  '5 trab.: S/ 1,782.00 · 7 trab.: S/ 2,326.50',
                  '10 y más: **S/ 3,366.00**',
                ],
                [
                  '**Pequeña empresa — Leve**',
                  '1 a 5: S/ 445.50',
                  '31 a 40: S/ 1,584.00 · 51 a 60: S/ 3,019.50',
                  '100 y más: **S/ 11,137.50**',
                ],
                [
                  '**Pequeña empresa — Grave**',
                  '1 a 5: S/ 2,227.50',
                  '31 a 40: S/ 6,237.00 · 51 a 60: S/ 10,345.50',
                  '100 y más: **S/ 22,275.00**',
                ],
                [
                  '**Pequeña empresa — Muy grave**',
                  '1 a 5: S/ 3,811.50',
                  '31 a 40: S/ 10,593.00 · 51 a 60: S/ 17,622.00',
                  '100 y más: **S/ 37,867.50**',
                ],
                [
                  '**No MYPE — Leve**',
                  '1 a 10: S/ 1,287.00',
                  '101 a 200: S/ 15,345.00 · 301 a 400: S/ 26,235.00',
                  '1,000 y más: **S/ 76,824.00**',
                ],
                [
                  '**No MYPE — Grave**',
                  '1 a 10: S/ 7,771.50',
                  '101 a 200: S/ 38,758.50 · 301 a 400: S/ 64,647.00',
                  '1,000 y más: **S/ 129,294.00**',
                ],
                [
                  '**No MYPE — Muy grave**',
                  '1 a 10: S/ 13,018.50',
                  '101 a 200: S/ 70,191.00 · 301 a 400: S/ 117,018.00',
                  '1,000 y más: **S/ 260,023.50**',
                ],
              ],
              responsiveCards: true,
              sourceRef: 'PPT Lám. 30 · Fuente: SUNAFIL',
              note: 'Montos literales de la tabla calculados con la UIT de S/ 4,950 (2023). La lámina advierte expresamente recalcular con la UIT vigente (2026: S/ 5,500).',
            },
          ],
        },
        {
          id: 'c5-m4-s2',
          code: '4.2',
          title: 'Fiscalización SUNAFIL 2026, Impacto Social y Debates en el Congreso',
          sourceRef: 'PPT Láms. 31–33',
          blocks: [
            {
              kind: 'bullets',
              title: 'Fiscalización intensificada SUNAFIL 2026 (PPT Lám. 31)',
              items: [
                {
                  label: '2.5 millones de trabajadores',
                  text: 'Con Seguro Vida Ley sobre los que SUNAFIL pidió información (abril 2026; fuente El Peruano 17/04/2026).',
                },
                {
                  label: '14,644 empresas notificadas',
                  text: 'Para acreditar su póliza y su registro en el plazo de **30 días hábiles** (SUNAFIL, citado por PRADO Corredores 02/07/2026).',
                },
                {
                  label: '+S/ 2 millones en multas',
                  text: 'Impuestas de **enero a mayo de 2026**, con **241 órdenes de inspección** (transmisión SUNAFIL 24/11/2026).',
                },
              ],
            },
            {
              kind: 'bullets',
              title: 'Impacto en la sociedad y brecha laboral (PPT Lám. 32)',
              items: [
                {
                  label: 'Cuatro aportes clave',
                  text: '(1) **Evita el empobrecimiento súbito** con capital inmediato; (2) **Complementa la seguridad social** (se suma a pensiones de sobrevivencia/invalidez de ONP o AFP); (3) **Traslada el riesgo al empleador**; (4) **Premia la formalidad** (solo existe para quien está en planilla).',
                },
                {
                  label: 'La brecha (INEI)',
                  text: 'Cerca de **7 de cada 10 trabajadores peruanos son informales** y sus familias no cuentan con esta protección.',
                },
              ],
            },
            {
              kind: 'bullets',
              title: 'Debates abiertos en el Congreso y límites actuales (PPT Lám. 33)',
              items: [
                {
                  label: 'Proyecto de Ley (más beneficiarios)',
                  text: 'Propone incluir a los **hermanos mayores de edad con discapacidad** que dependían del trabajador.',
                },
                {
                  label: 'Proyecto de Ley 7389 (más coberturas)',
                  text: 'Propone incorporar **invalidez parcial permanente**, **diagnóstico oncológico** y **devolución del 30% de las primas a los 65 años**.',
                },
                {
                  label: 'Límites actuales vigentes',
                  text: 'La **invalidez por enfermedad NO se cubre** en Vida Ley (solo invalidez total y permanente por accidente) y la protección **no alcanza a los trabajadores informales**.',
                },
              ],
            },
          ],
        },
        {
          id: 'c5-m4-s3',
          code: '4.3',
          title: 'Caso de Estudio Integral Resuelto: Luis (Transportes Sur Andino S.A.C.)',
          sourceRef: 'PPT Láms. 4 y 34–39',
          blocks: [
            {
              kind: 'paragraph',
              text: '**Hechos:** Luis (52 años, chofer en planilla hace 9 años) fallece el **14 de octubre de 2026** en accidente de tránsito en ruta. La empresa tiene póliza Vida Ley registrada, pero **subdeclaró solo el básico (S/ 2,800)**, tenía una **declaración jurada de 2014** (nombraba a Carmen, Pedro y Lucía; Mateo aún no nacía) y la entregó a la aseguradora **5 días después del fallecimiento** (incumpliendo el plazo de **48 horas** del Art. 8).',
              sourceRef: 'PPT Láms. 34–36',
            },
            {
              kind: 'table',
              id: 'c5-t-caso-boletas',
              title: 'Boletas (Jul–Set) y Determinación de la Remuneración Asegurable de Luis',
              headers: ['Concepto en boleta', 'Jul / Ago / Set (S/)', '¿Entra?', 'Asegurable (S/)'],
              rows: [
                ['Remuneración básica', '2,800 / 2,800 / 2,800', 'Sí', '2,800'],
                ['Asignación familiar', '113 / 113 / 113', 'Sí', '113'],
                ['Horas extras (todos los meses)', '450 / 450 / 450', 'Sí: habituales (Art. 9)', '450'],
                ['Movilidad supeditada a la asistencia', '200 / 200 / 200', 'No: no remunerativa', '—'],
                ['Bono extraordinario por campaña (única vez)', '— / 1,000 / —', 'No: no habitual', '—'],
                ['Gratificación de julio', '2,913 / — / —', 'No: excluida (Art. 9)', '—'],
                ['**Total remuneración asegurable**', 'Supuesto: bajo tope SPP', '—', '**3,363**'],
              ],
              sourceRef: 'PPT Láms. 34 y 38',
              note: 'Capital por muerte accidental (Art. 12 b): 32 × 3,363 = S/ 107,616 · Cubre póliza (32 × 2,800): S/ 89,600 · Paga empleador por subdeclaración (Art. 7): S/ 18,016.',
            },
            {
              kind: 'table',
              id: 'c5-t-caso-reparto',
              title: 'Hoja de Liquidación y Reparto por Beneficiario (Solución Orientadora)',
              headers: [
                'Beneficiario / Reclamante',
                'Paga aseguradora (Art. 14)',
                'Ajuste solidario (Art. 15)',
                'Paga empleador (Art. 7)',
                'Total final (S/)',
              ],
              rows: [
                ['**Carmen** (cónyuge, separada sin divorcio)', '29,866.67', '−7,466.67', '4,504.00', '**26,904.00**'],
                ['**Pedro** (hijo, 23 años)', '29,866.67', '−7,466.67', '4,504.00', '**26,904.00**'],
                ['**Lucía** (hija, 16 años · vía Carmen)', '29,866.67', '−7,466.67', '4,504.00', '**26,904.00**'],
                ['**Mateo** (hijo, 8 años · vía Julia)', '—', '+22,400.00', '4,504.00', '**26,904.00**'],
                ['**Julia** (pareja desde 2016, sin unión de hecho)', 'No cobra', 'No cobra', 'No cobra', '**0.00** (administra parte de Mateo)'],
                ['**Elena** (madre, 76 años, dependiente)', 'No cobra', 'No cobra', 'No cobra', '**0.00** (desplazada por 1.er orden)'],
                ['**TOTAL LIQUIDADO**', '**89,600.00**', '**0.00**', '**18,016.00**', '**107,616.00**'],
              ],
              responsiveCards: true,
              sourceRef: 'PPT Láms. 35 y 39',
              note: 'Pago a menores (Art. 14 D. Leg. 688): Lucía cobra vía Carmen y Mateo vía Julia, quienes administran conforme al Código Civil.',
            },
          ],
        },
        {
          id: 'c5-m4-s4',
          code: '4.4',
          title: 'Cinco Ideas Prácticas y Anexos Oficiales (RAE y Art. 326 CC)',
          sourceRef: 'PPT Láms. 40, 42–43',
          blocks: [
            {
              kind: 'bullets',
              ordered: true,
              title: 'Cinco ideas para la práctica profesional (PPT Lám. 40)',
              items: [
                { label: '1. Quién', text: 'Todo trabajador en planilla, desde el primer día.' },
                {
                  label: '2. Quiénes',
                  text: 'La ley fija el orden; la declaración jurada actualizada evita disputas.',
                },
                {
                  label: '3. Cuánto',
                  text: '16 o 32 remuneraciones asegurables; declarar mal la planilla traslada el riesgo al empleador.',
                },
                {
                  label: '4. Liquidación',
                  text: 'La aseguradora paga según la declaración; los omitidos reclaman a quienes cobraron.',
                },
                {
                  label: '5. Asesoría',
                  text: 'SUNAFIL fiscaliza cada vez más; el corredor agrega valor revisando planillas, registro y declaraciones.',
                },
              ],
            },
            {
              kind: 'glossary',
              id: 'c5-glo-anexo',
              title: 'Anexo RAE y Derecho Común (PPT Láms. 42–43)',
              sourceRef: 'PPT Láms. 42–43',
              items: [
                {
                  term: 'Cónyuge',
                  definition: 'Persona unida a otra en matrimonio (RAE).',
                  sourceRef: 'PPT Lám. 42',
                },
                {
                  term: 'Conviviente',
                  definition: 'Cada una de las personas con quienes comúnmente se vive (RAE).',
                  sourceRef: 'PPT Lám. 42',
                },
                {
                  term: 'Concubino, na',
                  definition: 'Persona que vive en concubinato (RAE).',
                  sourceRef: 'PPT Lám. 42',
                },
                {
                  term: 'Concubinato',
                  definition: 'Relación marital de dos personas sin estar casadas (RAE).',
                  sourceRef: 'PPT Lám. 42',
                },
                {
                  term: 'Habitual',
                  definition: 'Que se hace, padece o posee con continuación o por hábito (RAE).',
                  sourceRef: 'PPT Lám. 42',
                },
                {
                  term: 'Unión de hecho (Art. 326 CC)',
                  definition:
                    'Unión voluntariamente realizada y mantenida por varón y mujer libres de impedimento matrimonial, con fines semejantes al matrimonio, por al menos 2 años continuos; origina sociedad de bienes (gananciales) y derechos sucesorios similares al matrimonio (Ley 30007, 17-04-2013). Termina por muerte, ausencia, mutuo acuerdo o decisión unilateral.',
                  sourceRef: 'PPT Lám. 43',
                },
              ],
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO V: SCTR — MALLA OFICIAL DEL SYLLABUS (Sesiones 3 y 4)
     * =================================================================== */
    {
      id: 'c5-m5',
      courseId: 'c5',
      order: 5,
      code: 'Módulo V',
      title: 'SCTR — Alcance del Syllabus Oficial (Sesiones 3 y 4)',
      sourceRef: 'Syllabus págs. 1–2',
      summary:
        'Marco introductorio y temario oficial de las 2 sesiones de Seguro Complementario de Trabajo de Riesgo (SCTR) según el Syllabus 2026: finalidad médica y pensionaria por accidente de trabajo y enfermedad profesional, distinción frente a ONP/AFP y cronograma de 4 bloques.',
      syllabusTopics: [
        '5.1 Sumilla y competencias del SCTR (Syllabus pág. 1)',
        '5.2 Cronograma oficial de contenidos SCTR — 2 sesiones (Syllabus pág. 2)',
      ],
      subsections: [
        {
          id: 'c5-m5-s1',
          code: '5.1',
          title: 'Finalidad del SCTR y Diferencia frente a ONP / AFP',
          sourceRef: 'Syllabus pág. 1',
          badge: {
            kind: 'syllabus-only',
            label: 'Solo en Syllabus',
            detail: 'Láminas de las sesiones 3 y 4 (SCTR) pendientes de carga en el material.',
          },
          blocks: [
            {
              kind: 'callout',
              tone: 'source-note',
              title: 'Protocolo de fuente estricta — Material SCTR',
              body: 'Los archivos entregados para el Curso 5 incluyen el **Syllabus completo (Vida Ley + SCTR)** y las **43 láminas de Seguro de Vida Ley**. Por ello, este módulo registra únicamente lo contenido en el Syllabus oficial sin añadir doctrina externa no entregada. Puedes complementar la ficha normativa básica en **Curso 4 (#01 SCTR Pensiones)**.',
              sourceRef: 'Syllabus págs. 1–2',
            },
            {
              kind: 'bullets',
              items: [
                {
                  label: 'Objeto del SCTR',
                  text: 'Garantizar derechos de **atención médica** y **beneficios pensionarios** del trabajador cuando, producto del trabajo, se le genera una **enfermedad profesional** o sufre un **accidente de trabajo**.',
                  sourceRef: 'Syllabus pág. 1',
                },
                {
                  label: 'No confundir con ONP o AFP',
                  text: 'El Syllabus advierte expresamente que el SCTR **no debe confundirse** con las pensiones de sistemas pensionarios como la **ONP o la AFP** (impreso literalmente "AFO"), pues estos últimos otorgan prestaciones de invalidez y sobrevivencia bajo su propio ámbito normativo.',
                  sourceRef: 'Syllabus pág. 1',
                },
                {
                  label: 'Competencias SCTR exigidas al alumno',
                  text: '(1) Explicar y detallar el marco normativo del SCTR; (2) Diferenciar y explicar las coberturas de **SCTR Salud** y **SCTR Pensión**; (3) Identificar los requisitos para acceder a beneficios por accidente de trabajo y enfermedad profesional; (4) Conocer deberes y obligaciones del empleador y trabajador.',
                  sourceRef: 'Syllabus pág. 1',
                },
              ],
            },
          ],
        },
        {
          id: 'c5-m5-s2',
          code: '5.2',
          title: 'Cronograma Oficial de Contenidos SCTR (02 Sesiones)',
          sourceRef: 'Syllabus pág. 2',
          badge: {
            kind: 'syllabus-only',
            label: 'Solo en Syllabus',
            detail: 'Bloques I a IV del cronograma SCTR.',
          },
          blocks: [
            {
              kind: 'table',
              id: 'c5-t-sctr-malla',
              title: 'Estructura oficial de las 2 sesiones de SCTR (Syllabus pág. 2)',
              headers: ['Bloque', 'Subtemas programados en el Syllabus'],
              rows: [
                ['**I. Introducción**', 'a. Entendiendo QUÉ ES el SCTR.'],
                [
                  '**II. Conceptos Técnicos**',
                  'a. Qué ámbito de aplicación tiene el SCTR · b. Cuáles son las limitantes de cobertura del SCTR.',
                ],
                ['**III. Ámbito Legal**', 'a. Base Legal · b. Reseña histórica rápida.'],
                [
                  '**IV. Prestaciones SCTR**',
                  'a. Prestaciones médicas y económicas · b. Aspectos técnicos en las prestaciones.',
                ],
              ],
              sourceRef: 'Syllabus pág. 2',
            },
          ],
        },
      ],
    },
  ],

  /* =========================================================================
   * MATRIZ MAESTRA (Plazos, Cifras, Normas y Entidades de Curso 5)
   * ======================================================================= */
  masterFacts: [
    {
      id: 'c5-fact-01',
      courseId: 'c5',
      category: 'plazo',
      dayType: 'otro',
      concept: 'Inicio obligatorio del derecho a Seguro de Vida Ley',
      value: 'Desde el día 1 de labores (vigente desde 11.02.2020)',
      triggerOrRule:
        'Aplica a todo trabajador del sector privado y entidades públicas bajo D. Leg. 728 (antes se exigía 4 años; facultativo a los 3 meses).',
      normAndSource: 'Art. 1 D. Leg. 688 · D.U. 044-2019 · D.S. 009-2020-TR · PPT Lám. 6',
      priority: 'high',
    },
    {
      id: 'c5-fact-02',
      courseId: 'c5',
      category: 'plazo',
      dayType: 'horario_inmediato',
      concept: 'Entrega de declaración jurada de beneficiarios por el empleador',
      value: '48 horas',
      triggerOrRule:
        'Contadas desde el fallecimiento del trabajador; el empleador entrega la DJ a la aseguradora bajo responsabilidad.',
      normAndSource: 'Art. 8 D. Leg. 688 · PPT Láms. 9 y 28',
      priority: 'high',
    },
    {
      id: 'c5-fact-03',
      courseId: 'c5',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Plazo para que el empleador cobre el capital asegurado (3.er orden)',
      value: '1 año',
      triggerOrRule:
        'Vencido 1 año desde el fallecimiento sin que ningún beneficiario del Art. 1 ejerza su derecho (aplica Art. 16).',
      normAndSource: 'Art. 3 D. Leg. 688 · PPT Láms. 7, 8 y 28',
      priority: 'high',
    },
    {
      id: 'c5-fact-04',
      courseId: 'c5',
      category: 'cobertura',
      dayType: 'cifra_uit',
      concept: 'Capital Vida Ley — Muerte natural',
      value: '16 remuneraciones',
      triggerOrRule: 'Calculadas sobre el promedio de lo percibido en el último trimestre previo al fallecimiento.',
      normAndSource: 'Art. 12 a) D. Leg. 688 · PPT Lám. 12',
      priority: 'high',
    },
    {
      id: 'c5-fact-05',
      courseId: 'c5',
      category: 'cobertura',
      dayType: 'cifra_uit',
      concept: 'Capital Vida Ley — Muerte por accidente',
      value: '32 remuneraciones',
      triggerOrRule: 'Sobre remuneraciones mensuales percibidas en la fecha previa al accidente.',
      normAndSource: 'Art. 12 b) D. Leg. 688 · PPT Lám. 12',
      priority: 'high',
    },
    {
      id: 'c5-fact-06',
      courseId: 'c5',
      category: 'cobertura',
      dayType: 'cifra_uit',
      concept: 'Capital Vida Ley — Invalidez total y permanente por accidente',
      value: '32 remuneraciones (pago directo al trabajador)',
      triggerOrRule:
        'Beneficio sustitutorio del capital por muerte (Art. 4); certificación por MINSA o Seguridad Social; supuestos del Art. 5.',
      normAndSource: 'Arts. 4, 5 y 12 c) D. Leg. 688 · PPT Láms. 11–12',
      priority: 'high',
    },
    {
      id: 'c5-fact-07',
      courseId: 'c5',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Cálculo de beneficio para trabajador con menos de 3 meses (muerte natural)',
      value: '< 3 meses → rem. percibida fecha previa',
      triggerOrRule:
        'Si fallece de muerte natural antes de cumplir 3 meses de vínculo, se usa la remuneración mensual percibida en la fecha previa al fallecimiento.',
      normAndSource: 'D.S. 009-2020-TR · PPT Lám. 22',
      priority: 'high',
    },
    {
      id: 'c5-fact-08',
      courseId: 'c5',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Cálculo de beneficio para trabajador con menos de 30 días (cualquier contingencia)',
      value: '< 30 días → rem. pactada en contrato',
      triggerOrRule:
        'Aplica a cualquier contingencia (natural, accidental o invalidez) y también a trabajadores a comisión o destajo.',
      normAndSource: 'D.S. 009-2020-TR · PPT Lám. 22',
      priority: 'high',
    },
    {
      id: 'c5-fact-09',
      courseId: 'c5',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Duración mínima continua para unión de hecho (beneficiario conviviente)',
      value: '2 años continuos (mínimo)',
      triggerOrRule:
        'Varón y mujer, voluntaria, libres de impedimento matrimonial, fines semejantes, probada, reconocida (judicial o notarialmente) e inscrita (SUNARP).',
      normAndSource: 'Art. 326 CC · Ley 30007 · R. 088-2011-SUNARP-SA · PPT Láms. 24–25, 43',
      priority: 'high',
    },
    {
      id: 'c5-fact-10',
      courseId: 'c5',
      category: 'plazo',
      dayType: 'habil',
      concept: 'Plazo otorgado por SUNAFIL 2026 a empresas notificadas',
      value: '30 días hábiles',
      triggerOrRule:
        '14,644 empresas notificadas en 2026 para acreditar su póliza de Vida Ley y su registro obligatorio (ROCSVL).',
      normAndSource: 'SUNAFIL 2026 · PPT Lám. 31',
      priority: 'high',
    },
    {
      id: 'c5-fact-11',
      courseId: 'c5',
      category: 'norma',
      dayType: 'otro',
      concept: 'Barrera burocrática ilegal sobre comisión del corredor en Vida Ley',
      value: 'Res. 0076-2023/SEL-INDECOPI',
      triggerOrRule:
        'Declara barrera burocrática ilegal el Art. 5 del D.S. 009-2020-TR: el MTPE no está facultado para prohibir la relación económica del corredor.',
      normAndSource: 'Res. 0076-2023/SEL-INDECOPI · PPT Lám. 15',
      priority: 'high',
    },
    {
      id: 'c5-fact-12',
      courseId: 'c5',
      category: 'norma',
      dayType: 'otro',
      concept: 'Creación del ROCSVL y eliminación del costeo regulado de primas',
      value: 'Ley 29549 (03-07-2010)',
      triggerOrRule:
        'Crea el Registro Obligatorio de Contratos (ROCSVL) y deroga los arts. 10 y 11 del D. Leg. 688; reglamentada por D.S. 003-2011-TR.',
      normAndSource: 'Ley 29549 · D.S. 003-2011-TR · PPT Láms. 14–15',
      priority: 'medium',
    },
    {
      id: 'c5-fact-13',
      courseId: 'c5',
      category: 'norma',
      dayType: 'otro',
      concept: 'Normativa técnica, actuarial y central de información SBS para Vida Ley',
      value: 'R. SBS 461-2006 · R. SBS 3299-2022 · Circular 673-2023',
      triggerOrRule:
        'Regulan normas técnicas (461-2006), aspectos actuariales (3299-2022) y central de información (Circular 673-2023).',
      normAndSource: 'SBS · PPT Lám. 15',
      priority: 'medium',
    },
    {
      id: 'c5-fact-14',
      courseId: 'c5',
      category: 'norma',
      dayType: 'otro',
      concept: 'Continuidad del Vida Ley tras cese laboral (régimen vigente)',
      value: 'Art. 18 D. Leg. 688 · Ley 31149 y D.S. 003-2025-TR',
      triggerOrRule:
        'Nuevo contrato individual anual renovable, prima no mayor a la que pagaba el empleador antes del cese y mismas condiciones.',
      normAndSource: 'Ley 31149 (31-03-2021) · D.S. 003-2025-TR · PPT Lám. 16',
      priority: 'high',
    },
    {
      id: 'c5-fact-15',
      courseId: 'c5',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Tope legal de remuneración asegurable en Vida Ley',
      value: 'Remuneración máxima asegurable SPP (SBS S-397)',
      triggerOrRule:
        'Consultar el valor vigente del trimestre en www.sbs.gob.pe (estadística S-397) antes de calcular la planilla o el siniestro.',
      normAndSource: 'Art. 9 D. Leg. 688 (Ley 31149) · PPT Láms. 19–20',
      priority: 'high',
    },
    {
      id: 'c5-fact-16',
      courseId: 'c5',
      category: 'norma',
      dayType: 'otro',
      concept: 'Pago a beneficiarios menores de edad en Vida Ley vs. otros seguros',
      value: 'Padre sobreviviente, tutor o apoderado (Art. 14)',
      triggerOrRule:
        'Circular SBS 582-2000 (depósito bancario Art. 451 CC y retiro con autorización judicial Art. 452 CC) excluye expresamente al Vida Ley.',
      normAndSource: 'Art. 14 D. Leg. 688 · Circular SBS 582-2000 · PPT Lám. 27',
      priority: 'high',
    },
    {
      id: 'c5-fact-17',
      courseId: 'c5',
      category: 'norma',
      dayType: 'otro',
      concept: 'Suspensión laboral y continuidad de la póliza Vida Ley',
      value: 'Cobertura continúa (excepto inciso j)',
      triggerOrRule:
        'Empleador sigue pagando primas sobre la última remuneración previa a la suspensión (constancia en planilla y boletas).',
      normAndSource: 'Art. 7 segundo párrafo D. Leg. 688 · PPT Lám. 13',
      priority: 'high',
    },
    {
      id: 'c5-fact-18',
      courseId: 'c5',
      category: 'norma',
      dayType: 'otro',
      concept: 'Responsabilidad solidaria en intermediación laboral y tercerización',
      value: 'Ley 27626 y Ley 29245',
      triggerOrRule:
        'Alcanza la contratación de la póliza, pago de primas y pago directo del beneficio ante incumplimiento.',
      normAndSource: 'SUNAFIL · Ley 27626 · Ley 29245 · PPT Lám. 29',
      priority: 'medium',
    },
    {
      id: 'c5-fact-19',
      courseId: 'c5',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Campaña SUNAFIL 2026 sobre Vida Ley',
      value: '2.5M trabajadores · 14,644 empresas · +S/ 2M en multas',
      triggerOrRule:
        'Información pedida en abril 2026; más de S/ 2 millones en multas entre enero y mayo 2026 (241 órdenes de inspección).',
      normAndSource: 'SUNAFIL / El Peruano 2026 · PPT Lám. 31',
      priority: 'medium',
    },
    {
      id: 'c5-fact-20',
      courseId: 'c5',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Multa máxima No MYPE Muy Grave (tabla referencial SUNAFIL)',
      value: 'S/ 260,023.50 (1,000 y más trab., UIT 2023 S/ 4,950)',
      triggerOrRule:
        'Tabla referencial de multas laborales por régimen (Micro, Pequeña, No MYPE); recalcular con UIT vigente.',
      normAndSource: 'SUNAFIL · D.S. 019-2006-TR · PPT Lám. 30',
      sourceNote: 'Montos de la lámina calculados con UIT S/ 4,950 (2023); recalcular con UIT 2026 (S/ 5,500).',
      priority: 'medium',
    },
    {
      id: 'c5-fact-21',
      courseId: 'c5',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Brecha de informalidad laboral sin protección Vida Ley (INEI)',
      value: '~7 de cada 10 trabajadores',
      triggerOrRule: 'El Vida Ley solo existe para trabajadores en planilla; los informales quedan fuera.',
      normAndSource: 'INEI · PPT Lám. 32',
      priority: 'medium',
    },
    {
      id: 'c5-fact-22',
      courseId: 'c5',
      category: 'norma',
      dayType: 'otro',
      concept: 'Proyecto de Ley 7389 (debates abiertos en el Congreso)',
      value: 'Inv. parcial perm. + oncológico + devolución 30% primas a 65 años',
      triggerOrRule:
        'Propuesta en debate; actualmente Vida Ley NO cubre invalidez por enfermedad ni alcanza a informales.',
      normAndSource: 'PPT Lám. 33',
      priority: 'medium',
    },
    {
      id: 'c5-fact-23',
      courseId: 'c5',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Caso Transportes Sur Andino — Liquidación por subdeclaración',
      value: 'Capital S/ 107,616 (Póliza S/ 89,600 + Empleador S/ 18,016)',
      triggerOrRule:
        'Rem. asegurable S/ 3,363 vs. S/ 2,800 declarados (32× por accidente); 4 beneficiarios cobran S/ 26,904.00 c/u.',
      normAndSource: 'Caso Luis · PPT Láms. 38–39',
      priority: 'high',
    },
  ],

  /* =========================================================================
   * 5 TABLAS COMPARATIVAS Y CONCEPTOS CONFUNDIBLES
   * ======================================================================= */
  comparisons: [
    {
      id: 'c5-cmp-01',
      courseId: 'c5',
      title: 'Seguro de Vida Ley: Régimen Anterior vs. Régimen Vigente (desde 11.02.2020)',
      headers: ['Criterio', 'Antes (D. Leg. 688 original)', 'Ahora (D.U. 044-2019 / D.S. 009-2020-TR)'],
      rows: [
        {
          criterion: 'Nacimiento del derecho',
          values: ['Al cumplir **4 años de trabajo** al servicio del mismo empleador.', 'A partir del **inicio de la relación laboral (día 1)** (vigente desde 11.02.2020).'],
          highlightDiff: true,
        },
        {
          criterion: 'Contratación anticipada',
          values: ['Facultativa para el empleador a partir de los **3 meses** de servicios.', 'Ya no es facultativa: es **obligatoria desde el primer día**.'],
          highlightDiff: true,
        },
        {
          criterion: 'Trabajadores cubiertos',
          values: ['Trabajadores con 4+ años de servicios.', 'Sector privado (cualquier régimen y modalidad contractual) y sector público sujeto al **D. Leg. 728**.'],
        },
        {
          criterion: 'Cálculo con < 3 meses / < 30 días',
          values: ['No requería regla para recién ingresados obligatorios.', '**< 3 meses** (natural): rem. fecha previa · **< 30 días** (cualquier contingencia): rem. pactada en contrato.'],
          highlightDiff: true,
        },
      ],
      takeaway:
        'Desde el 11.02.2020 desaparece la espera de 4 años: todo trabajador en planilla (privado o público D. Leg. 728) tiene Vida Ley desde el día 1.',
      sourceRef: 'PPT Láms. 6 y 22',
    },
    {
      id: 'c5-cmp-02',
      courseId: 'c5',
      title: 'Coberturas y Capitales del Art. 12 del D. Leg. 688',
      headers: ['Criterio', 'Muerte Natural (Art. 12 a)', 'Muerte por Accidente (Art. 12 b)', 'Invalidez Total y Perm. por Accidente (Art. 12 c)'],
      rows: [
        {
          criterion: 'Capital asegurado',
          values: ['**16 remuneraciones**', '**32 remuneraciones**', '**32 remuneraciones**'],
          highlightDiff: true,
        },
        {
          criterion: 'Base de cálculo',
          values: [
            'Promedio de lo percibido en el **último trimestre previo** al fallecimiento.',
            'Remuneraciones mensuales **percibidas en la fecha previa** al accidente.',
            'Remuneración asegurable aplicable al accidente (Art. 12).',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Quién cobra',
          values: [
            'Beneficiarios legales según orden (Arts. 1 y 3).',
            'Beneficiarios legales según orden (Arts. 1 y 3).',
            '**Directamente el trabajador** (o cónyuge, curador o apoderado especial por impedimento).',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Requisito probatorio clave',
          values: ['Acta de defunción, DNI, boletas.', 'Además: **informe policial y necropsia**.', 'Certificación por **MINSA o Seguridad Social** (supuestos Art. 5).'],
        },
      ],
      takeaway:
        '16 rem. en muerte natural (promedio último trimestre) vs. 32 rem. en muerte accidental o invalidez total y permanente por accidente (invalidez por enfermedad NO está cubierta).',
      sourceRef: 'PPT Láms. 11–12, 28 y 33',
    },
    {
      id: 'c5-cmp-03',
      courseId: 'c5',
      title: 'Remuneración Asegurable (Art. 9 D. Leg. 688): Qué Entra vs. Qué NO Entra',
      headers: ['Criterio', 'SÍ entra a Remuneración Asegurable', 'NO entra (Excluido / No remunerativo)'],
      rows: [
        {
          criterion: 'Regla general',
          values: [
            'Conceptos computables de libre disposición en planillas y boletas, percibidos **habitualmente**, hasta tope SPP (SBS S-397).',
            'Conceptos que **no se abonan mensualmente** (Art. 9) y conceptos **no remunerativos** (Arts. 19 y 20 TUO D. Leg. 650).',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Ejemplos del Caso Luis (Láms. 34 y 38)',
          values: [
            '**Remuneración básica** (S/ 2,800), **Asignación familiar** (S/ 113) y **Horas extras habituales** pagadas todos los meses (S/ 450).',
            '**Movilidad supeditada a la asistencia** (S/ 200), **Bono extraordinario por campaña única vez** (S/ 1,000) y **Gratificación de julio** (S/ 2,913).',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Otros conceptos legales',
          values: ['Comisiones y destajo (promedio de los últimos meses).', 'Participaciones en utilidades, compensación vacacional adicional, condiciones de trabajo.'],
        },
      ],
      takeaway:
        'Aplica los 4 filtros en orden: Computables → Habitualidad → Tope SPP (S-397) → Retirar no mensuales y conceptos de Arts. 19–20 D. Leg. 650.',
      sourceRef: 'PPT Láms. 19–21, 34 y 38',
    },
    {
      id: 'c5-cmp-04',
      courseId: 'c5',
      title: 'Pago a Beneficiarios Menores de Edad: Vida Ley vs. Otros Seguros de Vida',
      headers: ['Dimensión', 'Seguro de Vida Ley (D. Leg. 688, Art. 14)', 'Otros Seguros de Vida (Circular SBS 582-2000)'],
      rows: [
        {
          criterion: 'A quién se entrega el dinero',
          values: [
            'Al **padre sobreviviente, tutor o apoderado** del menor.',
            'Mediante **depósito en institución de crédito a nombre del menor** (Art. 451 CC).',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Administración y retiro',
          values: [
            'Quien la recibe la administra conforme a las normas del Código Civil.',
            'El dinero depositado **no puede ser retirado sino con autorización judicial** (Art. 452 CC).',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Aplicación de Circular SBS 582-2000',
          values: ['**Excluido expresamente** por la propia Circular.', 'Aplica plenamente.'],
          highlightDiff: true,
        },
      ],
      takeaway:
        'Trampa clásica de liquidación: en Vida Ley NO aplica la Circular SBS 582-2000; rige el Art. 14 (ej. Lucía cobra vía Carmen y Mateo vía Julia).',
      sourceRef: 'PPT Láms. 10, 27 y 39',
    },
    {
      id: 'c5-cmp-05',
      courseId: 'c5',
      title: 'Cónyuge vs. Conviviente vs. Concubina sin Reconocimiento (Art. 1 D. Leg. 688 y Art. 326 CC)',
      headers: ['Situación', '¿Es beneficiario de 1.er orden?', 'Sustento jurídico'],
      rows: [
        {
          criterion: 'Cónyuge con matrimonio vigente (incluso separado de hecho)',
          values: ['**Sí cobra** (concurre en partes iguales con descendientes).', 'El vínculo matrimonial subsiste mientras no exista divorcio (PPT Lám. 24; caso Carmen).'],
          highlightDiff: true,
        },
        {
          criterion: 'Concubina cuando el trabajador sigue casado',
          values: ['**No cobra** (aunque conviviera muchos años).', 'No puede existir unión de hecho si uno de sus integrantes tiene impedimento matrimonial (Art. 326 CC; caso Julia).'],
          highlightDiff: true,
        },
        {
          criterion: 'Conviviente en unión de hecho probada, reconocida e inscrita (sin matrimonio previo)',
          values: ['**Sí cobra** en 1.er orden.', 'Cumple los 4 requisitos del Art. 326 CC (voluntaria, sin impedimento, fines semejantes, ≥2 años) + Ley 30007 + R. 088-2011-SUNARP-SA.'],
          highlightDiff: true,
        },
        {
          criterion: 'Pareja de concubinato sin reconocimiento ni inscripción (aunque ambos sean solteros)',
          values: ['**No hay conviviente beneficiario**.', 'Falta unión de hecho probada y reconocida judicial o notarialmente e inscrita (PPT Lám. 24).'],
        },
      ],
      takeaway:
        'Si existe matrimonio vigente sin divorcio, cobra el cónyuge y nunca la concubina; si solo hay concubinato, exige unión de hecho probada, reconocida e inscrita.',
      sourceRef: 'PPT Láms. 24–25, 35, 39 y 43',
    },
  ],

  /* =========================================================================
   * 10 CASOS TRAMPA (EXAMEN)
   * ======================================================================= */
  trapCases: [
    {
      id: 'c5-trap-01',
      courseId: 'c5',
      number: 1,
      title: 'Trabajador nuevo con 15 días en planilla fallece de muerte natural',
      situation:
        'Un trabajador del sector privado ingresa a planilla con sueldo pactado de S/ 3,000 y fallece por infarto (muerte natural) a los 15 días de iniciado su contrato. El empleador sostiene que no tenía Vida Ley porque no cumplió 3 meses ni existe promedio del último trimestre.',
      commonError:
        'Creer que el seguro aplica recién a los 3 meses o 4 años, o que no puede calcularse muerte natural sin 3 boletas previas.',
      correctAnswer:
        'El trabajador tiene Vida Ley **desde el primer día de labores** (D.U. 044-2019 y D.S. 009-2020-TR, vigente desde 11.02.2020). Al tener **menos de 30 días**, el D.S. 009-2020-TR ordena calcular cualquier contingencia con la **remuneración mensual pactada en el contrato de trabajo** (`16 × S/ 3,000 = S/ 48,000`). Si el empleador no contrató póliza, paga directamente (Art. 7).',
      sourceRef: 'PPT Láms. 6, 9, 12 y 22',
      tags: ['Plazos', 'Normativa', 'Cifras/UIT'],
    },
    {
      id: 'c5-trap-02',
      courseId: 'c5',
      number: 2,
      title: 'Baja en póliza por descanso médico prolongado o licencia',
      situation:
        'Un colaborador entra en descanso médico prolongado por enfermedad comprobada (suspensión de la relación laboral). Recursos Humanos lo retira de la trama mensual de Vida Ley para ahorrar prima mientras no trabaja.',
      commonError:
        'Pensar que al estar suspendido el contrato sin prestación efectiva de labores, cesa la obligación de pagar la prima del Vida Ley.',
      correctAnswer:
        'Según el **Art. 7, segundo párrafo del D. Leg. 688**, en los casos de suspensión laboral de la Ley de Fomento del Empleo (**excepto el inciso j**), el empleador está obligado a **continuar pagando las primas** (sobre la última remuneración previa a la suspensión, con constancia en planilla y boletas) y la aseguradora debe **continuar la cobertura**.',
      sourceRef: 'PPT Lám. 13',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-trap-03',
      courseId: 'c5',
      number: 3,
      title: 'Cónyuge separada de hecho hace 10 años vs. conviviente actual',
      situation:
        'Luis se separó de hecho de su esposa Carmen en 2015 pero nunca se divorciaron. Desde 2016 convivía con Julia y tuvieron un hijo. Al morir Luis en 2026, Julia reclama la parte de conviviente alegando 10 años de convivencia continua.',
      commonError:
        'Asignar el beneficio a Julia por superar los 2 años de convivencia o repartir el porcentaje de pareja mitad a Carmen y mitad a Julia.',
      correctAnswer:
        'Cobra **Carmen** (el vínculo matrimonial subsiste mientras no haya divorcio, aunque estén separados de hecho). **Julia no es beneficiaria** porque el **Art. 326 CC** exige estar **libres de impedimento matrimonial**: no puede existir unión de hecho si uno de sus integrantes sigue casado. El hijo de Julia sí cobra como descendiente de 1.er orden.',
      sourceRef: 'PPT Láms. 24–26, 35 y 39',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-trap-04',
      courseId: 'c5',
      number: 4,
      title: 'Hijo omitido en la declaración jurada reclama a la aseguradora tras el pago',
      situation:
        'La declaración jurada de 2014 nombraba a Carmen, Pedro y Lucía; Mateo nació en 2018 y nunca fue añadido. La aseguradora pagó S/ 89,600 en partes iguales a los tres declarados. Luego aparece Julia reclamando a la aseguradora que le pague de nuevo a Mateo.',
      commonError:
        'Exigir a la aseguradora pagar nuevamente a Mateo por haber liquidado sin verificar RENIEC o anular el pago hecho.',
      correctAnswer:
        'Por el **Art. 14 D. Leg. 688**, la aseguradora paga **sin más trámite y sin responsabilidad** a quienes figuran en la declaración jurada (o testamento por escritura pública posterior). Por el **Art. 15**, Mateo sí tiene derecho (`1/4`), pero debe reclamar su alícuota (`S/ 22,400` de la póliza) a **Carmen, Pedro y Lucía**, quienes son **solidariamente responsables** (`−S/ 7,466.67` c/u).',
      sourceRef: 'PPT Láms. 10, 28, 36 y 39',
      tags: ['Normativa', 'Cifras/UIT'],
    },
    {
      id: 'c5-trap-05',
      courseId: 'c5',
      number: 5,
      title: 'Madre anciana dependiente económicamente reclama junto con los hijos',
      situation:
        'Elena (76 años), madre del trabajador fallecido, vivía exclusivamente de la pensión económica que le daba su hijo. Al morir éste dejando esposa e hijos, Elena solicita entrar en el reparto del Vida Ley acreditando dependencia económica.',
      commonError:
        'Incluir a la madre en el reparto por demostrar dependencia económica o asignarle una fracción del 2.º orden junto con el 1.er orden.',
      correctAnswer:
        'Elena **no cobra**. El Art. 1 D. Leg. 688 fija **prelación estricta**: basta que exista **un solo beneficiario del 1.er orden** (cónyuge/conviviente o descendientes) para **desplazar completamente al 2.º orden** (ascendientes y hermanos menores de 18 años), sin importar la dependencia económica.',
      sourceRef: 'PPT Láms. 7–8, 35 y 39',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-trap-06',
      courseId: 'c5',
      number: 6,
      title: 'Aseguradora retiene pago de menor exigiendo cuenta judicial (Circular SBS 582-2000)',
      situation:
        'En la liquidación de un Vida Ley con dos hijos menores (Lucía de 16 años y Mateo de 8 años), el área de siniestros invoca la Circular SBS 582-2000 y los arts. 451 y 452 CC para exigir depósito en cuenta intangible a nombre de los menores retirable solo con autorización judicial.',
      commonError:
        'Aplicar la regla general de seguros de vida (Circular SBS 582-2000) a la póliza de Vida Ley.',
      correctAnswer:
        'Incorrecto: la propia **Circular SBS 582-2000 excluye expresamente al Seguro de Vida Ley**. En Vida Ley rige el **Art. 14 del D. Leg. 688**: la parte del menor se entrega directamente al **padre sobreviviente, tutor o apoderado** (Lucía vía Carmen; Mateo vía Julia), quien la administra conforme al Código Civil.',
      sourceRef: 'PPT Láms. 10, 27 y 39',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-trap-07',
      courseId: 'c5',
      number: 7,
      title: 'Subdeclaración de planilla: solo se declaró el sueldo básico',
      situation:
        'Transportes Sur Andino declaró en la póliza únicamente el básico de Luis (S/ 2,800), omitiendo su asignación familiar (S/ 113) y horas extras habituales (S/ 450) que percibía todos los meses (total asegurable real: S/ 3,363). Luis muere en accidente.',
      commonError:
        'Sostener que la aseguradora debe asumir los S/ 107,616 completos y luego cobrar prima retroactiva, o que los beneficiarios solo cobran S/ 89,600.',
      correctAnswer:
        'La póliza cubre hasta lo declarado (`32 × 2,800 = S/ 89,600`), pero el capital legal es `32 × 3,363 = S/ 107,616`. Por el **Art. 7 D. Leg. 688**, **el empleador paga directamente la diferencia por subdeclaración (`S/ 18,016` → `S/ 4,504` a cada uno de los 4 beneficiarios)**.',
      sourceRef: 'PPT Láms. 9, 36, 38 y 39',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c5-trap-08',
      courseId: 'c5',
      number: 8,
      title: 'Inclusión de gratificación, bono único y movilidad supeditada en la base asegurable',
      situation:
        'Al calcular la remuneración asegurable de un trabajador fallecido, el área contable suma el básico, la gratificación de julio, un bono extraordinario por campaña pagado una sola vez y S/ 200 de movilidad supeditada a la asistencia.',
      commonError:
        'Incluir todo lo que aparece en la boleta de pago sin depurar periodicidad ni naturaleza remunerativa.',
      correctAnswer:
        'Están **excluidos**: la **gratificación** (Art. 9 D. Leg. 688: no mensual), el **bono extraordinario por única vez** (no habitual / Art. 19 D. Leg. 650) y la **movilidad supeditada a la asistencia** (no remunerativa, Arts. 19–20 TUO D. Leg. 650). Solo entran conceptos computables, de libre disposición y habituales, hasta el tope SPP (SBS S-397).',
      sourceRef: 'PPT Láms. 19–21, 34 y 38',
      tags: ['Normativa', 'Cifras/UIT'],
    },
    {
      id: 'c5-trap-09',
      courseId: 'c5',
      number: 9,
      title: 'Empleador niega intervención/comisión del corredor citando el D.S. 009-2020-TR',
      situation:
        'Un empleador se niega a designar corredor en su póliza Vida Ley argumentando que el Art. 5 del D.S. 009-2020-TR impide que el bróker cobre comisión por este seguro obligatorio.',
      commonError:
        'Asumir que el Art. 5 del D.S. 009-2020-TR sigue impidiendo la relación económica del corredor de seguros.',
      correctAnswer:
        'La **Res. 0076-2023/SEL-INDECOPI** declaró **barrera burocrática ilegal** el Art. 5 del D.S. 009-2020-TR, estableciendo que el **MTPE no está facultado** para prohibir la relación económica del corredor. El bróker **sí puede intermediar y cobrar**.',
      sourceRef: 'PPT Lám. 15',
      tags: ['Normativa'],
    },
    {
      id: 'c5-trap-10',
      courseId: 'c5',
      number: 10,
      title: 'Solicitud de 32 remuneraciones por invalidez total y permanente derivada de enfermedad',
      situation:
        'Un trabajador formal es diagnosticado con una enfermedad oncológica terminal que le produce incapacidad total y permanente para trabajar y solicita cobrar las 32 remuneraciones de Vida Ley en vida.',
      commonError:
        'Creer que toda invalidez total y permanente (sea por accidente o enfermedad) activa el pago de las 32 remuneraciones del Vida Ley.',
      correctAnswer:
        'No aplica: los **Arts. 4, 5 y 12 c)** cubren únicamente la **invalidez total y permanente por ACCIDENTE** (certificada por MINSA o Seguridad Social). Como señala la **Lám. 33**, la **invalidez por enfermedad no se cubre** actualmente (el diagnóstico oncológico e invalidez parcial son parte del **Proyecto de Ley 7389** en debate).',
      sourceRef: 'PPT Láms. 11–12 y 33',
      tags: ['Conceptos', 'Normativa'],
    },
  ],

  /* =========================================================================
   * 20 FLASHCARDS (SRS)
   * ======================================================================= */
  flashcards: [
    {
      id: 'c5-fc-01',
      courseId: 'c5',
      number: 1,
      question: '¿Cuál es la naturaleza jurídica del Seguro de Vida Ley y qué norma lo creó?',
      answer:
        'Es un **beneficio social obligatorio** creado por el **D. Leg. 688 (05-11-1991 — Ley de Consolidación de Beneficios Sociales)**. Se instrumenta con una póliza de grupo o colectiva pagada por el empleador; si no hay póliza, paga el empleador directamente (Art. 7).',
      sourceRef: 'PPT Láms. 3 y 14',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-fc-02',
      courseId: 'c5',
      number: 2,
      question: '¿Desde cuándo y a quiénes corresponde el derecho obligatorio al Seguro de Vida Ley hoy?',
      answer:
        'A partir del **inicio de la relación laboral (día 1)**, vigente desde el **11.02.2020** (D.U. 044-2019 y D.S. 009-2020-TR). Cubre a trabajadores del sector privado (cualquier régimen y modalidad contractual) y del sector público sujetos al **D. Leg. 728**.',
      sourceRef: 'PPT Lám. 6',
      tags: ['Normativa', 'Plazos'],
    },
    {
      id: 'c5-fc-03',
      courseId: 'c5',
      number: 3,
      question: '¿Cómo funcionaba el requisito de antigüedad en Vida Ley ANTES del 11.02.2020?',
      answer:
        'Era obligatorio al cumplir **4 años de trabajo** al servicio del mismo empleador, aunque el empleador estaba facultado a tomarlo voluntariamente a partir de los **3 meses** de servicios.',
      sourceRef: 'PPT Lám. 6',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c5-fc-04',
      courseId: 'c5',
      number: 4,
      question: '¿Cuáles son los 3 órdenes de beneficiarios del Vida Ley y qué significan prelación y concurrencia?',
      answer:
        '**1.º** Cónyuge o conviviente (Art. 326 CC) y descendientes. **2.º** Solo a falta del 1.º: ascendientes y hermanos menores de 18 años. **3.º** El empleador tras **1 año** sin reclamos (Art. 3). **Prelación:** un orden excluye al siguiente. **Concurrencia:** dentro del mismo orden, todos cobran en **partes iguales**.',
      sourceRef: 'PPT Láms. 7–8',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-fc-05',
      courseId: 'c5',
      number: 5,
      question: '¿Qué formalidad exige el Art. 6 del D. Leg. 688 para la declaración jurada de beneficiarios y qué norma aprobó el formato referencial?',
      answer:
        'Debe entregarse al empleador con **firma legalizada notarialmente** (o por el **juez de paz** a falta de notario), respetando el orden del Art. 1 e indicando el domicilio de cada beneficiario, y comunicar modificaciones. El formato referencial fue aprobado por **R.D.G. 040-2020-MTPE** (21-02-2020).',
      sourceRef: 'PPT Láms. 9 y 14',
      tags: ['Normativa'],
    },
    {
      id: 'c5-fc-06',
      courseId: 'c5',
      number: 6,
      question: '¿Qué plazo tiene el empleador para entregar la declaración jurada a la aseguradora tras el fallecimiento?',
      answer: '**Dentro de las 48 horas** del fallecimiento, bajo responsabilidad (Art. 8 D. Leg. 688).',
      sourceRef: 'PPT Láms. 9 y 28',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c5-fc-07',
      courseId: 'c5',
      number: 7,
      question: '¿Qué ocurre si la aseguradora paga según la declaración jurada y después aparece un beneficiario omitido?',
      answer:
        'La aseguradora paga **sin más trámite y sin responsabilidad** (Art. 14). Los beneficiarios que cobraron son **responsables solidariamente entre sí** por el pago de la alícuota que corresponde al beneficiario omitido (Art. 15).',
      sourceRef: 'PPT Láms. 10 y 28',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-fc-08',
      courseId: 'c5',
      number: 8,
      question: '¿Qué valor tiene un testamento por escritura pública posterior a la declaración jurada en Vida Ley?',
      answer:
        'La aseguradora paga conforme al **testamento por escritura pública si es posterior** a la declaración jurada, pero **solo cobran los beneficiarios legales del Art. 1** (Art. 14 D. Leg. 688).',
      sourceRef: 'PPT Lám. 10',
      tags: ['Normativa'],
    },
    {
      id: 'c5-fc-09',
      courseId: 'c5',
      number: 9,
      question: '¿Qué entidad certifica la invalidez total y permanente por accidente y cuáles son los supuestos del Art. 5?',
      answer:
        'Certifica el **Ministerio de Salud (MINSA)** o la **Seguridad Social** (Art. 4). Supuestos Art. 5: (1) alienación mental absoluta e incurable, (2) descerebramiento que impida trabajar el resto de la vida, (3) fractura incurable de columna vertebral que determine ITP, (4) pérdida total de visión de ambos ojos, ambas manos, ambos pies o una mano y un pie, (5) otros por D.S.',
      sourceRef: 'PPT Lám. 11',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-fc-10',
      courseId: 'c5',
      number: 10,
      question: '¿Cuáles son los montos y bases de cálculo de las 3 coberturas del Art. 12 del D. Leg. 688?',
      answer:
        '**Muerte natural:** **16 remuneraciones** (promedio último trimestre previo). **Muerte por accidente:** **32 remuneraciones** (percibidas en la fecha previa al accidente). **Invalidez total y permanente por accidente:** **32 remuneraciones** (abono directo al trabajador).',
      sourceRef: 'PPT Lám. 12',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c5-fc-11',
      courseId: 'c5',
      number: 11,
      question: '¿Qué pasa con el Seguro de Vida Ley cuando se suspende la relación laboral (descanso médico, licencia, maternidad)?',
      answer:
        'En todos los casos de suspensión de la Ley de Fomento del Empleo **excepto el inciso j)**, el empleador debe **seguir pagando primas** (sobre la última remuneración previa a la suspensión, constando en planilla y boletas) y la aseguradora **mantiene la cobertura** (Art. 7, segundo párrafo).',
      sourceRef: 'PPT Lám. 13',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-fc-12',
      courseId: 'c5',
      number: 12,
      question: '¿Qué cambió la Ley 29549 (03-07-2010) respecto al registro y a las primas de Vida Ley?',
      answer:
        'Creó el **ROCSVL** (Registro Obligatorio de Contratos) y **eliminó el costeo regulado de primas** al derogar los **arts. 10 y 11** del D. Leg. 688. Su reglamento es el **D.S. 003-2011-TR**.',
      sourceRef: 'PPT Láms. 14–15',
      tags: ['Normativa'],
    },
    {
      id: 'c5-fc-13',
      courseId: 'c5',
      number: 13,
      question: '¿Qué resolvió INDECOPI sobre la remuneración/comisión del corredor de seguros en Vida Ley?',
      answer:
        'La **Res. 0076-2023/SEL-INDECOPI** declaró **barrera burocrática ilegal** el **Art. 5 del D.S. 009-2020-TR**, determinando que el MTPE no está facultado para prohibir la relación económica del corredor.',
      sourceRef: 'PPT Lám. 15',
      tags: ['Normativa'],
    },
    {
      id: 'c5-fc-14',
      courseId: 'c5',
      number: 14,
      question: '¿Cuáles son las 3 reglas vigentes de continuidad tras el cese laboral (Art. 18, Ley 31149 y D.S. 003-2025-TR)?',
      answer:
        '(1) **Nuevo contrato individual** de vigencia y pago anual renovable; (2) **Prima con tope**: no mayor a la que pagaba el empleador antes del cese; (3) **Mismas condiciones** que tenía mientras laboraba.',
      sourceRef: 'PPT Lám. 16',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-fc-15',
      courseId: 'c5',
      number: 15,
      question: '¿Cuáles son los 4 filtros para determinar la remuneración asegurable (Art. 9 D. Leg. 688 / Ley 31149)?',
      answer:
        '(1) **Computables** (libre disposición, planillas y boletas); (2) **Habitualidad** (percibidas habitualmente aunque varíe el monto); (3) **Tope de ley** (remuneración máxima asegurable SPP — SBS estadística **S-397**); (4) **Excluidas** (retirar gratificaciones, participaciones, compensación vacacional adicional, no mensuales y arts. 19–20 TUO D. Leg. 650).',
      sourceRef: 'PPT Láms. 19–21',
      tags: ['Conceptos', 'Cifras/UIT'],
    },
    {
      id: 'c5-fc-16',
      courseId: 'c5',
      number: 16,
      question: '¿Cómo se calcula el beneficio Vida Ley para trabajadores con menos de 3 meses o menos de 30 días de contrato?',
      answer:
        '**< 3 meses (muerte natural):** remuneración mensual percibida en la fecha previa al fallecimiento. **< 30 días (cualquier contingencia):** remuneración mensual **pactada en el contrato de trabajo**. Aplica también a comisión o destajo (D.S. 009-2020-TR).',
      sourceRef: 'PPT Lám. 22',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c5-fc-17',
      courseId: 'c5',
      number: 17,
      question: '¿Cuáles son los 4 requisitos del Art. 326 del Código Civil para que exista unión de hecho?',
      answer:
        '(1) **Voluntaria** (varón y mujer); (2) **Sin impedimento matrimonial**; (3) **Fines semejantes** a los del matrimonio; (4) **Dos años** de duración continua como mínimo. Debe ser probada, reconocida (judicial o notarialmente) e inscrita (R. 088-2011-SUNARP-SA; Ley 30007).',
      sourceRef: 'PPT Láms. 24–25 y 43',
      tags: ['Normativa', 'Plazos'],
    },
    {
      id: 'c5-fc-18',
      courseId: 'c5',
      number: 18,
      question: '¿Cómo se paga la parte de un menor en Vida Ley frente a otros seguros de vida?',
      answer:
        'En **Vida Ley (Art. 14)** se entrega al **padre sobreviviente, tutor o apoderado** (administra según CC). En otros seguros de vida aplica la **Circular SBS 582-2000** (depósito bancario a nombre del menor Art. 451 CC; retiro solo con autorización judicial Art. 452 CC), la cual **excluye expresamente al Vida Ley**.',
      sourceRef: 'PPT Lám. 27',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-fc-19',
      courseId: 'c5',
      number: 19,
      question: '¿Qué cifras clave reportó la fiscalización de SUNAFIL sobre Vida Ley en 2026 y qué responsabilidad tienen intermediación y tercerización?',
      answer:
        'SUNAFIL 2026: **2.5 millones** de trabajadores revisados (abril), **14,644** empresas notificadas (plazo **30 días hábiles**) y **+S/ 2 millones** en multas (ene–may, **241 órdenes**). La responsabilidad solidaria de **Ley 27626** (intermediación) y **Ley 29245** (tercerización) alcanza póliza, primas y pago directo.',
      sourceRef: 'PPT Láms. 29 y 31',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c5-fc-20',
      courseId: 'c5',
      number: 20,
      question: 'Según el Syllabus del curso, ¿qué garantiza el SCTR y por qué no debe confundirse con ONP o AFP?',
      answer:
        'El SCTR garantiza **atención médica** (SCTR Salud) y **beneficios pensionarios** (SCTR Pensión) derivados de **accidente de trabajo o enfermedad profesional**. No debe confundirse con ONP o AFP, que otorgan pensiones de invalidez y sobrevivencia bajo su propio ámbito normativo.',
      sourceRef: 'Syllabus pág. 1',
      tags: ['Conceptos'],
    },
  ],

  /* =========================================================================
   * 20 PREGUNTAS DE OPCIÓN MÚLTIPLE (SIMULADOR SBS)
   * ======================================================================= */
  mcqQuestions: [
    {
      id: 'c5-q-01',
      courseId: 'c5',
      moduleId: 'c5-m1',
      stem: 'Según la reforma vigente desde el 11.02.2020 (D.U. 044-2019 y D.S. 009-2020-TR), ¿desde qué momento tiene derecho al Seguro de Vida Ley un trabajador del sector privado o de entidad pública sujeta al D. Leg. 728?',
      options: [
        { key: 'A', text: 'Al cumplir 4 años ininterrumpidos de servicios para el mismo empleador.' },
        { key: 'B', text: 'A partir del inicio de la relación laboral (desde el primer día).' },
        { key: 'C', text: 'Al superar el período de prueba de 3 meses en planilla.' },
        { key: 'D', text: 'Únicamente cuando el trabajador realiza actividades de alto riesgo.' },
      ],
      correctKey: 'B',
      explanation:
        'El D.U. 044-2019 y el D.S. 009-2020-TR modificaron el Art. 1 del D. Leg. 688: desde el 11.02.2020 el derecho nace a partir del inicio de la relación laboral para el sector privado (cualquier régimen/modalidad) y sector público bajo D. Leg. 728.',
      distractorNotes: {
        A: 'Corresponde al régimen derogado anterior al 11.02.2020.',
        B: 'Correcta: derecho obligatorio desde el día 1 de labores (PPT Lám. 6).',
        C: 'Antes de la reforma, los 3 meses eran una facultad opcional del empleador, no la regla vigente.',
        D: 'Las actividades de alto riesgo son el criterio del SCTR, no del Vida Ley.',
      },
      sourceRef: 'PPT Lám. 6 · Art. 1 D. Leg. 688',
      tags: ['Normativa', 'Plazos'],
    },
    {
      id: 'c5-q-02',
      courseId: 'c5',
      moduleId: 'c5-m1',
      stem: 'Un trabajador fallece dejando esposa, dos hijos y su madre de 76 años que dependía económicamente de él. Según los Arts. 1 y 3 del D. Leg. 688, ¿quiénes cobran el capital de Vida Ley?',
      options: [
        { key: 'A', text: 'La esposa, los dos hijos y la madre en partes iguales (1/4 cada uno) por la dependencia económica.' },
        { key: 'B', text: 'Únicamente la esposa y los dos hijos en partes iguales (1/3 cada uno); el 1.er orden desplaza a la madre.' },
        { key: 'C', text: '50% para la esposa y 50% dividido entre los hijos y la madre.' },
        { key: 'D', text: 'Solo los beneficiarios designados libremente por el trabajador sin orden legal.' },
      ],
      correctKey: 'B',
      explanation:
        'En Vida Ley rige prelación estricta: basta un integrante del 1.er orden (cónyuge o conviviente Art. 326 CC y descendientes) para desplazar al 2.º orden (ascendientes y hermanos menores de 18 años). Dentro del mismo orden hay concurrencia en partes iguales.',
      distractorNotes: {
        A: 'La dependencia económica no eleva a los ascendientes al 1.er orden.',
        B: 'Correcta: prelación excluye al 2.º orden y concurrencia reparte 1/3 c/u (PPT Láms. 7–8, 26).',
        C: 'No existe reparto 50%/50% en el Art. 1; todos los del 1.er orden concurren por partes iguales.',
        D: 'Los beneficiarios los fija imperativamente la ley, no la voluntad libre del trabajador.',
      },
      sourceRef: 'PPT Láms. 7–8 y 39',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-q-03',
      courseId: 'c5',
      moduleId: 'c5-m1',
      stem: '¿En qué plazo máximo debe el empleador entregar la declaración jurada de beneficiarios a la aseguradora tras el fallecimiento del trabajador (Art. 8 D. Leg. 688)?',
      options: [
        { key: 'A', text: 'Dentro de las 48 horas del fallecimiento, bajo responsabilidad.' },
        { key: 'B', text: 'Dentro de los 5 días hábiles siguientes al fallecimiento.' },
        { key: 'C', text: 'Dentro de los 15 días calendario posteriores al deceso.' },
        { key: 'D', text: 'Dentro de los 30 días hábiles contados desde el aviso familiar.' },
      ],
      correctKey: 'A',
      explanation:
        'El Art. 8 del D. Leg. 688 obliga al empleador a entregar la declaración jurada a la aseguradora, bajo responsabilidad, dentro de las 48 horas del fallecimiento.',
      distractorNotes: {
        A: 'Correcta: plazo perentorio de 48 horas (PPT Láms. 9 y 28).',
        B: '5 días es precisamente el retraso infractor cometido por Transportes Sur Andino en el Caso Luis (Lám. 36).',
        C: '15 días calendario no corresponde al Art. 8.',
        D: '30 días hábiles es el plazo de requerimiento SUNAFIL 2026 (Lám. 31), no del Art. 8.',
      },
      sourceRef: 'PPT Láms. 9, 28 y 36',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c5-q-04',
      courseId: 'c5',
      moduleId: 'c5-m1',
      stem: '¿Cuándo tiene derecho el empleador a cobrar el capital asegurado de la póliza de Vida Ley (Art. 3 D. Leg. 688)?',
      options: [
        { key: 'A', text: 'Cuando el trabajador renuncia antes de cumplir 4 años en la empresa.' },
        { key: 'B', text: 'Cuando el trabajador muere y, vencido 1 año de la contingencia, ningún beneficiario del Art. 1 ejerció su derecho.' },
        { key: 'C', text: 'Cuando el trabajador no entregó declaración jurada legalizada notarialmente.' },
        { key: 'D', text: 'Nunca; el capital pasa automáticamente al Tesoro Público a los 6 meses.' },
      ],
      correctKey: 'B',
      explanation:
        'El Art. 3 establece al empleador como 3.er orden residual si, vencido el plazo de 1 año del fallecimiento, ninguno de los beneficiarios del Art. 1 ejerció su derecho (con aplicación del Art. 16).',
      distractorNotes: {
        A: 'La renuncia activa el derecho de continuidad del extrabajador (Art. 18), no un cobro del empleador.',
        B: 'Correcta: 3.er orden tras 1 año sin ejercicio de derecho por beneficiarios (PPT Láms. 7–8).',
        C: 'La falta de DJ no elimina a los beneficiarios legales del Art. 1.',
        D: 'El Art. 3 reconoce expresamente el derecho residual del empleador al vencimiento de 1 año.',
      },
      sourceRef: 'PPT Láms. 7–8 y 28',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c5-q-05',
      courseId: 'c5',
      moduleId: 'c5-m1',
      stem: '¿Cuál de los siguientes supuestos corresponde al beneficio de 32 remuneraciones pagado directamente al trabajador conforme a los Arts. 4, 5 y 12 c) del D. Leg. 688?',
      options: [
        { key: 'A', text: 'Diagnóstico oncológico avanzado que impide trabajar de forma permanente.' },
        { key: 'B', text: 'Invalidez parcial permanente derivada de un accidente de tránsito.' },
        { key: 'C', text: 'Pérdida total de la visión de ambos ojos ocasionada por un accidente, certificada por MINSA o Seguridad Social.' },
        { key: 'D', text: 'Descanso médico prolongado mayor a 6 meses por enfermedad profesional.' },
      ],
      correctKey: 'C',
      explanation:
        'El Art. 5 considera invalidez total y permanente por accidente la pérdida total de visión de ambos ojos, ambas manos, ambos pies o una mano y un pie (entre otros supuestos taxativos), certificada por MINSA o Seguridad Social.',
      distractorNotes: {
        A: 'La invalidez por enfermedad y el diagnóstico oncológico NO están cubiertos hoy (Proyecto de Ley 7389 en debate, Lám. 33).',
        B: 'La invalidez parcial permanente tampoco está cubierta hoy (en debate en PL 7389).',
        C: 'Correcta: supuesto expreso del Art. 5 con certificación MINSA/Seguridad Social (PPT Lám. 11).',
        D: 'La invalidez temporal mantiene vigente la póliza (Art. 7 segundo párrafo), no liquida capital.',
      },
      sourceRef: 'PPT Láms. 11–13 y 33',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-q-06',
      courseId: 'c5',
      moduleId: 'c5-m1',
      stem: 'Con una remuneración asegurable de S/ 2,500, ¿cuál es el capital asegurado en Vida Ley por muerte natural y por muerte accidental, respectivamente (Art. 12 D. Leg. 688)?',
      options: [
        { key: 'A', text: 'S/ 30,000 por muerte natural y S/ 60,000 por muerte accidental.' },
        { key: 'B', text: 'S/ 40,000 por muerte natural (16 rem.) y S/ 80,000 por muerte accidental (32 rem.).' },
        { key: 'C', text: 'S/ 40,000 en ambos casos, porque el múltiplo es único.' },
        { key: 'D', text: 'S/ 35,000 por muerte natural (14 rem.) y S/ 75,000 por muerte accidental (30 rem.).' },
      ],
      correctKey: 'B',
      explanation:
        'El Art. 12 fija 16 remuneraciones para muerte natural (16 × 2,500 = S/ 40,000) y 32 remuneraciones para muerte accidental o invalidez total y permanente por accidente (32 × 2,500 = S/ 80,000).',
      distractorNotes: {
        A: 'Usa múltiplos incorrectos (12 y 24).',
        B: 'Correcta: ejemplo exacto de PPT Lám. 12.',
        C: 'Muerte accidental duplica el capital de muerte natural (32 vs. 16 remuneraciones).',
        D: '14 y 30 subvenciones corresponden a FOLA (Curso 4), no a Vida Ley.',
      },
      sourceRef: 'PPT Lám. 12',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c5-q-07',
      courseId: 'c5',
      moduleId: 'c5-m1',
      stem: 'Durante una suspensión de la relación laboral (descanso pre/posnatal, enfermedad comprobada, licencia o vacaciones), ¿qué obligación rige respecto a la póliza de Vida Ley (Art. 7 segundo párrafo)?',
      options: [
        { key: 'A', text: 'El empleador debe dar de baja al trabajador hasta su retorno efectivo.' },
        { key: 'B', text: 'El empleador sigue pagando primas sobre la última remuneración previa a la suspensión y la aseguradora mantiene cobertura (excepto inciso j).' },
        { key: 'C', text: 'La póliza queda suspendida automáticamente salvo que el trabajador pague la prima de su bolsillo.' },
        { key: 'D', text: 'Solo continúa la cobertura durante vacaciones, pero cesa en descansos médicos prolongados.' },
      ],
      correctKey: 'B',
      explanation:
        'El Art. 7 segundo párrafo obliga al empleador a seguir pagando primas sobre la última remuneración previa a la suspensión (dejando constancia en planilla y boletas) y a la aseguradora a mantener la cobertura, con única excepción del inciso j) de la Ley de Fomento del Empleo.',
      distractorNotes: {
        A: 'Dar de baja en descanso médico o licencia es señalado explícitamente como error frecuente (Lám. 13).',
        B: 'Correcta: regla íntegra del Art. 7 segundo párrafo (PPT Lám. 13).',
        C: 'La prima sigue siendo obligación exclusiva del empleador.',
        D: 'La lámina incluye expresamente enfermedad comprobada, invalidez temporal, pre/posnatal, licencias y vacaciones.',
      },
      sourceRef: 'PPT Lám. 13',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-q-08',
      courseId: 'c5',
      moduleId: 'c5-m2',
      stem: '¿Qué impacto clave introdujo la Ley 29549 (03-07-2010) en el régimen del Seguro de Vida Ley?',
      options: [
        { key: 'A', text: 'Fijó tasas mínimas obligatorias en el Art. 10 para todas las aseguradoras.' },
        { key: 'B', text: 'Creó el Registro Obligatorio de Contratos (ROCSVL) y eliminó el costeo regulado de primas al derogar los arts. 10 y 11.' },
        { key: 'C', text: 'Incorporó la cobertura de diagnóstico oncológico y devolución del 30% de primas.' },
        { key: 'D', text: 'Prohibió la participación de corredores de seguros en la colocación de pólizas Vida Ley.' },
      ],
      correctKey: 'B',
      explanation:
        'La Ley 29549 creó el ROCSVL y eliminó el costeo regulado de primas derogando los arts. 10 y 11 del D. Leg. 688; fue reglamentada por el D.S. 003-2011-TR.',
      distractorNotes: {
        A: 'Al contrario, eliminó el costeo regulado de primas.',
        B: 'Correcta: PPT Láms. 14 y 15.',
        C: 'Eso corresponde al Proyecto de Ley 7389 aún en debate (Lám. 33).',
        D: 'La restricción al bróker provino del Art. 5 del D.S. 009-2020-TR, luego declarado ilegal por INDECOPI.',
      },
      sourceRef: 'PPT Láms. 14–15',
      tags: ['Normativa'],
    },
    {
      id: 'c5-q-09',
      courseId: 'c5',
      moduleId: 'c5-m2',
      stem: '¿Qué estableció la Resolución 0076-2023/SEL-INDECOPI respecto a los corredores de seguros en Vida Ley?',
      options: [
        { key: 'A', text: 'Que los corredores solo pueden cobrar honorarios si la empresa es No MYPE.' },
        { key: 'B', text: 'Que el Art. 5 del D.S. 009-2020-TR es una barrera burocrática ilegal porque el MTPE no está facultado a prohibir la relación económica del corredor.' },
        { key: 'C', text: 'Que la comisión del corredor tiene un tope legal de 0.35% de la planilla.' },
        { key: 'D', text: 'Que las pólizas Vida Ley deben contratarse exclusivamente de forma directa sin intermediarios.' },
      ],
      correctKey: 'B',
      explanation:
        'La Res. 0076-2023/SEL-INDECOPI declaró barrera burocrática ilegal el Art. 5 del D.S. 009-2020-TR: el MTPE carece de facultades para prohibir la relación económica del corredor.',
      distractorNotes: {
        A: 'No distingue por tamaño de empresa.',
        B: 'Correcta: el bróker puede cobrar (PPT Lám. 15).',
        C: '0.35% es únicamente la tasa ilustrativa de prima en el ejemplo de cotización de la Lám. 23.',
        D: 'Precisamente la resolución dejó sin efecto esa barrera contra los corredores.',
      },
      sourceRef: 'PPT Lám. 15',
      tags: ['Normativa'],
    },
    {
      id: 'c5-q-10',
      courseId: 'c5',
      moduleId: 'c5-m2',
      stem: 'Bajo el régimen vigente del Art. 18 (Ley 31149 y D.S. 003-2025-TR), ¿cuáles son las condiciones que amparan al extrabajador que decide continuar con su Vida Ley tras el cese?',
      options: [
        { key: 'A', text: 'Póliza individual anual renovable, con prima no mayor a la que pagaba el empleador antes del cese y en las mismas condiciones.' },
        { key: 'B', text: 'Póliza gratuita financiada por el empleador durante 2 años adicionales.' },
        { key: 'C', text: 'Póliza individual con prima libre de mercado sin tope y exclusión de muerte natural.' },
        { key: 'D', text: 'Conversión automática al seguro previsional de AFP/ONP.' },
      ],
      correctKey: 'A',
      explanation:
        'El régimen vigente tras el cese (Ley 31149 y D.S. 003-2025-TR) garantiza: (1) nuevo contrato individual de vigencia y pago anual renovable, (2) prima con tope no mayor a la que pagaba el empleador antes del cese y (3) las mismas condiciones que tenía mientras laboraba.',
      distractorNotes: {
        A: 'Correcta: los 3 pilares de la PPT Lám. 16.',
        B: 'El pago anual corresponde al extrabajador, no es gratuito a cargo del empleador.',
        C: 'Existe tope expreso de prima y se mantienen las mismas condiciones.',
        D: 'Vida Ley es independiente de los sistemas pensionarios ONP/AFP.',
      },
      sourceRef: 'PPT Lám. 16',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-q-11',
      courseId: 'c5',
      moduleId: 'c5-m3',
      stem: '¿Cuál es el tope legal de la remuneración asegurable del Seguro de Vida Ley (Art. 9 D. Leg. 688 actualizado por Ley 31149)?',
      options: [
        { key: 'A', text: '5 UIT vigentes al momento del fallecimiento.' },
        { key: 'B', text: 'La remuneración máxima asegurable del SPP (publicada trimestralmente por la SBS, estadística S-397).' },
        { key: 'C', text: 'No existe tope alguno; siempre se declara el 100% de la boleta sin límite.' },
        { key: 'D', text: '10 remuneraciones mínimas vitales (RMV).' },
      ],
      correctKey: 'B',
      explanation:
        'El Art. 9 fija como tope la remuneración máxima asegurable del Sistema Privado de Pensiones (SPP), publicada trimestralmente por la SBS (estadística S-397).',
      distractorNotes: {
        A: '5 UIT es el tope de gastos médicos del SOAT/SOED (Curso 4), no de Vida Ley.',
        B: 'Correcta: PPT Láms. 19 y 20.',
        C: 'El Art. 9 impone expresamente el tope de la remuneración máxima del SPP.',
        D: 'No existe un tope de 10 RMV en el Art. 9.',
      },
      sourceRef: 'PPT Láms. 19–20',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c5-q-12',
      courseId: 'c5',
      moduleId: 'c5-m3',
      stem: '¿Cuál de los siguientes grupos contiene ÚNICAMENTE conceptos que SÍ integran la remuneración asegurable del Vida Ley?',
      options: [
        { key: 'A', text: 'Remuneración básica, gratificación de julio y asignación familiar.' },
        { key: 'B', text: 'Remuneración básica, asignación familiar y horas extras percibidas todos los meses.' },
        { key: 'C', text: 'Remuneración básica, movilidad supeditada a la asistencia y participaciones en utilidades.' },
        { key: 'D', text: 'Remuneración básica, bono extraordinario por única vez y compensación vacacional adicional.' },
      ],
      correctKey: 'B',
      explanation:
        'Solo entran los conceptos computables de libre disposición percibidos habitualmente (básico, asignación familiar y horas extras habituales). Gratificaciones, utilidades, compensación vacacional adicional, movilidad supeditada y bonos extraordinarios únicos están excluidos.',
      distractorNotes: {
        A: 'Las gratificaciones de julio y diciembre están excluidas por el Art. 9.',
        B: 'Correcta: son exactamente los 3 conceptos que entran en el Caso Luis (PPT Láms. 19–21 y 38).',
        C: 'Movilidad supeditada a asistencia (no remunerativa) y utilidades (no mensuales) están excluidas.',
        D: 'Bono extraordinario por única vez y compensación vacacional adicional están excluidos.',
      },
      sourceRef: 'PPT Láms. 19–21 y 38',
      tags: ['Conceptos', 'Normativa'],
    },
    {
      id: 'c5-q-13',
      courseId: 'c5',
      moduleId: 'c5-m3',
      stem: 'Un trabajador remunerado a comisión tiene 20 días en planilla y sufre un accidente fatal. Según el D.S. 009-2020-TR, ¿sobre qué base se calcula su beneficio Vida Ley?',
      options: [
        { key: 'A', text: 'Sobre el promedio de los últimos 3 meses proyectados.' },
        { key: 'B', text: 'Sobre la remuneración mensual pactada en el contrato de trabajo (regla de menos de 30 días).' },
        { key: 'C', text: 'Sobre la remuneración mínima vital vigente.' },
        { key: 'D', text: 'No tiene cobertura hasta completar el primer mes de planilla.' },
      ],
      correctKey: 'B',
      explanation:
        'Para trabajadores con menos de 30 días de vínculo, en cualquier contingencia, el beneficio se establece sobre la remuneración mensual pactada en el contrato de trabajo; esta regla aplica también a trabajadores a comisión o destajo.',
      distractorNotes: {
        A: 'No existe proyección de 3 meses para <30 días.',
        B: 'Correcta: regla literal de PPT Lám. 22.',
        C: 'El D.S. 009-2020-TR usa la remuneración pactada en el contrato, no la RMV.',
        D: 'El derecho existe desde el día 1 de la relación laboral.',
      },
      sourceRef: 'PPT Lám. 22 · D.S. 009-2020-TR',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c5-q-14',
      courseId: 'c5',
      moduleId: 'c5-m3',
      stem: '¿Cuál de los siguientes NO es uno de los 4 requisitos del Art. 326 del Código Civil para configurar una unión de hecho con derecho en Vida Ley?',
      options: [
        { key: 'A', text: 'Voluntaria, realizada y mantenida por un varón y una mujer.' },
        { key: 'B', text: 'Ambos libres de impedimento matrimonial.' },
        { key: 'C', text: 'Duración continua mínima de dos (2) años.' },
        { key: 'D', text: 'Tener al menos un hijo en común registrado ante RENIEC.' },
      ],
      correctKey: 'D',
      explanation:
        'Los 4 requisitos del Art. 326 CC son: (1) voluntaria (varón y mujer), (2) libres de impedimento matrimonial, (3) fines semejantes al matrimonio y (4) al menos 2 años continuos. Tener hijos en común NO es requisito.',
      distractorNotes: {
        A: 'Sí es requisito 1 del Art. 326 CC.',
        B: 'Sí es requisito 2 del Art. 326 CC.',
        C: 'Sí es requisito 4 del Art. 326 CC.',
        D: 'Correcta: no es requisito legal; además debe estar probada, reconocida e inscrita (PPT Láms. 24–25 y 43).',
      },
      sourceRef: 'PPT Láms. 24–25 y 43',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-q-15',
      courseId: 'c5',
      moduleId: 'c5-m3',
      stem: 'En el pago de Vida Ley a beneficiarios menores de edad, ¿qué diferencia al D. Leg. 688 frente a otros seguros de vida regulados por la Circular SBS 582-2000?',
      options: [
        { key: 'A', text: 'En Vida Ley se deposita obligatoriamente en cuenta intangible y solo se retira con autorización judicial.' },
        { key: 'B', text: 'En Vida Ley se entrega al padre sobreviviente, tutor o apoderado (Art. 14), pues la Circular SBS 582-2000 excluye expresamente al Vida Ley.' },
        { key: 'C', text: 'En Vida Ley los menores no cobran hasta cumplir los 18 años.' },
        { key: 'D', text: 'Ambos regímenes aplican exactamente el mismo procedimiento del Art. 451 CC.' },
      ],
      correctKey: 'B',
      explanation:
        'La Circular SBS 582-2000 (depósito a nombre del menor según Art. 451 CC y retiro solo con autorización judicial según Art. 452 CC) excluye expresamente al Vida Ley, que se rige por el Art. 14 del D. Leg. 688.',
      distractorNotes: {
        A: 'Esa es la regla de otros seguros de vida bajo Circular SBS 582-2000, no de Vida Ley.',
        B: 'Correcta: distinción central de PPT Lám. 27.',
        C: 'Los menores cobran inmediatamente a través de su padre sobreviviente, tutor o apoderado.',
        D: 'La Circular SBS 582-2000 establece una exclusión expresa para el Vida Ley.',
      },
      sourceRef: 'PPT Lám. 27',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-q-16',
      courseId: 'c5',
      moduleId: 'c5-m3',
      stem: 'Si el trabajador fallecido dejó una declaración jurada de 2014 con 3 beneficiarios y la aseguradora ya pagó sin más trámite, ¿cómo ejerce su derecho un 4.º hijo omitido?',
      options: [
        { key: 'A', text: 'Exige a la aseguradora un pago adicional del 25% por haber pagado sin verificar el árbol familiar.' },
        { key: 'B', text: 'Reclama su alícuota directamente a quienes cobraron, pues son solidariamente responsables entre sí (Art. 15).' },
        { key: 'C', text: 'Pierde el derecho definitivamente al no figurar en la declaración jurada.' },
        { key: 'D', text: 'Reclama el íntegro de su cuota a SUNAFIL mediante multa administrativa.' },
      ],
      correctKey: 'B',
      explanation:
        'Por el Art. 14 la aseguradora paga sin responsabilidad a quienes figuran en la DJ (o testamento posterior); por el Art. 15 los beneficiarios que cobraron responden solidariamente por la alícuota del beneficiario omitido.',
      distractorNotes: {
        A: 'El Art. 14 exonera de responsabilidad a la aseguradora que paga según la DJ o testamento posterior.',
        B: 'Correcta: responsabilidad solidaria del Art. 15 (PPT Láms. 10, 28 y 39).',
        C: 'El omitido del 1.er orden conserva intacto su derecho a su alícuota.',
        D: 'SUNAFIL sanciona infracciones laborales del empleador, no liquida cuotas entre beneficiarios.',
      },
      sourceRef: 'PPT Láms. 10, 28 y 39',
      tags: ['Normativa'],
    },
    {
      id: 'c5-q-17',
      courseId: 'c5',
      moduleId: 'c5-m4',
      stem: 'En el Caso Transportes Sur Andino (Luis fallece en accidente con rem. asegurable real S/ 3,363 y declarada S/ 2,800; 4 beneficiarios del 1.er orden), ¿cuánto asume el empleador por subdeclaración y cuánto recibe en total cada beneficiario?',
      options: [
        { key: 'A', text: 'Empleador S/ 0; cada beneficiario S/ 22,400.00.' },
        { key: 'B', text: 'Empleador S/ 18,016.00 (Art. 7); cada beneficiario S/ 26,904.00.' },
        { key: 'C', text: 'Empleador S/ 9,008.00; cada beneficiario S/ 29,866.67.' },
        { key: 'D', text: 'Empleador S/ 18,016.00; cada beneficiario S/ 35,872.00 (entre 3 beneficiarios).' },
      ],
      correctKey: 'B',
      explanation:
        'Capital legal = 32 × 3,363 = S/ 107,616; cubre póliza = 32 × 2,800 = S/ 89,600; paga empleador por subdeclaración (Art. 7) = S/ 18,016 (S/ 4,504 por cada uno de los 4 beneficiarios: Carmen, Pedro, Lucía y Mateo → S/ 26,904.00 c/u).',
      distractorNotes: {
        A: 'Omite la obligación del empleador por subdeclaración (Art. 7).',
        B: 'Correcta: cifras exactas de la hoja de liquidación (PPT Láms. 38–39).',
        C: 'Usa 16 remuneraciones (muerte natural) para la brecha cuando fue accidente (32 rem.), y divide solo entre 3.',
        D: 'Excluye indebidamente a Mateo, quien es descendiente de 1.er orden.',
      },
      sourceRef: 'PPT Láms. 38–39',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c5-q-18',
      courseId: 'c5',
      moduleId: 'c5-m4',
      stem: 'Según la información de SUNAFIL sobre intermediación laboral (Ley 27626), tercerización (Ley 29245) y seguros facultativos (PPT Lám. 29), ¿cuál afirmación es correcta?',
      options: [
        { key: 'A', text: 'Si el trabajador tiene un seguro de vida privado facultativo, el empleador queda exonerado de contratar Vida Ley.' },
        { key: 'B', text: 'La responsabilidad solidaria de las Leyes 27626 y 29245 alcanza a contratar la póliza, pagar primas y el pago directo del beneficio ante incumplimiento.' },
        { key: 'C', text: 'La responsabilidad solidaria solo cubre el pago de primas, nunca el pago directo del capital asegurado.' },
        { key: 'D', text: 'Las empresas usuarias están exentas de responsabilidad solidaria en tercerización.' },
      ],
      correctKey: 'B',
      explanation:
        'La responsabilidad solidaria de las Leyes 27626 y 29245 abarca contratar la póliza, pagar las primas y el pago directo del beneficio si hay incumplimiento; además, el Vida Ley es independiente de cualquier seguro facultativo.',
      distractorNotes: {
        A: 'El Vida Ley es independiente de los seguros facultativos del trabajador.',
        B: 'Correcta: regla exacta de PPT Lám. 29.',
        C: 'Incluye expresamente el pago directo del beneficio si hay incumplimiento.',
        D: 'La Ley 29245 (tercerización) sí aplica solidaridad.',
      },
      sourceRef: 'PPT Lám. 29',
      tags: ['Normativa'],
    },
    {
      id: 'c5-q-19',
      courseId: 'c5',
      moduleId: 'c5-m4',
      stem: 'En la campaña de fiscalización SUNAFIL 2026 sobre Vida Ley (PPT Lám. 31), ¿qué plazo se dio a las 14,644 empresas notificadas para acreditar su póliza y registro?',
      options: [
        { key: 'A', text: '48 horas.' },
        { key: 'B', text: '15 días calendario.' },
        { key: 'C', text: '30 días hábiles.' },
        { key: 'D', text: '60 días calendario.' },
      ],
      correctKey: 'C',
      explanation:
        'SUNAFIL notificó a 14,644 empresas en 2026 otorgándoles un plazo de 30 días hábiles para acreditar su póliza Vida Ley y su registro obligatorio (ROCSVL).',
      distractorNotes: {
        A: '48 horas es el plazo del Art. 8 para entregar la DJ tras el fallecimiento.',
        B: 'No corresponde a las cifras SUNAFIL 2026.',
        C: 'Correcta: 30 días hábiles (PPT Lám. 31).',
        D: 'No figura en la lámina de fiscalización 2026.',
      },
      sourceRef: 'PPT Lám. 31',
      tags: ['Plazos', 'Cifras/UIT'],
    },
    {
      id: 'c5-q-20',
      courseId: 'c5',
      moduleId: 'c5-m5',
      stem: 'Según la sumilla del Syllabus oficial del curso (Vida Ley y SCTR), ¿cuál es la distinción clave entre el SCTR y los sistemas pensionarios (ONP / AFP)?',
      options: [
        { key: 'A', text: 'El SCTR cubre únicamente muerte natural, mientras ONP y AFP cubren accidentes de trabajo.' },
        { key: 'B', text: 'El SCTR garantiza atención médica y beneficios pensionarios por accidente de trabajo o enfermedad profesional, con ámbito normativo distinto a las pensiones de invalidez y sobrevivencia de ONP/AFP.' },
        { key: 'C', text: 'El SCTR sustituye los aportes del trabajador a la ONP o AFP cuando trabaja en planilla.' },
        { key: 'D', text: 'El SCTR es asumido por el trabajador y el Vida Ley por el Estado.' },
      ],
      correctKey: 'B',
      explanation:
        'El Syllabus precisa que el SCTR garantiza derechos de atención médica y beneficios pensionarios por accidente de trabajo o enfermedad profesional, y advierte no confundirlo con ONP/AFP porque ambos sistemas tienen su propio ámbito normativo.',
      distractorNotes: {
        A: 'El SCTR cubre accidente de trabajo y enfermedad profesional, nunca muerte natural común.',
        B: 'Correcta: texto expreso de la Sumilla (Syllabus pág. 1).',
        C: 'Son sistemas distintos e independientes; el SCTR no sustituye aportes previsionales.',
        D: 'Tanto Vida Ley como SCTR son asumidos por la entidad empleadora como parte del costo laboral.',
      },
      sourceRef: 'Syllabus pág. 1',
      tags: ['Conceptos', 'Normativa'],
    },
    {
      id: 'c5-q-21',
      courseId: 'c5',
      moduleId: 'c5-m1',
      stem: 'Defina cómo opera el pago del Seguro de Vida Ley cuando, tras liquidar a quienes figuraban en la declaración jurada, aparece posteriormente otro beneficiario con derecho (Arts. 14 y 15 D. Leg. 688):',
      options: [
        {
          key: 'A',
          text: 'La aseguradora entrega el monto sin más trámite y sin responsabilidad si aparecen después otros beneficiarios; quienes cobraron son responsables solidariamente por la alícuota del omitido.',
        },
        {
          key: 'B',
          text: 'La aseguradora entrega el monto con responsabilidad solidaria frente al omitido y debe pagar nuevamente el íntegro de la alícuota sin repetir contra quienes cobraron.',
        },
        {
          key: 'C',
          text: 'El empleador retiene el monto durante 1 año y responde solidariamente junto con la aseguradora aunque haya entregado la declaración jurada dentro de las 48 horas.',
        },
        { key: 'D', text: 'Ninguna de las anteriores.' },
      ],
      correctKey: 'A',
      explanation:
        'Regla textual de los **Arts. 14 y 15 del D. Leg. 688**: la aseguradora paga **sin más trámite y sin responsabilidad** según la declaración jurada (o testamento por escritura pública posterior), y los beneficiarios que cobraron son **responsables solidariamente entre sí** por la alícuota del omitido.',
      distractorNotes: {
        A: 'Correcta: definición exacta de los Arts. 14 y 15 (PPT Lám. 10).',
        B: 'Cambia el sujeto responsable: la solidaridad recae sobre los beneficiarios que cobraron, no sobre la aseguradora.',
        C: 'El empleador no retiene el beneficio; el plazo de 1 año corresponde al cobro residual del Art. 3.',
        D: 'La alternativa A recoge exactamente la norma vigente.',
      },
      sourceRef: 'Estilo Examen ESSEG (Orbegozo) · Arts. 14–15 · PPT Lám. 10',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c5-q-22',
      courseId: 'c5',
      moduleId: 'c5-m1',
      stem: 'Complete el enunciado conforme al Art. 3 del D. Leg. 688: "El ______________ tiene derecho a cobrar el capital asegurado en la póliza si, fallecido el trabajador y vencido el plazo de un (1) año de ocurrida dicha contingencia, ninguno de los beneficiarios señalados en el artículo 1 hubiera ejercido su derecho":',
      options: [
        { key: 'A', text: 'Ministerio de Trabajo y Promoción del Empleo (MTPE).' },
        { key: 'B', text: 'Empleador.' },
        { key: 'C', text: 'Corredor de Seguros intermediario.' },
        { key: 'D', text: 'Fondo de Compensación Laboral de la SBS.' },
      ],
      correctKey: 'B',
      explanation:
        'El **Art. 3 del D. Leg. 688** establece expresamente al **empleador** como beneficiario de **3.er orden** transcurrido un (1) año sin que ninguno de los beneficiarios del Art. 1 ejerza su derecho (aplicando el Art. 16).',
      distractorNotes: {
        A: 'El MTPE administra el ROCSVL y formatos referenciales, no cobra el capital asegurado.',
        B: 'Correcta: redacción textual del Art. 3 (PPT Láms. 7–8).',
        C: 'El corredor no tiene derecho alguno sobre el capital asegurado.',
        D: 'No existe un fondo de la SBS como beneficiario de 3.er orden en el Art. 3.',
      },
      sourceRef: 'Estilo Examen ESSEG (Orbegozo) · Art. 3 · PPT Láms. 7–8',
      tags: ['Normativa', 'Plazos'],
    },
    {
      id: 'c5-q-23',
      courseId: 'c5',
      moduleId: 'c5-m4',
      stem: '¿Cuál es la normativa que establece la responsabilidad solidaria aplicable al Seguro de Vida Ley (contratación de póliza, pago de primas y pago directo del beneficio) en intermediación laboral y tercerización?',
      options: [
        { key: 'A', text: 'La Ley 27626 (empresas de servicios y cooperativas de trabajadores).' },
        { key: 'B', text: 'La Ley 29245 (tercerización).' },
        { key: 'C', text: 'La Ley 29946 (Ley del Contrato de Seguro).' },
        { key: 'D', text: 'A y B son correctas.' },
      ],
      correctKey: 'D',
      explanation:
        'Según la presentación SUNAFIL citada en **PPT Lám. 29**, la responsabilidad solidaria tanto de la **Ley 27626** (intermediación laboral) como de la **Ley 29245** (tercerización) alcanza a contratar la póliza, pagar las primas y el pago directo ante incumplimiento.',
      distractorNotes: {
        A: 'Es correcta pero incompleta: falta la Ley 29245 (tercerización).',
        B: 'Es correcta pero incompleta: falta la Ley 27626 (intermediación laboral).',
        C: 'La Ley 29946 es la Ley del Contrato de Seguro general, no la norma de solidaridad laboral.',
        D: 'Correcta: combina exactamente ambas leyes señaladas en PPT Lám. 29.',
      },
      sourceRef: 'Estilo Examen ESSEG (Orbegozo) · SUNAFIL · PPT Lám. 29',
      tags: ['Normativa'],
    },
    {
      id: 'c5-q-24',
      courseId: 'c5',
      moduleId: 'c5-m3',
      stem: '¿Cuál de los siguientes grupos contiene ÚNICAMENTE conceptos que NO se declaran en la remuneración asegurable del Seguro de Vida Ley (Art. 9 D. Leg. 688 y Arts. 19–20 TUO D. Leg. 650)?',
      options: [
        { key: 'A', text: 'Gratificaciones, asignación familiar, participaciones en utilidades y movilidad supeditada.' },
        { key: 'B', text: 'Gratificaciones, participaciones en utilidades, compensación vacacional adicional y movilidad supeditada a la asistencia.' },
        { key: 'C', text: 'Horas extras habituales, bono extraordinario por única vez, gratificaciones y condiciones de trabajo.' },
        { key: 'D', text: 'Remuneración básica, gratificaciones, comisiones habituales y participaciones.' },
      ],
      correctKey: 'B',
      explanation:
        'Están excluidos por el **Art. 9** las **gratificaciones**, **participaciones en utilidades**, **compensación vacacional adicional** y otros conceptos no mensuales; además, por **Arts. 19–20 del TUO D. Leg. 650**, no son remuneración la **movilidad supeditada a la asistencia**, las condiciones de trabajo y los bonos extraordinarios por única vez.',
      distractorNotes: {
        A: 'Contiene un intruso asegurable: la asignación familiar SÍ entra (Caso Luis, Lám. 38).',
        B: 'Correcta: los 4 conceptos están excluidos o son no remunerativos (PPT Lám. 21).',
        C: 'Contiene un intruso asegurable: las horas extras habituales SÍ entran (Art. 9; Caso Luis).',
        D: 'Contiene dos intrusos asegurables: remuneración básica y comisiones habituales.',
      },
      sourceRef: 'Estilo Examen ESSEG (Orbegozo) · PPT Láms. 19–21 y 38',
      tags: ['Conceptos', 'Normativa'],
    },
    {
      id: 'c5-q-25',
      courseId: 'c5',
      moduleId: 'c5-m2',
      stem: 'En el marco técnico y de información emitido por la SBS para el Seguro de Vida Ley (PPT Lám. 15), indique qué normas corresponden:',
      options: [
        { key: 'A', text: 'R. SBS 461-2006 (normas técnicas).' },
        { key: 'B', text: 'R. SBS 3299-2022 (aspectos actuariales).' },
        { key: 'C', text: 'Circular SBS 673-2023 (central de información).' },
        { key: 'D', text: 'Todas las anteriores.' },
      ],
      correctKey: 'D',
      explanation:
        'La **PPT Lám. 15** enumera expresamente las tres normas de la SBS: **R. SBS 461-2006** (normas técnicas), **R. SBS 3299-2022** (aspectos actuariales) y **Circular SBS 673-2023** (central de información).',
      distractorNotes: {
        A: 'Es correcta pero parcial; faltan las normas actuariales y de central de información.',
        B: 'Es correcta pero parcial; faltan la R. SBS 461-2006 y la Circular SBS 673-2023.',
        C: 'Es correcta pero parcial; faltan la R. SBS 461-2006 y la R. SBS 3299-2022.',
        D: 'Correcta: las tres normas SBS figuran juntas en PPT Lám. 15.',
      },
      sourceRef: 'Estilo Examen ESSEG (Orbegozo) · PPT Lám. 15',
      tags: ['Normativa'],
    },
    {
      id: 'c5-q-26',
      courseId: 'c5',
      moduleId: 'c5-m1',
      stem: 'Elija el concepto del D. Leg. 688 que corresponde a la siguiente definición: "Beneficio sustitutorio de 32 remuneraciones que se abona directamente al trabajador cuando un accidente le ocasiona alienación mental absoluta e incurable, descerebramiento, fractura incurable de columna vertebral o pérdida total de ambos ojos, ambas manos, ambos pies o una mano y un pie":',
      options: [
        { key: 'A', text: 'Invalidez parcial permanente por accidente.' },
        { key: 'B', text: 'Invalidez total y permanente por accidente (Arts. 4, 5 y 12 c).' },
        { key: 'C', text: 'Invalidez total y permanente por enfermedad común u oncológica.' },
        { key: 'D', text: 'Suspensión perfecta de labores por descanso médico prolongado.' },
      ],
      correctKey: 'B',
      explanation:
        'Los **Arts. 4, 5 y 12 c) del D. Leg. 688** definen exactamente la **invalidez total y permanente por accidente** como beneficio sustitutorio de **32 remuneraciones** pagado directamente al trabajador (certificado por MINSA o Seguridad Social).',
      distractorNotes: {
        A: 'La invalidez parcial permanente NO está cubierta hoy (figura solo en el Proyecto de Ley 7389).',
        B: 'Correcta: definición literal de los Arts. 4, 5 y 12 c) (PPT Lám. 11).',
        C: 'La invalidez por enfermedad o cáncer NO está cubierta por Vida Ley (PPT Lám. 33).',
        D: 'La invalidez temporal mantiene vigente la cobertura durante la suspensión (Art. 7), no paga capital.',
      },
      sourceRef: 'Estilo Examen ESSEG (Orbegozo) · Arts. 4, 5 y 12 c) · PPT Lám. 11',
      tags: ['Conceptos', 'Normativa'],
    },
  ],

  /* =========================================================================
   * FE DE ERRATAS Y NOTAS DE FUENTE (3)
   * ======================================================================= */
  errata: [
    {
      id: 'c5-err-01',
      courseId: 'c5',
      kind: 'fe-de-erratas',
      location: 'Syllabus pág. 1 · Sumilla (tercer párrafo)',
      sourceText: '"...sistemas pensionarios como la ONP o la AFO..."',
      correction:
        'Errata tipográfica literal por **"AFP"** (Administradora de Fondos de Pensiones).',
      sourceRef: 'Syllabus pág. 1',
    },
    {
      id: 'c5-err-02',
      courseId: 'c5',
      kind: 'fe-de-erratas',
      location: 'Syllabus pág. 2 · Sección V (Sistema de Evaluación)',
      sourceText:
        'Asistencia 10%, Examen General 50%, Nota de Trabajo 40% + "El promedio simple constituye la notal final."',
      correction:
        'Errata tipográfica literal ("notal" por **"nota"**) y discordancia editorial al referirse a "promedio simple" junto a ponderaciones diferenciadas (10% / 50% / 40%).',
      sourceRef: 'Syllabus pág. 2',
    },
    {
      id: 'c5-err-03',
      courseId: 'c5',
      kind: 'nota-de-fuente',
      location: 'PPT Lám. 30 · Tabla de Multas SUNAFIL',
      sourceText: 'Montos en soles calculados con la UIT de S/ 4,950 (2023).',
      correction:
        'La propia lámina advierte **recalcular con la UIT vigente** (en 2026: **S/ 5,500**, factor `5,500 / 4,950 = 1.1111×`). Se conservan los valores literales de la tabla.',
      sourceRef: 'PPT Lám. 30',
    },
  ],
};
