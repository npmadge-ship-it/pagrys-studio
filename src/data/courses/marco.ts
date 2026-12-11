import type { CourseData } from '../../types/study';
import { COURSE_REGISTRY } from './index';

export const COURSE_2_MARCO: CourseData = {
  id: 'c2',
  meta: COURSE_REGISTRY[1].meta,
  modules: [
    /* =====================================================================
     * MÓDULO I: NORMAS QUE REGULAN EL CONTRATO DE SEGURO (Lám. 1–7)
     * =================================================================== */
    {
      id: 'c2-m1',
      courseId: 'c2',
      order: 1,
      code: 'Módulo I',
      title: 'Normas que Regulan el Contrato de Seguro',
      sourceRef: 'Láms. 1–7 · Guía Mód. I',
      summary:
        'Partes del contrato, asimetría informativa y adhesión, las 9 normas vigentes del sistema asegurador (con semáforo de examen), seguros obligatorios, Título I de la Ley N° 29946 y orden de preferencia normativa.',
      syllabusTopics: [
        '1.1 Preguntas previas de contexto: partes del contrato, rol del corredor, asimetría informativa y contrato de adhesión (Lám. 2)',
        '1.2 Normas vigentes del sistema de seguros y semáforo de prioridad de examen (Lám. 4; Guía)',
        '1.3 Normas que regulan los seguros obligatorios en el Perú (Lám. 5)',
        '1.4 Ley N° 29946 (LCS): Título I, Disposiciones Generales (Arts. I al IV) (Lám. 6)',
        '1.5 Orden de preferencia normativa: Seguros Privados vs. Seguros Obligatorios / con Norma Especial (Lám. 7)',
      ],
      subsections: [
        {
          id: 'c2-m1-s1',
          code: '1.1',
          title: 'Preguntas previas y fundamentos del contrato de seguro',
          sourceRef: 'Lám. 2 · Guía 1.1',
          blocks: [
            {
              kind: 'bullets',
              items: [
                {
                  label: 'Partes que celebran el contrato',
                  text: 'Únicamente el **asegurador** y el **contratante/asegurado**.',
                },
                {
                  label: 'Rol del corredor de seguros',
                  text: 'El corredor **NO** forma parte de la relación contractual.',
                },
                {
                  label: 'Igualdad de condiciones y asimetría informativa',
                  text: 'El contrato de seguro **no** se celebra en igualdad de condiciones debido a la **asimetría informativa** entre aseguradora y asegurado y a su naturaleza de **contrato de adhesión**.',
                },
                {
                  label: 'Por qué no encaja en el Código Civil',
                  text: 'Porque es un **contrato de adhesión** con desequilibrio informativo; por ello resulta indispensable una ley especial (**Ley N° 29946 — LCS**). La cátedra destaca: *"Tenemos una buena ley"*.',
                  sourceRef: 'Lám. 2',
                },
              ],
            },
          ],
        },
        {
          id: 'c2-m1-s2',
          code: '1.2',
          title: 'Las 9 normas vigentes del sistema de seguros y Semáforo de Prioridad',
          sourceRef: 'Lám. 4 · Guía Tabla 1',
          blocks: [
            {
              kind: 'table',
              id: 'c2-t-normas',
              title: 'Normativa Vigente del Curso y Prioridad de Examen',
              headers: ['Prioridad', 'Norma', 'Alcance clave en el curso'],
              rows: [
                [
                  '**ROJO**',
                  'Ley del Contrato de Seguro — **Ley N° 29946 (LCS)**',
                  'Columna vertebral de todos los seguros (Título I: Arts. I al IV).',
                ],
                [
                  '**ÁMBAR**',
                  'Ley General del Sistema Financiero y de Seguros — **Ley N° 26702**',
                  'Arts. 326°–333° (régimen general); Arts. 335°–336° (intermediarios y auxiliares, Lám. 38); Art. 344° (peritos de seguros, Lám. 50).',
                ],
                [
                  '**ROJO**',
                  'Reglamento de Gestión y Pago de Siniestros — **Res. SBS N° 3202-2013**',
                  'Aviso, liquidación con y sin ajustador, convenio de ajuste, consentimiento y formalidad del rechazo.',
                ],
                [
                  '**ÁMBAR**',
                  'Reglamento de Pago de Primas — **Res. SBS N° 3198-2013**',
                  'Régimen reglamentario de pago de primas.',
                ],
                [
                  '**ÁMBAR**',
                  'Reglamento de Comercialización de Productos de Seguros — **Res. SBS N° 1121-2017**',
                  'Reglas de comercialización de seguros.',
                ],
                [
                  '**ROJO**',
                  'Reglamento de Gestión de Conducta de Mercado — **Res. SBS N° 4143-2019**',
                  'Conducta de mercado y excepción de resolución sin expresión de causa en Vida, Salud y Cauciones (Art. 34.4).',
                ],
                [
                  '**ROJO**',
                  'Reglamento del Registro de Intermediarios y Auxiliares — **Res. SBS N° 808-2019**',
                  'Emitida 27.02.2019, publicada en El Peruano el 07.03.2019.',
                ],
                [
                  '**ROJO**',
                  'Reglamento de Supervisión y Control de Corredores y Auxiliares — **Res. SBS N° 809-2019**',
                  'Emitida 27.02.2019, publicada en El Peruano el 07.03.2019.',
                ],
                [
                  '**ÁMBAR**',
                  'Reglamento de Sanciones — **Res. SBS N° 2755-2018**',
                  'Régimen sancionador SBS.',
                ],
              ],
              sourceRef: 'Lám. 4 · Guía Tabla 1',
            },
          ],
        },
        {
          id: 'c2-m1-s3',
          code: '1.3',
          title: 'Normas que regulan los Seguros Obligatorios',
          sourceRef: 'Lám. 5 · Guía 1.1',
          blocks: [
            {
              kind: 'bullets',
              ordered: true,
              items: [
                { label: 'SOAT', text: '**D.S. N° 024-2002-MTC**.' },
                {
                  label: 'SCTR',
                  text: '**Ley N° 26790**, **D.S. N° 009-97-SA**, **D.S. N° 003-98-SA** y **D.S. N° 043-2016-SA**.',
                },
                {
                  label: 'Vida Ley',
                  text: 'Ley N° 4916 *(cita histórica de lámina, reemplazada por D.L. N° 688-91)*, **Ley N° 29549** y **D.L. N° 688-91**.',
                },
                {
                  label: 'Seguro de vida y/o invalidez para personal de seguridad privada',
                  text: '**D.S. N° 005-94-IN** y **Oficio N° 76-2002-IN-1704**.',
                },
                {
                  label: 'RC y daños al medio ambiente para comercializadores de combustibles líquidos e hidrocarburos',
                  text: '**D.S. N° 030-98-EM**, **D.S. N° 045-2001-EM**, **R.D. N° 134-2001-EM** y **R.M. N° 195-2010-MEM**.',
                },
              ],
            },
          ],
        },
        {
          id: 'c2-m1-s4',
          code: '1.4 – 1.5',
          title: 'LCS Título I (Arts. I al IV) y Orden de Preferencia Normativa',
          sourceRef: 'Láms. 6–7 · Guía 1.2',
          blocks: [
            {
              kind: 'bullets',
              title: 'Título I — Disposiciones Generales de la Ley N° 29946 (Lám. 6)',
              items: [
                { label: 'Art. I', text: 'Orden de Preferencia Normativa.' },
                { label: 'Art. II', text: 'Principios del Contrato de Seguro.' },
                { label: 'Art. III', text: 'Calificación de Contrato de Adhesión.' },
                { label: 'Art. IV', text: 'Reglas de Interpretación del Contrato de Seguro.' },
              ],
            },
            {
              kind: 'rule',
              id: 'c2-rule-prelacion',
              title: 'Orden de Preferencia Normativa (Art. I LCS)',
              condition:
                'Existe una controversia o vacío normativo en un contrato de seguro privado vs. uno con norma especial (SCTR, Vida Ley, SOAT, incluso EPS).',
              then: '**Seguros Privados:** 1° Ley N° 29946 (LCS) → 2° Código de Protección al Consumidor → 3° Código Civil.',
              exception:
                '**Seguros Obligatorios / con Norma Especial:** 1° Norma Especial (SCTR, SOAT, Vida Ley, EPS) → 2° **LCS (supletoria)** → 3° Código de Protección al Consumidor o Código Civil.',
              sourceRef: 'Art. I LCS · Lám. 7',
              priority: 'high',
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO II: PRINCIPIOS, REGLAS DE INTERPRETACIÓN Y CARACTERES NOTORIOS
     * =================================================================== */
    {
      id: 'c2-m2',
      courseId: 'c2',
      order: 2,
      code: 'Módulo II',
      title: 'Principios, Reglas de Interpretación y Caracteres Notorios',
      sourceRef: 'Láms. 8–13 · Guía Mód. I',
      summary:
        'Los 6 principios del Art. II LCS, las 9 reglas de interpretación del Art. IV LCS (prelación de condiciones, cumplimiento sustancial de garantías) y caracteres notorios del Art. 28° LCS.',
      syllabusTopics: [
        '2.1 Los 6 principios del contrato de seguro (Art. II LCS, incs. a–f) (Lám. 9–11)',
        '2.2 Las 9 reglas de interpretación del contrato de seguro (Art. IV LCS) (Lám. 12)',
        '2.3 Caracteres notorios y cláusulas de garantía (Art. 28° LCS) (Lám. 13)',
      ],
      subsections: [
        {
          id: 'c2-m2-s1',
          code: '2.1',
          title: 'Los 6 Principios del Contrato de Seguro (Art. II LCS)',
          sourceRef: 'Láms. 9–11',
          blocks: [
            {
              kind: 'bullets',
              ordered: true,
              items: [
                {
                  label: 'Máxima Buena Fe (Art. II inc. a)',
                  text: 'Exige honestidad y transparencia total de asegurado (información completa y veraz sobre el riesgo) y asegurador (información clara y precisa sobre términos del contrato).',
                  sourceRef: 'Lám. 9',
                },
                {
                  label: 'Indemnización (Art. II inc. b)',
                  text: 'Resarcir al asegurado restituyendo el bien o situación al estado inmediatamente anterior al siniestro; el seguro no es fuente de lucro.',
                  sourceRef: 'Lám. 9',
                },
                {
                  label: 'Mutualidad (Art. II inc. c)',
                  text: 'Cooperación entre personas expuestas a riesgos similares que contribuyen mediante primas a un fondo común administrado por el asegurador para indemnizar pérdidas.',
                  sourceRef: 'Lám. 10',
                },
                {
                  label: 'Interés Asegurable (Art. II inc. d)',
                  text: 'Interés económico legítimo en la preservación del objeto o persona asegurada, que justifica la validez del contrato.',
                  sourceRef: 'Lám. 10',
                },
                {
                  label: 'Causa Adecuada (Art. II inc. e)',
                  text: 'Relación de causalidad entre el siniestro y el riesgo cubierto: debe determinarse el evento principal que desencadena directamente el siniestro y verificar que esté contemplado en cobertura.',
                  sourceRef: 'Lám. 11',
                },
                {
                  label: 'Interpretación a favor del asegurado (Art. II inc. f)',
                  text: 'Ante ambigüedad o duda en estipulaciones, se interpreta en el sentido más favorable al asegurado, pues no redacta el contrato y está en desventaja frente al asegurador.',
                  sourceRef: 'Lám. 11',
                },
              ],
            },
          ],
        },
        {
          id: 'c2-m2-s2',
          code: '2.2',
          title: 'Las 9 Reglas de Interpretación del Contrato de Seguro (Art. IV LCS)',
          sourceRef: 'Lám. 12',
          blocks: [
            {
              kind: 'bullets',
              ordered: true,
              items: [
                { text: 'Todas las cuestiones jurídicas se rigen por esta Ley (LCS).' },
                { text: 'Las cláusulas contrarias a la Ley son **nulas**.' },
                { text: 'Los términos ambiguos se interpretan **a favor del asegurado**.' },
                { text: 'El **uso, la práctica y la costumbre mercantil** prevalecen sobre las palabras.' },
                {
                  text: 'Prevalecen las **condiciones especiales**, sobre las **particulares** y **generales** (`Especiales > Particulares > Generales`).',
                },
                { text: 'La **cobertura, exclusiones y la extensión** se interpretan **literalmente**.' },
                { text: 'Las **cargas** deben ser **razonables**.' },
                {
                  text: 'Para determinar el cumplimiento de una **garantía** se debe tener en cuenta el **cumplimiento sustancial**.',
                },
                {
                  text: '**No se debe sancionar** al asegurado por incumplimiento de garantías que **no hubieran evitado el siniestro**.',
                },
              ],
            },
          ],
        },
        {
          id: 'c2-m2-s3',
          code: '2.3',
          title: 'Caracteres Notorios y Cláusulas de Garantía (Art. 28° LCS)',
          sourceRef: 'Lám. 13',
          badge: {
            kind: 'errata',
            label: 'Fe de Erratas',
            detail: 'Lám. 13 numera este acápite como "16." por errata de edición del PDF.',
          },
          blocks: [
            {
              kind: 'rule',
              id: 'c2-rule-art28',
              title: 'Regla de Caracteres Notorios y Garantías (Art. 28° LCS)',
              condition:
                'Una cláusula de **caducidad, suspensión o exclusión de cobertura** (en condiciones generales, particulares o anexos) NO está impresa en caracteres notorios que se destaquen del resto del texto.',
              then: 'Se tiene por **NO ESCRITA**.',
              exception:
                'Si se imponen **cláusulas de garantía** (cargas adicionales y especiales que condicionan cobertura), debe **destacarse su existencia en la parte frontal de la póliza**.',
              sourceRef: 'Art. 28° LCS · Lám. 13',
              priority: 'high',
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO III: DURACIÓN, VIGENCIA, FIN Y RENOVACIÓN DEL CONTRATO
     * =================================================================== */
    {
      id: 'c2-m3',
      courseId: 'c2',
      order: 3,
      code: 'Módulo III',
      title: 'Duración, Vigencia, Fin y Renovación del Contrato',
      sourceRef: 'Láms. 14–18 · Guía Mód. II',
      summary:
        'Consensualidad (Art. 4°), solicitud no vinculante (Art. 5°), duración presunta de 1 año (Art. 48°), horario 12:00 h a 12:00 h (Art. 49°), resolución sin causa (Art. 50° + Art. 34.4 Res. 4143-2019) y renovación automática con modificaciones (Art. 7°).',
      syllabusTopics: [
        '3.1 Inicio del contrato (consensualidad, Art. 4° LCS) y solicitud no vinculante (Art. 5° LCS) (Lám. 15)',
        '3.2 Duración presunta (Art. 48° LCS) y comienzo y fin de la cobertura (Art. 49° LCS) (Lám. 16)',
        '3.3 Fin del contrato: resolución sin expresión de causa (Art. 50° LCS) y excepciones en Vida, Salud y Cauciones (Art. 34.4 Res. SBS 4143-2019) (Lám. 17)',
        '3.4 Renovación automática y modificación de condiciones (Art. 7° LCS) (Lám. 18)',
      ],
      subsections: [
        {
          id: 'c2-m3-s1',
          code: '3.1 – 3.2',
          title: 'Consensualidad, Solicitud, Duración y Horario de Cobertura',
          sourceRef: 'Láms. 15–16',
          blocks: [
            {
              kind: 'bullets',
              items: [
                {
                  label: 'Inicio del Contrato (Art. 4° LCS)',
                  text: 'Se celebra con el **acuerdo de las partes (consensual)**, aunque no se haya emitido póliza ni pagado prima. Posponer inicio de vigencia no afecta el carácter consensual. Su existencia puede probarse por **cualquier medio**.',
                  sourceRef: 'Lám. 15',
                },
                {
                  label: 'Solicitud No Vinculante (Art. 5° LCS)',
                  text: 'La solicitud del seguro, cualquiera sea su forma, **no obliga** al contratante ni al asegurador.',
                  sourceRef: 'Lám. 15',
                },
                {
                  label: 'Duración del Contrato (Art. 48° LCS)',
                  text: 'Se presume que dura **un (1) año**, salvo pacto distinto.',
                  sourceRef: 'Lám. 16',
                },
                {
                  label: 'Comienzo y Fin de la Cobertura (Art. 49° LCS)',
                  text: 'Comienza a las **12:00 horas** del primer día de vigencia y termina a las **12:00 horas** del último día de vigencia, salvo pacto en contrario.',
                  sourceRef: 'Lám. 16',
                },
              ],
            },
          ],
        },
        {
          id: 'c2-m3-s2',
          code: '3.3 – 3.4',
          title: 'Resolución sin Expresión de Causa y Renovación Automática',
          sourceRef: 'Láms. 17–18',
          blocks: [
            {
              kind: 'rule',
              id: 'c2-rule-res50',
              title: 'Resolución sin Expresión de Causa (Art. 50° LCS + Art. 34.4 Res. SBS 4143-2019)',
              condition: 'Cualquiera de las partes desea resolver el contrato sin expresar causa.',
              then: '**Asegurador:** preaviso mínimo de **30 días calendario** y reembolso de prima proporcional por plazo no corrido. **Contratante:** asegurador tiene derecho a la prima devengada por el tiempo transcurrido.',
              exception:
                'En seguros de **Vida, Salud y Cauciones**, la resolución sin expresión de causa **solo puede ser invocada por el asegurado y/o contratante** (prohibida para la aseguradora).',
              deadline: 'Preaviso ≥ 30d cal.',
              sourceRef: 'Art. 50° LCS; Art. 34.4 Res. 4143-2019 · Lám. 17',
              priority: 'high',
            },
            {
              kind: 'rule',
              id: 'c2-rule-renov',
              title: 'Modificaciones en Renovación Automática (Art. 7° LCS)',
              condition:
                'La póliza incluye cláusula de renovación automática y el asegurador desea incorporar **modificaciones** al renovar.',
              then: '1) Avisa con **45 días calendario** de anticipación en **caracteres destacados**; 2) el contratante tiene **30 días calendario** para rechazar (si no rechaza, se entienden aceptadas); 3) aceptadas, emite la póliza con las modificaciones en **caracteres notorios**.',
              deadline: '45d aviso → 30d rechazo',
              sourceRef: 'Art. 7° LCS · Lám. 18',
              priority: 'high',
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO IV: TRANSPARENCIA EN LOS SEGUROS (Lám. 19–24)
     * =================================================================== */
    {
      id: 'c2-m4',
      courseId: 'c2',
      order: 4,
      code: 'Módulo IV',
      title: 'Transparencia en los Seguros',
      sourceRef: 'Láms. 19–24 · Guía Mód. II',
      summary:
        'Contratos de adhesión (ventajas y desventajas), cláusulas abusivas (Art. 39° LCS), los 8 supuestos de cláusulas prohibidas (Art. 40° LCS) y derecho de arrepentimiento (Art. 41° LCS).',
      syllabusTopics: [
        '4.1 Contratos de adhesión: definición, ventajas y desventajas (Lám. 20)',
        '4.2 Cláusulas abusivas: rasgos generales y regulación del Art. 39° LCS (Lám. 21–22)',
        '4.3 Cláusulas prohibidas: los 8 supuestos del Art. 40° LCS (Lám. 23)',
        '4.4 Derecho de arrepentimiento (Art. 41° LCS) (Lám. 24)',
      ],
      subsections: [
        {
          id: 'c2-m4-s1',
          code: '4.1 – 4.2',
          title: 'Contratos de Adhesión y Cláusulas Abusivas (Art. 39° LCS)',
          sourceRef: 'Láms. 20–22',
          blocks: [
            {
              kind: 'bullets',
              title: 'Contratos de Adhesión (Lám. 20)',
              items: [
                {
                  label: 'Naturaleza',
                  text: 'Esquema que evita negociaciones y acelera el tráfico mercantil.',
                },
                {
                  label: 'Ventajas',
                  text: 'Celeridad, falta de regateo, facilidades para negocios en lugares lejanos y reducción de costos.',
                },
                {
                  label: 'Desventajas',
                  text: 'Pérdida de negociación, debilitamiento de autonomía, inferioridad de la contraparte, posible opresión y riesgo de cláusulas vejatorias o abusivas.',
                },
              ],
            },
            {
              kind: 'bullets',
              title: 'Cláusulas Abusivas — Art. 39° LCS (Láms. 21–22)',
              items: [
                {
                  label: 'Característica y denominaciones',
                  text: 'Conocidas como *vejatorias, lesivas, gravosas, leoninas*. Su rasgo principal es la **desproporcionalidad** entre derechos/cargas del contratante y de la empresa redactora.',
                },
                {
                  label: 'Definición legal y sanción',
                  text: 'Estipulaciones **no negociadas** que, **aun cuando no hayan sido observadas por la SBS**, causen en perjuicio del asegurado un **desequilibrio importante**. Son **NULAS de pleno derecho**.',
                },
                {
                  label: 'Intervención de corredor/bróker',
                  text: 'La participación del **bróker NO impide** que una cláusula pueda ser declarada **abusiva**.',
                },
              ],
            },
          ],
        },
        {
          id: 'c2-m4-s2',
          code: '4.3 – 4.4',
          title: 'Las 8 Cláusulas Prohibidas (Art. 40°) y Derecho de Arrepentimiento (Art. 41°)',
          sourceRef: 'Láms. 23–24',
          blocks: [
            {
              kind: 'bullets',
              title: 'Art. 40° LCS — Prohíbe pactar cláusulas que (a–h):',
              items: [
                { label: 'a)', text: 'Renuncien a leyes o jurisdicción que favorezcan al asegurado.' },
                { label: 'b)', text: 'Cambien los plazos de prescripción legal.' },
                { label: 'c)', text: 'Limiten el acceso judicial antes del siniestro.' },
                { label: 'd)', text: 'Hagan perder derechos por cargas desproporcionadas.' },
                { label: 'e)', text: 'Restrinjan pruebas o inviertan la carga de la prueba.' },
                { label: 'f)', text: 'Impongan sanciones por cargas imposibles o excesivas.' },
                {
                  label: 'g)',
                  text: 'Hagan perder derechos por violar normas, **salvo delito o causa del siniestro**.',
                },
                { label: 'h)', text: 'Otras que la SBS considere abusivas.' },
              ],
            },
            {
              kind: 'rule',
              id: 'c2-rule-arrep',
              title: 'Derecho de Arrepentimiento (Art. 41° LCS)',
              condition:
                'La oferta del seguro se efectuó **fuera de los locales** de la aseguradora/corredor o mediante **promotores de venta** (debe entregarse información por escrito).',
              then: 'El tomador puede resolver **sin expresión de causa** dentro de los **15 días calendario** siguientes a la recepción de la póliza o nota de cobertura provisional, y el asegurador debe **devolver íntegramente la prima recibida**.',
              deadline: '15d cal.',
              sourceRef: 'Art. 41° LCS · Lám. 24',
              priority: 'high',
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO V: RETICENCIA Y DECLARACIÓN INEXACTA (Lám. 25–28)
     * =================================================================== */
    {
      id: 'c2-m5',
      courseId: 'c2',
      order: 5,
      code: 'Módulo V',
      title: 'Reticencia y Declaración Inexacta',
      sourceRef: 'Láms. 25–28 · Guía Mód. II',
      summary:
        'Definiciones exactas, efectos con dolo o culpa inexcusable, régimen no doloso antes (30d→10d→30d) y después del siniestro (reducción proporcional) e indisputabilidad en Vida (Art. 122° LCS).',
      syllabusTopics: [
        '5.1 Definiciones exactas de declaración inexacta y reticencia (Lám. 26)',
        '5.2 Reticencia y/o declaración inexacta con dolo o culpa inexcusable (Lám. 27)',
        '5.3 Reticencia y declaración inexacta no dolosa: antes y después del siniestro (Lám. 28)',
        '5.4 Indisputabilidad o incontestabilidad en seguros de vida (Art. 122° LCS) (Lám. 28)',
      ],
      subsections: [
        {
          id: 'c2-m5-s1',
          code: '5.1 – 5.4',
          title: 'Definiciones y los 4 Escenarios Jurídicos',
          sourceRef: 'Láms. 26–28',
          blocks: [
            {
              kind: 'bullets',
              items: [
                {
                  label: 'Declaración Inexacta',
                  text: 'Falta de veracidad en las declaraciones del asegurado respecto a las circunstancias por él conocidas que pudiesen influir en la valoración del riesgo.',
                  sourceRef: 'Lám. 26',
                },
                {
                  label: 'Reticencia',
                  text: 'Ocultación efectuada por el asegurado al exponer la naturaleza o las características del riesgo.',
                  sourceRef: 'Lám. 26',
                },
              ],
            },
            {
              kind: 'rule',
              id: 'c2-rule-ret-dolo',
              title: 'Reticencia / Declaración Inexacta con Dolo o Culpa Inexcusable',
              condition:
                'El asegurador prueba (carga de la prueba a su cargo) dolo o culpa inexcusable en la reticencia o declaración inexacta.',
              then: 'El contrato es **NULO** y el asegurador se queda o puede cobrar el **100% de la prima del primer año**. Debe invocarla dentro de **30 días calendario** desde que toma conocimiento.',
              exception:
                'Si transcurren los **30 días** sin invocarla, **los siniestros quedan aprobados**.',
              deadline: '30d cal.',
              sourceRef: 'LCS · Lám. 27',
              priority: 'high',
            },
            {
              kind: 'rule',
              id: 'c2-rule-ret-nodolo',
              title: 'Reticencia / Declaración Inexacta NO Dolosa',
              condition:
                'Se constata falta de dolo **ANTES** del siniestro vs. **DESPUÉS** del siniestro.',
              then: '**Antes del siniestro:** asegurador ofrece revisión en **30d cal.** → asegurado tiene **10d cal.** para responder → si no acepta, asegurador tiene **30d cal.** (desde vencidos los 10d) para resolver. **Después del siniestro:** el contrato sigue válido y la indemnización se **reduce en proporción** a la prima que se hubiera cobrado (ej. prima S/ 4,000 vs. S/ 5,000 = 80% → daño S/ 100,000 paga S/ 80,000).',
              deadline: '30d → 10d → 30d',
              sourceRef: 'LCS · Lám. 28 · Guía',
              priority: 'high',
            },
            {
              kind: 'rule',
              id: 'c2-rule-indisp',
              title: 'Indisputabilidad / Incontestabilidad en Seguros de Vida (Art. 122° LCS)',
              condition:
                'En un **seguro de vida**, transcurren **2 años** desde la celebración del contrato.',
              then: 'El asegurador **no puede invocar** la reticencia o falsa declaración.',
              exception: '**NO aplica cuando es dolosa** (el dolo nunca prescribe vía indisputabilidad).',
              deadline: '2 años',
              sourceRef: 'Art. 122° LCS · Lám. 28',
              priority: 'high',
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO VI: PRIMAS — PAGO, SUSPENSIÓN, REHABILITACIÓN, RESOLUCIÓN, EXTINCIÓN
     * =================================================================== */
    {
      id: 'c2-m6',
      courseId: 'c2',
      order: 6,
      code: 'Módulo VI',
      title: 'Primas: Pago, Suspensión, Rehabilitación, Resolución y Extinción',
      sourceRef: 'Láms. 29–33 · Guía Mód. III',
      summary:
        'Incumplimiento de pago, período de gracia de 30 días, doble filtro de suspensión (comunicación cierta y pago proporcional), extinción a los 90 días (previa suspensión), rehabilitación a las 0:00 h del día siguiente y resolución a los 30 días.',
      syllabusTopics: [
        '6.1 Flujo del incumplimiento de pago, período de gracia y doble filtro de suspensión (Art. 21° LCS) (Lám. 30–32)',
        '6.2 Extinción del contrato por falta de reclamo de prima (Art. 21° LCS) (Lám. 30–32)',
        '6.3 Rehabilitación de la cobertura hacia el futuro (Art. 22° LCS) (Lám. 33)',
        '6.4 Resolución del contrato durante la suspensión (Art. 23° LCS) (Lám. 33)',
      ],
      subsections: [
        {
          id: 'c2-m6-s1',
          code: '6.1 – 6.4',
          title: 'Ciclo Completo de la Mora de Prima (Arts. 21°, 22° y 23° LCS)',
          sourceRef: 'Láms. 30–33',
          blocks: [
            {
              kind: 'rule',
              id: 'c2-rule-susp',
              title: 'Suspensión de Cobertura por Incumplimiento de Pago (Art. 21° LCS)',
              condition:
                'Transcurren **30 días calendario** de incumplimiento desde el vencimiento (salvo plazo adicional pactado) Y el asegurador cursó **comunicación cierta** indicando incumplimiento, consecuencias y plazo antes de suspender.',
              then: 'Opera la **suspensión automática** de cobertura; el asegurador no responde por siniestros ocurridos durante la suspensión válida.',
              exception:
                'Doble filtro obligatorio: (1) si **NO hay comunicación cierta**, la cobertura sigue vigente; (2) **NO aplica suspensión** si el contratante pagó proporcionalmente una prima **igual o mayor al período corrido** del contrato.',
              deadline: '30d cal. + 2 filtros',
              sourceRef: 'Art. 21° LCS · Láms. 30–32',
              priority: 'high',
            },
            {
              kind: 'rule',
              id: 'c2-rule-ext',
              title: 'Extinción por Falta de Reclamo de Prima (Art. 21° LCS)',
              condition:
                'El contrato ya fue **suspendido** válidamente y el asegurador no reclama el pago de la prima dentro de los **90 días calendario** siguientes al vencimiento del plazo.',
              then: 'El contrato queda **extinguido**.',
              exception:
                'Regla clave de examen (Lám. 31): **Primero se debe SUSPENDER el contrato, para que luego se pueda EXTINGUIR.**',
              deadline: '90d cal.',
              sourceRef: 'Art. 21° LCS · Láms. 30–32',
              priority: 'high',
            },
            {
              kind: 'rule',
              id: 'c2-rule-rehab',
              title: 'Rehabilitación (Art. 22°) y Resolución en Suspenso (Art. 23° LCS)',
              condition:
                'La cobertura se encuentra suspendida y (a) el contratante paga el total de cuotas vencidas, o (b) el asegurador opta por resolver el contrato.',
              then: '**Rehabilitación (Art. 22°):** aplica **hacia el futuro** desde las **0:00 horas del día siguiente** a la cancelación total. **Resolución (Art. 23°):** surte efecto **30 días calendario** después de que el contratante recibe la comunicación del asegurador.',
              deadline: '0:00 h día sig. / 30d cal.',
              sourceRef: 'Arts. 22° y 23° LCS · Lám. 33',
              priority: 'high',
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO VII: ATENCIÓN Y LIQUIDACIÓN DE SINIESTROS (Lám. 34–43)
     * =================================================================== */
    {
      id: 'c2-m7',
      courseId: 'c2',
      order: 7,
      code: 'Módulo VII',
      title: 'Atención y Liquidación de Siniestros',
      sourceRef: 'Láms. 34–43 · Guía Mód. III',
      summary:
        'Plazos de aviso por ramo, consecuencias por aviso extemporáneo según culpa, liquidación sin y con ajustador, estatuto del ajustador (Arts. 38° y 75° LCS), interés moratorio 1.5×, gastos Art. 97°/92°, exclusiones y formalidad del rechazo.',
      syllabusTopics: [
        '7.1 Aviso del siniestro (Art. 68° LCS; Art. 3° Res. SBS 3202-2013) y sanciones/excepciones por aviso extemporáneo (Lám. 35–36)',
        '7.2 Liquidación del siniestro sin ajustador (Art. 11° Res. SBS 3202-2013) (Lám. 37)',
        '7.3 Intermediarios y auxiliares de seguros (Ley N° 26702, Arts. 335° y 336°) (Lám. 38)',
        '7.4 Estatuto y participación del ajustador de siniestros (Arts. 38° y 75° LCS) y flujo con Convenio de Ajuste (Lám. 39–41)',
        '7.5 Indemnización, interés moratorio, pago a cuenta, gastos de verificación/liquidación (Art. 97° LCS) y salvamento (Art. 92° LCS) (Lám. 42)',
        '7.6 Exclusión del pago (Arts. 69°, 73° y 91° LCS) y requisitos formales del rechazo (Art. 15° Res. SBS 3202-2013) (Lám. 43)',
      ],
      subsections: [
        {
          id: 'c2-m7-s1',
          code: '7.1',
          title: 'Aviso del Siniestro y Régimen de Aviso Extemporáneo',
          sourceRef: 'Láms. 35–36 · Art. 68° LCS · Art. 3° Res. 3202-2013',
          blocks: [
            {
              kind: 'callout',
              tone: 'info',
              title: 'Regla reglamentaria de cómputo (Art. 2° inc. f Res. SBS N° 3202-2013)',
              body: 'En la LCS y la Res. SBS N° 3202-2013 los plazos se computan en **días calendario**; si el último día es inhábil, vence el **primer día hábil siguiente**.',
              sourceRef: 'Guía Anexo',
            },
            {
              kind: 'bullets',
              title: 'Quién avisa y plazos exactos por ramo',
              items: [
                {
                  label: 'Quién da el aviso (Art. 68° LCS)',
                  text: 'El asegurado (**incluso un tercero**) debe reportar el siniestro según plazos SBS.',
                },
                {
                  label: 'Daños patrimoniales',
                  text: 'En cuanto toma conocimiento, **máximo 3 días calendario**.',
                },
                {
                  label: 'Vehículos y Transportes',
                  text: 'En el **plazo más breve posible**.',
                },
                {
                  label: 'Seguros Personales',
                  text: '**7 días calendario** desde el conocimiento del beneficio.',
                },
              ],
            },
            {
              kind: 'table',
              id: 'c2-t-aviso-culpa',
              title: 'Consecuencias por Aviso Extemporáneo según Nivel de Culpa',
              headers: ['Nivel de Culpa', 'Consecuencia General', 'Excepciones / Salvedades'],
              rows: [
                [
                  '**Culpa leve** (negligencia o simple descuido)',
                  'No pierde el derecho. Aseguradora puede **reducir la indemnización hasta el monto del perjuicio** si afectó la verificación.',
                  'No reduce si no influyó en verificación; cobertura subsiste si demuestra falta de culpa o **caso fortuito, fuerza mayor o imposibilidad de hecho**.',
                ],
                [
                  '**Culpa inexcusable** (negligencia grave)',
                  '**Pierde el derecho** a la indemnización.',
                  'No pierde si (1) el retraso **no afectó** la verificación, o (2) se prueba que el asegurador **tuvo conocimiento por otro medio**.',
                ],
                [
                  '**Dolo** (engaño intencional para beneficio indebido)',
                  'Aseguradora queda **liberada** (pierde el derecho a indemnización).',
                  'En el cuadro detallado de Lám. 36 se consigna la salvedad de prueba de conocimiento por otro medio (en Lám. 35 figura regla general de pérdida del derecho).',
                ],
              ],
              sourceRef: 'Láms. 35–36',
            },
          ],
        },
        {
          id: 'c2-m7-s2',
          code: '7.2 – 7.4',
          title: 'Liquidación Sin Ajustador, Intermediarios/Auxiliares y Flujo Con Ajustador',
          sourceRef: 'Láms. 37–41',
          blocks: [
            {
              kind: 'rule',
              id: 'c2-rule-sin-aj',
              title: 'Liquidación SIN Ajustador (Art. 11° Res. SBS N° 3202-2013)',
              condition: 'El asegurado entrega la documentación completa exigida en la póliza.',
              then: 'La aseguradora tiene **30 días calendario** para pronunciarse (silencio = **Siniestro CONSENTIDO**) y pagar en máx. **30 días calendario** desde el consentimiento.',
              exception:
                'Puede pedir aclaraciones o precisiones adicionales dentro de los **primeros 20 días calendario**, lo cual **suspende** el plazo de 30 días.',
              deadline: '20d aclar. / 30d pron. / 30d pago',
              sourceRef: 'Art. 11° Res. 3202-2013 · Lám. 37',
              priority: 'high',
            },
            {
              kind: 'bullets',
              title: 'Intermediarios y Auxiliares (Ley N° 26702, Arts. 335° y 336° — Lám. 38)',
              items: [
                {
                  label: 'Intermediarios',
                  text: 'Corredores de Seguros y Corredores de Reaseguros.',
                },
                {
                  label: 'Auxiliares',
                  text: 'Ajustadores de Siniestros y Peritos de Seguros.',
                },
              ],
            },
            {
              kind: 'bullets',
              title: 'Estatuto del Ajustador (Art. 38° LCS — Lám. 39)',
              items: [
                {
                  text: 'Actuación **técnica, independiente e imparcial**; la **violación reiterada** acarrea **revocación definitiva** de su autorización por la SBS.',
                },
                {
                  text: 'Es **nula** toda cláusula que prohíba o restrinja el derecho del asegurado a participar en la designación del ajustador tras el siniestro.',
                },
              ],
            },
            {
              kind: 'bullets',
              ordered: true,
              title: 'Flujo Con Ajustador (Art. 75° LCS y Res. SBS N° 3202-2013 — Láms. 40–41)',
              items: [
                {
                  label: 'Terna y común acuerdo',
                  text: 'Dentro del **1er día**, el asegurador propone una **terna de 3 ajustadores**; designación de común acuerdo en máx. **3 días calendario** desde aviso/conocimiento.',
                },
                {
                  label: 'Opinión no vinculante',
                  text: 'El ajustador se pronuncia sobre procedencia o rechazo; **su opinión NO es vinculante**.',
                },
                {
                  label: 'Aclaraciones e Informe + Convenio (20d)',
                  text: 'Tiene **20 días calendario** desde documentos completos (debe pedir aclaraciones antes de vencer esos 20 días). Entrega informes (parciales/finales) **simultáneamente a asegurador y asegurado**, incluyendo **Convenio de Ajuste** aprobado por el asegurado.',
                },
                {
                  label: 'Pronunciamiento aseguradora (10d)',
                  text: 'Recibido informe/convenio, la aseguradora tiene **10 días calendario** para aprobar, rechazar, proponer nuevo monto o ir a arbitraje/juicio. Si aprueba o no rechaza = **Siniestro CONSENTIDO**.',
                },
                {
                  label: 'Discrepancia y pago (30d)',
                  text: 'Ante desacuerdo con el informe, cualquiera puede designar otro ajustador para nuevo ajuste o acudir a solución de controversias. Pago máximo en **30 días calendario** desde el consentimiento.',
                },
              ],
            },
          ],
        },
        {
          id: 'c2-m7-s3',
          code: '7.5 – 7.6',
          title: 'Indemnización, Intereses, Gastos, Exclusiones y Rechazo Formal',
          sourceRef: 'Láms. 42–43',
          blocks: [
            {
              kind: 'bullets',
              title: 'Indemnización, Interés Moratorio y Gastos (Lám. 42)',
              items: [
                {
                  label: 'Interés moratorio',
                  text: 'Si no paga dentro de los **30 días** tras el consentimiento: **1.5 veces la tasa promedio para operaciones activas en el Perú**.',
                },
                {
                  label: 'Pago a cuenta',
                  text: 'Procede solicitarlo cuando el ajustador ya se pronunció a favor del siniestro.',
                },
                {
                  label: 'Gastos de verificación y liquidación (Art. 97° LCS)',
                  text: 'Asumidos por el **asegurador** y **NO forman parte de la suma asegurada**.',
                },
                {
                  label: 'Gastos al impugnar rechazo',
                  text: 'Junto con la impugnación, el asegurado puede reclamar los gastos incurridos para acreditar procedencia.',
                },
                {
                  label: 'Gastos de salvamento (Art. 92° LCS)',
                  text: 'El asegurado puede cobrar gastos de salvamento que sirvieron para evitar o disminuir el valor de los daños.',
                },
              ],
            },
            {
              kind: 'bullets',
              title: 'Exclusión del Pago y Formalidad del Rechazo (Lám. 43)',
              items: [
                {
                  label: 'Fraude o pruebas falsas (Arts. 69° y 73° LCS)',
                  text: 'El asegurado pierde el derecho si actúa fraudulentamente, exagera daños o emplea medios falsos.',
                },
                {
                  label: 'Provocación del siniestro (Art. 91° LCS)',
                  text: 'El asegurador queda liberado si asegurado o beneficiario provoca el siniestro con **dolo o culpa grave**.',
                },
                {
                  label: 'Requisitos formales del rechazo (Art. 15° Res. SBS N° 3202-2013)',
                  text: '(1) **Fundamentado**; (2) notificado en las **direcciones pactadas** adjuntando **copia de los sustentos**; (3) si hubo intermediación, **copia obligatoria al corredor** para su labor de asesoramiento.',
                },
              ],
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO VIII: MECANISMOS DE SOLUCIÓN DE CONTROVERSIAS (Lám. 44–46)
     * =================================================================== */
    {
      id: 'c2-m8',
      courseId: 'c2',
      order: 8,
      code: 'Módulo VIII',
      title: 'Mecanismos de Solución de Controversias',
      sourceRef: 'Láms. 44–46 · Guía Mód. III',
      summary:
        'Las 8 vías de reclamo ante disconformidad y los plazos, topes de cuantía, competencias y exclusiones de Defensoría del Asegurado, Indecopi, SUSALUD, Arbitraje y Poder Judicial.',
      syllabusTopics: [
        '8.1 Las 8 vías disponibles ante disconformidad del asegurado (Lám. 45)',
        '8.2 Plazos, topes de cuantía, competencias y exclusiones por instancia (Lám. 46)',
      ],
      subsections: [
        {
          id: 'c2-m8-s1',
          code: '8.1 – 8.2',
          title: 'Las 8 Vías y Reglas de Competencia',
          sourceRef: 'Láms. 45–46',
          blocks: [
            {
              kind: 'bullets',
              ordered: true,
              title: 'Las 8 vías disponibles ante disconformidad (Lám. 45)',
              items: [
                { text: 'Plataforma de Atención de Reclamos de la Aseguradora.' },
                { text: 'Plataforma de Atención al Usuario SBS.' },
                { text: 'Defensoría del Asegurado.' },
                { text: 'Indecopi.' },
                { text: 'SUSALUD.' },
                { text: 'Conciliación.' },
                { text: 'Arbitraje.' },
                { text: 'Poder Judicial.' },
              ],
            },
            {
              kind: 'table',
              id: 'c2-t-controversias',
              title: 'Plazos, Cuantía y Exclusiones por Instancia',
              headers: ['Instancia', 'Plazo', 'Competencia / Tope', 'Exclusiones'],
              rows: [
                [
                  '**Defensoría del Asegurado**',
                  '2 años',
                  'Hasta **US$ 50,000**',
                  'Excluye **EPS, SCTR, Invalidez y Sobrevivencia del SNP y SPP**.',
                ],
                [
                  '**Indecopi**',
                  '2 años',
                  'Consumidores finales (PN, microempresas y empresas con asimetría informativa)',
                  'Excluye **Seguros de Salud**.',
                ],
                [
                  '**SUSALUD**',
                  '4 años',
                  '**IAFAS e IPRESS** (materia de salud)',
                  'Solo materia de salud.',
                ],
                ['**Arbitraje**', '10 años', 'Requiere convenio arbitral', 'Sujeto a convenio arbitral.'],
                ['**Poder Judicial**', '10 años', 'Competencia judicial general, sin tope', 'Ninguna.'],
              ],
              sourceRef: 'Lám. 46',
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO IX: REGLAMENTOS APLICABLES A CORREDORES Y AUXILIARES (Lám. 47–70)
     * =================================================================== */
    {
      id: 'c2-m9',
      courseId: 'c2',
      order: 9,
      code: 'Módulo IX',
      title: 'Reglamentos Aplicables a Corredores y Auxiliares de Seguros',
      sourceRef: 'Láms. 47–70 · Guía Mód. IV',
      summary:
        'Régimen integral de Res. SBS N° 808-2019 (Registro, Secciones I–IV, requisitos PN/PJ, manuales, inscripción 60/90 días hábiles, habilitación 6 meses) y Res. SBS N° 809-2019 (intermediación, 4 modalidades, deberes, segmentación, RC Profesional, capacitaciones, referenciación, prohibiciones e infracciones).',
      syllabusTopics: [
        '9.1 Marco regulatorio: Res. SBS N° 808-2019 y Res. SBS N° 809-2019 (Lám. 48)',
        '9.2 Res. SBS N° 808-2019 (Registro): glosario, Secciones I–IV, requisitos PN/PJ, manuales/Código de Conducta, inscripción/habilitación (párrafo 10.5) e infracciones (Lám. 49–58)',
        '9.3 Res. SBS N° 809-2019 (Supervisión y Control): Art. 13° y 4.3, 4 modalidades Art. 19°, deberes, segmentación, RC Profesional, capacitaciones Art. 24°, referenciación Art. 36°, prohibiciones/conflicto familiar e infracciones (Lám. 59–70)',
      ],
      subsections: [
        {
          id: 'c2-m9-s1',
          code: '9.1 – 9.2',
          title: 'Res. SBS N° 808-2019 — Reglamento del Registro',
          sourceRef: 'Láms. 48–58 · Guía 4.1–4.2',
          blocks: [
            {
              kind: 'paragraph',
              text: 'Tanto la **Res. SBS N° 808-2019** (Registro) como la **Res. SBS N° 809-2019** (Supervisión y Control) fueron emitidas el **27 de febrero de 2019** y publicadas en el Diario Oficial *El Peruano* el **07 de marzo de 2019**.',
              sourceRef: 'Lám. 48 · Guía 4.1',
            },
            {
              kind: 'glossary',
              id: 'c2-glo-808',
              title: 'Glosario Clave (Lám. 50)',
              items: [
                {
                  term: 'Área técnica',
                  definition:
                    'Área especializada cuyas labores están directamente relacionadas al objeto principal (prestación de servicios de intermediación y asesoría en seguros) de una aseguradora, corredora de seguros/reaseguros o empresa auxiliar.',
                },
                {
                  term: 'Ajustadores de siniestros',
                  definition:
                    'PN o PJ autorizadas por la SBS que investigan las circunstancias del siniestro, determinando si corresponde al riesgo asegurado y está amparado por la cobertura.',
                },
                {
                  term: 'Peritos de seguros',
                  definition:
                    'PN o PJ autorizadas por la SBS que actúan como inspectores de riesgos, previsores de riesgo y/o inspectores de averías (Art. 344° Ley N° 26702). Comprende peritos generales y marítimos.',
                },
              ],
              sourceRef: 'Lám. 50',
            },
            {
              kind: 'bullets',
              title: 'Estructura del Registro (Art. 4° Res. SBS N° 808-2019 — Láms. 51–52)',
              items: [
                { label: 'Sección I', text: 'Empresas de reaseguros del exterior.' },
                { label: 'Sección II', text: 'Corredores de reaseguros → A: Nacionales | B: Extranjeros.' },
                {
                  label: 'Sección III',
                  text: 'Corredores de seguros → A (PN) y B (PJ): (1) Generales, (2) Personas, (3) Generales y de Personas.',
                },
                {
                  label: 'Sección IV',
                  text: 'Auxiliares de seguros → A (PN) y B (PJ): (1) Ajustadores generales, (2) Ajustadores marítimos, (3) Peritos generales, (4) Peritos marítimos.',
                },
              ],
            },
            {
              kind: 'table',
              id: 'c2-t-req-pnpj',
              title: 'Requisitos de Inscripción: Corredor PN vs. Corredor PJ',
              headers: ['Tipo', 'Requisitos Obligatorios', 'Evaluación SBS'],
              rows: [
                [
                  '**Corredor PN** (Láms. 53, 57)',
                  'Aprobar evaluación de competencias y adjuntar **al menos UNA**: (a) Constancia de **egresado** técnico/universitario; O (b) Certificado de trabajo con experiencia en **área técnica ≥ 5 años dentro de los 7 años anteriores** en el ramo; O (c) Formación especializada: **350 h** (Generales y Personas), **250 h** (solo Generales) o **150 h** (solo Personas).',
                  '**60 días hábiles** desde presentación de documentos.',
                ],
                [
                  '**Corredor PJ** (Láms. 54, 57)',
                  '(1) Proyecto de minuta; (2) **Capital social ≥ 5 UIT vigentes** íntegramente suscrito y pagado en efectivo; (3) **Gerente General**: residente legal domiciliado, corredor autorizado en los ramos solicitados, y **≥ 3 años** de experiencia como corredor O **≥ 3 años en área técnica dentro de los 5 años anteriores**; (4) **Prohibición de doble cargo**: socios, accionistas, directores y gerentes no pueden serlo en otra PJ de la misma naturaleza.',
                  '**90 días hábiles** desde presentación de documentos (Arts. 14.4, 16.3, 17 y 18).',
                ],
              ],
              sourceRef: 'Res. SBS 808-2019 · Láms. 53–54, 57',
            },
            {
              kind: 'bullets',
              title: 'Manuales, Código de Conducta y Habilitación (Láms. 55–56, 58)',
              items: [
                {
                  label: 'Manuales exigidos (disponibles desde 01.08.2019)',
                  text: 'Políticas y procedimientos sobre: (a) oferta de servicios, (b) asesoría/contratación/gestión, (c) prácticas de negocio/transparencia/reclamos, (d) gestión de siniestros; además Manual del **sistema de atención al usuario**, Manual **PLAFT** y **Código de Conducta** (propio o gremial). **Excepción:** no exigibles a **corredores PN exclusivos** de una empresa corredora.',
                  sourceRef: 'Láms. 55–56',
                },
                {
                  label: 'Habilitación en 6 meses (párrafo 10.5)',
                  text: 'Expedida la Resolución SBS, si vencen **6 meses** sin cumplir los 4 actos siguientes, **queda sin efecto**: (1) publicar Resolución en *El Peruano*, (2) pagar contribución proporcional, (3) presentar **póliza de RC profesional** (intermediarios), y (4) informar **RUC**.',
                  sourceRef: 'Lám. 58',
                },
                {
                  label: 'Infracciones de Registro (Res. SBS N° 808-2019)',
                  text: '**Grave (num. 106):** no actualizar o reportar tarde un impedimento sobreviniente. **Muy Grave (num. 4):** presentar documentación falsa para inscribirse.',
                  sourceRef: 'Guía 4.2',
                },
              ],
            },
          ],
        },
        {
          id: 'c2-m9-s2',
          code: '9.3',
          title: 'Res. SBS N° 809-2019 — Supervisión y Control de Corredores y Auxiliares',
          sourceRef: 'Láms. 59–70',
          blocks: [
            {
              kind: 'bullets',
              title: 'Actividades Permitidas, Desempeño Personal y 4 Modalidades (Arts. 4.3, 13° y 19°)',
              items: [
                {
                  label: 'Intermediación y Asesoría independiente (Art. 13°)',
                  text: 'Intermediación: propuestas/trabajos previos, asesoría, gestión y ejecución del contrato (especialmente en siniestros). Asesoría independiente: servicio separado basado en especialidad y experiencia.',
                  sourceRef: 'Lám. 60',
                },
                {
                  label: 'Desempeño directo y personal (Art. 4.3)',
                  text: 'PN no exclusivos deben ejercer directamente; **no pueden contratar a PN no inscritas** para intermediación, peritación o ajuste, **salvo labores netamente administrativas**.',
                  sourceRef: 'Lám. 60',
                },
                {
                  label: 'Las 4 Modalidades de Intermediación (Art. 19° — Lám. 61)',
                  text: '(1) **Personal de la corredora** (contrato laboral); (2) **Convenios de intermediación conjunta** (entre corredores PN o PJ, fijando funciones, comisiones y comunicación, a disposición SBS); (3) **Promotores de venta** (PN bajo responsabilidad de la corredora, con registro, código, identificación, registro de ventas/capacitaciones y **exclusividad**: no pueden servir a otro corredor); (4) **Puntos de venta** (en locales de otras empresas, supervisados por la corredora).',
                },
              ],
            },
            {
              kind: 'bullets',
              ordered: true,
              title: '6 Deberes y Obligaciones del Corredor (Art. 13° — Lám. 62)',
              items: [
                { text: 'Asesorar a potenciales asegurados (cobertura básica, adicionales, exclusiones, deducibles) para una decisión informada.' },
                { text: 'Presentar un **número suficiente de propuestas (cuadro comparativo)**.' },
                { text: 'Informar sobre la **aprobación o rechazo** de la solicitud.' },
                { text: '**Verificar** que la póliza emitida contenga las coberturas solicitadas.' },
                { text: 'Proporcionar a las aseguradoras información completa y relevante, incluida la **variación del riesgo**.' },
                { text: '**Comunicar los siniestros** a la aseguradora en cuanto haya tomado conocimiento.' },
              ],
            },
            {
              kind: 'bullets',
              title: 'Segmentación por Ingresos y Póliza de RC Profesional (Láms. 63–64)',
              items: [
                {
                  label: 'Segmentación (Lám. 63)',
                  text: '**Segmento 1:** > S/ 10 millones | **Segmento 2:** entre S/ 1 millón y S/ 10 millones | **Segmento 3:** < S/ 1 millón. Define exigencias de gobierno corporativo, reportes, Oficial de Conducta e info web.',
                },
                {
                  label: 'Póliza de RC Profesional (Lám. 64)',
                  text: 'Cubre daños/perjuicios por incumplimiento de deberes, negligencia, impericia, errores y omisiones. Monto mínimo = **mayor** entre **S/ 15,000** (o equiv. ME) y **30% de ingresos operativos anuales previos**, con **tope máximo de S/ 40,000,000**. En PJ comprende a Directores, Gerente, Funcionarios, Promotores de Venta y Trabajadores de sede central.',
                },
              ],
            },
            {
              kind: 'calculator',
              calculatorId: 'broker-rc',
            },
            {
              kind: 'bullets',
              title: 'Capacitaciones (Art. 24°), Referenciación (Art. 36°) y Prohibiciones (Láms. 65–69)',
              items: [
                {
                  label: 'Capacitaciones obligatorias (Art. 24° — Lám. 65)',
                  text: '**Anual** (PN o PJ) para todo el personal y promotores; presencial o virtual, efectiva, medible y con certificación a disposición SBS. **6 temas:** (1) norma relevante, (2) cobertura y exclusiones, (3) derecho de arrepentimiento, (4) pago de prima e incumplimiento, (5) solicitud de cobertura y (6) pago de indemnización y atención de reclamos.',
                },
                {
                  label: 'Referenciación de clientes (Art. 36° — Lám. 66)',
                  text: 'Presentación de clientes por terceros **sin intermediación**. Registro de contratos a disposición SBS (referenciador, N° póliza, riesgo, prima, remuneración). **Pago permitido** en sector privado, **PROHIBIDO en contrataciones públicas**. Cabe entre corredores. Requiere comunicar datos del referenciador al contratante y obtener su **conformidad**.',
                },
                {
                  label: 'Actividades prohibidas y conflicto familiar (Láms. 67–68)',
                  text: 'Prohibido: ejercer vía terceros sin registro; bonos que afecten independencia; ceder/compartir comisiones; intermediar pólizas no inscritas o con aseguradoras no autorizadas; cobrar comisiones prohibidas. **Conflicto familiar:** director/gerente de aseguradora que sea cónyuge o pariente hasta **2° grado de consanguinidad** (padres, hijos, hermanos, abuelos, nietos) o **1° grado de afinidad** (suegros, hijastros) del corredor PN o de directores/gerentes de la corredora.',
                },
                {
                  label: 'Infracciones Res. SBS N° 809-2019 (Lám. 69)',
                  text: '**Leves (2):** (1) no mantener registros SBS; (2) no adjuntar Anexo informativo a la carta de nombramiento. **Graves (6):** (1) póliza RC sin coberturas requeridas; (2) modalidades de intermediación no permitidas; (3) no enviar info de transferencia de cartera; (4) incumplir info previa al contratante; (5) corredor exclusivo que sirve a otra corredora; (6) incumplir plan de comunicaciones ante suspensión. **Muy Grave (1):** **Inducir al contratante y/o asegurado a ocultar información para lograr la cobertura**.',
                },
              ],
            },
          ],
        },
      ],
    },
  ],

  /* =======================================================================
   * ## 3. TABLA MAESTRA: 33 PLAZOS (Sec 3.1) + 16 CIFRAS (Sec 3.2) = 49
   * ===================================================================== */
  masterFacts: [
    // --- 3.1 Consolidado de Plazos Exactos (33 filas íntegras) ---
    {
      id: 'c2-plazo-01',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Duración presunta del contrato',
      value: '1 año',
      triggerOrRule: 'Desde inicio de vigencia (salvo pacto distinto).',
      normAndSource: 'Art. 48° LCS · Lám. 16',
    },
    {
      id: 'c2-plazo-02',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'horario_inmediato',
      concept: 'Comienzo y fin de cobertura',
      value: '12:00 h a 12:00 h',
      triggerOrRule: '12:00 h del primer día a 12:00 h del último día (salvo pacto).',
      normAndSource: 'Art. 49° LCS · Lám. 16',
      priority: 'high',
    },
    {
      id: 'c2-plazo-03',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Preaviso resolución sin causa (asegurador)',
      value: 'Mín. 30 días',
      triggerOrRule: 'Antes de resolver (prohibido en Vida, Salud y Cauciones).',
      normAndSource: 'Art. 50° LCS; Art. 34.4 Res. 4143-2019 · Lám. 17',
      priority: 'high',
    },
    {
      id: 'c2-plazo-04',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Modificación en renovación automática (asegurador)',
      value: 'Mín. 45 días',
      triggerOrRule: 'Anticipación antes de renovar (cambios en caracteres destacados).',
      normAndSource: 'Art. 7° LCS · Lám. 18',
      priority: 'high',
    },
    {
      id: 'c2-plazo-05',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Rechazo de modificaciones en renovación (contratante)',
      value: '30 días',
      triggerOrRule: 'Desde aviso del asegurador (si no rechaza, se entienden aceptadas).',
      normAndSource: 'Art. 7° LCS · Lám. 18',
    },
    {
      id: 'c2-plazo-06',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Derecho de arrepentimiento',
      value: '15 días',
      triggerOrRule: 'Desde recepción de póliza o nota de cobertura provisional (oferta fuera de local o promotores).',
      normAndSource: 'Art. 41° LCS · Lám. 24',
      priority: 'high',
    },
    {
      id: 'c2-plazo-07',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Invocar nulidad por reticencia dolosa / culpa inexcusable',
      value: '30 días',
      triggerOrRule: 'Desde toma de conocimiento del asegurador (silencio = aprueba siniestros).',
      normAndSource: 'LCS · Lám. 27',
      priority: 'high',
    },
    {
      id: 'c2-plazo-08',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Reticencia no dolosa antes del siniestro (revisión)',
      value: '30 d → 10 d → 30 d',
      triggerOrRule: '30d para ofrecer revisión → 10d respuesta asegurado → 30d para resolver tras vencer los 10d.',
      normAndSource: 'LCS · Lám. 28',
      priority: 'high',
    },
    {
      id: 'c2-plazo-09',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Indisputabilidad / Incontestabilidad (Vida)',
      value: '2 años',
      triggerOrRule: 'Desde celebración del contrato (NO aplica si hubo dolo).',
      normAndSource: 'Art. 122° LCS · Lám. 28',
      priority: 'high',
    },
    {
      id: 'c2-plazo-10',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Cobertura de gracia por mora de prima',
      value: '30 días',
      triggerOrRule: 'Desde vencimiento de cuota (salvo plazo adicional pactado; exige doble filtro).',
      normAndSource: 'Art. 21° LCS · Láms. 30–32',
      priority: 'high',
    },
    {
      id: 'c2-plazo-11',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'horario_inmediato',
      concept: 'Rehabilitación tras pago total de cuotas vencidas',
      value: '0:00 horas',
      triggerOrRule: 'Del día siguiente a aquel en que se cancela la obligación (hacia el futuro).',
      normAndSource: 'Art. 22° LCS · Lám. 33',
      priority: 'high',
    },
    {
      id: 'c2-plazo-12',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Resolución durante suspensión por impago',
      value: '30 días',
      triggerOrRule: 'Después de que el contratante recibe la comunicación del asegurador.',
      normAndSource: 'Art. 23° LCS · Lám. 33',
    },
    {
      id: 'c2-plazo-13',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Extinción del contrato por falta de reclamo de prima',
      value: '90 días',
      triggerOrRule: 'Desde vencimiento del plazo (requisito previo: debe haberse suspendido).',
      normAndSource: 'Art. 21° LCS · Láms. 30–32',
      priority: 'high',
    },
    {
      id: 'c2-plazo-14',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Aviso de siniestro — Daños patrimoniales',
      value: 'Máx. 3 días',
      triggerOrRule: 'Desde toma de conocimiento.',
      normAndSource: 'Art. 68° LCS; Art. 3° Res. 3202-2013 · Lám. 35',
      priority: 'high',
    },
    {
      id: 'c2-plazo-15',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'horario_inmediato',
      concept: 'Aviso de siniestro — Vehículos y Transportes',
      value: 'Plazo más breve posible',
      triggerOrRule: 'Desde ocurrencia / conocimiento.',
      normAndSource: 'Art. 3° Res. 3202-2013 · Lám. 35',
    },
    {
      id: 'c2-plazo-16',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Aviso de siniestro — Seguros personales',
      value: '7 días',
      triggerOrRule: 'Desde conocimiento del beneficio.',
      normAndSource: 'Art. 3° Res. 3202-2013 · Lám. 35',
      priority: 'high',
    },
    {
      id: 'c2-plazo-17',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Liquidación SIN ajustador — Aclaraciones',
      value: 'Primeros 20 días',
      triggerOrRule: 'Desde entrega completa de documentos (suspende plazo de 30d).',
      normAndSource: 'Art. 11° Res. 3202-2013 · Lám. 37',
    },
    {
      id: 'c2-plazo-18',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Liquidación SIN ajustador — Pronunciamiento',
      value: '30 días',
      triggerOrRule: 'Desde entrega completa de documentos (silencio = consentido).',
      normAndSource: 'Art. 11° Res. 3202-2013 · Lám. 37',
      priority: 'high',
    },
    {
      id: 'c2-plazo-19',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Con ajustador — Propuesta de terna (3 ajustadores)',
      value: 'Dentro del 1er día',
      triggerOrRule: 'Desde aviso / conocimiento del siniestro.',
      normAndSource: 'Art. 75° LCS · Lám. 40',
    },
    {
      id: 'c2-plazo-20',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Con ajustador — Designación máxima de común acuerdo',
      value: 'Máx. 3 días',
      triggerOrRule: 'Desde aviso del siniestro o conocimiento de la aseguradora.',
      normAndSource: 'Art. 75° LCS · Láms. 40–41',
    },
    {
      id: 'c2-plazo-21',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Con ajustador — Aclaraciones e Informe + Convenio',
      value: '20 días',
      triggerOrRule: 'Desde recepción completa de documentos exigidos en póliza.',
      normAndSource: 'Art. 75° LCS; Res. 3202-2013 · Láms. 40–41',
      priority: 'high',
    },
    {
      id: 'c2-plazo-22',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Con ajustador — Pronunciamiento de aseguradora',
      value: '10 días',
      triggerOrRule: 'Desde informe/convenio (si aprueba o no rechaza = consentido).',
      normAndSource: 'Res. 3202-2013 · Lám. 41',
      priority: 'high',
    },
    {
      id: 'c2-plazo-23',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Pago de indemnización tras consentimiento',
      value: 'Máx. 30 días',
      triggerOrRule: 'Desde que el siniestro queda consentido (mora: 1.5× tasa activa).',
      normAndSource: 'Res. 3202-2013 · Láms. 37, 41–42',
      priority: 'high',
    },
    {
      id: 'c2-plazo-24',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'otro',
      concept: 'Cómputo si último día es inhábil (LCS / Res. 3202)',
      value: 'Primer día hábil sig.',
      triggerOrRule: 'Aplica a plazos en días calendario.',
      normAndSource: 'Art. 2° inc. f Res. 3202-2013 · Guía',
    },
    {
      id: 'c2-plazo-25',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Reclamo ante Defensoría del Asegurado',
      value: '2 años',
      triggerOrRule: 'Desde rechazo o hecho controvertido (tope US$ 50,000; excluye EPS/SCTR/SNP/SPP).',
      normAndSource: 'Curso 2 · Lám. 46',
    },
    {
      id: 'c2-plazo-26',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Reclamo ante Indecopi',
      value: '2 años',
      triggerOrRule: 'Consumidores finales (excluye Seguros de Salud).',
      normAndSource: 'Curso 2 · Lám. 46',
    },
    {
      id: 'c2-plazo-27',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Reclamo ante SUSALUD',
      value: '4 años',
      triggerOrRule: 'Contra IAFAS e IPRESS (materia de salud).',
      normAndSource: 'Curso 2 · Lám. 46',
    },
    {
      id: 'c2-plazo-28',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Arbitraje / Poder Judicial',
      value: '10 años',
      triggerOrRule: 'Prescripción general de acciones (Arbitraje exige convenio).',
      normAndSource: 'Curso 2 · Lám. 46',
    },
    {
      id: 'c2-plazo-29',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'habil',
      concept: 'Evaluación SBS para inscripción Corredor PN',
      value: '60 días hábiles',
      triggerOrRule: 'Desde presentación de documentos (tras aprobar examen).',
      normAndSource: 'Res. SBS 808-2019 · Lám. 57',
      priority: 'high',
    },
    {
      id: 'c2-plazo-30',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'habil',
      concept: 'Evaluación SBS para inscripción Corredor PJ',
      value: '90 días hábiles',
      triggerOrRule: 'Desde presentación de documentos (Arts. 14.4, 16.3, 17 y 18).',
      normAndSource: 'Res. SBS 808-2019 · Lám. 57',
      priority: 'high',
    },
    {
      id: 'c2-plazo-31',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Habilitación tras Resolución SBS (4 requisitos)',
      value: '6 meses',
      triggerOrRule: 'Desde expedición de Resolución SBS (párrafo 10.5; si vence, queda sin efecto).',
      normAndSource: 'Res. SBS 808-2019 · Lám. 58',
      priority: 'high',
    },
    {
      id: 'c2-plazo-32',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'otro',
      concept: 'Manuales y Código de Conducta a disposición SBS',
      value: 'Desde 01.08.2019',
      triggerOrRule: 'Exigible en visitas de inspección (salvo PN exclusivos).',
      normAndSource: 'Res. SBS 808-2019 · Lám. 56',
    },
    {
      id: 'c2-plazo-33',
      courseId: 'c2',
      category: 'plazo',
      dayType: 'otro',
      concept: 'Capacitación obligatoria de personal y promotores',
      value: 'Anual',
      triggerOrRule: 'Todo el personal y promotores; certificada y a disposición SBS (6 temas).',
      normAndSource: 'Art. 24° Res. SBS 809-2019 · Lám. 65',
    },

    // --- 3.2 Consolidado de Cifras, Porcentajes, Montos y Umbrales (16 filas íntegras) ---
    {
      id: 'c2-cifra-01',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Prima retenida/cobrable en reticencia dolosa',
      value: '100% prima del 1er año',
      triggerOrRule: 'Cuando el asegurador prueba dolo o culpa inexcusable en plazo de 30d.',
      normAndSource: 'LCS · Lám. 27',
    },
    {
      id: 'c2-cifra-02',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Interés moratorio por pago tardío (>30d tras consentimiento)',
      value: '1.5× tasa promedio activa',
      triggerOrRule: 'Tasa promedio para operaciones activas en el Perú.',
      normAndSource: 'LCS · Lám. 42',
      priority: 'high',
    },
    {
      id: 'c2-cifra-03',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Terna de ajustadores propuesta por aseguradora',
      value: '3 ajustadores',
      triggerOrRule: 'Propuesta dentro del primer día desde aviso/conocimiento.',
      normAndSource: 'Art. 75° LCS · Lám. 40',
    },
    {
      id: 'c2-cifra-04',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Cuantía máxima Defensoría del Asegurado',
      value: 'US$ 50,000',
      triggerOrRule: 'Tope máximo por reclamo (excluye EPS, SCTR, SNP y SPP).',
      normAndSource: 'Curso 2 · Lám. 46',
      priority: 'high',
    },
    {
      id: 'c2-cifra-05',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Formación especializada Corredor PN (Generales y Personas)',
      value: 'Mín. 350 horas lectivas',
      triggerOrRule: 'Vía alternativa de estudios para rendir evaluación de competencias.',
      normAndSource: 'Res. SBS 808-2019 · Lám. 53',
    },
    {
      id: 'c2-cifra-06',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Formación especializada Corredor PN (Solo Generales)',
      value: 'Mín. 250 horas lectivas',
      triggerOrRule: 'Especialización en ramos de seguros generales.',
      normAndSource: 'Res. SBS 808-2019 · Lám. 53',
    },
    {
      id: 'c2-cifra-07',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Formación especializada Corredor PN (Solo Personas)',
      value: 'Mín. 150 horas lectivas',
      triggerOrRule: 'Especialización en ramos de seguros de personas.',
      normAndSource: 'Res. SBS 808-2019 · Lám. 53',
    },
    {
      id: 'c2-cifra-08',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Experiencia técnica alternativa Corredor PN',
      value: '≥ 5 años en últimos 7 años',
      triggerOrRule: 'En área técnica de aseguradora o corredora nacional en el ramo solicitado.',
      normAndSource: 'Res. SBS 808-2019 · Lám. 53',
    },
    {
      id: 'c2-cifra-09',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Capital social mínimo Corredor PJ',
      value: '≥ 5 UIT vigentes',
      triggerOrRule: 'Íntegramente suscrito y pagado en efectivo.',
      normAndSource: 'Res. SBS 808-2019 · Lám. 54',
      priority: 'high',
    },
    {
      id: 'c2-cifra-10',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Experiencia del Gerente General Corredor PJ',
      value: '≥ 3 años (o 3 en últimos 5 años)',
      triggerOrRule: '3 años como corredor O 3 años en área técnica en los últimos 5 años; residente domiciliado y corredor autorizado.',
      normAndSource: 'Res. SBS 808-2019 · Lám. 54',
    },
    {
      id: 'c2-cifra-11',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Segmento 1 de corredores',
      value: 'Ingresos > S/ 10,000,000',
      triggerOrRule: 'Mayor exigencia de gobierno corporativo y reportes.',
      normAndSource: 'Res. SBS 809-2019 · Lám. 63',
    },
    {
      id: 'c2-cifra-12',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Segmento 2 de corredores',
      value: 'S/ 1,000,000 a S/ 10,000,000',
      triggerOrRule: 'Nivel intermedio de segmentación SBS.',
      normAndSource: 'Res. SBS 809-2019 · Lám. 63',
    },
    {
      id: 'c2-cifra-13',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Segmento 3 de corredores',
      value: 'Ingresos < S/ 1,000,000',
      triggerOrRule: 'Segmento menor por ingresos operativos.',
      normAndSource: 'Res. SBS 809-2019 · Lám. 63',
    },
    {
      id: 'c2-cifra-14',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Póliza RC Profesional Corredor (monto mínimo)',
      value: 'Mayor: S/ 15,000 o 30% ing.',
      triggerOrRule: '30% de ingresos operativos anuales previos (piso S/ 15,000 o equiv. ME).',
      normAndSource: 'Res. SBS 809-2019 · Lám. 64',
      priority: 'high',
    },
    {
      id: 'c2-cifra-15',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Póliza RC Profesional Corredor (tope máximo)',
      value: 'S/ 40,000,000',
      triggerOrRule: 'O equivalente en moneda extranjera.',
      normAndSource: 'Res. SBS 809-2019 · Lám. 64',
    },
    {
      id: 'c2-cifra-16',
      courseId: 'c2',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Parentesco prohibido en intermediación',
      value: '2° consang. y 1° afinidad',
      triggerOrRule: 'Y cónyuge, respecto de directores/gerentes de aseguradora.',
      normAndSource: 'Res. SBS 809-2019 · Lám. 67',
      priority: 'high',
    },
  ],

  /* =======================================================================
   * ## 4. TABLAS COMPARATIVAS (5 tablas exactas)
   * ===================================================================== */
  comparisons: [
    {
      id: 'c2-cmp-01',
      courseId: 'c2',
      title: '4.1 Prelación Normativa: Seguros Privados vs. Seguros Obligatorios / Especiales',
      headers: ['Nivel', 'Seguros Privados (ej. Incendio)', 'Seguros Obligatorios / Norma Especial (SOAT, SCTR, Vida Ley, EPS)'],
      rows: [
        {
          criterion: '1° Orden',
          values: ['Ley N° 29946 (LCS)', '**Norma Especial** del seguro obligatorio'],
          highlightDiff: true,
        },
        {
          criterion: '2° Orden (Supletorio)',
          values: ['Código de Protección al Consumidor', '**Ley N° 29946 (LCS)**'],
          highlightDiff: true,
        },
        {
          criterion: '3° Orden (Supletorio final)',
          values: ['Código Civil', 'Código de Protección al Consumidor o Código Civil'],
        },
      ],
      sourceRef: 'Art. I LCS · Lám. 7',
    },
    {
      id: 'c2-cmp-02',
      courseId: 'c2',
      title: '4.2 Reticencia vs. Declaración Inexacta y sus 4 Escenarios',
      headers: ['Escenario', 'Consecuencia Jurídica', 'Plazos Clave (días calendario)', 'Efecto en Prima / Indemnización'],
      rows: [
        {
          criterion: 'Con dolo o culpa inexcusable',
          values: [
            'Contrato **NULO** (carga de la prueba: asegurador)',
            '30d desde conocimiento para invocarla; si vence sin invocarla, siniestros quedan aprobados',
            'Asegurador retiene o cobra el **100% de la prima del 1er año**',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Sin dolo — ANTES del siniestro',
          values: [
            'Asegurador debe ofrecer **revisión** (prima, medidas de seguridad, etc.)',
            '30d desde conocimiento → 10d respuesta asegurado → 30d desde vencidos los 10d para resolver',
            'Se ajusta prima si acepta, o se resuelve si no acepta',
          ],
        },
        {
          criterion: 'Sin dolo — DESPUÉS del siniestro',
          values: [
            'Contrato **sigue válido**',
            'Se verifica durante la liquidación del siniestro',
            'Indemnización se **reduce en proporción** a la prima que debió cobrarse',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Indisputabilidad en Vida (Art. 122°)',
          values: [
            'Asegurador ya **no puede invocar** reticencia ni falsa declaración',
            'Transcurridos **2 años** desde celebración',
            '**Excepción:** NO aplica si hubo **dolo**',
          ],
          highlightDiff: true,
        },
      ],
      sourceRef: 'Láms. 26–28 · Guía Tabla 2',
    },
    {
      id: 'c2-cmp-03',
      courseId: 'c2',
      title: '4.3 Liquidación de Siniestros: Sin Ajustador vs. Con Ajustador',
      headers: ['Etapa', 'Sin Ajustador (Art. 11° Res. SBS 3202-2013)', 'Con Ajustador (Art. 75° LCS y Res. SBS 3202-2013)'],
      rows: [
        {
          criterion: 'Designación',
          values: [
            'No aplica',
            'Común acuerdo: terna de 3 dentro del 1er día; designación máx. en **3 días** desde aviso/conocimiento',
          ],
        },
        {
          criterion: 'Pedido de aclaraciones',
          values: [
            'Aseguradora dentro de los primeros **20 días** (suspende plazo de 30d)',
            'Ajustador antes de vencer su plazo de **20 días** desde documentos completos',
          ],
        },
        {
          criterion: 'Informe / Pronunciamiento',
          values: [
            'Aseguradora tiene **30 días** desde documentos completos (silencio = consentido)',
            'Ajustador emite informe simultáneo + Convenio de Ajuste en **20 días**; luego aseguradora tiene **10 días** (si no rechaza = consentido)',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Pago de indemnización',
          values: ['Máx. **30 días** desde consentimiento', 'Máx. **30 días** desde consentimiento'],
        },
      ],
      sourceRef: 'Láms. 37, 40–41 · Guía Tabla 3',
    },
    {
      id: 'c2-cmp-04',
      courseId: 'c2',
      title: '4.4 Solución de Controversias por Instancia',
      headers: ['Instancia', 'Plazo', 'Competencia / Tope', 'Exclusiones Clave'],
      rows: [
        {
          criterion: 'Defensoría del Asegurado',
          values: [
            '2 años',
            'Reclamos hasta **US$ 50,000**',
            'Excluye EPS, SCTR, Invalidez y Sobrevivencia del SNP y SPP',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Indecopi',
          values: [
            '2 años',
            'Consumidores finales (PN, microempresas y empresas con asimetría informativa)',
            'Excluye Seguros de Salud',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'SUSALUD',
          values: ['4 años', 'Reclamos contra IAFAS e IPRESS', 'Solo materia de salud'],
        },
        {
          criterion: 'Arbitraje / Poder Judicial',
          values: [
            '10 años',
            'Arbitraje (con convenio) / PJ (general, sin tope)',
            'Arbitraje exige convenio arbitral',
          ],
        },
      ],
      sourceRef: 'Lám. 46 · Guía Tabla 4',
    },
    {
      id: 'c2-cmp-05',
      courseId: 'c2',
      title: '4.5 Pares Jurídicos Confundibles (Criterio Exacto de la Fuente)',
      headers: ['Concepto A', 'Concepto B', 'Criterio Exacto de Diferenciación'],
      rows: [
        {
          criterion: 'Intermediarios (Arts. 335°–336° Ley 26702)',
          values: [
            'Auxiliares (Arts. 335°–336° Ley 26702)',
            'Intermediarios = Corredores de Seguros y de Reaseguros. Auxiliares = Ajustadores de Siniestros y Peritos de Seguros (Lám. 38).',
          ],
        },
        {
          criterion: 'Ajustador de Siniestros',
          values: [
            'Perito de Seguros (Art. 344° Ley 26702)',
            'Ajustador investiga el siniestro y determina cobertura (opinión no vinculante). Perito actúa como inspector/previsor de riesgos o inspector de averías (generales/marítimos) (Lám. 50).',
          ],
        },
        {
          criterion: 'Horario de vigencia normal (Art. 49° LCS)',
          values: [
            'Horario de rehabilitación (Art. 22° LCS)',
            'Vigencia normal = **12:00 h a 12:00 h**. Rehabilitación = **0:00 h** del día siguiente al pago total de cuotas vencidas (Lám. 16 vs. Lám. 33).',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Resolución por impago (Art. 23° LCS)',
          values: [
            'Extinción por impago (Art. 21° LCS)',
            'Resolución = acto expreso del asegurador en suspenso, surte efecto a los **30d** de recibida comunicación. Extinción = automática si asegurador no reclama prima en **90d** desde vencimiento (exige suspensión previa) (Láms. 31–33).',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Res. SBS 808-2019',
          values: [
            'Res. SBS 809-2019',
            '808-2019 regula el **Registro** (secciones, requisitos PN/PJ, inscripción, infracciones de registro). 809-2019 regula **Supervisión y Control** diario (modalidades, deberes, segmentación, RC, capacitaciones, referenciación, prohibiciones, infracciones operativas) (Láms. 48–69).',
          ],
        },
        {
          criterion: 'Referenciación de clientes (Art. 36° Res. 809)',
          values: [
            'Intermediación por no inscritos',
            'Referenciación = solo presentación de clientes sin intermediación; pago legal en sector privado con contrato registrado y conformidad del contratante, prohibido en sector público. Intermediar vía no inscritos está siempre prohibido (Láms. 66–67).',
          ],
          highlightDiff: true,
        },
      ],
      sourceRef: 'Láms. 16, 31–33, 38, 48–69',
    },
  ],

  /* =======================================================================
   * ## 5. CASOS TRAMPA (10 casos literales)
   * ===================================================================== */
  trapCases: [
    {
      id: 'c2-trap-01',
      courseId: 'c2',
      number: 1,
      title: 'Exclusión sin caracteres notorios y cláusula abusiva con bróker',
      situation:
        'Un asegurado contrata su póliza de incendio con intervención de un bróker corporativo; luego descubre una exclusión impresa en letra pequeña igual al resto y una cláusula que invierte la carga de la prueba.',
      commonError:
        'Creer que la participación del bróker convalida la cláusula abusiva o que la exclusión vale si fue aprobada por la SBS.',
      correctAnswer:
        'La exclusión se tiene por **no escrita** por falta de caracteres notorios (Art. 28° LCS), y la inversión de la carga de la prueba es **cláusula prohibida y nula de pleno derecho**, aun sin observación de la SBS y aunque intervenga un bróker (Arts. 39° y 40° inc. e LCS).',
      sourceRef: 'Arts. 28°, 39° y 40° inc. e LCS · Láms. 13, 22–23',
      tags: ['Normativa'],
    },
    {
      id: 'c2-trap-02',
      courseId: 'c2',
      number: 2,
      title: 'Garantía incumplida que no habría evitado el siniestro',
      situation:
        'Un rayo incendia el almacén de Distribuidora Andina; la aseguradora rechaza porque el extintor de la oficina administrativa venció el día anterior (garantía incumplida).',
      commonError:
        'Pensar que cualquier incumplimiento de garantía anula automáticamente la cobertura.',
      correctAnswer:
        'El rechazo **no procede**. Según el Art. IV LCS, rige el cumplimiento sustancial y **no se debe sancionar al asegurado por incumplimiento de garantías que no hubieran evitado el siniestro**.',
      sourceRef: 'Art. IV LCS · Lám. 12',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c2-trap-03',
      courseId: 'c2',
      number: 3,
      title: 'Vacío normativo en seguro obligatorio SCTR',
      situation: 'Surge un vacío normativo en un accidente laboral cubierto por SCTR (D.S. N° 003-98-SA).',
      commonError: 'Aplicar primero la LCS sobre el SCTR, o saltar directo al Código Civil.',
      correctAnswer:
        'Primero rige la norma especial del SCTR; ante vacío, aplica **de manera supletoria la Ley N° 29946 (LCS)**, y solo después el Código del Consumidor o el Código Civil.',
      sourceRef: 'Art. I LCS · Lám. 7',
      tags: ['Normativa'],
    },
    {
      id: 'c2-trap-04',
      courseId: 'c2',
      number: 4,
      title: 'Resolución sin causa por la aseguradora en Salud, Vida o Cauciones',
      situation:
        'Una aseguradora notifica con 30 días de preaviso la resolución sin expresión de causa de una póliza de Salud (o Vida o Cauciones) y ofrece devolver la prima proporcional.',
      commonError: 'Aceptarlo por cumplir el preaviso de 30 días del Art. 50° LCS.',
      correctAnswer:
        '**Prohibido.** En seguros de **Vida, Salud y Cauciones**, la resolución sin expresión de causa **solo puede ser invocada por el asegurado y/o contratante**.',
      sourceRef: 'Art. 34.4 Res. SBS N° 4143-2019 · Lám. 17',
      tags: ['Normativa', 'Plazos'],
    },
    {
      id: 'c2-trap-05',
      courseId: 'c2',
      number: 5,
      title: 'Mora > 30 días con prima proporcional ya cubierta',
      situation:
        'Un contratante lleva 35 días de atraso en su cuota 3 durante el mes 5 de vigencia y recibió comunicación cierta de suspensión, pero ya pagó las cuotas 1 y 2 equivalentes a 6 meses de prima anual. Ocurre un siniestro el día 35.',
      commonError: 'Considerar suspendida la cobertura por haber pasado 30 días con carta cierta.',
      correctAnswer:
        '**Sí está cubierto.** El Art. 21° LCS exige doble filtro: la suspensión **no aplica** cuando el contratante pagó proporcionalmente una prima igual o mayor al período corrido del contrato.',
      sourceRef: 'Art. 21° LCS · Láms. 31–32',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c2-trap-06',
      courseId: 'c2',
      number: 6,
      title: 'Extinción a los 90 días sin suspensión previa',
      situation:
        'Pasaron 90 días desde el vencimiento de la prima sin que la aseguradora reclamara el pago, pero nunca envió comunicación cierta de suspensión.',
      commonError: 'Afirmar que el contrato quedó extinguido automáticamente a los 90 días.',
      correctAnswer:
        '**No se extinguió.** Regla expresa de Lám. 31 (Art. 21° LCS): **primero se debe suspender el contrato, para que luego se pueda extinguir**.',
      sourceRef: 'Art. 21° LCS · Lám. 31',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c2-trap-07',
      courseId: 'c2',
      number: 7,
      title: 'Horario de rehabilitación vs. horario de vigencia normal',
      situation:
        'Estando suspendida la póliza, el contratante paga todas las cuotas vencidas el lunes a las 10:00 a.m. El martes a las 2:00 a.m. ocurre un robo.',
      commonError:
        'Pensar que la cobertura vuelve a las 12:00 m. del martes (confundiéndolo con el Art. 49° LCS).',
      correctAnswer:
        '**Sí está cubierto.** La rehabilitación rige hacia el futuro desde las **0:00 horas del día siguiente al pago** (martes 0:00 h).',
      sourceRef: 'Art. 22° LCS · Lám. 33',
      tags: ['Plazos'],
    },
    {
      id: 'c2-trap-08',
      courseId: 'c2',
      number: 8,
      title: 'Reclamo SCTR por US$ 20,000 ante Defensoría del Asegurado',
      situation:
        'Un trabajador presenta un reclamo por US$ 20,000 derivado de su cobertura de SCTR ante la Defensoría del Asegurado.',
      commonError: 'Creer que procede por estar por debajo del tope de US$ 50,000.',
      correctAnswer:
        '**Improcedente.** La Defensoría del Asegurado excluye expresamente **EPS, SCTR, Invalidez y Sobrevivencia del SNP y SPP**.',
      sourceRef: 'Lám. 46',
      tags: ['Normativa', 'Cifras/UIT'],
    },
    {
      id: 'c2-trap-09',
      courseId: 'c2',
      number: 9,
      title: 'Indisputabilidad en Seguro de Vida ante reticencia dolosa',
      situation:
        'Un asegurado en seguro de vida ocultó dolosamente una enfermedad grave al contratar; transcurren 3 años y fallece. La familia invoca indisputabilidad.',
      commonError: 'Creer que pasados los 2 años la aseguradora nunca puede invocar reticencia.',
      correctAnswer:
        '**No aplica la indisputabilidad.** El Art. 122° LCS fija el plazo de 2 años, **excepto cuando la reticencia o falsa declaración es dolosa**.',
      sourceRef: 'Art. 122° LCS · Lám. 28',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c2-trap-10',
      courseId: 'c2',
      number: 10,
      title: 'Referenciación pública y parentesco en 4° grado (primo hermano)',
      situation:
        'Una corredora paga comisión de referenciación a un tercero que le presentó una municipalidad (contratación pública) y, por separado, intermedia una póliza con una aseguradora cuyo Gerente General es primo hermano de un director de la corredora.',
      commonError:
        'Creer que toda referenciación es ilegal o que el primo hermano genera conflicto prohibido.',
      correctAnswer:
        'La referenciación en **contrataciones públicas está prohibida** (Art. 36° Res. SBS 809-2019). En cambio, el **primo hermano** es 4° grado de consanguinidad y **NO** cae en el conflicto familiar prohibido (que llega solo hasta **2° grado de consanguinidad y 1° de afinidad**).',
      sourceRef: 'Art. 36° Res. SBS 809-2019 · Láms. 66–67',
      tags: ['Normativa'],
    },
  ],

  /* =======================================================================
   * ## 6. BANCO DE FLASHCARDS (20 tarjetas literales)
   * ===================================================================== */
  flashcards: [
    {
      id: 'c2-fc-01',
      courseId: 'c2',
      number: 1,
      question:
        '¿Quiénes son las únicas partes que celebran el contrato de seguro y cuál es la posición jurídica del corredor?',
      answer:
        'Las únicas partes son el asegurador y el contratante/asegurado; el corredor **no** forma parte de la relación contractual.',
      sourceRef: 'Lám. 2 · Guía 1.1',
      tags: ['Conceptos'],
    },
    {
      id: 'c2-fc-02',
      courseId: 'c2',
      number: 2,
      question:
        'En un seguro de SCTR con un vacío no regulado por su reglamento especial, ¿qué norma se aplica inmediatamente después?',
      answer:
        'La **Ley N° 29946 (Ley del Contrato de Seguro)** de manera supletoria, y recién después el Código de Protección al Consumidor o el Código Civil.',
      sourceRef: 'Art. I LCS · Lám. 7 · Guía Preg. 3',
      tags: ['Normativa'],
    },
    {
      id: 'c2-fc-03',
      courseId: 'c2',
      number: 3,
      question:
        'Si en una póliza contradicen entre sí una Condición General, una Condición Particular y una Condición Especial, ¿cuál prevalece?',
      answer: 'La **Condición Especial** (`Especiales > Particulares > Generales`).',
      sourceRef: 'Art. IV LCS · Lám. 12 · Guía Preg. 4',
      tags: ['Normativa'],
    },
    {
      id: 'c2-fc-04',
      courseId: 'c2',
      number: 4,
      question:
        '¿Qué consecuencia jurídica tiene imprimir una exclusión o caducidad en el mismo tamaño y formato de letra que el resto de las condiciones generales?',
      answer:
        'Se tiene por **no escrita**, por no constar en caracteres notorios que destaquen del resto del texto.',
      sourceRef: 'Art. 28° LCS · Lám. 13',
      tags: ['Normativa'],
    },
    {
      id: 'c2-fc-05',
      courseId: 'c2',
      number: 5,
      question: '¿Cuándo nace el contrato de seguro y qué efecto vinculante tiene la solicitud de seguro?',
      answer:
        'Nace con el **acuerdo de las partes (es consensual)** aunque no se haya emitido póliza ni pagado prima (Art. 4° LCS); la solicitud **no obliga** ni al contratante ni al asegurador (Art. 5° LCS).',
      sourceRef: 'Arts. 4° y 5° LCS · Lám. 15',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c2-fc-06',
      courseId: 'c2',
      number: 6,
      question:
        'Si una aseguradora desea modificar condiciones en una póliza con cláusula de renovación automática, ¿con cuántos días de anticipación debe avisar y cuántos días tiene el contratante para rechazar?',
      answer:
        'Debe avisar con al menos **45 días calendario** de anticipación (destacando los cambios) y el contratante tiene **30 días calendario** para rechazar; si no rechaza, se entienden aceptadas.',
      sourceRef: 'Art. 7° LCS · Lám. 18',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c2-fc-07',
      courseId: 'c2',
      number: 7,
      question:
        'Un promotor de ventas ofrece un Seguro de Vida Individual en un café y el cliente recibe su póliza el 1 de diciembre; el 13 de diciembre solicita resolver sin causa. ¿Procede y qué ocurre con la prima?',
      answer:
        '**Sí procede** por Derecho de Arrepentimiento (dentro de los **15 días calendario** desde recepción de póliza o nota de cobertura provisional) y la aseguradora debe **devolver íntegramente la prima recibida**.',
      sourceRef: 'Art. 41° LCS · Lám. 24 · Guía Preg. 8',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c2-fc-08',
      courseId: 'c2',
      number: 8,
      question:
        'En una reticencia sin dolo descubierta ANTES del siniestro, la aseguradora propone revisar la prima y el asegurado no responde en 10 días. ¿Cuántos días tiene la aseguradora para resolver el contrato?',
      answer:
        '**30 días calendario**, contados a partir de vencidos los 10 días otorgados al asegurado.',
      sourceRef: 'Lám. 28 · Guía Preg. 9',
      tags: ['Plazos'],
    },
    {
      id: 'c2-fc-09',
      courseId: 'c2',
      number: 9,
      question:
        'En una reticencia sin dolo descubierta DESPUÉS del siniestro, se pagó prima de S/ 4,000 cuando correspondía S/ 5,000, y el daño liquidado es S/ 100,000. ¿Se anula el contrato o cuánto se indemniza?',
      answer:
        'El contrato **sigue válido** y la indemnización se reduce proporcionalmente a la prima que debió cobrarse: `(4,000 / 5,000) × 100,000 = S/ 80,000`.',
      sourceRef: 'Lám. 28 · Guía Mód. II',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c2-fc-10',
      courseId: 'c2',
      number: 10,
      question:
        '¿Cuál es el plazo que tiene el asegurador para invocar la nulidad por reticencia dolosa y qué ocurre si deja vencer ese plazo?',
      answer:
        '**30 días calendario** desde que toma conocimiento; si vence sin invocarla, **los siniestros quedan aprobados**. Si la invoca a tiempo, el contrato es nulo y retiene/cobra el 100% de la prima del 1er año.',
      sourceRef: 'Lám. 27',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c2-fc-11',
      courseId: 'c2',
      number: 11,
      question: '¿Cuáles son los plazos legales de aviso de siniestro según el ramo?',
      answer:
        'Daños patrimoniales: **máx. 3 días calendario** desde toma de conocimiento; Vehículos y Transportes: **plazo más breve posible**; Seguros personales: **7 días calendario** desde conocimiento del beneficio.',
      sourceRef: 'Art. 68° LCS y Art. 3° Res. SBS N° 3202-2013 · Lám. 35',
      tags: ['Plazos'],
    },
    {
      id: 'c2-fc-12',
      courseId: 'c2',
      number: 12,
      question:
        'En un siniestro con ajustador, el asegurado entrega documentos completos el 1 de octubre y el ajustador entrega su informe favorable y convenio el 21 de octubre. ¿Hasta cuándo puede rechazar la aseguradora y cuántos días tiene luego para pagar?',
      answer:
        'Tiene **10 días calendario** (hasta el 31 de octubre) para pronunciarse/rechazar; si no rechaza queda **consentido** y tiene **máximo 30 días calendario** adicionales para pagar.',
      sourceRef: 'Art. 75° LCS y Res. SBS N° 3202-2013 · Lám. 41 · Guía Preg. 18',
      tags: ['Plazos'],
    },
    {
      id: 'c2-fc-13',
      courseId: 'c2',
      number: 13,
      question:
        '¿Quién asume los gastos de verificación y liquidación del siniestro y si forman parte de la suma asegurada? ¿Es vinculante la opinión del ajustador?',
      answer:
        'Los asume el **asegurador** y **no forman parte de la suma asegurada** (Art. 97° LCS). La opinión del ajustador **no es vinculante**.',
      sourceRef: 'Arts. 75° y 97° LCS · Láms. 40, 42',
      tags: ['Normativa'],
    },
    {
      id: 'c2-fc-14',
      courseId: 'c2',
      number: 14,
      question:
        'Si el asegurador demora más de 30 días calendario en pagar un siniestro consentido, ¿qué interés moratorio debe abonar?',
      answer: '**1.5 veces la tasa promedio para las operaciones activas en el Perú**.',
      sourceRef: 'Lám. 42',
      tags: ['Cifras/UIT', 'Plazos'],
    },
    {
      id: 'c2-fc-15',
      courseId: 'c2',
      number: 15,
      question:
        '¿Qué requisitos formales exige el Art. 15° de la Res. SBS N° 3202-2013 para rechazar un siniestro?',
      answer:
        'Debe ser **fundamentado**, notificarse al asegurado/beneficiario en las **direcciones pactadas** adjuntando **copia de los sustentos**, y remitirse **copia obligatoria al corredor** si hubo intermediación.',
      sourceRef: 'Art. 15° Res. SBS N° 3202-2013 · Lám. 43',
      tags: ['Normativa'],
    },
    {
      id: 'c2-fc-16',
      courseId: 'c2',
      number: 16,
      question:
        '¿Ante qué entidad se presentan reclamos contra IAFAS o IPRESS por seguros de salud y cuál es el plazo?',
      answer:
        'Ante **SUSALUD**, dentro del plazo de **4 años** (Indecopi excluye seguros de salud).',
      sourceRef: 'Lám. 46',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c2-fc-17',
      courseId: 'c2',
      number: 17,
      question:
        'Un postulante desea inscribirse como Corredor PN solo en el ramo de Seguros de Personas por la vía de formación especializada. ¿Cuántas horas lectivas mínimas necesita y en qué plazo evalúa la SBS su expediente?',
      answer:
        'Mínimo **150 horas lectivas** y la SBS evalúa su solicitud en **60 días hábiles** (para PJ son 90 días hábiles).',
      sourceRef: 'Res. SBS N° 808-2019 · Láms. 53, 57 · Guía Preg. 24',
      tags: ['Plazos', 'Cifras/UIT'],
    },
    {
      id: 'c2-fc-18',
      courseId: 'c2',
      number: 18,
      question:
        'Expedida la Resolución SBS de autorización de inscripción, ¿cuál es el plazo para cumplir los 4 actos de habilitación (publicación en El Peruano, contribución proporcional, póliza RC y RUC) y qué pasa si vence?',
      answer:
        '**6 meses** desde expedida la Resolución (párrafo 10.5); si vence sin cumplirlos, **la Resolución queda sin efecto**.',
      sourceRef: 'Res. SBS N° 808-2019 · Lám. 58',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c2-fc-19',
      courseId: 'c2',
      number: 19,
      question:
        'Una corredora PJ obtuvo S/ 40,000 de ingresos operativos el año anterior. ¿Cuál es la suma asegurada mínima legal de su póliza de RC Profesional?',
      answer:
        '**S/ 15,000** (o equivalente en ME), porque la norma exige el **mayor** entre S/ 15,000 y el 30% de ingresos operativos anuales previos (30% de S/ 40,000 = S/ 12,000; rige el piso de S/ 15,000; tope máximo S/ 40,000,000).',
      sourceRef: 'Res. SBS N° 809-2019 · Lám. 64 · Guía Preg. 22',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c2-fc-20',
      courseId: 'c2',
      number: 20,
      question:
        '¿Cuál es la infracción clasificada como MUY GRAVE en la Res. SBS N° 809-2019 y cuáles son las 2 infracciones LEVES?',
      answer:
        '**Muy Grave:** Inducir al contratante y/o asegurado a ocultar información para lograr la cobertura del seguro. **Leves:** (1) No mantener los registros establecidos por la SBS y (2) no adjuntar a la carta de nombramiento el Anexo informativo.',
      sourceRef: 'Res. SBS N° 809-2019 · Lám. 69',
      tags: ['Normativa'],
    },
  ],

  /* =======================================================================
   * BANCO DE 20 PREGUNTAS OPCIÓN MÚLTIPLE (A/B/C/D · 0 Sí/No · 0 V/F)
   * ===================================================================== */
  mcqQuestions: [
    {
      id: 'c2-q-01',
      courseId: 'c2',
      moduleId: 'c2-m1',
      stem: 'Según el Art. I de la Ley N° 29946 (Orden de Preferencia Normativa), ante un vacío en el reglamento de un seguro obligatorio (ej. SCTR o SOAT), ¿qué orden exacto de prelación se aplica?',
      options: [
        { key: 'A', text: '1° Ley N° 29946 (LCS) → 2° Norma Especial → 3° Código Civil' },
        { key: 'B', text: '1° Norma Especial → 2° Ley N° 29946 (supletoria) → 3° Código de Protección al Consumidor o Código Civil' },
        { key: 'C', text: '1° Norma Especial → 2° Código Civil → 3° Ley N° 29946 (LCS)' },
        { key: 'D', text: '1° Código de Protección al Consumidor → 2° Norma Especial → 3° Ley N° 29946 (LCS)' },
      ],
      correctKey: 'B',
      explanation:
        'En seguros con norma especial (SCTR, SOAT, Vida Ley, EPS) rige primero la **Norma Especial**, luego la **LCS** de forma supletoria y finalmente el Código del Consumidor o Código Civil.',
      distractorNotes: {
        A: 'Coloca primero la LCS, regla propia de seguros privados (no de seguros con norma especial).',
        B: 'Correcto: prelación exacta del Art. I LCS (Lám. 7).',
        C: 'Salta directamente al Código Civil antes de agotar la LCS.',
        D: 'El Código del Consumidor es norma supletoria posterior, nunca de primer orden.',
      },
      sourceRef: 'Art. I LCS · Lám. 7',
      tags: ['Normativa'],
    },
    {
      id: 'c2-q-02',
      courseId: 'c2',
      moduleId: 'c2-m2',
      stem: 'Conforme a los Arts. IV y 28° de la LCS, ¿qué prelación rige entre condiciones de la póliza y cuál es la sanción si una exclusión no está impresa en caracteres notorios?',
      options: [
        { key: 'A', text: 'Generales > Particulares > Especiales; y la exclusión es anulable en 30 días' },
        { key: 'B', text: 'Especiales > Particulares > Generales; y la exclusión se tiene por no escrita' },
        { key: 'C', text: 'Particulares > Especiales > Generales; y la exclusión se reduce proporcionalmente' },
        { key: 'D', text: 'Especiales > Generales > Particulares; y la exclusión vale si intervino un corredor' },
      ],
      correctKey: 'B',
      explanation:
        'El Art. IV LCS fija la prelación **Especiales > Particulares > Generales** y el Art. 28° LCS dispone que caducidades, suspensiones o exclusiones sin caracteres notorios se tienen por **no escritas**.',
      distractorNotes: {
        A: 'Invierte la jerarquía y confunde "no escrita" con el plazo de 30d de reticencia.',
        B: 'Correcto: Arts. IV y 28° LCS (Láms. 12–13).',
        C: 'Invierte Especiales y Particulares; la reducción proporcional corresponde a reticencia no dolosa post-siniestro.',
        D: 'La participación del corredor no convalida defectos formales ni cláusulas abusivas.',
      },
      sourceRef: 'Arts. IV y 28° LCS · Láms. 12–13',
      tags: ['Normativa'],
    },
    {
      id: 'c2-q-03',
      courseId: 'c2',
      moduleId: 'c2-m3',
      stem: 'Salvo pacto en contrario, ¿cuál es la duración presunta del contrato de seguro (Art. 48° LCS) y en qué horario exacto comienza y termina la cobertura (Art. 49° LCS)?',
      options: [
        { key: 'A', text: '1 año; de 0:00 horas del primer día a 0:00 horas del último día' },
        { key: 'B', text: '1 año; de 12:00 horas del primer día a 12:00 horas del último día' },
        { key: 'C', text: '2 años; de 12:00 horas del primer día a 12:00 horas del último día' },
        { key: 'D', text: '6 meses; de 0:00 horas del día siguiente al pago hasta las 12:00 horas' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 48° LCS presume duración de **1 año** y Art. 49° LCS fija cobertura de **12:00 h a 12:00 h** salvo pacto en contrario.',
      distractorNotes: {
        A: 'Las 0:00 h del día siguiente corresponden a la rehabilitación (Art. 22°), no al inicio normal.',
        B: 'Correcto: Arts. 48° y 49° LCS (Lám. 16).',
        C: '2 años es el plazo de indisputabilidad en Vida (Art. 122°) o reclamo ante Defensoría/Indecopi.',
        D: '6 meses es el plazo de habilitación tras Resolución SBS (Res. 808-2019).',
      },
      sourceRef: 'Arts. 48° y 49° LCS · Lám. 16',
      tags: ['Plazos'],
    },
    {
      id: 'c2-q-04',
      courseId: 'c2',
      moduleId: 'c2-m3',
      stem: 'Respecto a la resolución sin expresión de causa (Art. 50° LCS y Art. 34.4 Res. SBS N° 4143-2019), ¿qué preaviso exige al asegurador y en qué ramos está PROHIBIDO que la aseguradora la invoque?',
      options: [
        { key: 'A', text: 'Preaviso 45 días calendario; prohibida en SOAT, SCTR y Vida Ley' },
        { key: 'B', text: 'Preaviso 30 días calendario; prohibida en Vida, Salud y Cauciones' },
        { key: 'C', text: 'Preaviso 15 días calendario; prohibida en Vida y Salud únicamente' },
        { key: 'D', text: 'Preaviso 30 días hábiles; prohibida en Incendio, Transporte y Cauciones' },
      ],
      correctKey: 'B',
      explanation:
        'El Art. 50° exige preaviso mínimo de **30 días calendario** y el Art. 34.4 de la Res. SBS N° 4143-2019 prohíbe a la aseguradora invocarla en **Vida, Salud y Cauciones** (solo puede invocarla el asegurado/contratante).',
      distractorNotes: {
        A: '45 días calendario corresponde al aviso previo de modificaciones en renovación automática (Art. 7°).',
        B: 'Correcto: Lám. 17.',
        C: '15 días es el plazo de arrepentimiento (Art. 41°); además en Curso 2 incluye Cauciones (a diferencia de Microseguros).',
        D: 'Los plazos de la LCS son días calendario, no hábiles.',
      },
      sourceRef: 'Art. 50° LCS; Art. 34.4 Res. 4143-2019 · Lám. 17',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c2-q-05',
      courseId: 'c2',
      moduleId: 'c2-m3',
      stem: 'En una póliza con cláusula de renovación automática (Art. 7° LCS), si el asegurador desea introducir modificaciones para el nuevo período, ¿qué secuencia exacta de plazos debe cumplirse?',
      options: [
        { key: 'A', text: 'Asegurador avisa con 30 días de anticipación; contratante tiene 15 días para rechazar' },
        { key: 'B', text: 'Asegurador avisa con 45 días de anticipación en caracteres destacados; contratante tiene 30 días para rechazar' },
        { key: 'C', text: 'Asegurador avisa con 30 días de anticipación; contratante tiene 10 días para responder' },
        { key: 'D', text: 'Asegurador avisa con 60 días hábiles de anticipación; contratante tiene 30 días hábiles para rechazar' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 7° LCS: aviso del asegurador con **45 días calendario** de anticipación en caracteres destacados; **30 días calendario** para que el contratante rechace (si no rechaza, se entienden aceptadas).',
      distractorNotes: {
        A: 'Mezcla 30d de resolución sin causa con 15d de arrepentimiento.',
        B: 'Correcto: Art. 7° LCS (Lám. 18).',
        C: '30d → 10d pertenece al trámite de reticencia no dolosa antes del siniestro (Lám. 28).',
        D: '60 días hábiles es el plazo de evaluación SBS para inscripción de Corredor PN.',
      },
      sourceRef: 'Art. 7° LCS · Lám. 18',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c2-q-06',
      courseId: 'c2',
      moduleId: 'c2-m4',
      stem: 'Un promotor de ventas ofrece un Seguro de Vida Individual en un café y el tomador recibe la póliza el 1 de diciembre. ¿En qué plazo puede ejercer el Derecho de Arrepentimiento (Art. 41° LCS) y qué ocurre con la prima?',
      options: [
        { key: 'A', text: 'Dentro de 30 días calendario; el asegurador retiene la prima devengada por días corridos' },
        { key: 'B', text: 'Dentro de 15 días calendario desde recepción de póliza o nota provisional; devolución íntegra de la prima recibida' },
        { key: 'C', text: 'Dentro de 10 días calendario desde la firma de la solicitud; devolución del 80% de la prima' },
        { key: 'D', text: 'Dentro de 15 días hábiles desde el pago de la primera cuota; el asegurador cobra gastos administrativos' },
      ],
      correctKey: 'B',
      explanation:
        'El Art. 41° LCS otorga **15 días calendario** desde recepción de la póliza o nota de cobertura provisional para resolver sin causa, con **devolución íntegra** de la prima recibida.',
      distractorNotes: {
        A: '30d y retención de prima devengada corresponden a resolución sin causa del Art. 50°.',
        B: 'Correcto: Art. 41° LCS (Lám. 24).',
        C: '10d es el plazo de respuesta en reticencia no dolosa y la solicitud no es vinculante (Art. 5°).',
        D: 'Son días calendario desde la recepción de póliza/nota provisional, con devolución íntegra.',
      },
      sourceRef: 'Art. 41° LCS · Lám. 24',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c2-q-07',
      courseId: 'c2',
      moduleId: 'c2-m4',
      stem: '¿Cuál de las siguientes estipulaciones está expresamente tipificada como cláusula prohibida en el Art. 40° LCS y cuál es la consecuencia de las cláusulas abusivas (Art. 39° LCS)?',
      options: [
        { key: 'A', text: 'Invertir la carga de la prueba o modificar plazos de prescripción; sanción: nulas de pleno derecho (aun sin observación SBS ni con bróker)' },
        { key: 'B', text: 'Pactar renovación automática con aviso previo de 45 días; sanción: anulables solo si no intervino bróker' },
        { key: 'C', text: 'Exigir garantía destacada en el frontis de la póliza; sanción: se reducen en proporción a la prima' },
        { key: 'D', text: 'Establecer un deducible en Condiciones Especiales; sanción: suspensión de 30 días' },
      ],
      correctKey: 'A',
      explanation:
        'Art. 40° incs. b y e prohíben cambiar plazos de prescripción e invertir la carga de la prueba; Art. 39° sanciona las cláusulas abusivas con **nulidad de pleno derecho**, aun sin observación SBS y aunque intervenga un bróker.',
      distractorNotes: {
        A: 'Correcto: Arts. 39° y 40° LCS (Láms. 22–23).',
        B: 'La renovación automática con 45d de aviso es válida (Art. 7°) y el bróker nunca convalida cláusulas abusivas.',
        C: 'La garantía destacada en el frontis está prevista en el Art. 28° LCS.',
        D: 'Los deducibles en Condiciones Especiales son legítimos (Curso 1 Lám. 99).',
      },
      sourceRef: 'Arts. 39° y 40° LCS · Láms. 22–23',
      tags: ['Normativa'],
    },
    {
      id: 'c2-q-08',
      courseId: 'c2',
      moduleId: 'c2-m5',
      stem: 'En una reticencia con dolo o culpa inexcusable, ¿qué plazo tiene el asegurador para invocar la nulidad desde que toma conocimiento, qué sucede si guarda silencio y qué ocurre con la prima si la invoca a tiempo?',
      options: [
        { key: 'A', text: '10 días calendario; si guarda silencio se reduce la indemnización; si la invoca devuelve el 100% de la prima' },
        { key: 'B', text: '30 días calendario; si guarda silencio los siniestros quedan aprobados; si la invoca retiene/cobra el 100% de la prima del primer año' },
        { key: 'C', text: '20 días calendario; si guarda silencio el contrato se extingue; si la invoca cobra 30% de la prima' },
        { key: 'D', text: '90 días calendario; si guarda silencio queda consentido; si la invoca retiene la prima proporcional corrida' },
      ],
      correctKey: 'B',
      explanation:
        'El asegurador (con carga de prueba) dispone de **30 días calendario** desde que toma conocimiento; si vence sin invocarla, **los siniestros quedan aprobados**; si la invoca a tiempo, el contrato es nulo y retiene/cobra el **100% de la prima del 1er año**.',
      distractorNotes: {
        A: '10d es la respuesta del asegurado en reticencia no dolosa; en dolo nunca se devuelve la prima del 1er año.',
        B: 'Correcto: Lám. 27.',
        C: '20d corresponde a aclaraciones/informe del ajustador y 30% a la fórmula de RC profesional.',
        D: '90d es el plazo de extinción por falta de reclamo de prima (Art. 21°).',
      },
      sourceRef: 'LCS · Lám. 27',
      tags: ['Plazos', 'Cifras/UIT'],
    },
    {
      id: 'c2-q-09',
      courseId: 'c2',
      moduleId: 'c2-m5',
      stem: 'Se detecta una declaración inexacta NO dolosa DESPUÉS de ocurrido un siniestro por S/ 100,000: el asegurado pagó S/ 4,000 de prima pero técnicamente correspondía S/ 5,000. ¿Cuál es el efecto jurídico y el monto a indemnizar?',
      options: [
        { key: 'A', text: 'El contrato es nulo de pleno derecho y se indemniza S/ 0' },
        { key: 'B', text: 'El contrato sigue válido y se indemniza proporcionalmente S/ 80,000' },
        { key: 'C', text: 'El asegurador tiene 30 días para proponer revisión y descontar solo la diferencia de S/ 1,000' },
        { key: 'D', text: 'Se paga S/ 100,000 íntegros por aplicación automática de la indisputabilidad' },
      ],
      correctKey: 'B',
      explanation:
        'En reticencia/declaración inexacta **no dolosa verificada después del siniestro**, el contrato sigue válido y la indemnización se reduce en proporción a la prima que debió cobrarse: `(4,000 / 5,000) × 100,000 = S/ 80,000`.',
      distractorNotes: {
        A: 'La nulidad solo opera cuando existe dolo o culpa inexcusable.',
        B: 'Correcto: ejemplo exacto de Lám. 28 y Guía Mód. II.',
        C: 'El flujo de revisión 30d→10d→30d aplica solo cuando se constata ANTES del siniestro.',
        D: 'La indisputabilidad del Art. 122° exige 2 años en seguros de vida.',
      },
      sourceRef: 'Lám. 28 · Guía Mód. II',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c2-q-10',
      courseId: 'c2',
      moduleId: 'c2-m6',
      stem: 'Según los Arts. 21°, 22° y 23° de la LCS, ¿qué combinación refleja fielmente la suspensión, la rehabilitación, la resolución en suspenso y la extinción por impago de prima?',
      options: [
        { key: 'A', text: 'Suspensión a los 30d + doble filtro; rehabilitación a las 0:00 h del día siguiente; resolución a los 30d de recibida comunicación; extinción a los 90d previa suspensión' },
        { key: 'B', text: 'Suspensión al día 0 sin aviso; rehabilitación a las 12:00 h del mismo día; resolución inmediata; extinción a los 60d sin necesidad de suspender' },
        { key: 'C', text: 'Suspensión a los 15d; rehabilitación a las 12:00 h del día siguiente; resolución a los 45d; extinción automática a los 90d sin carta cierta' },
        { key: 'D', text: 'Suspensión a los 30d hábiles; rehabilitación a las 0:00 h; resolución a los 10d; extinción a los 180d' },
      ],
      correctKey: 'A',
      explanation:
        'Art. 21°: 30d cal. + doble filtro (comunicación cierta + no haber pagado prima proporcional ≥ período corrido) y extinción a los 90d (exige suspensión previa). Art. 22°: rehabilitación a las 0:00 h del día siguiente. Art. 23°: resolución a los 30d de recibida la comunicación.',
      distractorNotes: {
        A: 'Correcto: síntesis exacta de Arts. 21°–23° LCS (Láms. 30–33).',
        B: 'La suspensión al día 0 sin aviso corresponde al régimen especial de Microseguros (Curso 3), no a la LCS.',
        C: '15d es arrepentimiento, 45d es modificación en renovación y no hay extinción sin suspensión previa.',
        D: 'Los plazos LCS son calendario (no hábiles); 10d es pronunciamiento tras informe del ajustador.',
      },
      sourceRef: 'Arts. 21°–23° LCS · Láms. 30–33',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c2-q-11',
      courseId: 'c2',
      moduleId: 'c2-m7',
      stem: 'Conforme al Art. 3° de la Res. SBS N° 3202-2013, ¿cuáles son los plazos exactos para el aviso de siniestro en (1) Daños Patrimoniales, (2) Vehículos y Transportes y (3) Seguros Personales?',
      options: [
        { key: 'A', text: '(1) 7 días; (2) 3 días; (3) plazo más breve posible' },
        { key: 'B', text: '(1) Máx. 3 días calendario; (2) plazo más breve posible; (3) 7 días calendario desde conocimiento del beneficio' },
        { key: 'C', text: '(1) 3 días hábiles; (2) 24 horas; (3) 15 días calendario' },
        { key: 'D', text: '(1) Máx. 10 días calendario; (2) 3 días calendario; (3) 30 días calendario' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 3° Res. SBS N° 3202-2013: Daños patrimoniales = **máx. 3 días calendario**; Vehículos y Transportes = **plazo más breve posible**; Seguros Personales = **7 días calendario** desde conocimiento del beneficio.',
      distractorNotes: {
        A: 'Intercambia los tres ramos entre sí.',
        B: 'Correcto: Lám. 35.',
        C: 'Son días calendario (no hábiles) y 15d es arrepentimiento.',
        D: '10d y 30d corresponden a liquidación y pago de siniestros, no al aviso.',
      },
      sourceRef: 'Art. 68° LCS; Art. 3° Res. 3202-2013 · Lám. 35',
      tags: ['Plazos'],
    },
    {
      id: 'c2-q-12',
      courseId: 'c2',
      moduleId: 'c2-m7',
      stem: 'Un asegurado da aviso extemporáneo de un siniestro por culpa leve (simple descuido) y esa demora perjudica la verificación del daño. ¿Qué consecuencia jurídica aplica?',
      options: [
        { key: 'A', text: 'Pierde automáticamente el 100% del derecho a la indemnización sin excepción' },
        { key: 'B', text: 'No pierde el derecho, pero la aseguradora puede reducir la indemnización hasta el monto del perjuicio causado por el retraso' },
        { key: 'C', text: 'El contrato se declara nulo y la aseguradora retiene el 100% de la prima del 1er año' },
        { key: 'D', text: 'La cobertura queda suspendida retroactivamente desde el día del siniestro' },
      ],
      correctKey: 'B',
      explanation:
        'Ante **culpa leve**, no se pierde el derecho: solo se reduce la indemnización **hasta el monto del perjuicio** si afectó la verificación (y no reduce si no influyó o hubo caso fortuito/fuerza mayor).',
      distractorNotes: {
        A: 'La pérdida del derecho corresponde a culpa inexcusable o dolo, no a culpa leve.',
        B: 'Correcto: Láms. 35–36.',
        C: 'Esa consecuencia es de reticencia dolosa (Lám. 27).',
        D: 'La suspensión corresponde al impago de primas (Art. 21°).',
      },
      sourceRef: 'Láms. 35–36',
      tags: ['Normativa'],
    },
    {
      id: 'c2-q-13',
      courseId: 'c2',
      moduleId: 'c2-m7',
      stem: 'En la liquidación de un siniestro CON ajustador (Art. 75° LCS y Res. SBS N° 3202-2013), ¿qué secuencia exacta de plazos rige desde el aviso hasta el pago?',
      options: [
        { key: 'A', text: 'Terna de 3 en 1er día → designación máx. 3d → informe/convenio ajustador en 20d → pronunciamiento aseguradora en 10d → pago máx. 30d desde consentimiento' },
        { key: 'B', text: 'Terna de 3 en 3er día → designación máx. 7d → informe ajustador en 30d → pronunciamiento aseguradora en 20d → pago máx. 15d' },
        { key: 'C', text: 'Designación unilateral del asegurador en 3d → informe vinculante en 10d → pago en 20d' },
        { key: 'D', text: 'Terna de 3 en 1er día → informe en 30d → silencio de 20d consiente → pago en 60d' },
      ],
      correctKey: 'A',
      explanation:
        'Flujo exacto con ajustador (Láms. 40–41): terna de 3 dentro del **1er día**, designación máx. **3 días**, informe + convenio del ajustador en **20 días** desde docs. completos, pronunciamiento de aseguradora en **10 días** (silencio = consentido) y pago máx. en **30 días**.',
      distractorNotes: {
        A: 'Correcto: Art. 75° LCS y Res. 3202-2013 (Láms. 40–41).',
        B: 'Altera los plazos reales (7d es aviso de personales; 15d es arrepentimiento).',
        C: 'Es nula la cláusula que impida al asegurado participar en la designación (Art. 38°) y la opinión del ajustador NO es vinculante.',
        D: '30d es el pronunciamiento SIN ajustador y 60d hábiles es evaluación SBS para Corredor PN.',
      },
      sourceRef: 'Arts. 38° y 75° LCS; Res. 3202-2013 · Láms. 39–41',
      tags: ['Plazos'],
    },
    {
      id: 'c2-q-14',
      courseId: 'c2',
      moduleId: 'c2-m7',
      stem: 'Respecto a gastos, interés moratorio y rechazo del siniestro (Arts. 92° y 97° LCS; Art. 15° Res. SBS N° 3202-2013), ¿qué afirmación es 100% exacta?',
      options: [
        { key: 'A', text: 'Los gastos de verificación/liquidación se descuentan de la suma asegurada; mora de 1.5× tasa pasiva; rechazo solo se notifica al corredor' },
        { key: 'B', text: 'Los gastos de verificación/liquidación son asumidos por el asegurador fuera de la suma asegurada; mora de 1.5× tasa activa promedio; rechazo fundamentado con sustentos y copia obligatoria al corredor' },
        { key: 'C', text: 'Los gastos de salvamento no son reembolsables; mora desde el día del siniestro; copia al corredor es opcional' },
        { key: 'D', text: 'Los gastos de verificación los asume el asegurado al 50%; mora de 2× tasa activa; el rechazo puede ser verbal' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 97° LCS: gastos de verificación/liquidación a cargo del **asegurador** y **no forman parte de la suma asegurada**. Mora >30d tras consentimiento: **1.5× tasa promedio activa**. Art. 15° Res. 3202: rechazo fundamentado, en direcciones pactadas, con copia de sustentos y **copia obligatoria al corredor**.',
      distractorNotes: {
        A: 'Los gastos no se descuentan de la suma asegurada y la tasa es activa (no pasiva).',
        B: 'Correcto: Láms. 42–43.',
        C: 'El Art. 92° sí permite cobrar gastos de salvamento y la copia al corredor es obligatoria.',
        D: 'Art. 97° carga los gastos al asegurador y la tasa moratoria es 1.5× (no 2×).',
      },
      sourceRef: 'Arts. 92° y 97° LCS; Art. 15° Res. 3202-2013 · Láms. 42–43',
      tags: ['Normativa', 'Cifras/UIT'],
    },
    {
      id: 'c2-q-15',
      courseId: 'c2',
      moduleId: 'c2-m8',
      stem: '¿Qué combinación asigna correctamente el plazo legal y las exclusiones/competencias de las instancias de solución de controversias (Lámina 46)?',
      options: [
        { key: 'A', text: 'Defensoría: 4 años / hasta US$ 50,000; Indecopi: 2 años / incluye Salud; SUSALUD: 2 años' },
        { key: 'B', text: 'Defensoría: 2 años / hasta US$ 50,000 (excluye EPS, SCTR, SNP y SPP); Indecopi: 2 años (excluye Salud); SUSALUD: 4 años (IAFAS/IPRESS); Arbitraje y PJ: 10 años' },
        { key: 'C', text: 'Defensoría: 2 años / hasta S/ 50,000 (incluye SCTR); Indecopi: 4 años; SUSALUD: 10 años' },
        { key: 'D', text: 'Defensoría: 10 años / sin tope; Indecopi: 2 años (solo personas naturales); SUSALUD: 4 años' },
      ],
      correctKey: 'B',
      explanation:
        'Lám. 46: **Defensoría** = 2 años, tope **US$ 50,000**, excluye EPS/SCTR/SNP/SPP; **Indecopi** = 2 años, excluye Salud; **SUSALUD** = 4 años (IAFAS/IPRESS); **Arbitraje y PJ** = 10 años.',
      distractorNotes: {
        A: 'Intercambia los plazos de Defensoría (2a) y SUSALUD (4a) e incluye Salud en Indecopi.',
        B: 'Correcto: Lám. 46.',
        C: 'El tope de Defensoría es US$ 50,000 (no soles) y excluye SCTR.',
        D: 'Defensoría tiene plazo 2 años y tope US$ 50,000; Indecopi incluye también microempresas y empresas con asimetría informativa.',
      },
      sourceRef: 'Lám. 46 · Guía Tabla 4',
      tags: ['Plazos', 'Cifras/UIT'],
    },
    {
      id: 'c2-q-16',
      courseId: 'c2',
      moduleId: 'c2-m9',
      stem: 'Según la Res. SBS N° 808-2019 (Láminas 53 y 57), para inscribirse como Corredor Persona Natural por formación especializada, ¿cuáles son las horas mínimas exigidas (Generales y Personas / Solo Generales / Solo Personas) y en qué plazo evalúa la SBS el expediente de PN vs. PJ?',
      options: [
        { key: 'A', text: '350 h / 250 h / 150 h; evaluación SBS: 60 días hábiles (PN) y 90 días hábiles (PJ)' },
        { key: 'B', text: '300 h / 200 h / 100 h; evaluación SBS: 30 días calendario (PN) y 60 días calendario (PJ)' },
        { key: 'C', text: '350 h / 250 h / 150 h; evaluación SBS: 60 días calendario (PN) y 90 días calendario (PJ)' },
        { key: 'D', text: '250 h / 150 h / 100 h; evaluación SBS: 90 días hábiles (PN) y 60 días hábiles (PJ)' },
      ],
      correctKey: 'A',
      explanation:
        'Res. SBS N° 808-2019: **350 h** (Generales y Personas), **250 h** (solo Generales) y **150 h** (solo Personas). La SBS evalúa en **60 días hábiles (PN)** y **90 días hábiles (PJ)**.',
      distractorNotes: {
        A: 'Correcto: Láms. 53 y 57.',
        B: 'Altera tanto las horas lectivas como los plazos y tipo de día.',
        C: 'Trampa clásica: los plazos de evaluación SBS de la 808-2019 son días HÁBILES, no calendario.',
        D: 'Invierte 60 y 90 días hábiles entre PN y PJ y reduce las horas mínimas.',
      },
      sourceRef: 'Res. SBS 808-2019 · Láms. 53 y 57',
      tags: ['Plazos', 'Cifras/UIT'],
    },
    {
      id: 'c2-q-17',
      courseId: 'c2',
      moduleId: 'c2-m9',
      stem: 'Conforme a la Res. SBS N° 808-2019 (Láminas 54 y 58), ¿cuál es el capital social mínimo de un Corredor Persona Jurídica y cuál es el plazo de habilitación (párrafo 10.5) tras expedirse la Resolución SBS?',
      options: [
        { key: 'A', text: 'Capital ≥ 10 UIT; plazo de habilitación de 90 días hábiles' },
        { key: 'B', text: 'Capital ≥ 5 UIT vigentes íntegramente suscrito y pagado en efectivo; plazo de habilitación de 6 meses (4 requisitos)' },
        { key: 'C', text: 'Capital ≥ S/ 15,000; plazo de habilitación de 30 días calendario' },
        { key: 'D', text: 'Capital ≥ 150 UIT; plazo de habilitación de 1 año' },
      ],
      correctKey: 'B',
      explanation:
        'El Corredor PJ exige capital social **≥ 5 UIT vigentes** íntegramente suscrito y pagado en efectivo (Lám. 54), y **6 meses** desde expedida la Resolución SBS (párrafo 10.5) para publicar en *El Peruano*, pagar contribución proporcional, presentar póliza RC e informar RUC (Lám. 58).',
      distractorNotes: {
        A: '90 días hábiles es el plazo de evaluación SBS del expediente PJ, no el plazo de habilitación.',
        B: 'Correcto: Láms. 54 y 58.',
        C: 'S/ 15,000 es el piso de la póliza de RC Profesional (Res. 809-2019), no el capital social.',
        D: '150 UIT es el tope de ventas de microempresa en Microseguros (Curso 3).',
      },
      sourceRef: 'Res. SBS 808-2019 · Láms. 54 y 58',
      tags: ['Plazos', 'Cifras/UIT'],
    },
    {
      id: 'c2-q-18',
      courseId: 'c2',
      moduleId: 'c2-m9',
      stem: 'Una corredora PJ tuvo ingresos operativos anuales previos de S/ 40,000 y otra corredora tuvo ingresos de S/ 200,000,000. Según la Res. SBS N° 809-2019 (Lám. 64), ¿qué sumas aseguradas mínimas de RC Profesional les corresponden respectivamente?',
      options: [
        { key: 'A', text: 'S/ 12,000 y S/ 60,000,000' },
        { key: 'B', text: 'S/ 15,000 (piso) y S/ 40,000,000 (tope máximo)' },
        { key: 'C', text: 'S/ 15,000 y S/ 60,000,000' },
        { key: 'D', text: '5 UIT y S/ 10,000,000' },
      ],
      correctKey: 'B',
      explanation:
        'La póliza RC exige el **mayor** entre **S/ 15,000** y el **30%** de ingresos operativos previos, con **tope máximo de S/ 40,000,000**: 30% de S/ 40,000 = S/ 12,000 (rige piso **S/ 15,000**); 30% de S/ 200M = S/ 60M (rige tope **S/ 40,000,000**).',
      distractorNotes: {
        A: 'Aplica 30% puro sin respetar ni el piso de S/ 15,000 ni el tope de S/ 40,000,000.',
        B: 'Correcto: fórmula exacta de Lám. 64.',
        C: 'Aplica el piso pero omite el tope máximo de S/ 40,000,000.',
        D: '5 UIT es el capital social mínimo PJ (808-2019) y S/ 10M es el umbral del Segmento 1 (Lám. 63).',
      },
      sourceRef: 'Res. SBS 809-2019 · Lám. 64',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c2-q-19',
      courseId: 'c2',
      moduleId: 'c2-m9',
      stem: 'Respecto a la referenciación de clientes (Art. 36°) y al conflicto familiar prohibido en la Res. SBS N° 809-2019 (Láminas 66–67), ¿qué regla es exacta?',
      options: [
        { key: 'A', text: 'El pago a referenciadores está prohibido en sector privado y público; el conflicto familiar alcanza hasta 4° grado de consanguinidad' },
        { key: 'B', text: 'El pago a referenciadores está permitido en sector privado (con contrato registrado y conformidad del contratante) y prohibido en contrataciones públicas; el conflicto familiar alcanza hasta 2° grado de consanguinidad y 1° de afinidad' },
        { key: 'C', text: 'Los referenciadores pueden realizar intermediación si firman convenio; el conflicto familiar solo incluye cónyuges' },
        { key: 'D', text: 'La referenciación está prohibida entre corredores de seguros; el conflicto familiar alcanza hasta 3° grado de consanguinidad y 2° de afinidad' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 36° Res. 809-2019: referenciación = solo presentación sin intermediación; pago legal en privado (con registro y conformidad del contratante), **prohibido en contrataciones públicas**, y permitida entre corredores. Conflicto familiar: cónyuge y parientes hasta **2° grado de consanguinidad** y **1° grado de afinidad**.',
      distractorNotes: {
        A: 'El pago a referenciadores NO está prohibido en sector privado y el límite de parentesco es 2° consanguinidad (no 4°).',
        B: 'Correcto: Láms. 66–67 y Caso Trampa #10.',
        C: 'El referenciador nunca puede intermediar y el conflicto incluye parientes hasta 2° consang. y 1° afinidad.',
        D: 'Sí pueden suscribirse contratos de referenciación entre corredores (ej. Generales y Personas).',
      },
      sourceRef: 'Art. 36° Res. SBS 809-2019 · Láms. 66–67',
      tags: ['Normativa'],
    },
    {
      id: 'c2-q-20',
      courseId: 'c2',
      moduleId: 'c2-m9',
      stem: 'En el cuadro de infracciones de la Res. SBS N° 809-2019 (Lámina 69), ¿cuál conducta está clasificada como LEVE y cuál como MUY GRAVE?',
      options: [
        { key: 'A', text: 'Leve: póliza RC sin coberturas requeridas; Muy Grave: no mantener los registros SBS' },
        { key: 'B', text: 'Leve: no adjuntar el Anexo informativo a la carta de nombramiento; Muy Grave: inducir al contratante/asegurado a ocultar información para lograr cobertura' },
        { key: 'C', text: 'Leve: prestar servicios a otra corredora siendo corredor exclusivo; Muy Grave: presentar documentación falsa para inscribirse' },
        { key: 'D', text: 'Leve: utilizar modalidades de intermediación no permitidas; Muy Grave: no enviar información sobre transferencia de cartera' },
      ],
      correctKey: 'B',
      explanation:
        'En Res. SBS N° 809-2019 (Lám. 69): **Leves** = no mantener registros SBS y no adjuntar el Anexo informativo a la carta de nombramiento. **Muy Grave** = inducir al contratante/asegurado a ocultar información para lograr cobertura.',
      distractorNotes: {
        A: 'Póliza RC sin coberturas es GRAVE, y no mantener registros SBS es LEVE.',
        B: 'Correcto: Lám. 69.',
        C: 'Corredor exclusivo sirviendo a otra corredora es GRAVE en la 809; documentación falsa para inscribirse es MUY GRAVE pero de la Res. SBS 808-2019 (Num. 4).',
        D: 'Ambas conductas están tipificadas como GRAVES en la Res. SBS 809-2019.',
      },
      sourceRef: 'Res. SBS 809-2019 · Lám. 69',
      tags: ['Normativa'],
    },
  ],

  /* =======================================================================
   * CONTROL DE FE DE ERRATAS (5 erratas menores del PDF oficial)
   * ===================================================================== */
  errata: [
    {
      id: 'c2-err-01',
      courseId: 'c2',
      kind: 'fe-de-erratas',
      location: 'Lámina 13 (Caracteres Notorios — Art. 28° LCS)',
      sourceText: 'La lámina numera el acápite de Caracteres Notorios como "16.".',
      correction: 'Corresponde al bloque de Caracteres Notorios y Cláusulas de Garantía (**Art. 28° LCS**).',
      sourceRef: 'Fe de Erratas PDF Oficial (Guía) · Lám. 13',
    },
    {
      id: 'c2-err-02',
      courseId: 'c2',
      kind: 'fe-de-erratas',
      location: 'Lámina 37 (Liquidación sin ajustador)',
      sourceText: 'La lámina imprime "a os 30 días".',
      correction: 'Lectura correcta: "a **los** 30 días" (Art. 11° Res. SBS N° 3202-2013).',
      sourceRef: 'Fe de Erratas PDF Oficial (Guía) · Lám. 37',
    },
    {
      id: 'c2-err-03',
      courseId: 'c2',
      kind: 'fe-de-erratas',
      location: 'Lámina 42 (Indemnización)',
      sourceText: 'La lámina repite las numeraciones "8. Indemnización" y "5. Indemnización".',
      correction: 'Ambos bloques integran la sección única de Indemnización, intereses moratorios y gastos (Arts. 92° y 97° LCS).',
      sourceRef: 'Fe de Erratas PDF Oficial (Guía) · Lám. 42',
    },
    {
      id: 'c2-err-04',
      courseId: 'c2',
      kind: 'fe-de-erratas',
      location: 'Lámina 53 (Requisitos Corredor PN)',
      sourceText: 'La lámina imprime "Persona Natutal".',
      correction: 'Término correcto: "Persona **Natural**" (Res. SBS N° 808-2019).',
      sourceRef: 'Fe de Erratas PDF Oficial (Guía) · Lám. 53',
    },
    {
      id: 'c2-err-05',
      courseId: 'c2',
      kind: 'fe-de-erratas',
      location: 'Lámina 68 (Actividades Prohibidas)',
      sourceText: 'La lámina imprime "Intermedias pólizas".',
      correction: 'Término correcto: "**Intermediar** pólizas" (Res. SBS N° 809-2019).',
      sourceRef: 'Fe de Erratas PDF Oficial (Guía) · Lám. 68',
    },
  ],
};
