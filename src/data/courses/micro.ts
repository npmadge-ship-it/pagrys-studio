import type { CourseData } from '../../types/study';
import { COURSE_REGISTRY } from './index';

export const COURSE_3_MICRO: CourseData = {
  id: 'c3',
  meta: COURSE_REGISTRY[2].meta,
  modules: [
    /* =====================================================================
     * MÓDULO 1: RAZÓN DE SER, ANTECEDENTES Y EVOLUCIÓN NORMATIVA
     * =================================================================== */
    {
      id: 'c3-m1',
      courseId: 'c3',
      order: 1,
      code: 'Módulo 1',
      title: 'Razón de ser, antecedentes y evolución normativa',
      sourceRef: 'Guía págs. 1–2 · PPT Láms. 1–7',
      summary:
        'Público objetivo, reconocimiento internacional del Perú (A2ii, IAIS, CGAP, Microinsurance Network, BID), evolución en 4 hitos (2007, 2009, 2016 y 2024) y los 5 cambios clave de la Res. SBS N° 01438-2024.',
      syllabusTopics: [
        '1.1 Razón de ser y público objetivo de los microseguros',
        '1.2 Reconocimiento internacional y estándares (A2ii, IAIS, CGAP, Microinsurance Network, Fundación Munich Re, Cooperación Alemana, BID)',
        '1.3 Evolución histórica de la regulación peruana (2007, 2009, 2016 y 2024)',
        '1.4 Norma vigente y cambios clave de la Res. SBS N° 01438-2024',
      ],
      subsections: [
        {
          id: 'c3-m1-s1',
          code: '1.1 – 1.2',
          title: 'Razón de ser y Reconocimiento Internacional',
          sourceRef: 'Guía págs. 1–2 · PPT Láms. 5–6',
          blocks: [
            {
              kind: 'bullets',
              items: [
                {
                  label: 'Razón de ser',
                  text: 'Responder a las necesidades de protección de las **personas de bajos ingresos** y **microempresarios**, permitiéndoles mejorar la gestión de sus **riesgos personales y patrimoniales**.',
                  sourceRef: 'Guía pág. 2 · PPT Lám. 5',
                },
                {
                  label: 'Objetivo histórico desde 2007',
                  text: 'Promover el acceso a los seguros por parte de los sectores menos favorecidos, a fin de garantizar la continuidad de sus actividades y la protección de sus familias.',
                },
                {
                  label: 'Perú pionero regional (A2ii)',
                  text: 'Reconocido como **pionero en la región** por la **Iniciativa de Acceso a Seguros (A2ii)** por contar con regulación especial desde 2007.',
                },
                {
                  label: 'Estándares internacionales considerados (2009 y 2012–2016)',
                  text: '*"Issues in Regulation and Supervision of Microinsurance"* (**IAIS** y **CGAP**); *"Protecting the Poor: A microinsurance compendium"* (**Microinsurance Network** y **Fundación Munich Re**); y proyecto 2012–mediados de 2016 con **A2ii**, **Cooperación Alemana para el Desarrollo** y **BID**, cuyo diagnóstico motivó la reforma de 2016. Referencia documental: *Boletín Semanal SBS Informa N° 13 (noviembre 2017)*.',
                  sourceRef: 'Guía págs. 1–2',
                },
              ],
            },
          ],
        },
        {
          id: 'c3-m1-s2',
          code: '1.3 – 1.4',
          title: 'Evolución Histórica (2007–2024) y los 5 Cambios de la Res. SBS N° 01438-2024',
          sourceRef: 'Guía págs. 1–2, 17–18 · PPT Láms. 6–7',
          blocks: [
            {
              kind: 'bullets',
              ordered: true,
              title: 'Los 4 hitos normativos en el Perú',
              items: [
                {
                  label: '2007 — Res. SBS N° 215-2007',
                  text: 'Primera regulación peruana: seguro masivo de bajo costo y cobertura limitada. Límites cuantitativos: **prima mensual hasta US$ 3** y **suma asegurada ≤ US$ 3,300**.',
                },
                {
                  label: '2009 — Res. SBS N° 14283-2009',
                  text: '**Eliminó los límites** de prima mensual y suma asegurada; enfocó el producto al perfil de riesgo del sector de bajos recursos y canal adecuado. Derogada por Art. Cuarto de Res. SBS N° 2829-2016.',
                },
                {
                  label: '2016 — Res. SBS N° 2829-2016 (emitida 20/05/2016, pub. 24/05/2016)',
                  text: 'Norma base vigente del **Reglamento de Pólizas de Microseguros**. Combinó criterios cualitativos y cuantitativos; fijó originalmente tope de **2% de la RMV** (con RMV S/ 1,025 en 2024 = **S/ 20.5**). Incorporó **cajeros corresponsales** (ESF y EEDE), **venta a distancia**, pólizas/certificados electrónicos y **comprobante de pago** como prueba del contrato.',
                },
                {
                  label: '2024 — Res. SBS N° 01438-2024 (pub. 22/04/2024, vigente 23/04/2024)',
                  text: 'Modificó la Res. SBS N° 2829-2016 en **5 ejes clave**: **(i)** prima máxima **≤ 0.60% de la UIT** (UIT 2026 S/ 5,500 = **S/ 33/mes**); **(ii)** precisa público objetivo y 3 vías de comercialización, incluyendo expresamente **bancaseguros** y **EEDE** como comercializadores; **(iii)** reporte **Anexo N° ES-16** pasa de **anual a semestral**; **(iv)** actualiza info del **derecho de arrepentimiento a distancia (Art. 20)**; **(v)** incorpora **resolución sin expresión de causa (Art. 25)**.',
                },
              ],
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO 2: ÁMBITO DE APLICACIÓN, DEFINICIONES Y CONCEPTO (Arts. 1–3)
     * =================================================================== */
    {
      id: 'c3-m2',
      courseId: 'c3',
      order: 2,
      code: 'Módulo 2',
      title: 'Ámbito de aplicación, definiciones y concepto de microseguro',
      sourceRef: 'Guía págs. 3–6 · PPT Láms. 8–9',
      summary:
        'Art. 1 y capitales sociales mínimos 2026 (Circulares SBS), glosario completo del Art. 2 (literales a–q), clasificación MYPE (Ley N° 32353), definición de reclamo (Res. SBS N° 4036-2022) y las 3 características copulativas del Art. 3.',
      syllabusTopics: [
        '2.1 Ámbito de aplicación (Art. 1) y capitales sociales mínimos 2026 (Circulares SBS)',
        '2.2 Glosario normativo oficial (Art. 2, literales a–q), Ley MYPE N° 32353 (Arts. 7–8) y definición de Reclamo (Res. SBS N° 4036-2022, Art. 4)',
        '2.3 Definición legal y las 3 características obligatorias del microseguro (Art. 3)',
      ],
      subsections: [
        {
          id: 'c3-m2-s1',
          code: '2.1',
          title: 'Artículo 1 (Ámbito de Aplicación) y Capitales Sociales Mínimos 2026',
          sourceRef: 'Guía pág. 3',
          blocks: [
            {
              kind: 'article',
              number: 'Art. 1°',
              title: 'Ámbito de aplicación',
              body: 'Las disposiciones del Reglamento son aplicables a las **empresas de seguros** a que se refiere el **literal D del artículo 16 de la Ley General (Ley N° 26702)**, en adelante "las empresas".',
              sourceRef: 'Res. SBS 2829-2016 · Guía pág. 3',
            },
            {
              kind: 'table',
              id: 'c3-t-capitales-2026',
              title: 'Capitales Sociales Mínimos 2026 (Circulares SBS)',
              headers: ['Tipo de Empresa Supervisada', 'Capital Social Mínimo 2026', 'Circular SBS'],
              rows: [
                ['C. Bancos de Inversión', '**S/ 31,824,900**', 'Circular N° G-231-2026 (ene–mar 2026)'],
                ['D.1 Empresa de Seguros — Un solo ramo (generales o vida)', '**S/ 5,787,200**', 'Circular N° G-231-2026'],
                ['D.2 Empresa de Seguros — Ambos ramos (generales y vida)', '**S/ 7,955,200**', 'Circular N° G-231-2026'],
                ['D.3 Empresas de Seguros y Reaseguros', '**S/ 20,252,800**', 'Circular N° G-231-2026'],
                ['D.4 Empresas de Reaseguros', '**S/ 12,297,700**', 'Circular N° G-231-2026'],
                ['Corredoras de Seguros (PJ)', '**S/ 27,500** (**5 UIT**)', 'Circular AS-38-2026 N°-CS-43-2026'],
                ['Auxiliares: Ajustadores de Siniestros (PJ)', '**S/ 27,500** (**5 UIT**)', 'Circular AS-38-2026 N°-CS-43-2026'],
                ['Auxiliares: Peritos de Seguros (PJ)', '**S/ 27,500** (**5 UIT**)', 'Circular AS-38-2026 N°-CS-43-2026'],
              ],
              sourceRef: 'Guía pág. 3 · UIT 2026 = S/ 5,500',
            },
          ],
        },
        {
          id: 'c3-m2-s2',
          code: '2.2',
          title: 'Artículo 2 — Glosario Normativo Oficial (literales a–q), Ley MYPE y Reclamos',
          sourceRef: 'Guía págs. 4–5 · PPT Láms. 9, 20',
          blocks: [
            {
              kind: 'glossary',
              id: 'c3-glo-art2',
              title: 'Art. 2° Res. SBS N° 2829-2016 (literales a–q)',
              items: [
                {
                  term: 'a) Asegurado',
                  definition: 'Titular del interés asegurable objeto del contrato de seguro; puede ser también el contratante.',
                },
                {
                  term: 'b) Beneficiario',
                  definition: 'Titular de los derechos indemnizatorios establecidos en la póliza.',
                },
                {
                  term: 'c) Comercializador (mod. 01438-2024)',
                  definition:
                    'PN o PJ con contrato de comercialización con la empresa para facilitar la contratación. Incluye expresamente **empresas de operaciones múltiples (bancaseguros)** y **empresas emisoras de dinero electrónico (EEDE)** (Res. SBS N° 1121-2017).',
                },
                {
                  term: 'd) Contratante',
                  definition: 'PN o PJ que celebra el contrato; en seguro individual puede ser también el asegurado.',
                },
                {
                  term: 'e) Contratante/asegurado potencial',
                  definition: 'Persona a quien la empresa (vía promotores o comercializadores) y/o corredores ofrecen el seguro.',
                },
                {
                  term: 'f) Días',
                  definition: '**Días calendario** (regla general del Reglamento, salvo mención expresa a días hábiles como en el Art. 14).',
                },
                {
                  term: 'g) Ley General',
                  definition: 'Ley General del Sistema Financiero y de Seguros y Orgánica de la SBS, **Ley N° 26702**.',
                },
                {
                  term: 'h) Microempresario (Ley N° 32353)',
                  definition:
                    'Art. 7: unidad económica PN o PJ (extracción, transformación, producción, comercialización o servicios). Art. 8 por ventas anuales: **Microempresa hasta 150 UIT**; **Pequeña empresa > 150 UIT hasta 1,700 UIT**.',
                },
                {
                  term: 'i) Póliza simplificada',
                  definition: 'Póliza de microseguro en modalidad de **seguro individual**; puede incorporar la solicitud.',
                },
                {
                  term: 'j) Prima comercial',
                  definition:
                    'Incluye: (1) prima pura de riesgo, (2) cargos de administración/emisión/producción, (3) redistribución del riesgo (coaseguro/reaseguro), (4) agenciamiento (corredor, comercializador o promotor) y (5) beneficio comercial. Fórmula: `Prima comercial + impuestos = Prima del seguro` (sin cargos adicionales según Art. 4).',
                },
                {
                  term: 'k) Reclamo (mod. 01438-2024 · Art. 4 Res. SBS N° 4036-2022)',
                  definition:
                    '4.1: comunicaciones de usuarios o terceros en su nombre sobre productos/servicios contratados expresando insatisfacción, incumplimiento o presunta afectación. 4.2: incluye **reiteración** por disconformidad, demora o falta de atención. 4.3 (procedimientos a–h): canales; registro/análisis/seguimiento; **tercero en nombre del usuario NO requiere acreditar representación** (respuesta a canales registrados del usuario); archivo; resolución favorable sin análisis previo; tipificación RR; controles.',
                },
                {
                  term: 'l) Seguro individual',
                  definition: 'Asegurado es persona única (en seguros de personas puede incluir cónyuge, dependientes u otros).',
                },
                {
                  term: 'm) Seguro de grupo o colectivo',
                  definition: 'Un solo contrato que cubre múltiples asegurados de una colectividad homogénea.',
                },
                {
                  term: 'n) Solicitud-certificado',
                  definition: 'Documento que acredita contratación bajo modalidad de **seguro de grupo o colectivo**.',
                },
                {
                  term: 'o) Solicitud de cobertura',
                  definition: 'Solicitud del asegurado o beneficiario ante la empresa por ocurrencia de un siniestro.',
                },
                {
                  term: 'p) Solicitud de seguro',
                  definition: 'Constancia de la voluntad del contratante y/o asegurado de contratar el seguro.',
                },
                {
                  term: 'q) Superintendencia',
                  definition: 'Superintendencia de Banca, Seguros y AFP (SBS).',
                },
              ],
              sourceRef: 'Art. 2° Res. SBS 2829-2016 · Guía págs. 4–5',
            },
          ],
        },
        {
          id: 'c3-m2-s3',
          code: '2.3',
          title: 'Artículo 3 — Definición Legal y las 3 Características Obligatorias',
          sourceRef: 'Guía pág. 6 · PPT Lám. 9',
          blocks: [
            {
              kind: 'article',
              number: 'Art. 3°',
              title: 'Definición de Microseguro (3 características copulativas)',
              updatedBy: 'Res. SBS N° 01438-2024',
              body: 'Seguro al que pueden acceder las **personas de bajos ingresos y/o microempresarios** para cubrir **riesgos personales y/o patrimoniales**, mediante pagos proporcionales de prima, bajo modalidad individual o grupal/colectiva, siempre que cumpla las 3 características:',
              keyPoints: [
                '**a) Diseñado para ellos:** responde a las necesidades de protección de personas de bajos ingresos y/o microempresarios.',
                '**b) Comercializado para llegar:** por la propia empresa, vía corredores de seguros y/o mediante comercializadores cuyo público objetivo incluye dicho segmento.',
                '**c) Con prima tope:** prima mensual **≤ 0.60% de la UIT** (en 2026, con UIT = S/ 5,500 → **≤ S/ 33 al mes**).',
              ],
              sourceRef: 'Art. 3° · Guía pág. 6 · PPT Lám. 9',
            },
            {
              kind: 'calculator',
              calculatorId: 'uit-2026',
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO 3: ACTORES QUE PARTICIPAN EN EL MICROSEGURO
     * =================================================================== */
    {
      id: 'c3-m3',
      courseId: 'c3',
      order: 3,
      code: 'Módulo 3',
      title: 'Actores que participan en el microseguro',
      sourceRef: 'Guía págs. 4–6, 12 · PPT Láms. 10–12, 15',
      summary:
        'Roles y responsabilidades de la aseguradora, el corredor de seguros (intermedia), el comercializador (vende; bancaseguros y EEDE) y los 3 roles del cliente (contratante, asegurado y beneficiario).',
      syllabusTopics: [
        '3.1 La empresa de seguros (aseguradora)',
        '3.2 Quienes acercan el seguro: corredor de seguros vs. comercializador (bancaseguros y EEDE)',
        '3.3 El cliente: contratante, asegurado y beneficiario (roles y coincidencias)',
      ],
      subsections: [
        {
          id: 'c3-m3-s1',
          code: '3.1 – 3.3',
          title: 'Cadena de Actores y Atribución de Responsabilidad',
          sourceRef: 'PPT Láms. 10–12, 15 · Arts. 2, 8, 11, 16, 18, 23',
          blocks: [
            {
              kind: 'bullets',
              ordered: true,
              items: [
                {
                  label: 'Aseguradora (Empresa de seguros) — ASUME EL RIESGO',
                  text: 'Compañía regulada (Art. 16 literal D, Ley N° 26702). Diseña el producto, lo registra en SBS, asume el riesgo y paga siniestros. **Responde por los errores u omisiones de sus comercializadores** (Art. 16).',
                },
                {
                  label: 'Corredor de seguros — INTERMEDIA',
                  text: 'Se rige por su propia norma. La póliza debe indicar su **número de registro oficial y comisión** (Art. 8.c). Recibe **copia al correo electrónico** de toda comunicación al contratante/asegurado (Art. 11). Puede recibir solicitudes de cobertura y debe trasladarlas (Art. 23).',
                },
                {
                  label: 'Comercializador — VENDE (incluye Bancaseguros y EEDE)',
                  text: 'PN o PJ con contrato de comercialización (Arts. 2.c, 16). La aseguradora responde por sus errores, omisiones y perjuicios (Art. 16). Pagarle o cursarle comunicaciones surte efecto en la **misma fecha** ante la aseguradora (Art. 18.b, 18.d).',
                },
                {
                  label: 'El Cliente — Contratante, Asegurado y Beneficiario',
                  text: '**Contratante** celebra el contrato (en grupal solo es comercializador si suscribe contrato de comercialización, Art. 16). **Asegurado** es titular del interés asegurable. **Beneficiario** es titular de los derechos indemnizatorios. Pueden ser personas distintas o coincidir contratante y asegurado.',
                },
              ],
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO 4: FUNCIONAMIENTO INTEGRAL ("LA VIDA DE UN MICROSEGURO")
     * TODOS LOS ARTÍCULOS 4 AL 25 + DISPOSICIONES FINALES
     * =================================================================== */
    {
      id: 'c3-m4',
      courseId: 'c3',
      order: 4,
      code: 'Módulo 4',
      title: 'Funcionamiento integral del microseguro ("La vida de un microseguro")',
      sourceRef: 'Guía págs. 6–17 · PPT Láms. 13–21',
      summary:
        'Desarrollo artículo por artículo (Arts. 4 al 25 de la Res. SBS N° 2829-2016 + Res. SBS N° 01438-2024): comercialización, póliza, registro SBS (15d hábiles), reporte ES-16 semestral, primas/suspensión Día 0/provisiones, siniestros (20d), reclamos (15d) y resolución sin causa.',
      syllabusTopics: [
        '4.1 Comercialización, selección/obligaciones/capacitación de comercializadores, venta a distancia, arrepentimiento y web (Cap. III, Arts. 16–21)',
        '4.2 Póliza de microseguro: condiciones, individual vs. grupal, prueba, comunicaciones, modificaciones, renovación, registro SBS y ES-16 (Cap. II, Arts. 7–15)',
        '4.3 Prima comercial, pago, incumplimiento, suspensión Día 0, rehabilitación, resolución y provisiones (Cap. I, Arts. 4–6)',
        '4.4 Gestión y pago de siniestros, interés moratorio, reclamos y resolución sin causa (Cap. IV, Arts. 22–25)',
        '4.5 Disposición Transitoria Única y artículos modificatorios / derogatorios (Res. SBS N° 2829-2016)',
      ],
      subsections: [
        {
          id: 'c3-m4-s1',
          code: '4.1',
          title: 'Comercialización de Microseguros (Cap. III — Arts. 16 al 21)',
          sourceRef: 'Guía págs. 12–15 · PPT Láms. 15–16',
          blocks: [
            {
              kind: 'article',
              number: 'Art. 16°',
              title: 'Comercialización del microseguro',
              body: 'Permitida por 4 vías: (1) directa por la aseguradora, (2) vía corredores, (3) vía comercializadores con contrato (Art. 18), y (4) sistemas a distancia. Bancaseguros y EEDE siguen el Reglamento de Comercialización (Res. SBS N° 2996-2010 / 1121-2017). Los **cajeros corresponsales** de ESF/EEDE deben indicarse en el contrato con mecanismo de info actualizada (razón social y ubicación). En grupal, el contratante solo asume rol de comercializador si suscribe contrato SBS. **La aseguradora responde por errores, omisiones y perjuicios de sus comercializadores.**',
              sourceRef: 'Guía pág. 12 · PPT Lám. 15',
            },
            {
              kind: 'article',
              number: 'Art. 17°',
              title: 'Condiciones para contratar comercializadores',
              body: '**a) Selección y monitoreo periódico:** evaluar situación financiera (**no clasificado como deudor deficiente, dudoso o pérdida**), reputación, infraestructura/RR.HH./seguridad. **EXCEPCIÓN CLAVE:** el literal (a) **NO aplica a bancaseguros ni a EEDE**. **b) Info a disposición SBS:** razón social y actividades, relación de productos con código SBS, ubicación de establecimientos y contrato de comercialización.',
              sourceRef: 'Guía págs. 12–13',
            },
            {
              kind: 'article',
              number: 'Art. 18°',
              title: 'Obligaciones en la venta a través de comercializadores (literales a–h)',
              body: 'Deben incorporarse al contrato de comercialización (y **b y d** obligatoriamente en la póliza simplificada y solicitud-certificado):',
              keyPoints: [
                'a) Ofrecer según instrucciones estrictas de la empresa.',
                '**b)** Comunicaciones al comercializador tienen los **mismos efectos y se reciben en la misma fecha** ante la aseguradora.',
                'c) Procedimiento de atención de solicitudes de cobertura (funciones y plazos).',
                '**d)** Pagos al comercializador se consideran **abonados a la empresa en la misma fecha**.',
                'e) Procedimiento de cobranza y remisión de info de venta/cobranza.',
                'f) En fallecimiento/muerte accidental, **aviso inmediato** a la empresa al conocer el deceso.',
                '**g)** Plazos de solicitudes de cobertura y reclamos **NO se prorrogan** por presentarse vía comercializador.',
                'h) Información **visible al público** en locales mostrando condición de comercializador y aseguradora.',
              ],
              sourceRef: 'Guía pág. 13 · PPT Lám. 15',
            },
            {
              kind: 'article',
              number: 'Art. 19°',
              title: 'Capacitación de los comercializadores',
              body: 'Mínimo **1 capacitación anual** + **cada vez que se comercialice un nuevo producto**, cubriendo **6 temas obligatorios**: (a) coberturas/beneficios/exclusiones, (b) contratación, (c) pago de prima e incumplimiento, (d) solicitud de cobertura, (e) plazo y pago de indemnización y (f) consultas y reclamos. Entregar material/folletos físicos o electrónicos. ESF y EEDE responden por sus cajeros corresponsales; aseguradora verifica entrega de información.',
              sourceRef: 'Guía pág. 14 · PPT Lám. 16',
            },
            {
              kind: 'article',
              number: 'Art. 20°',
              title: 'Comercialización a distancia y Derecho de Arrepentimiento',
              updatedBy: 'Res. SBS N° 01438-2024',
              body: 'Permite resolver sin causa ni penalidad **siempre que el microseguro NO sea condición para contratar operaciones crediticias** y las coberturas/beneficios **no se hayan devengado**: plazo mínimo **15 días** desde recepción de póliza simplificada (individual) o solicitud-certificado (grupal), informando canales/procedimientos; devolución de prima pagada dentro de los **30 días siguientes**.',
              sourceRef: 'Guía págs. 14–15',
            },
            {
              kind: 'article',
              number: 'Art. 21°',
              title: 'Información mínima en la página web',
              body: 'Difundir información actualizada ordenada **por riesgo o por producto**, indicando riesgos cubiertos y exclusiones, y adjuntar el **modelo de póliza** con su **código del Registro SBS**.',
              sourceRef: 'Guía pág. 15',
            },
          ],
        },
        {
          id: 'c3-m4-s2',
          code: '4.2',
          title: 'Póliza de Microseguro, Modificaciones, Renovación y Registro SBS (Cap. II — Arts. 7 al 15)',
          sourceRef: 'Guía págs. 8–11 · PPT Láms. 17–18',
          blocks: [
            {
              kind: 'article',
              number: 'Art. 7°',
              title: 'Condiciones de las pólizas y límite a la Declaración de Salud',
              body: '**Lenguaje sencillo** y **sin reenvíos** a pactos externos. **Prohibido** exigir requisitos especiales o verificaciones previas sobre personas/bienes (basta solicitud). **Única excepción — Declaración de salud:** solo en **salud/asistencia médica** y **vida con muerte por causa natural**; **no puede rechazarse un siniestro por aspectos no preguntados al asegurado**.',
              sourceRef: 'Guía pág. 8 · PPT Lám. 18',
            },
            {
              kind: 'article',
              number: 'Art. 8°',
              title: 'Microseguro individual (Póliza simplificada — 15 literales a–o)',
              updatedBy: 'Res. SBS N° 01438-2024',
              body: 'Contenido mínimo a–o: identificación/domicilio/contacto de empresa, comercializador (y comisión), corredor (registro oficial y comisión), contratante, asegurado (y fecha nacimiento), beneficiarios, emisión/vigencia, coberturas/beneficios, exclusiones mínimas concordantes, deducible/franquicia/coaseguro/copago, procedimiento de siniestro, prima del seguro (comercial + impuestos), forma/plazo de pago, mecanismos de consultas/reclamos y otros SBS. **Entrega:** máx. **10 días** desde solicitud (**en el momento** si incorpora la solicitud). Pólizas electrónicas según **Res. SBS N° 4143-2019**.',
              sourceRef: 'Guía págs. 8–9 · PPT Lám. 17',
            },
            {
              kind: 'article',
              number: 'Art. 9°',
              title: 'Microseguro de grupo o colectivo (Solicitud-certificado)',
              body: 'Póliza grupal con contenido mínimo del Art. 8 a disposición de asegurados. Entrega de **solicitud-certificado (Anexo N° 1)** **al momento de incorporación** al grupo, indicando derecho a acceder o pedir copia de la póliza grupal. **Plazo de entrega de copia:** máx. **15 días** desde solicitud ante empresa o comercializador.',
              sourceRef: 'Guía pág. 9 · PPT Lám. 17',
            },
            {
              kind: 'article',
              number: 'Art. 10°',
              title: 'Prueba del contrato',
              body: 'Puede probarse exhibiendo: (1) póliza simplificada, (2) solicitud-certificado suscrita por la empresa, o (3) **comprobante de pago** con info del microseguro y pago de prima; además otros medios de prueba.',
              sourceRef: 'Guía pág. 9 · PPT Lám. 18',
            },
            {
              kind: 'article',
              number: 'Art. 11°',
              title: 'Comunicaciones para los contratantes',
              body: 'Mecanismos directos pactados (físico, correo electrónico o teléfono) con constancias de envío/entrega. Si interviene corredor de seguros, **todas las comunicaciones deben remitirse en copia al correo electrónico del corredor**.',
              sourceRef: 'Guía págs. 9–10 · PPT Lám. 18',
            },
            {
              kind: 'rule',
              id: 'c3-rule-mod-ren',
              title: 'Arts. 12° y 13° — Efecto opuesto del silencio (Vigencia vs. Renovación)',
              condition:
                'La empresa propone modificaciones en caracteres destacados durante la **vigencia (Art. 12°)** vs. para la **renovación automática (Art. 13°)**.',
              then: '**Art. 12° (Vigencia):** requiere aprobación previa y por escrito; contratante tiene **30d**; el silencio **NO resuelve ni modifica** (siguen términos iniciales). **Art. 13° (Renovación):** preaviso **≥ 45d** antes del vencimiento; contratante tiene **≥ 30d** antes del vencimiento para rechazar; el silencio **ACEPTA** nuevas condiciones (si rechaza, empresa puede no renovar).',
              deadline: '30d (silencio=NO) vs 45d/30d (silencio=SÍ)',
              sourceRef: 'Arts. 12° y 13° · Guía pág. 10',
              priority: 'high',
            },
            {
              kind: 'article',
              number: 'Art. 14°',
              title: 'Registro de modelos de pólizas (ÚNICO plazo en días HÁBILES)',
              updatedBy: 'Res. SBS N° 1825-2019 (derogó literal c)',
              body: 'Presentación electrónica ante SBS de modelos (a) individual y (b) grupal/colectivo. **Plazo SBS para asignar código:** **15 días hábiles** desde documentación completa. **Comercialización:** desde el **día siguiente** de recibida la comunicación SBS, sujeta a revisión posterior.',
              sourceRef: 'Guía pág. 11 · PPT Lám. 18',
            },
            {
              kind: 'article',
              number: 'Art. 15°',
              title: 'Información a la Superintendencia (Anexo N° ES-16)',
              updatedBy: 'Res. SBS N° 01438-2024',
              body: 'Envío del **Anexo N° ES-16** con periodicidad **semestral** (antes anual), dentro de los **30 días calendario** siguientes al vencimiento del semestre respectivo.',
              sourceRef: 'Guía pág. 11 · PPT Lám. 7',
            },
          ],
        },
        {
          id: 'c3-m4-s3',
          code: '4.3',
          title: 'Prima, Suspensión Automática Día 0, Rehabilitación y Provisiones (Cap. I — Arts. 4 al 6)',
          sourceRef: 'Guía págs. 6–7 · PPT Láms. 19–20',
          blocks: [
            {
              kind: 'article',
              number: 'Art. 4°',
              title: 'Pago de la prima',
              body: 'Según forma y plazo pactados en póliza simplificada o solicitud-certificado. **Prohibido cobrar cargos adicionales** al importe de la prima comercial relacionados con la cobertura.',
              sourceRef: 'Guía pág. 6 · PPT Lám. 20',
            },
            {
              kind: 'rule',
              id: 'c3-rule-art5',
              title: 'Art. 5° — Suspensión Día 0, Rehabilitación y Resolución por Impago',
              condition:
                'Vence el plazo de pago de la prima de un microseguro sin plazo adicional pactado.',
              then: '**Suspensión automática en Día 0 sin comunicación previa** (empresa no responde por siniestros en suspenso). **Resolución:** surte efecto al recibir comunicación (o desde incumplimiento si existe cláusula de resolución automática).',
              exception:
                '**Rehabilitación:** es posible pactar rehabilitación **sin exigir el pago de la prima pendiente del periodo en suspenso** (lo que además exime de provisiones por deterioro del Art. 6°).',
              deadline: 'Día 0 sin aviso',
              sourceRef: 'Art. 5° · Guía pág. 6 · PPT Lám. 19',
              priority: 'high',
            },
            {
              kind: 'article',
              number: 'Art. 6°',
              title: 'Registro contable y provisiones por deterioro',
              body: 'Si el incumplimiento dura **≥ 90 días** y no se resolvió el contrato: **50%** de provisión si antigüedad **> 90 y < 120 días**; **100%** si **≥ 120 días**; **100%** para primas por cobrar vencida la vigencia. **Excepción:** no requeridas si la rehabilitación no exige pago de prima del periodo en suspenso (Art. 5°).',
              sourceRef: 'Guía pág. 7 · PPT Lám. 19',
            },
          ],
        },
        {
          id: 'c3-m4-s4',
          code: '4.4 – 4.5',
          title: 'Siniestros, Reclamos, Resolución sin Causa (Cap. IV — Arts. 22 al 25) y Disposiciones Finales',
          sourceRef: 'Guía págs. 15–17 · PPT Lám. 21',
          blocks: [
            {
              kind: 'article',
              number: 'Art. 22°',
              title: 'Aviso del siniestro',
              body: 'Patrimoniales: **≤ 3 días** desde conocimiento; Personales: **≤ 7 días** desde conocimiento del siniestro o beneficio (salvo plazo mayor en póliza). **Regla protectora:** el aviso tardío **NO constituye causal de rechazo** si se prueba falta de culpa, caso fortuito, fuerza mayor o imposibilidad de hecho.',
              sourceRef: 'Guía pág. 15 · PPT Lám. 21',
            },
            {
              kind: 'article',
              number: 'Art. 23°',
              title: 'Pago de la indemnización e interés moratorio',
              body: 'Solicitud ante empresa, corredor o comercializador (obligados a trasladarla). **Plazo máximo de pago: 20 días** desde recepción de documentación completa (referida **únicamente a comprobar la ocurrencia del siniestro**). **Mora:** **1.5 veces** la tasa promedio anual de operaciones activas en el Perú (moneda del contrato). Fallecimiento: a beneficiarios designados o según ley. Se considera pagada al ponerse a disposición (comunicando forma/lugar según Art. 11°).',
              sourceRef: 'Guía pág. 16 · PPT Lám. 21',
            },
            {
              kind: 'article',
              number: 'Art. 24°',
              title: 'Presentación de reclamos',
              body: 'Plazo máximo de atención: **15 días** desde presentación (Circular N° G-184-2015 y modificatorias, en concordancia con Res. SBS N° 4036-2022).',
              sourceRef: 'Guía pág. 16 · PPT Lám. 21',
            },
            {
              kind: 'article',
              number: 'Art. 25°',
              title: 'Resolución sin expresión de causa',
              updatedBy: 'Res. SBS N° 01438-2024',
              body: 'Puede convenirse que cualquiera de las partes resuelva sin causa, **CON EXCEPCIÓN DE LOS SEGUROS DE VIDA Y SALUD**. Si la empresa la ejerce: preaviso **≥ 30 días**. Si la ejerce el asegurado/contratante: informarle su derecho a devolución de prima por plazo no transcurrido cuando corresponda.',
              sourceRef: 'Guía pág. 16',
            },
            {
              kind: 'bullets',
              title: 'Disposición Transitoria y Artículos Modificatorios / Derogatorios (Res. SBS N° 2829-2016)',
              items: [
                {
                  label: 'Disposición Transitoria Única',
                  text: 'Mientras se implementan mecanismos electrónicos (Art. 14), presentar formato de solicitud (oficio múltiple) firmado por el funcionario responsable.',
                },
                {
                  label: 'Artículo Segundo',
                  text: 'Modificó literal x) del Art. 2 del Reglamento de Transparencia (Res. SBS N° 3199-2013) precisando *Reclamo*.',
                },
                {
                  label: 'Artículo Tercero',
                  text: 'Modificó Art. 17 del Reglamento de Pago de Primas (Res. SBS N° 3198-2013), incorporando literal e): provisiones de microseguros se rigen por su propia norma.',
                },
                {
                  label: 'Artículo Cuarto',
                  text: 'Vigencia al día siguiente de publicación; **derogó la Res. SBS N° 14283-2009**; otorgó **120 días** de adecuación para modelos ya inscritos.',
                },
              ],
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO 5: EL MERCADO DE MICROSEGUROS EN CIFRAS (SBS AL 31/12/2025)
     * =================================================================== */
    {
      id: 'c3-m5',
      courseId: 'c3',
      order: 5,
      code: 'Módulo 5',
      title: 'El mercado de microseguros en cifras (SBS al 31/12/2025)',
      sourceRef: 'Guía págs. 17–18 · PPT Láms. 22–29',
      summary:
        'Indicadores consolidados al cierre 2025 (62 productos, 5,264,208 asegurados, S/ 170M primas, S/ 28M siniestros, 0.71% del mercado, 16.4% siniestralidad), evolución 2020–2025, Top 5 aseguradoras y comercializadores.',
      syllabusTopics: [
        '5.1 Indicadores consolidados al 31/12/2025',
        '5.2 Evolución histórica 2020–2025 y 12 ramos comercializados',
        '5.3 Top 5 de aseguradoras por número de asegurados y riesgos principales',
        '5.4 Distribución por tipo de comercializadores (Dic-23 a Dic-25) y Top 5 comercializadores',
        '5.5 Portales oficiales de consulta SBS',
      ],
      subsections: [
        {
          id: 'c3-m5-s1',
          code: '5.1 – 5.2',
          title: 'Indicadores Consolidados y Evolución 2020–2025',
          sourceRef: 'Guía pág. 17 · PPT Láms. 23–24',
          blocks: [
            {
              kind: 'table',
              id: 'c3-t-kpis-2025',
              title: 'Indicadores Consolidados del Mercado de Microseguros al 31/12/2025 (SBS)',
              headers: ['Indicador', 'Cifra Oficial SBS (Dic-25)'],
              rows: [
                ['Productos de microseguros vigentes', '**62 productos**'],
                ['Asegurados totales', '**5,264,208 asegurados** (+5.26 millones)'],
                ['Primas totales', '**S/ 170 millones**'],
                ['Siniestros totales', '**S/ 28 millones**'],
                ['Participación en el mercado asegurador', '**0.71%** de primas totales'],
                ['Siniestralidad (siniestros / primas)', '**16.4%**'],
              ],
              sourceRef: 'Guía pág. 17 · PPT Láms. 23–24',
            },
            {
              kind: 'chart',
              id: 'c3-ch-evolucion',
              title: 'Evolución Histórica de Asegurados en Microseguros (Dic-2020 a Dic-2025)',
              subtitle: 'Crecimiento sostenido con pico en Dic-24 (5,804,766) y cierre Dic-25 en 5,264,208',
              unit: 'Millones de asegurados',
              variant: 'bar-vertical',
              items: [
                { label: 'Dic-20', value: 3825225, formattedValue: '3.83M' },
                { label: 'Dic-21', value: 4264664, formattedValue: '4.26M' },
                { label: 'Dic-22', value: 4406834, formattedValue: '4.41M' },
                { label: 'Dic-23', value: 5340689, formattedValue: '5.34M' },
                { label: 'Dic-24', value: 5804766, formattedValue: '5.80M', highlight: true },
                { label: 'Jun-25', value: 5249440, formattedValue: '5.25M' },
                { label: 'Dic-25', value: 5264208, formattedValue: '5.26M' },
              ],
              sourceRef: 'Reporte SBS · PPT Lám. 24',
              note: '12 ramos registrados: Accidentes Personales, Asistencia médica, Desgravamen, Domiciliario, Incendio, Misceláneos, Multiseguros, Robo y asalto, Sepelio de corto plazo, Vida Grupo Particular, Vida Individual de corto plazo y Vida Individual de largo plazo.',
            },
          ],
        },
        {
          id: 'c3-m5-s2',
          code: '5.3 – 5.5',
          title: 'Top 5 Aseguradoras, Distribución por Canales y Top 5 Comercializadores',
          sourceRef: 'PPT Láms. 25–27 · Guía págs. 17–18',
          blocks: [
            {
              kind: 'chart',
              id: 'c3-ch-top5-aseg',
              title: 'Top 5 Aseguradoras de Microseguros por Asegurados (Dic-2025)',
              unit: 'Miles de asegurados',
              variant: 'bar-horizontal',
              items: [
                {
                  label: '1. La Positiva',
                  value: 2536,
                  formattedValue: '2,536 mil',
                  highlight: true,
                  note: 'Riesgos: Robo y Asalto (predominante), Incendio, Asistencia Médica.',
                },
                {
                  label: '2. Mapfre Perú',
                  value: 697,
                  formattedValue: '697 mil',
                  note: 'Riesgos: Vida Grupo Particular (predominante), Incendio, Robo y Asalto.',
                },
                {
                  label: '3. Cardif',
                  value: 602,
                  formattedValue: '602 mil',
                  note: 'Riesgos: Accidentes Personales, Vida Grupo Particular, Misceláneos.',
                },
                {
                  label: '4. Pacífico',
                  value: 410,
                  formattedValue: '410 mil',
                  note: 'Riesgos: Accidentes Personales (predominante), Vida Individual de largo plazo.',
                },
                {
                  label: '5. Interseguro',
                  value: 341,
                  formattedValue: '341 mil',
                  note: 'Riesgo: Robo y Asalto.',
                },
              ],
              sourceRef: 'Reporte SBS Dic-2025 · PPT Lám. 25',
            },
            {
              kind: 'chart',
              id: 'c3-ch-top5-com',
              title: 'Top 5 Comercializadores de Microseguros (Dic-2025)',
              unit: 'Miles de asegurados',
              variant: 'bar-horizontal',
              items: [
                { label: '1. Banco de la Nación', value: 2342, formattedValue: '2,342 mil', highlight: true },
                { label: '2. Compartamos Banco (antes Financiera)', value: 412, formattedValue: '412 mil' },
                { label: '3. Banco Mibanco', value: 410, formattedValue: '410 mil' },
                { label: '4. Banco Interbank', value: 328, formattedValue: '328 mil' },
                { label: '5. CMAC Huancayo', value: 307, formattedValue: '307 mil' },
              ],
              sourceRef: 'Reporte SBS Dic-2025 · PPT Lám. 27',
            },
            {
              kind: 'table',
              id: 'c3-t-canales',
              title: 'Distribución de Asegurados por Tipo de Comercializador (Dic-23 a Dic-25)',
              headers: ['Tipo de Comercializador', 'Dic-23', 'Dic-24', 'Dic-25'],
              rows: [
                ['**Banco** (canal principal)', '63.6%', '62.8%', '**68.4%**'],
                ['**CMAC**', '21.1%', '20.6%', '**22.1%**'],
                ['Financiera', '11.9%', '13.6%', '4.3%'],
                ['Empresa de Servicios Públicos', '0.2%', '0.2%', '3.6%'],
                ['Otros', '1.6%', '2.3%', '1.5%'],
                ['Establecimiento Comercial', '1.5%', '0.6%', '0.1%'],
              ],
              sourceRef: 'PPT Lám. 26',
              note: 'Portales oficiales SBS: Boletín Estadístico Microseguros (sbs.gob.pe, p=25 y p=68) y Portal de Normas SBS.',
            },
          ],
        },
      ],
    },
  ],

  /* =======================================================================
   * ## 3. TABLA MAESTRA DE PLAZOS, CIFRAS, LÍMITES Y NORMAS (30 filas íntegras)
   * ===================================================================== */
  masterFacts: [
    {
      id: 'c3-fact-01',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Regla general de cómputo de días (Microseguros)',
      value: 'Días calendario',
      triggerOrRule: 'Todos los plazos son calendario salvo mención expresa en contrario (ej. Art. 14).',
      normAndSource: 'Art. 2.f Res. SBS 2829-2016 · Guía pág. 4',
    },
    {
      id: 'c3-fact-02',
      courseId: 'c3',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Tope prima mensual 2007 (histórico)',
      value: '≤ US$ 3/mes · SA ≤ US$ 3,300',
      triggerOrRule: 'Primer reglamento de microseguros (derogado).',
      normAndSource: 'Res. SBS N° 215-2007 · PPT Lám. 6',
    },
    {
      id: 'c3-fact-03',
      courseId: 'c3',
      category: 'cifra',
      dayType: 'otro',
      concept: 'Tope prima mensual 2009 (histórico)',
      value: 'Sin tope de prima ni SA',
      triggerOrRule: 'Criterio cualitativo por perfil de riesgo (derogado en 2016).',
      normAndSource: 'Res. SBS N° 14283-2009 · PPT Lám. 6',
    },
    {
      id: 'c3-fact-04',
      courseId: 'c3',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Tope prima mensual 2016 (original)',
      value: '2% RMV (S/ 20.5 en 2024)',
      triggerOrRule: 'Con RMV S/ 1,025 en 2024 equivalía a S/ 20.5/mes.',
      normAndSource: 'Res. SBS N° 2829-2016 · PPT Lám. 6',
    },
    {
      id: 'c3-fact-05',
      courseId: 'c3',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Tope prima mensual vigente (desde 23/04/2024)',
      value: '≤ 0.60% UIT (≤ S/ 33/mes en 2026)',
      triggerOrRule: 'Con UIT 2026 = S/ 5,500 equivale a máximo S/ 33 mensuales.',
      normAndSource: 'Art. 3 Res. SBS 01438-2024 · Guía págs. 2, 6',
      priority: 'high',
    },
    {
      id: 'c3-fact-06',
      courseId: 'c3',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Clasificación Microempresa y Pequeña Empresa (MYPE)',
      value: 'Micro ≤ 150 UIT · Pequeña >150 a 1,700 UIT',
      triggerOrRule: 'Criterio por monto anual de ventas.',
      normAndSource: 'Ley N° 32353 Arts. 7–8 · Guía pág. 4',
      priority: 'high',
    },
    {
      id: 'c3-fact-07',
      courseId: 'c3',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Capital social mínimo 2026 — Empresas de Seguros',
      value: '1 ramo S/ 5,787,200 · 2 ramos S/ 7,955,200 · Seg+Reas S/ 20,252,800 · Reas S/ 12,297,700',
      triggerOrRule: 'Trimestre enero–marzo 2026 (Bancos de Inversión: S/ 31,824,900).',
      normAndSource: 'Circular N° G-231-2026 · Guía pág. 3',
    },
    {
      id: 'c3-fact-08',
      courseId: 'c3',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Capital social mínimo 2026 — Corredoras y Auxiliares',
      value: 'S/ 27,500 (5 UIT)',
      triggerOrRule: 'Aplica a Corredoras de Seguros, Ajustadores y Peritos (UIT 2026 = S/ 5,500).',
      normAndSource: 'Circular AS-38-2026 N°-CS-43-2026 · Guía pág. 3',
    },
    {
      id: 'c3-fact-09',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'horario_inmediato',
      concept: 'Suspensión de cobertura por impago de prima (Microseguros)',
      value: 'Automática Día 0 (sin aviso)',
      triggerOrRule: 'Desde vencimiento salvo plazo adicional pactado en póliza/certificado.',
      normAndSource: 'Art. 5 Res. SBS 2829-2016 · Guía pág. 6',
      priority: 'high',
    },
    {
      id: 'c3-fact-10',
      courseId: 'c3',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Provisión por deterioro — Prima impaga (>90 y <120 días)',
      value: '50%',
      triggerOrRule: 'Si no resolvió el contrato y la rehabilitación exige prima del periodo en suspenso.',
      normAndSource: 'Art. 6 Res. SBS 2829-2016 · Guía pág. 7',
    },
    {
      id: 'c3-fact-11',
      courseId: 'c3',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Provisión por deterioro — Prima impaga (≥120 días o fin vigencia)',
      value: '100%',
      triggerOrRule: 'Exenta si la rehabilitación no exige pagar la prima del periodo en suspenso (Art. 5).',
      normAndSource: 'Art. 6 Res. SBS 2829-2016 · Guía pág. 7',
      priority: 'high',
    },
    {
      id: 'c3-fact-12',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Entrega de póliza simplificada (individual)',
      value: 'Máx. 10 días',
      triggerOrRule: 'Desde recepción de solicitud (en el momento si incorpora la solicitud).',
      normAndSource: 'Art. 8 Res. SBS 2829-2016 · Guía pág. 9',
    },
    {
      id: 'c3-fact-13',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'horario_inmediato',
      concept: 'Entrega de solicitud-certificado (grupal/colectivo)',
      value: 'Al momento de incorporación',
      triggerOrRule: 'Conforme al Anexo N° 1 al incorporarse al grupo asegurado.',
      normAndSource: 'Art. 9 Res. SBS 2829-2016 · Guía pág. 9',
    },
    {
      id: 'c3-fact-14',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Entrega de copia de póliza grupal solicitada por asegurado',
      value: 'Máx. 15 días',
      triggerOrRule: 'Desde recepción de solicitud por la empresa o comercializador.',
      normAndSource: 'Art. 9 Res. SBS 2829-2016 · Guía pág. 9',
    },
    {
      id: 'c3-fact-15',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Decisión del contratante ante modificación durante vigencia',
      value: '30 días',
      triggerOrRule: 'Desde recepción; el silencio NO resuelve ni modifica (siguen condiciones iniciales).',
      normAndSource: 'Art. 12 Res. SBS 2829-2016 · Guía pág. 10',
      priority: 'high',
    },
    {
      id: 'c3-fact-16',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Preaviso de empresa para modificar en renovación',
      value: '≥ 45 días',
      triggerOrRule: 'Anticipación previa al vencimiento, en caracteres destacados.',
      normAndSource: 'Art. 13 Res. SBS 2829-2016 · Guía pág. 10',
    },
    {
      id: 'c3-fact-17',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Plazo de contratante para rechazar cambios en renovación',
      value: '≥ 30 días previos al vencimiento',
      triggerOrRule: 'Ante silencio del contratante, se entienden ACEPTADAS las nuevas condiciones.',
      normAndSource: 'Art. 13 Res. SBS 2829-2016 · Guía pág. 10',
      priority: 'high',
    },
    {
      id: 'c3-fact-18',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'habil',
      concept: 'Asignación de código de registro SBS (Microseguros)',
      value: '15 días hábiles',
      triggerOrRule: 'ÚNICO plazo en días hábiles del reglamento; venta desde el día siguiente de comunicación SBS.',
      normAndSource: 'Art. 14 Res. SBS 2829-2016 · Guía pág. 11',
      priority: 'high',
    },
    {
      id: 'c3-fact-19',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Reporte Anexo N° ES-16 a la SBS',
      value: 'Semestral (dentro de 30d cal.)',
      triggerOrRule: 'Dentro de los 30 días calendario siguientes al fin del semestre (antes era anual).',
      normAndSource: 'Art. 15 Res. SBS 01438-2024 · Guía pág. 11',
      priority: 'high',
    },
    {
      id: 'c3-fact-20',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'otro',
      concept: 'Capacitación a comercializadores de microseguros',
      value: 'Mín. 1 vez/año + c/ producto nuevo',
      triggerOrRule: 'Debe cubrir 6 temas obligatorios y proporcionar material informativo.',
      normAndSource: 'Art. 19 Res. SBS 2829-2016 · Guía pág. 14',
    },
    {
      id: 'c3-fact-21',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Derecho de arrepentimiento (venta a distancia Microseguros)',
      value: 'Mín. 15 días',
      triggerOrRule: 'Desde recepción de póliza simplificada o solicitud-certificado (no aplica si es condición de crédito o si devengó cobertura).',
      normAndSource: 'Art. 20 Res. SBS 01438-2024 · Guía pág. 14',
      priority: 'high',
    },
    {
      id: 'c3-fact-22',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Devolución de prima por arrepentimiento (Microseguros)',
      value: 'Dentro de 30 días',
      triggerOrRule: 'Contados desde el ejercicio del derecho de arrepentimiento.',
      normAndSource: 'Art. 20.e Res. SBS 01438-2024 · Guía pág. 15',
    },
    {
      id: 'c3-fact-23',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Aviso de siniestro — Microseguros daños patrimoniales',
      value: '≤ 3 días',
      triggerOrRule: 'Desde conocimiento (salvo plazo mayor; no rechaza si fuerza mayor/caso fortuito/falta de culpa).',
      normAndSource: 'Art. 22 Res. SBS 2829-2016 · Guía pág. 15',
    },
    {
      id: 'c3-fact-24',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Aviso de siniestro — Microseguros personales',
      value: '≤ 7 días',
      triggerOrRule: 'Desde conocimiento del siniestro o existencia del beneficio.',
      normAndSource: 'Art. 22 Res. SBS 2829-2016 · Guía pág. 15',
    },
    {
      id: 'c3-fact-25',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Pago de indemnización en Microseguros',
      value: 'Máx. 20 días',
      triggerOrRule: 'Desde documentación completa (solo comprobación de ocurrencia); no se prorroga vía comercializador.',
      normAndSource: 'Art. 23 Res. SBS 2829-2016 · Guía pág. 16',
      priority: 'high',
    },
    {
      id: 'c3-fact-26',
      courseId: 'c3',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Interés moratorio por atraso (>20d) en Microseguros',
      value: '1.5× tasa promedio activa',
      triggerOrRule: 'Tasa anual promedio de operaciones activas en el Perú, en la moneda del contrato.',
      normAndSource: 'Art. 23 Res. SBS 2829-2016 · Guía pág. 16',
    },
    {
      id: 'c3-fact-27',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Atención de reclamos en Microseguros',
      value: 'Máx. 15 días',
      triggerOrRule: 'Desde presentación ante empresa o comercializador (no se prorroga).',
      normAndSource: 'Art. 24; Circ. G-184-2015; Res. 4036-2022 · Guía pág. 16',
      priority: 'high',
    },
    {
      id: 'c3-fact-28',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Resolución sin expresión de causa en Microseguros',
      value: 'Preaviso ≥ 30 días',
      triggerOrRule: 'Excluye seguros de VIDA y SALUD.',
      normAndSource: 'Art. 25 Res. SBS 01438-2024 · Guía pág. 16',
      priority: 'high',
    },
    {
      id: 'c3-fact-29',
      courseId: 'c3',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Plazo de adecuación de modelos (2016)',
      value: '120 días',
      triggerOrRule: 'Desde entrada en vigencia de Res. SBS N° 2829-2016.',
      normAndSource: 'Art. Cuarto Res. SBS 2829-2016 · Guía pág. 17',
    },
    {
      id: 'c3-fact-30',
      courseId: 'c3',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Mercado peruano de Microseguros al 31/12/2025',
      value: '62 prod. · 5,264,208 aseg. · S/ 170M primas · 16.4% sin.',
      triggerOrRule: 'S/ 28M siniestros; 0.71% del mercado asegurador; Bancos 68.4%; líder La Positiva (2,536k) y Banco de la Nación (2,342k).',
      normAndSource: 'SBS Dic-2025 · PPT Láms. 23–27',
      priority: 'high',
    },
  ],

  /* =======================================================================
   * ## 4. TABLAS COMPARATIVAS (5 tablas exactas)
   * ===================================================================== */
  comparisons: [
    {
      id: 'c3-cmp-01',
      courseId: 'c3',
      title: '4.1 Seguro Individual vs. Seguro de Grupo o Colectivo en Microseguros',
      headers: ['Criterio', 'Microseguro Individual', 'Microseguro de Grupo o Colectivo'],
      rows: [
        {
          criterion: 'Asegurados cubiertos',
          values: [
            'Persona única (en seguros de personas puede incluir cónyuge, dependientes u otros)',
            'Múltiples asegurados que integran una colectividad homogénea bajo un solo contrato',
          ],
        },
        {
          criterion: 'Documento que acredita contratación',
          values: [
            '**Póliza simplificada** (puede incorporar la solicitud de seguro)',
            '**Solicitud-certificado de microseguro** (resumen según Anexo N° 1)',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Plazo de entrega del documento',
          values: [
            'Máximo **10 días** desde recepción de solicitud (**en el momento** si incorpora la solicitud)',
            '**Al momento de la incorporación** al grupo asegurado',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Acceso a póliza completa',
          values: [
            'Ya está contenida en la póliza simplificada',
            'Texto completo a disposición; copia en máximo **15 días** desde solicitud del asegurado',
          ],
        },
        {
          criterion: 'Inicio cómputo arrepentimiento (15d)',
          values: [
            'Desde recepción de la **póliza simplificada** por el contratante',
            'Desde recepción de la **solicitud-certificado** por el asegurado',
          ],
        },
        {
          criterion: 'Rol del contratante',
          values: [
            'Puede ser a la vez el asegurado',
            'Puede ser comercializador solo si firma contrato de comercialización (Art. 16)',
          ],
        },
      ],
      sourceRef: 'Arts. 2, 8, 9, 20 · Guía págs. 4–5, 8–9, 14 · PPT Lám. 17',
    },
    {
      id: 'c3-cmp-02',
      courseId: 'c3',
      title: '4.2 Corredor de Seguros vs. Comercializador de Microseguros',
      headers: ['Criterio', 'Corredor de Seguros', 'Comercializador (incluye Bancaseguros y EEDE)'],
      rows: [
        {
          criterion: 'Rol en el contrato',
          values: [
            '**Intermedia** (se rige por su propia norma)',
            '**Vende / facilita la contratación** mediante contrato de comercialización con la aseguradora',
          ],
        },
        {
          criterion: 'Datos obligatorios en la póliza (Art. 8)',
          values: [
            'Identificación, domicilio, **número de registro oficial** y comisión',
            'Identificación, domicilio y comisión',
          ],
        },
        {
          criterion: 'Copia de comunicaciones al cliente (Art. 11)',
          values: [
            '**Obligatorio** remitir copia al correo del corredor',
            'Comunicaciones del cliente al comercializador valen en la **misma fecha** para la aseguradora (Art. 18.b)',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Responsabilidad por errores',
          values: [
            'Regida por normativa propia del corredor',
            '**Aseguradora responde** por errores, omisiones y perjuicios del comercializador (Art. 16)',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Efecto del pago de prima',
          values: [
            'No aplica regla especial de Art. 18.d',
            'Pagar al comercializador = **abonado a la aseguradora en la misma fecha** (Art. 18.d)',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Capacitación obligatoria (Art. 19)',
          values: ['No regulada en Art. 19', 'Mínimo **1 vez al año** + **cada producto nuevo** (6 temas)'],
        },
        {
          criterion: 'Selección/monitoreo financiero (Art. 17.a)',
          values: [
            'No aplica (supervisado propio)',
            'Obligatorio (no deficiente/dudoso/pérdida), **EXCEPTO bancaseguros y EEDE**',
          ],
          highlightDiff: true,
        },
      ],
      sourceRef: 'Arts. 2, 8, 11, 16–19, 23 · PPT Láms. 11, 15',
    },
    {
      id: 'c3-cmp-03',
      courseId: 'c3',
      title: '4.3 Modificación Durante Vigencia (Art. 12) vs. Modificación en Renovación (Art. 13)',
      headers: ['Criterio', 'Modificación Durante Vigencia (Art. 12)', 'Modificación en Renovación (Art. 13)'],
      rows: [
        {
          criterion: 'Anticipación de aviso por empresa',
          values: [
            'Comunicación en caracteres destacados (sin antelación fija al vencimiento)',
            'Anticipación **no menor de 45 días** previos al vencimiento (caracteres destacados)',
          ],
        },
        {
          criterion: 'Plazo del contratante',
          values: [
            '**30 días** desde la recepción para aprobar o no',
            '**No menor a 30 días** previos al vencimiento para manifestar rechazo',
          ],
        },
        {
          criterion: 'Efecto del silencio del contratante',
          values: [
            '**NO modifica ni resuelve** el contrato; se mantienen términos iniciales',
            '**SE ENTIENDEN ACEPTADAS** las nuevas condiciones de renovación',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Si el contratante rechaza',
          values: [
            'Continúa el contrato en condiciones originales',
            'La empresa puede optar por **no renovar** al término de la vigencia',
          ],
        },
      ],
      sourceRef: 'Arts. 12 y 13 · Guía pág. 10 · PPT Lám. 18',
    },
    {
      id: 'c3-cmp-04',
      courseId: 'c3',
      title: '4.4 Contratante vs. Asegurado vs. Beneficiario',
      headers: ['Actor', 'Definición exacta según Art. 2', '¿Pueden coincidir?'],
      rows: [
        {
          criterion: 'Contratante',
          values: [
            'Persona natural o jurídica que celebra el contrato de seguro',
            'En seguro individual puede ser también el asegurado',
          ],
        },
        {
          criterion: 'Asegurado',
          values: ['Titular del interés asegurable objeto del contrato', 'Puede ser el mismo contratante'],
        },
        {
          criterion: 'Beneficiario',
          values: [
            'Titular de los derechos indemnizatorios establecidos en la póliza',
            'Puede ser el propio asegurado o un tercero designado (ej. en fallecimiento)',
          ],
        },
      ],
      sourceRef: 'Art. 2 · Guía pág. 4 · PPT Láms. 11–12, 27',
    },
    {
      id: 'c3-cmp-05',
      courseId: 'c3',
      title: '4.5 Evolución del Tope de Prima Mensual del Microseguro (2007–2024)',
      headers: ['Año / Resolución', 'Tope de Prima Mensual', 'Tope de Suma Asegurada', 'Equivalencia Referencial'],
      rows: [
        {
          criterion: '2007 (Res. SBS N° 215-2007)',
          values: ['Hasta **US$ 3**', 'Hasta **US$ 3,300**', 'Fijo en dólares'],
        },
        {
          criterion: '2009 (Res. SBS N° 14283-2009)',
          values: ['**Sin tope**', '**Sin tope**', 'Criterio cualitativo por perfil de riesgo'],
        },
        {
          criterion: '2016 (Res. SBS N° 2829-2016)',
          values: ['Hasta **2% de la RMV**', 'Sin tope legal expreso', 'Con RMV S/ 1,025 (2024) = **S/ 20.5**'],
        },
        {
          criterion: '2024 (Res. SBS N° 01438-2024 — Vigente)',
          values: ['Hasta **0.60% de la UIT**', 'Sin tope legal expreso', 'Con UIT 2026 (S/ 5,500) = **S/ 33**'],
          highlightDiff: true,
        },
      ],
      sourceRef: 'Guía págs. 1–2 · PPT Lám. 6',
    },
  ],

  /* =======================================================================
   * ## 5. CASOS TRAMPA (10 casos literales)
   * ===================================================================== */
  trapCases: [
    {
      id: 'c3-trap-01',
      courseId: 'c3',
      number: 1,
      title: 'Prima mensual de S/ 35 en 2026 vs. tope 0.60% UIT',
      situation:
        'Un microseguro se comercializa con una prima mensual de S/ 35 en el año 2026 (UIT = S/ 5,500). ¿Califica como microseguro?',
      commonError:
        'Pensar que califica porque antes no había tope (2009) o calcular el 2% de la RMV (2016).',
      correctAnswer:
        '**NO califica.** Desde la Res. SBS N° 01438-2024 (Art. 3), la prima mensual no debe superar el **0.60% de la UIT**; con la UIT 2026 de S/ 5,500 el tope exacto es **S/ 33** mensuales.',
      sourceRef: 'Art. 3 Res. SBS 01438-2024 · Guía págs. 2, 6 · PPT Láms. 6–7, 9',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c3-trap-02',
      courseId: 'c3',
      number: 2,
      title: 'Inspección previa y declaración de salud en microseguros',
      situation:
        'Una aseguradora exige exámenes médicos previos o inspecciones de bienes para contratar un microseguro patrimonial, o rechaza un siniestro de salud por una dolencia sobre la que no preguntó en la declaración de salud.',
      commonError:
        'Creer que la aseguradora siempre puede exigir inspección previa o rechazar por cualquier preexistencia omitida.',
      correctAnswer:
        '**Prohibido en ambos casos.** El Art. 7 prohíbe requisitos especiales de aseguramiento y verificaciones previas (basta la solicitud). La **declaración de salud** solo se permite en **salud/asistencia médica** y **vida con muerte por causa natural**, y jamás puede rechazarse un siniestro por aspectos no preguntados en dicha declaración.',
      sourceRef: 'Art. 7 · Guía pág. 8',
      tags: ['Normativa'],
    },
    {
      id: 'c3-trap-03',
      courseId: 'c3',
      number: 3,
      title: 'Efecto opuesto del silencio: Vigencia (Art. 12) vs. Renovación (Art. 13)',
      situation:
        'Durante la vigencia de un microseguro, la aseguradora comunica una modificación al contratante y este guarda silencio tras 30 días. En otro caso, la aseguradora propone cambios para la renovación con 50 días de anticipación y el contratante guarda silencio.',
      commonError: 'Aplicar la misma consecuencia al silencio en ambos escenarios.',
      correctAnswer:
        '**Efectos opuestos.** Durante la vigencia (**Art. 12**), la falta de aceptación expresa **NO modifica ni resuelve** el contrato (se mantienen condiciones iniciales). En la renovación (**Art. 13**), si la empresa avisó con ≥ 45 días de antelación, **ante el silencio del contratante se entienden ACEPTADAS** las nuevas condiciones.',
      sourceRef: 'Arts. 12 y 13 · Guía pág. 10',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c3-trap-04',
      courseId: 'c3',
      number: 4,
      title: 'Aviso tardío por fuerza mayor (huaico) en daño patrimonial',
      situation:
        'Un asegurado sufre un robo (daño patrimonial) y avisa al 5.° día alegando fuerza mayor (estuvo incomunicado por un huaico). La aseguradora rechaza el siniestro porque venció el plazo de 3 días.',
      commonError: 'Validar el rechazo por vencimiento del plazo de 3 días.',
      correctAnswer:
        '**Rechazo improcedente.** Aunque el plazo de aviso en patrimoniales es ≤ 3 días (y ≤ 7 días en personales), el **Art. 22** establece expresamente que el aviso tardío **no constituye causal de rechazo** si se prueba falta de culpa, caso fortuito, fuerza mayor o imposibilidad de hecho.',
      sourceRef: 'Art. 22 · Guía pág. 15 · PPT Lám. 21',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c3-trap-05',
      courseId: 'c3',
      number: 5,
      title: 'Cómputo de plazos cuando el reclamo o siniestro entra por el comercializador',
      situation:
        'Un asegurado presenta su reclamo o solicitud de cobertura ante el comercializador el día 1 de marzo; el comercializador recién lo traslada a la aseguradora el día 6 de marzo. La aseguradora cuenta los 15 días (reclamo) o 20 días (indemnización) desde el 6 de marzo.',
      commonError:
        'Computar el plazo desde que la aseguradora recibe físicamente el expediente del comercializador.',
      correctAnswer:
        '**Incorrecto.** Según el **Art. 18 literales b) y g)**, las comunicaciones presentadas al comercializador se entienden recibidas en la **misma fecha** por la aseguradora y **los plazos de solicitudes de cobertura y reclamos NO se prorrogan** por presentarse vía comercializador.',
      sourceRef: 'Art. 18.b y 18.g · Guía pág. 13',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c3-trap-06',
      courseId: 'c3',
      number: 6,
      title: 'Excepción de selección financiera del Art. 17.a para Bancaseguros y EEDE',
      situation:
        'Una aseguradora contrata un banco (bancaseguros) o una EEDE como comercializador de microseguros. Un auditor observa que no aplicó los criterios de selección financiera del Art. 17 literal a).',
      commonError: 'Sancionar a la aseguradora por no aplicar el Art. 17.a a bancaseguros o EEDE.',
      correctAnswer:
        '**No existe incumplimiento.** El segundo párrafo del **Art. 17 literal a)** dispone expresamente que dicha disposición **no es aplicable a bancaseguros ni a las empresas emisoras de dinero electrónico**.',
      sourceRef: 'Art. 17.a · Guía págs. 12–13',
      tags: ['Normativa'],
    },
    {
      id: 'c3-trap-07',
      courseId: 'c3',
      number: 7,
      title: 'Resolución sin expresión de causa en Microseguros de Vida o Salud',
      situation:
        'Una aseguradora decide ejercer la resolución sin expresión de causa (Art. 25) en un microseguro de vida o de salud dando 30 días de preaviso.',
      commonError:
        'Creer que cumpliendo el preaviso de 30 días se puede resolver cualquier microseguro.',
      correctAnswer:
        '**Prohibido.** El **Art. 25** (incorporado por Res. SBS N° 01438-2024) excluye expresamente de la resolución sin expresión de causa a los **seguros de vida y salud**.',
      sourceRef: 'Art. 25 Res. SBS 01438-2024 · Guía pág. 16',
      tags: ['Normativa', 'Plazos'],
    },
    {
      id: 'c3-trap-08',
      courseId: 'c3',
      number: 8,
      title: 'Derecho de arrepentimiento en microseguro ligado a un microcrédito',
      situation:
        'Un cliente compra un microseguro a distancia como condición obligatoria para obtener un microcrédito y solicita ejercer el derecho de arrepentimiento al día 10.',
      commonError: 'Conceder el derecho de arrepentimiento automático por estar dentro de los 15 días.',
      correctAnswer:
        '**No aplica el derecho de arrepentimiento del Art. 20.** El Art. 20 establece que procede **siempre que los microseguros NO sean condición para contratar operaciones crediticias** (y además, que las coberturas/beneficios no se hayan devengado).',
      sourceRef: 'Art. 20 · Guía pág. 14',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c3-trap-09',
      courseId: 'c3',
      number: 9,
      title: 'Días calendario vs. la ÚNICA excepción en días hábiles (Art. 14)',
      situation:
        'Un cliente pregunta cuántos días tiene la SBS para otorgar el código de registro de un modelo de póliza de microseguro y cuántos días tiene la empresa para pagar un siniestro. Confunde días calendario con días hábiles.',
      commonError: 'Tratar todos los plazos como días hábiles o todos como calendario.',
      correctAnswer:
        'Por regla del **Art. 2.f**, todos los plazos del Reglamento son **días calendario** (ej. 20d calendario indemnización, 15d calendario reclamos y arrepentimiento, 10d calendario póliza simplificada). La **única excepción expresa en días hábiles** es el plazo de la SBS para asignar el código de registro: **15 días hábiles (Art. 14)**.',
      sourceRef: 'Arts. 2.f y 14 · Guía págs. 4, 11',
      tags: ['Plazos'],
    },
    {
      id: 'c3-trap-10',
      courseId: 'c3',
      number: 10,
      title: 'Provisión por deterioro del 100% cuando la rehabilitación no exige prima en suspenso',
      situation:
        'En un microseguro cuya póliza permite rehabilitación sin exigir pago de primas del periodo en suspenso, una prima lleva 130 días impaga sin resolución del contrato. Contabilidad constituye provisión del 100%.',
      commonError: 'Aplicar mecánicamente el 100% de provisión por superar los 120 días.',
      correctAnswer:
        '**No se requiere provisión.** El **Art. 6** exime de constituir provisiones por deterioro (50% / 100%) en los contratos donde la rehabilitación de la cobertura suspendida no requiere el pago de la prima pendiente del periodo en suspenso (Art. 5).',
      sourceRef: 'Arts. 5 y 6 · Guía pág. 7',
      tags: ['Cifras/UIT', 'Normativa'],
    },
  ],

  /* =======================================================================
   * ## 6. BANCO DE FLASHCARDS (20 tarjetas literales)
   * ===================================================================== */
  flashcards: [
    {
      id: 'c3-fc-01',
      courseId: 'c3',
      number: 1,
      question:
        '¿Cuál es la resolución SBS vigente que aprueba el Reglamento de Pólizas de Microseguros y cuál es su principal modificatoria de 2024?',
      answer:
        'Resolución SBS N° 2829-2016 (publicada el 24/05/2016), modificada por la Resolución SBS N° 01438-2024 (publicada el 22/04/2024, vigente desde el 23/04/2024).',
      sourceRef: 'Guía pág. 2 (ítem 2) y pág. 18 · PPT Láms. 6–7',
      tags: ['Normativa'],
    },
    {
      id: 'c3-fc-02',
      courseId: 'c3',
      number: 2,
      question: '¿Cuál es la razón de ser de los microseguros según el curso?',
      answer:
        'Responder a las necesidades de protección de las personas de bajos ingresos y microempresarios, permitiéndoles mejorar la gestión de sus riesgos personales y patrimoniales.',
      sourceRef: 'Guía pág. 2 (ítem 3) · PPT Lám. 5',
      tags: ['Conceptos'],
    },
    {
      id: 'c3-fc-03',
      courseId: 'c3',
      number: 3,
      question:
        '¿Cuál es el tope máximo de prima mensual vigente para un microseguro y a cuánto equivale en soles en 2026?',
      answer:
        'No mayor al **0.60% de la UIT**. Con la UIT 2026 de **S/ 5,500**, equivale a un máximo de **S/ 33 mensuales**.',
      sourceRef: 'Art. 3 (Res. SBS N° 01438-2024) · Guía págs. 2 y 6 · PPT Láms. 6–7 y 9',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c3-fc-04',
      courseId: 'c3',
      number: 4,
      question:
        'Según la Ley N° 32353 (citada en el Art. 2.h), ¿qué criterio define a una microempresa y a una pequeña empresa?',
      answer:
        'El monto anual de ventas: **microempresa hasta 150 UIT**; **pequeña empresa superior a 150 UIT y hasta 1,700 UIT**.',
      sourceRef: 'Art. 2.h y Arts. 7–8 de la Ley N° 32353 · Guía pág. 4 · PPT Lám. 9',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c3-fc-05',
      courseId: 'c3',
      number: 5,
      question: '¿Cuáles son los 5 cambios principales introducidos por la Res. SBS N° 01438-2024?',
      answer:
        '(i) Prima máxima pasa a 0.60% de la UIT; (ii) precisa público objetivo y comercialización (incluye expresamente bancaseguros y EEDE); (iii) reporte Anexo ES-16 pasa de anual a semestral; (iv) actualiza información del derecho de arrepentimiento a distancia (Art. 20); (v) incorpora resolución sin expresión de causa (Art. 25).',
      sourceRef: 'Guía pág. 2 · PPT Lám. 7',
      tags: ['Normativa'],
    },
    {
      id: 'c3-fc-06',
      courseId: 'c3',
      number: 6,
      question: '¿Qué componentes integran la "prima comercial" y cómo se obtiene la "prima del seguro"?',
      answer:
        'Prima comercial = prima pura de riesgo + cargos de administración, emisión y producción + redistribución del riesgo (coaseguro y reaseguro) + cargos de agenciamiento (corredor, comercializador o promotor) + beneficio comercial de la empresa. Prima del seguro = prima comercial + impuestos (sin cargos adicionales).',
      sourceRef: 'Arts. 2.j, 4 y 8.l · Guía págs. 4, 6, 8 · PPT Lám. 20',
      tags: ['Conceptos'],
    },
    {
      id: 'c3-fc-07',
      courseId: 'c3',
      number: 7,
      question:
        '¿Qué ocurre automáticamente el día del vencimiento si el contratante no paga la prima del microseguro (sin plazo adicional pactado)?',
      answer:
        'Se produce la **suspensión automática** de la cobertura **sin necesidad de comunicación previa**, y la aseguradora no responde por siniestros ocurridos durante la suspensión.',
      sourceRef: 'Art. 5 · Guía pág. 6 · PPT Lám. 19',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c3-fc-08',
      courseId: 'c3',
      number: 8,
      question:
        '¿Cuáles son los porcentajes de provisión por deterioro ante primas impagas de microseguros cuando la aseguradora no resuelve el contrato?',
      answer:
        '**50%** si la antigüedad es > 90 días y < 120 días; **100%** si es ≥ 120 días (y 100% si terminó la vigencia). No aplican si la rehabilitación no exige pagar la prima del periodo en suspenso.',
      sourceRef: 'Art. 6 · Guía pág. 7 · PPT Lám. 19',
      tags: ['Cifras/UIT', 'Plazos'],
    },
    {
      id: 'c3-fc-09',
      courseId: 'c3',
      number: 9,
      question:
        '¿En qué únicos casos puede una aseguradora exigir una declaración de salud en un microseguro y qué límite legal tiene?',
      answer:
        'Solo en seguros con cobertura de **salud o asistencia médica** y en seguros de **vida con cobertura de muerte por causa natural**. No puede rechazarse un siniestro por aspectos sobre los que no se solicitó informar al asegurado.',
      sourceRef: 'Art. 7 · Guía pág. 8',
      tags: ['Normativa'],
    },
    {
      id: 'c3-fc-10',
      courseId: 'c3',
      number: 10,
      question:
        '¿Qué documento se entrega en un microseguro individual vs. uno grupal/colectivo y en qué plazos?',
      answer:
        'Individual: **póliza simplificada** en máximo **10 días** desde la solicitud (o en el momento si incluye la solicitud). Grupal/colectivo: **solicitud-certificado (Anexo N° 1)** al momento de incorporación al grupo, y copia de la póliza completa en máximo **15 días** si el asegurado la solicita.',
      sourceRef: 'Arts. 8 y 9 · Guía págs. 8–9 · PPT Lám. 17',
      tags: ['Plazos', 'Conceptos'],
    },
    {
      id: 'c3-fc-11',
      courseId: 'c3',
      number: 11,
      question: '¿Con qué documentos se puede probar la contratación de un microseguro?',
      answer:
        'Exhibiendo la póliza simplificada, la solicitud-certificado suscrita por la empresa, o el **comprobante de pago** donde conste información del microseguro contratado y el pago de la prima; además se admiten otros medios de prueba.',
      sourceRef: 'Art. 10 · Guía pág. 9 · PPT Lám. 18',
      tags: ['Normativa'],
    },
    {
      id: 'c3-fc-12',
      courseId: 'c3',
      number: 12,
      question:
        '¿Cuál es el plazo de la SBS para asignar código de registro a un modelo de póliza de microseguro y desde cuándo se puede comercializar?',
      answer:
        '**15 días hábiles** desde recibida la documentación completa. Puede comercializarse a partir del **día siguiente** de recibida la comunicación de la SBS, sujeto a revisión posterior.',
      sourceRef: 'Art. 14 · Guía pág. 11 · PPT Lám. 18',
      tags: ['Plazos'],
    },
    {
      id: 'c3-fc-13',
      courseId: 'c3',
      number: 13,
      question: '¿Con qué periodicidad y en qué plazo debe remitirse el Anexo N° ES-16 a la SBS?',
      answer:
        'Con periodicidad **semestral**, dentro de los **30 días calendario** siguientes al vencimiento del semestre de reporte respectivo.',
      sourceRef: 'Art. 15 (Res. SBS N° 01438-2024) · Guía pág. 11 · PPT Lám. 7',
      tags: ['Plazos'],
    },
    {
      id: 'c3-fc-14',
      courseId: 'c3',
      number: 14,
      question:
        '¿Cuáles son las dos obligaciones del Art. 18 que deben incorporarse expresamente en la póliza simplificada y en la solicitud-certificado?',
      answer:
        'Literales **b) y d)**: que las comunicaciones al comercializador surten efectos en la **misma fecha** ante la aseguradora, y que los pagos al comercializador se consideran **abonados a la aseguradora en la misma fecha**.',
      sourceRef: 'Art. 18 · Guía pág. 13 · PPT Lám. 15',
      tags: ['Normativa'],
    },
    {
      id: 'c3-fc-15',
      courseId: 'c3',
      number: 15,
      question:
        '¿Cada cuánto tiempo deben las aseguradoras capacitar a sus comercializadores y sobre cuántos temas mínimos?',
      answer:
        'Por lo menos **una capacitación anual** y **cada vez que se comercialice un nuevo producto** de microseguro, sobre **6 temas mínimos**: coberturas/exclusiones, contratación, pago de prima/incumplimiento, solicitud de cobertura, pago de indemnización y consultas/reclamos.',
      sourceRef: 'Art. 19 · Guía pág. 14 · PPT Lám. 16',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c3-fc-16',
      courseId: 'c3',
      number: 16,
      question:
        'En comercialización a distancia, ¿cuál es el plazo mínimo del derecho de arrepentimiento y el plazo de devolución de prima?',
      answer:
        'Plazo mínimo de **15 días** desde recepción de la póliza simplificada (individual) o solicitud-certificado (grupal), siempre que no sea condición de crédito ni se hayan devengado coberturas; devolución de prima dentro de los **30 días siguientes**.',
      sourceRef: 'Art. 20 (Res. SBS N° 01438-2024) · Guía págs. 14–15',
      tags: ['Plazos'],
    },
    {
      id: 'c3-fc-17',
      courseId: 'c3',
      number: 17,
      question:
        '¿Cuáles son los plazos de aviso de siniestro, pago de indemnización y atención de reclamos en microseguros?',
      answer:
        'Aviso patrimoniales: **≤ 3 días**; aviso personales: **≤ 7 días** (salvo plazo mayor); pago de indemnización: máximo **20 días** desde documentación completa; atención de reclamos: máximo **15 días**.',
      sourceRef: 'Arts. 22, 23 y 24 · Guía págs. 15–16 · PPT Lám. 21',
      tags: ['Plazos'],
    },
    {
      id: 'c3-fc-18',
      courseId: 'c3',
      number: 18,
      question:
        '¿Qué interés moratorio debe pagar la aseguradora si se atrasa más de 20 días en pagar la indemnización de un microseguro?',
      answer:
        'Un interés moratorio anual equivalente a **1.5 veces la tasa promedio para operaciones activas en el Perú**, en la moneda del contrato, por todo el tiempo de la mora.',
      sourceRef: 'Art. 23 · Guía pág. 16',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c3-fc-19',
      courseId: 'c3',
      number: 19,
      question:
        '¿Cuáles son las cifras clave del mercado peruano de microseguros al 31/12/2025 según la SBS?',
      answer:
        '**62 productos**, **+5.26 millones de asegurados (5,264,208)**, **S/ 170 millones** en primas (**0.71%** del mercado asegurador), **S/ 28 millones** en siniestros y **16.4%** de siniestralidad.',
      sourceRef: 'Guía pág. 17 · PPT Láms. 23–24',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c3-fc-20',
      courseId: 'c3',
      number: 20,
      question:
        'Al cierre de 2025, ¿qué tipo de comercializador lidera la distribución por asegurados y quiénes encabezan el Top 1 de aseguradoras y comercializadores?',
      answer:
        'Los **Bancos** lideran con **68.4%** de asegurados (seguidos por CMAC con 22.1%). Top 1 aseguradora: **La Positiva (2,536 miles)**. Top 1 comercializador: **Banco de la Nación (2,342 miles)**.',
      sourceRef: 'PPT Láms. 25–27',
      tags: ['Cifras/UIT'],
    },
  ],

  /* =======================================================================
   * BANCO DE 20 PREGUNTAS OPCIÓN MÚLTIPLE (A/B/C/D · 0 Sí/No · 0 V/F)
   * ===================================================================== */
  mcqQuestions: [
    {
      id: 'c3-q-01',
      courseId: 'c3',
      moduleId: 'c3-m1',
      stem: '¿Cuál es la secuencia histórica correcta de los topes de prima mensual del microseguro en el Perú (2007 → 2009 → 2016 → 2024 vigente)?',
      options: [
        { key: 'A', text: '2% RMV → US$ 3 → Sin tope → 0.60% UIT' },
        { key: 'B', text: 'Hasta US$ 3 (SA ≤ US$ 3,300) → Sin tope → Hasta 2% RMV → Hasta 0.60% UIT (≤ S/ 33/mes en 2026)' },
        { key: 'C', text: 'Sin tope → Hasta US$ 3 → Hasta 0.60% UIT → Hasta 2% RMV' },
        { key: 'D', text: 'Hasta US$ 3 → Hasta 2% UIT → Hasta 0.60% RMV → Sin tope' },
      ],
      correctKey: 'B',
      explanation:
        '2007 (Res. 215-2007): ≤ US$ 3 y SA ≤ US$ 3,300; 2009 (Res. 14283-2009): sin topes; 2016 (Res. 2829-2016): ≤ 2% RMV (S/ 20.5 en 2024); 2024 (Res. 01438-2024): ≤ **0.60% UIT** (**S/ 33/mes** en 2026).',
      distractorNotes: {
        A: 'Desordena 2007, 2009 y 2016.',
        B: 'Correcto: Tabla 4.5 y PPT Lám. 6.',
        C: 'Invierte el orden de 2007/2009 y de 2016/2024.',
        D: 'Cruza los porcentajes de RMV (2%) y UIT (0.60%).',
      },
      sourceRef: 'Guía págs. 1–2 · PPT Lám. 6',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c3-q-02',
      courseId: 'c3',
      moduleId: 'c3-m1',
      stem: '¿Qué combinación reúne correctamente cambios introducidos por la Res. SBS N° 01438-2024 (vigente desde 23/04/2024)?',
      options: [
        { key: 'A', text: 'Tope 0.60% UIT, Anexo ES-16 pasa a semestral, incluye bancaseguros y EEDE como comercializadores e incorpora Art. 25 (resolución sin causa)' },
        { key: 'B', text: 'Tope 2% RMV, Anexo ES-16 pasa a anual, elimina la venta a distancia y permite resolución sin causa en Vida y Salud' },
        { key: 'C', text: 'Elimina topes de prima, fija 30 días de gracia por impago y amplía el plazo de pago de siniestro a 30 días' },
        { key: 'D', text: 'Tope US$ 3 mensuales, 60 días hábiles para registro SBS y prohibición de pólizas electrónicas' },
      ],
      correctKey: 'A',
      explanation:
        'La Res. SBS N° 01438-2024 actualizó la prima a **0.60% UIT**, incluyó expresamente **bancaseguros y EEDE**, cambió ES-16 a **semestral**, actualizó arrepentimiento (Art. 20) e incorporó **Art. 25**.',
      distractorNotes: {
        A: 'Correcto: Guía pág. 2 y PPT Lám. 7.',
        B: '2% RMV y ES-16 anual eran del texto original de 2016; además Art. 25 excluye Vida y Salud.',
        C: '30d de gracia y 30d de pago son reglas de la LCS (Curso 2), no de Microseguros.',
        D: 'US$ 3 era de 2007 y 60d hábiles es evaluación SBS para Corredor PN (Curso 2).',
      },
      sourceRef: 'Res. SBS N° 01438-2024 · Guía pág. 2 · PPT Lám. 7',
      tags: ['Normativa'],
    },
    {
      id: 'c3-q-03',
      courseId: 'c3',
      moduleId: 'c3-m2',
      stem: 'Según la Circular N° G-231-2026 y la Circular AS-38-2026 N°-CS-43-2026, ¿qué capital social mínimo 2026 corresponde a (1) aseguradora de un solo ramo, (2) aseguradora de ambos ramos y (3) corredora/ajustadora/perito PJ?',
      options: [
        { key: 'A', text: '(1) S/ 7,955,200; (2) S/ 5,787,200; (3) S/ 15,000' },
        { key: 'B', text: '(1) S/ 5,787,200; (2) S/ 7,955,200; (3) S/ 27,500 (5 UIT)' },
        { key: 'C', text: '(1) S/ 12,297,700; (2) S/ 20,252,800; (3) S/ 33,000' },
        { key: 'D', text: '(1) S/ 5,787,200; (2) S/ 31,824,900; (3) S/ 27,500 (5 UIT)' },
      ],
      correctKey: 'B',
      explanation:
        'Capitales mínimos 2026: 1 ramo = **S/ 5,787,200**; 2 ramos = **S/ 7,955,200**; Seguros y Reaseguros = S/ 20,252,800; Reaseguros = S/ 12,297,700; Corredoras/Ajustadores/Peritos = **S/ 27,500 (5 UIT)**.',
      distractorNotes: {
        A: 'Invierte 1 ramo y 2 ramos, y usa S/ 15,000 (piso RC Profesional de Curso 2).',
        B: 'Correcto: Guía pág. 3.',
        C: 'S/ 12,297,700 es solo Reaseguros y S/ 20,252,800 es Seguros y Reaseguros.',
        D: 'S/ 31,824,900 corresponde a Bancos de Inversión.',
      },
      sourceRef: 'Circulares SBS 2026 · Guía pág. 3',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c3-q-04',
      courseId: 'c3',
      moduleId: 'c3-m2',
      stem: 'Según la Ley N° 32353 (Arts. 7 y 8, citada en Art. 2.h del Reglamento), ¿qué rango de ventas anuales define a una Microempresa y a una Pequeña Empresa?',
      options: [
        { key: 'A', text: 'Microempresa hasta 50 UIT; Pequeña empresa hasta 500 UIT' },
        { key: 'B', text: 'Microempresa hasta 150 UIT; Pequeña empresa superior a 150 UIT y hasta 1,700 UIT' },
        { key: 'C', text: 'Microempresa hasta 100 UIT; Pequeña empresa hasta 1,000 UIT' },
        { key: 'D', text: 'Microempresa hasta 150 UIT; Pequeña empresa superior a 150 UIT y hasta 2,300 UIT' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 8 Ley N° 32353: **Microempresa** = ventas anuales **hasta 150 UIT**; **Pequeña empresa** = **> 150 UIT y hasta 1,700 UIT**.',
      distractorNotes: {
        A: 'Reduce ambos topes frente a la Ley N° 32353.',
        B: 'Correcto: Guía pág. 4 y PPT Lám. 9.',
        C: '100 UIT y 1,000 UIT no son los umbrales de la Ley N° 32353.',
        D: 'Altera el techo legal de pequeña empresa (1,700 UIT).',
      },
      sourceRef: 'Ley N° 32353 Arts. 7–8 · Guía pág. 4',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c3-q-05',
      courseId: 'c3',
      moduleId: 'c3-m2',
      stem: 'Respecto al tratamiento de reclamos en el Art. 2.k (concordado con el Art. 4 de la Res. SBS N° 4036-2022) y el Art. 24 del Reglamento de Microseguros, ¿cuál afirmación es exacta?',
      options: [
        { key: 'A', text: 'Un tercero en nombre del usuario debe presentar poder notarial y el plazo de atención es de 30 días' },
        { key: 'B', text: 'Un tercero en nombre del usuario no requiere acreditar representación (la respuesta va a canales registrados del usuario), las reiteraciones también son reclamo y el plazo máximo de atención es 15 días calendario' },
        { key: 'C', text: 'Solo el contratante puede reclamar en 20 días hábiles y las reiteraciones no se registran como reclamo' },
        { key: 'D', text: 'El plazo de atención de 15 días se prorroga 5 días adicionales si el reclamo ingresa por un comercializador' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 4.2 y 4.3.c Res. SBS N° 4036-2022: reiteraciones son reclamo y el tercero **no requiere acreditar representación**; Art. 24 fija **15 días calendario** y Art. 18.g prohíbe prorrogarlo vía comercializador.',
      distractorNotes: {
        A: 'Exige representación que la norma descarta expresamente y usa 30d en vez de 15d.',
        B: 'Correcto: Guía págs. 5, 13 y 16.',
        C: '20d corresponde al pago de indemnización (calendario) y las reiteraciones sí son reclamo.',
        D: 'Art. 18.g prohíbe prorrogar los plazos por ingresar vía comercializador.',
      },
      sourceRef: 'Arts. 2.k, 18.g y 24; Res. SBS 4036-2022 · Guía págs. 5, 13, 16',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c3-q-06',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: 'En Microseguros, ¿cómo opera el incumplimiento de pago de prima (Art. 5) y en qué caso se exime de constituir las provisiones por deterioro del 50% / 100% (Art. 6)?',
      options: [
        { key: 'A', text: 'Suspensión a los 30d con carta cierta; provisiones de 50% a los 30d y 100% a los 90d siempre obligatorias' },
        { key: 'B', text: 'Suspensión automática Día 0 sin aviso previo; provisiones de 50% (>90 y <120d) y 100% (≥120d), exentas si la rehabilitación no exige pagar la prima del periodo en suspenso' },
        { key: 'C', text: 'Suspensión automática Día 15; provisiones de 50% (>60d) y 100% (>90d) sin excepciones' },
        { key: 'D', text: 'Suspensión a los 90d; no existen provisiones por deterioro en microseguros' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 5: **suspensión automática Día 0 sin comunicación previa** (salvo plazo adicional pactado) y cabe rehabilitación sin exigir prima del periodo en suspenso. Art. 6: provisión **50%** (>90 y <120d) y **100%** (≥120d o fin de vigencia), **exenta** cuando la rehabilitación no exige esa prima.',
      distractorNotes: {
        A: '30d + carta cierta corresponde al régimen general LCS (Art. 21, Curso 2).',
        B: 'Correcto: Arts. 5 y 6 (Guía págs. 6–7).',
        C: '15d es arrepentimiento/reclamos y altera los tramos de 90 y 120 días.',
        D: '90d es extinción en LCS (Curso 2) y el Art. 6 sí regula provisiones en microseguros.',
      },
      sourceRef: 'Arts. 5 y 6 · Guía págs. 6–7 · PPT Lám. 19',
      tags: ['Plazos', 'Cifras/UIT'],
    },
    {
      id: 'c3-q-07',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: 'De acuerdo con el Art. 7 del Reglamento de Microseguros, ¿en qué únicos casos está permitida una declaración de salud y qué restricción absoluta pesa sobre la aseguradora?',
      options: [
        { key: 'A', text: 'En todo microseguro de personas y patrimoniales; puede rechazar cualquier preexistencia detectada' },
        { key: 'B', text: 'Solo en salud/asistencia médica y en vida con cobertura de muerte por causa natural; no puede rechazar un siniestro por aspectos no preguntados en dicha declaración' },
        { key: 'C', text: 'Solo en vida grupal y accidentes personales; permite inspecciones médicas previas obligatorias' },
        { key: 'D', text: 'Está prohibida en todos los microseguros sin ninguna excepción' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 7 prohíbe requisitos especiales y verificaciones previas, permitiendo declaración de salud únicamente en **salud/asistencia médica** y **vida con muerte por causa natural**, sin poder rechazar por aspectos no consultados.',
      distractorNotes: {
        A: 'Nunca aplica a patrimoniales ni permite rechazar aspectos no preguntados.',
        B: 'Correcto: Art. 7 (Guía pág. 8).',
        C: 'Están prohibidas las verificaciones previas y no aplica a accidentes personales.',
        D: 'Existe la excepción expresa para salud/asistencia médica y vida con muerte natural.',
      },
      sourceRef: 'Art. 7 · Guía pág. 8',
      tags: ['Normativa'],
    },
    {
      id: 'c3-q-08',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: 'Respecto a la entrega documental en microseguro individual (Art. 8) vs. grupal/colectivo (Art. 9), ¿qué combinación de documento y plazo es exacta?',
      options: [
        { key: 'A', text: 'Individual: póliza simplificada en máx. 15 días; Grupal: solicitud-certificado en máx. 10 días' },
        { key: 'B', text: 'Individual: póliza simplificada en máx. 10 días (o al momento si incluye solicitud); Grupal: solicitud-certificado al momento de incorporación y copia de póliza completa en máx. 15 días' },
        { key: 'C', text: 'Individual: comprobante de pago en máx. 30 días; Grupal: póliza completa en máx. 20 días' },
        { key: 'D', text: 'Individual: póliza simplificada en 15 días hábiles; Grupal: solicitud-certificado en 15 días hábiles' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 8: póliza simplificada en máx. **10 días calendario** (o en el momento si incorpora solicitud). Art. 9: solicitud-certificado (Anexo N° 1) **al momento de incorporación**, y copia de póliza grupal en máx. **15 días calendario**.',
      distractorNotes: {
        A: 'Invierte 10d y 15d y olvida la entrega inmediata al incorporarse al grupo.',
        B: 'Correcto: Arts. 8 y 9 (Guía págs. 8–9).',
        C: '30d es devolución de prima / ES-16 y 20d es pago de indemnización.',
        D: '15 días hábiles aplica únicamente al registro SBS del Art. 14.',
      },
      sourceRef: 'Arts. 8 y 9 · Guía págs. 8–9 · PPT Lám. 17',
      tags: ['Plazos'],
    },
    {
      id: 'c3-q-09',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: '¿Cuál de los siguientes documentos puede exhibirse para probar la contratación de un microseguro (Art. 10) y qué obligación específica rige si interviene un corredor (Art. 11)?',
      options: [
        { key: 'A', text: 'Solo la póliza física firmada ante notario; el corredor no recibe copias de comunicaciones' },
        { key: 'B', text: 'Póliza simplificada, solicitud-certificado suscrita o comprobante de pago con datos del microseguro y prima; toda comunicación al cliente debe enviarse en copia al correo electrónico del corredor' },
        { key: 'C', text: 'Únicamente la solicitud-certificado; las comunicaciones solo se envían al comercializador' },
        { key: 'D', text: 'Solo el código de registro SBS; la copia al corredor es facultativa' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 10 admite póliza simplificada, solicitud-certificado o **comprobante de pago** con info del microseguro y prima (más otros medios). Art. 11 obliga a remitir **copia al correo electrónico del corredor** de todas las comunicaciones al contratante/asegurado.',
      distractorNotes: {
        A: 'El microseguro no exige firma notarial y el Art. 11 sí obliga a copiar al corredor.',
        B: 'Correcto: Arts. 10 y 11 (Guía págs. 9–10).',
        C: 'Omite póliza simplificada y comprobante de pago.',
        D: 'La copia al correo del corredor es obligatoria, no facultativa.',
      },
      sourceRef: 'Arts. 10 y 11 · Guía págs. 9–10',
      tags: ['Normativa'],
    },
    {
      id: 'c3-q-10',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: 'En Microseguros, ¿cuál es la diferencia exacta del SILENCIO del contratante ante una propuesta de modificación durante la vigencia (Art. 12) frente a una modificación para la renovación (Art. 13)?',
      options: [
        { key: 'A', text: 'En vigencia (Art. 12) el silencio aprueba los cambios; en renovación (Art. 13) el silencio mantiene las condiciones iniciales' },
        { key: 'B', text: 'En vigencia (Art. 12) el silencio NO modifica ni resuelve (siguen términos iniciales); en renovación (Art. 13, con aviso ≥45d) el silencio ACEPTA las nuevas condiciones' },
        { key: 'C', text: 'En ambos casos el silencio resuelve automáticamente el contrato a los 30 días' },
        { key: 'D', text: 'En ambos casos el silencio aprueba las modificaciones a los 15 días' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 12 (vigencia): requiere aprobación expresa por escrito en 30d; el silencio **no modifica ni resuelve**. Art. 13 (renovación): aviso ≥45d y rechazo ≥30d antes del vencimiento; el silencio **acepta** los cambios.',
      distractorNotes: {
        A: 'Invierte exactamente los efectos de los Arts. 12 y 13.',
        B: 'Correcto: Tabla 4.3 y Caso Trampa #3.',
        C: 'El Art. 12 señala expresamente que la falta de aceptación no genera resolución.',
        D: '15 días corresponde a arrepentimiento o reclamos, no a modificaciones.',
      },
      sourceRef: 'Arts. 12 y 13 · Guía pág. 10',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c3-q-11',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: '¿Cuál es el ÚNICO plazo expresamente computado en DÍAS HÁBILES dentro de la Res. SBS N° 2829-2016 y qué norma regula el envío semestral del Anexo N° ES-16?',
      options: [
        { key: 'A', text: '20 días hábiles para pago de indemnización (Art. 23); Anexo ES-16 anual en 15 días (Art. 15)' },
        { key: 'B', text: '15 días hábiles para que la SBS asigne el código de registro del modelo de póliza (Art. 14); Anexo ES-16 semestral dentro de los 30 días calendario siguientes al fin del semestre (Art. 15)' },
        { key: 'C', text: '60 días hábiles para registro de póliza (Art. 14); Anexo ES-16 trimestral en 30 días hábiles (Art. 15)' },
        { key: 'D', text: '15 días hábiles para atender reclamos (Art. 24); Anexo ES-16 semestral en 45 días calendario (Art. 15)' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 2.f fija días calendario como regla general; **Art. 14** establece **15 días hábiles** para asignar el código SBS (comercialización desde el día siguiente). **Art. 15** (mod. 01438-2024): **Anexo ES-16 semestral** en **30 días calendario**.',
      distractorNotes: {
        A: 'El Art. 23 es en días calendario y ES-16 pasó a semestral en 2024.',
        B: 'Correcto: Arts. 2.f, 14 y 15 (Guía págs. 4 y 11).',
        C: '60 días hábiles corresponde a inscripción de Corredor PN (Res. SBS 808-2019, Curso 2).',
        D: 'Art. 24 (reclamos) son 15 días calendario, no hábiles.',
      },
      sourceRef: 'Arts. 2.f, 14 y 15 · Guía págs. 4 y 11',
      tags: ['Plazos'],
    },
    {
      id: 'c3-q-12',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: 'En la selección y monitoreo de comercializadores (Art. 17.a), ¿qué condición financiera mínima se evalúa y a qué dos tipos de entidades NO les aplica este literal?',
      options: [
        { key: 'A', text: 'Capital ≥ 5 UIT; no aplica a corredores ni a establecimientos comerciales' },
        { key: 'B', text: 'No haber sido clasificado como deudor deficiente, dudoso o pérdida en el sistema financiero; no aplica a bancaseguros ni a EEDE' },
        { key: 'C', text: 'Ventas anuales ≤ 150 UIT; no aplica a empresas de servicios públicos ni a CMAC' },
        { key: 'D', text: 'No tener reclamos en Indecopi; aplica obligatoriamente a bancaseguros y EEDE sin excepción' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 17.a exige no estar clasificado como deudor **deficiente, dudoso o pérdida** (más reputación e infraestructura), pero su segundo párrafo **exceptúa expresamente a bancaseguros y a EEDE**.',
      distractorNotes: {
        A: '5 UIT es el capital mínimo de corredoras/auxiliares (Circular 2026), no el criterio del Art. 17.a.',
        B: 'Correcto: Art. 17.a (Guía págs. 12–13).',
        C: '150 UIT es el umbral de microempresa (Ley N° 32353).',
        D: 'Desconoce la excepción expresa del segundo párrafo del Art. 17.a.',
      },
      sourceRef: 'Art. 17.a · Guía págs. 12–13',
      tags: ['Normativa'],
    },
    {
      id: 'c3-q-13',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: '¿Qué dos obligaciones del Art. 18 deben constar expresamente en la póliza simplificada y en la solicitud-certificado, y qué pasa con los plazos si el cliente presenta un siniestro ante el comercializador?',
      options: [
        { key: 'A', text: 'Literales a) y c); los plazos se prorrogan 5 días calendario mientras el comercializador remite el expediente' },
        { key: 'B', text: 'Literales b) y d) (comunicaciones y pagos al comercializador valen en la misma fecha ante la aseguradora); los plazos NO se prorrogan (Art. 18.g)' },
        { key: 'C', text: 'Literales f) y h); los plazos corren desde que la aseguradora acusa recibo físico' },
        { key: 'D', text: 'Solo literal d); las comunicaciones deben enviarse siempre de forma directa a la aseguradora' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 18 exige incluir los literales **b)** (comunicaciones en misma fecha) y **d)** (pagos abonados en misma fecha) en la póliza/solicitud-certificado, y el literal **g)** dispone que los plazos de cobertura y reclamos **no se prorrogan**.',
      distractorNotes: {
        A: 'No existe prórroga de 5 días; los literales obligatorios en póliza son b) y d).',
        B: 'Correcto: Art. 18 (Guía pág. 13).',
        C: 'f) es aviso inmediato de fallecimiento y h) es información visible en locales.',
        D: 'Art. 18.b valida expresamente las comunicaciones cursadas al comercializador.',
      },
      sourceRef: 'Art. 18 · Guía pág. 13 · PPT Lám. 15',
      tags: ['Normativa', 'Plazos'],
    },
    {
      id: 'c3-q-14',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: 'Conforme al Art. 19 del Reglamento de Microseguros, ¿con qué frecuencia mínima debe capacitar la aseguradora a sus comercializadores y sobre cuántos temas obligatorios?',
      options: [
        { key: 'A', text: 'Semestralmente, sobre 4 temas mínimos' },
        { key: 'B', text: 'Por lo menos 1 vez al año y cada vez que se comercialice un nuevo producto de microseguro, sobre 6 temas obligatorios' },
        { key: 'C', text: 'Cada 2 años, únicamente sobre coberturas y exclusiones' },
        { key: 'D', text: 'Solo al firmar el contrato de comercialización, sobre 5 temas' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 19: al menos **1 capacitación anual** + **cada producto nuevo**, cubriendo los **6 temas** (coberturas/exclusiones, contratación, pago/incumplimiento, solicitud de cobertura, pago de indemnización y consultas/reclamos).',
      distractorNotes: {
        A: 'Semestral corresponde al reporte Anexo ES-16 (Art. 15), no a capacitaciones.',
        B: 'Correcto: Art. 19 (Guía pág. 14).',
        C: 'Es anual + por cada producto nuevo y abarca 6 temas.',
        D: 'Omite la periodicidad anual obligatoria.',
      },
      sourceRef: 'Art. 19 · Guía pág. 14 · PPT Lám. 16',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c3-q-15',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: 'En un microseguro comercializado a distancia (Art. 20, mod. Res. SBS N° 01438-2024), ¿en qué supuesto NO aplica el derecho de arrepentimiento y en qué plazo debe devolverse la prima cuando sí procede?',
      options: [
        { key: 'A', text: 'No aplica cuando es condición para contratar operaciones crediticias (o ya se devengaron coberturas); si procede, la prima se devuelve dentro de los 30 días siguientes' },
        { key: 'B', text: 'No aplica en seguros grupales; si procede, la prima se devuelve en 15 días calendario' },
        { key: 'C', text: 'Aplica incluso si es condición de un crédito; la prima se devuelve en 20 días calendario' },
        { key: 'D', text: 'No aplica en seguros individuales; la prima se devuelve en 10 días calendario' },
      ],
      correctKey: 'A',
      explanation:
        'Art. 20: procede en individual y grupal (plazo ≥ **15 días**) **siempre que NO sea condición para contratar operaciones crediticias** ni se hayan devengado coberturas; devolución de prima dentro de los **30 días siguientes**.',
      distractorNotes: {
        A: 'Correcto: Art. 20 (Guía págs. 14–15).',
        B: 'Sí aplica en grupales (Art. 20.c) y la devolución de prima es en 30 días (Art. 20.e), no 15.',
        C: 'El Art. 20 excluye expresamente los microseguros que son condición de operaciones crediticias.',
        D: '10 días corresponde a la entrega de la póliza simplificada (Art. 8).',
      },
      sourceRef: 'Art. 20 Res. SBS 01438-2024 · Guía págs. 14–15',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c3-q-16',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: '¿Cuál es el plazo máximo de pago de la indemnización en microseguros (Art. 23), qué tipo de documentos se pueden exigir y qué interés moratorio aplica si la aseguradora se retrasa?',
      options: [
        { key: 'A', text: '30 días calendario tras consentimiento; documentos de investigación completa; 1.5× tasa pasiva' },
        { key: 'B', text: '20 días calendario desde recepción de documentación completa (solo referida a comprobar la ocurrencia del siniestro); 1.5× tasa promedio anual activa en la moneda del contrato' },
        { key: 'C', text: '15 días hábiles desde el aviso del siniestro; 2× tasa activa promedio' },
        { key: 'D', text: '20 días hábiles desde informe del ajustador; sin interés moratorio por ser prima baja' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 23: pago máximo en **20 días calendario** desde documentación completa referida **únicamente a la comprobación de la ocurrencia del siniestro**, con interés moratorio de **1.5× tasa promedio anual activa**.',
      distractorNotes: {
        A: '30 días tras consentimiento corresponde al régimen general LCS (Curso 2) y la tasa siempre es activa.',
        B: 'Correcto: Art. 23 (Guía pág. 16).',
        C: '15 días hábiles es el registro SBS (Art. 14) y la tasa moratoria es 1.5× (no 2×).',
        D: 'Son días calendario (Art. 2.f) y sí devenga interés moratorio de 1.5×.',
      },
      sourceRef: 'Art. 23 · Guía pág. 16 · PPT Lám. 21',
      tags: ['Plazos', 'Cifras/UIT'],
    },
    {
      id: 'c3-q-17',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: 'Según el Art. 25 (incorporado por Res. SBS N° 01438-2024), ¿qué preaviso rige si la empresa ejerce la resolución sin expresión de causa y qué ramos quedan expresamente excluidos?',
      options: [
        { key: 'A', text: 'Preaviso ≥ 45 días; excluye Vida, Salud y Cauciones' },
        { key: 'B', text: 'Preaviso ≥ 30 días calendario; excluye seguros de Vida y Salud' },
        { key: 'C', text: 'Preaviso ≥ 15 días calendario; excluye únicamente Vida' },
        { key: 'D', text: 'Sin preaviso (Día 0); aplica a todos los ramos de microseguros' },
      ],
      correctKey: 'B',
      explanation:
        'Art. 25 permite pactar resolución sin expresión de causa con **excepción de Vida y Salud**, con preaviso **no menor a 30 días** si la ejerce la empresa (nótese contraste con Curso 2 donde Art. 34.4 Res. 4143-2019 excluye Vida, Salud y Cauciones).',
      distractorNotes: {
        A: '45 días es preaviso de modificaciones en renovación (Art. 13); Cauciones figura en el Art. 34.4 Res. 4143-2019 (Curso 2), no en el Art. 25 de Microseguros.',
        B: 'Correcto: Art. 25 (Guía pág. 16).',
        C: '15 días es arrepentimiento/reclamos y omite la exclusión de Salud.',
        D: 'Día 0 sin aviso es la suspensión por impago (Art. 5), no la resolución sin causa.',
      },
      sourceRef: 'Art. 25 Res. SBS 01438-2024 · Guía pág. 16',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c3-q-18',
      courseId: 'c3',
      moduleId: 'c3-m5',
      stem: 'Según la estadística oficial SBS al 31/12/2025, ¿cuáles son los valores exactos de productos vigentes, asegurados, primas, siniestros, participación en el mercado y siniestralidad de Microseguros?',
      options: [
        { key: 'A', text: '62 productos, 5,264,208 asegurados, S/ 170M primas, S/ 28M siniestros, 0.71% del mercado y 16.4% siniestralidad' },
        { key: 'B', text: '62 productos, 5,804,766 asegurados, S/ 24,980M primas, S/ 170M siniestros, 2.04% del mercado y 39.4% siniestralidad' },
        { key: 'C', text: '29 productos, 5,264,208 asegurados, S/ 170M primas, S/ 28M siniestros, 16.4% del mercado y 0.71% siniestralidad' },
        { key: 'D', text: '18 productos, 3,825,225 asegurados, S/ 28M primas, S/ 170M siniestros, 0.71% del mercado y 46.3% siniestralidad' },
      ],
      correctKey: 'A',
      explanation:
        'Cierre SBS al 31/12/2025: **62 productos**, **5,264,208 asegurados**, **S/ 170 millones** en primas, **S/ 28 millones** en siniestros, **0.71%** del mercado y **16.4%** de siniestralidad.',
      distractorNotes: {
        A: 'Correcto: Guía pág. 17 y PPT Láms. 23–24.',
        B: '5,804,766 fue el pico Dic-24; S/ 24,980M, 2.04% y 39.4% son cifras del mercado asegurador total (Curso 1).',
        C: '29 es el número de seguros obligatorios (Curso 4) e invierte 0.71% con 16.4%.',
        D: '18 son aseguradoras autorizadas (Curso 1), 3,825,225 es Dic-20 e invierte primas/siniestros.',
      },
      sourceRef: 'SBS Dic-2025 · Guía pág. 17 · PPT Láms. 23–24',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c3-q-19',
      courseId: 'c3',
      moduleId: 'c3-m5',
      stem: 'Al cierre de diciembre 2025, ¿qué aseguradora lidera el Top 5 de microseguros por número de asegurados y cuál es su riesgo predominante?',
      options: [
        { key: 'A', text: 'Mapfre Perú (2,536 miles) — Vida Grupo Particular' },
        { key: 'B', text: 'La Positiva (2,536 miles) — Robo y Asalto (predominante), Incendio y Asistencia Médica' },
        { key: 'C', text: 'Cardif (697 miles) — Accidentes Personales' },
        { key: 'D', text: 'Pacífico (602 miles) — Vida Individual de largo plazo' },
      ],
      correctKey: 'B',
      explanation:
        'Top 5 Aseguradoras Dic-2025 (PPT Lám. 25): #1 **La Positiva** (**2,536 miles**, Robo y Asalto predominante), #2 Mapfre Perú (697k), #3 Cardif (602k), #4 Pacífico (410k), #5 Interseguro (341k).',
      distractorNotes: {
        A: 'Asigna las cifras de La Positiva a Mapfre Perú (que ocupa el #2 con 697 miles).',
        B: 'Correcto: PPT Lám. 25.',
        C: '697 miles es de Mapfre; Cardif tiene 602 miles (#3).',
        D: '602 miles es de Cardif; Pacífico tiene 410 miles (#4).',
      },
      sourceRef: 'SBS Dic-2025 · PPT Lám. 25',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c3-q-20',
      courseId: 'c3',
      moduleId: 'c3-m5',
      stem: 'En la distribución de microseguros por canal al cierre Dic-2025 (PPT Láms. 26–27), ¿qué participación exacta tienen los Bancos y las CMAC, y cuál es el Top 1 comercializador?',
      options: [
        { key: 'A', text: 'Bancos 62.8% y CMAC 20.6%; Top 1: Banco Mibanco (410 miles)' },
        { key: 'B', text: 'Bancos 68.4% y CMAC 22.1%; Top 1: Banco de la Nación (2,342 miles)' },
        { key: 'C', text: 'Bancos 68.4% y Financieras 22.1%; Top 1: Compartamos Banco (412 miles)' },
        { key: 'D', text: 'CMAC 68.4% y Bancos 22.1%; Top 1: CMAC Huancayo (307 miles)' },
      ],
      correctKey: 'B',
      explanation:
        'A Dic-2025: **Bancos 68.4%**, **CMAC 22.1%** (Financieras 4.3%, Serv. Públicos 3.6%, Otros 1.5%, Est. Comercial 0.1%). Top 1 comercializador: **Banco de la Nación (2,342 miles)**.',
      distractorNotes: {
        A: '62.8% y 20.6% corresponden a Dic-2024; Mibanco es #3 con 410 miles.',
        B: 'Correcto: PPT Láms. 26–27.',
        C: 'Financieras bajó a 4.3% en Dic-25 (22.1% es de CMAC); Compartamos Banco es #2.',
        D: 'Invierte Bancos con CMAC; CMAC Huancayo es #5 con 307 miles.',
      },
      sourceRef: 'SBS Dic-2025 · PPT Láms. 26–27',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c3-q-21',
      courseId: 'c3',
      moduleId: 'c3-m3',
      stem: 'El tope mensual de prima en Microseguros (Art. 3° del Reglamento de Microseguros, Res. SBS N° 2829-2016 y Res. SBS N° 01438-2024). Marque la respuesta correcta:',
      options: [
        {
          key: 'A',
          text: 'Es un seguro cuya prima mensual no supera el 0.60% de la UIT vigente (S/ 33 en 2026), fijado por las entidades bancarias.',
        },
        {
          key: 'B',
          text: 'Es un seguro cuya prima mensual no supera el 0.60% de la UIT vigente (S/ 33 en 2026), conforme a la normativa emitida por la SBS (Res. SBS N° 2829-2016 y modificatorias).',
        },
        {
          key: 'C',
          text: 'Es un seguro cuya prima mensual no supera el 6.0% de la UIT vigente (S/ 330 en 2026), conforme a la normativa emitida por el BCRP.',
        },
        {
          key: 'D',
          text: 'Es un seguro cuya prima mensual no supera el 0.60% de la UIT vigente, fijado por la Constitución Política del Perú.',
        },
      ],
      correctKey: 'B',
      explanation:
        'El tope mensual de prima del microseguro es **0.60% de la UIT** (**S/ 33/mes** con UIT 2026 = S/ 5,500) y está fijado por la **SBS** mediante el Reglamento de Microseguros (Res. SBS N° 2829-2016 y Res. SBS N° 01438-2024).',
      distractorNotes: {
        A: 'Cambia la autoridad reguladora: el tope lo establece la SBS, no las entidades bancarias.',
        B: 'Correcta: cifra y entidad emisora exactas (Guía pág. 5; PPT Lám. 11).',
        C: 'Multiplica por 10 el tope (6.0% en lugar de 0.60%) y atribuye la norma al BCRP.',
        D: 'La Constitución no fija el tope de prima en UIT de los microseguros.',
      },
      sourceRef: 'Estilo Examen ESSEG (Murga Tisoc) · Art. 3° · Guía pág. 5',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c3-q-22',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: 'Señale cuál(es) ramo(s) NO pueden ser resueltos sin expresión de causa por la aseguradora según el Art. 25° del Reglamento de Microseguros (inc. Res. SBS N° 01438-2024):',
      options: [
        { key: 'A', text: 'Robo y Asalto.' },
        { key: 'B', text: 'Vida.' },
        { key: 'C', text: 'Salud.' },
        { key: 'D', text: 'B y C están expresamente excluidos.' },
      ],
      correctKey: 'D',
      explanation:
        'El **Art. 25°** (incorporado por Res. SBS N° 01438-2024) excluye expresamente a los microseguros de **Vida** y **Salud** de la resolución sin expresión de causa (con preaviso mínimo de 30 días para los demás ramos).',
      distractorNotes: {
        A: 'Robo y Asalto sí admite pacto de resolución sin expresión de causa con preaviso de 30d.',
        B: 'Es verdadera pero incompleta porque omite Salud.',
        C: 'Es verdadera pero incompleta porque omite Vida.',
        D: 'Correcta: excluye expresamente tanto Vida como Salud (Guía pág. 16).',
      },
      sourceRef: 'Estilo Examen ESSEG (Murga Tisoc) · Art. 25° · Guía pág. 16',
      tags: ['Normativa'],
    },
    {
      id: 'c3-q-23',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: 'Respecto a la selección de comercializadores de microseguros (Art. 17.a Res. SBS N° 2829-2016), la verificación de no haber sido clasificado como deudor deficiente, dudoso o pérdida NO aplica a:',
      options: [
        { key: 'A', text: 'Bancaseguros y la ONPE.' },
        { key: 'B', text: 'Bancaseguros y las Empresas Emisoras de Dinero Electrónico (EEDE).' },
        { key: 'C', text: 'Clínicas privadas y el SIS.' },
        { key: 'D', text: 'Reaseguradoras y los establecimientos comerciales.' },
      ],
      correctKey: 'B',
      explanation:
        'El segundo párrafo del **Art. 17.a** exceptúa expresamente a las empresas de operaciones múltiples que operan **bancaseguros** y a las **EEDE** (Empresas Emisoras de Dinero Electrónico).',
      distractorNotes: {
        A: 'La ONPE es un organismo electoral, ajeno al sistema financiero.',
        B: 'Correcta: excepción literal del Art. 17.a (Guía págs. 12–13).',
        C: 'Clínicas privadas y SIS no figuran en la excepción del Art. 17.a.',
        D: 'Los establecimientos comerciales sí pasan evaluación; las reaseguradoras no son comercializadores.',
      },
      sourceRef: 'Estilo Examen ESSEG (Murga Tisoc) · Art. 17.a · Guía págs. 12–13',
      tags: ['Normativa'],
    },
    {
      id: 'c3-q-24',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: 'Según el Art. 10° del Reglamento de Microseguros, son documentos válidos para probar la contratación de un microseguro. Marque la respuesta correcta:',
      options: [
        { key: 'A', text: 'La póliza simplificada.' },
        { key: 'B', text: 'La solicitud-certificado suscrita.' },
        { key: 'C', text: 'El comprobante de pago con los datos del microseguro y la prima.' },
        { key: 'D', text: 'Todas las anteriores.' },
      ],
      correctKey: 'D',
      explanation:
        'El **Art. 10°** admite expresamente la **póliza simplificada**, la **solicitud-certificado** y el **comprobante de pago** con la información del microseguro y prima (además de otros medios probatorios).',
      distractorNotes: {
        A: 'Es correcta pero parcial.',
        B: 'Es correcta pero parcial.',
        C: 'Es correcta pero parcial.',
        D: 'Correcta: los tres documentos son válidos según el Art. 10° (Guía pág. 9).',
      },
      sourceRef: 'Estilo Examen ESSEG (Murga Tisoc) · Art. 10° · Guía pág. 9',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c3-q-25',
      courseId: 'c3',
      moduleId: 'c3-m5',
      stem: 'Respecto a las estadísticas oficiales SBS de Microseguros al cierre de diciembre 2025, marque la afirmación CORRECTA:',
      options: [
        { key: 'A', text: 'Los microseguros contabilizaron siniestros por S/ 170 millones y primas por S/ 28 millones.' },
        { key: 'B', text: 'Los microseguros contabilizaron S/ 170 millones en primas, S/ 28 millones en siniestros y una siniestralidad de 16.4%.' },
        { key: 'C', text: 'Los microseguros representaron el 19.9% de los ingresos totales del sector asegurador peruano.' },
        { key: 'D', text: 'Ninguna de las anteriores.' },
      ],
      correctKey: 'B',
      explanation:
        'Al 31/12/2025, Microseguros registró **S/ 170 millones** en primas (no en siniestros), **S/ 28 millones** en siniestros, **16.4%** de siniestralidad y **0.71%** del mercado total.',
      distractorNotes: {
        A: 'Trampa clásica: invierte primas (S/ 170M) con siniestros (S/ 28M).',
        B: 'Correcta: cifras oficiales SBS Dic-2025 (Guía pág. 17; PPT Lám. 23).',
        C: '19.9% corresponde al Top 5 de Seguros Obligatorios (Curso 4), no a Microseguros (0.71%).',
        D: 'La alternativa B contiene las cifras exactas.',
      },
      sourceRef: 'Estilo Examen ESSEG (Murga Tisoc) · SBS Dic-2025 · PPT Lám. 23',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c3-q-26',
      courseId: 'c3',
      moduleId: 'c3-m4',
      stem: 'Señale en cuál(es) microseguro(s) SÍ se permite exigir una declaración de salud conforme al Art. 7° de la Res. SBS N° 2829-2016:',
      options: [
        { key: 'A', text: 'Microseguros de salud / asistencia médica.' },
        { key: 'B', text: 'Microseguros de robo y asalto.' },
        { key: 'C', text: 'Microseguros de vida con cobertura de muerte por causa natural.' },
        { key: 'D', text: 'A y C son correctas.' },
      ],
      correctKey: 'D',
      explanation:
        'El **Art. 7°** prohíbe requisitos previos y verificaciones, pero permite una declaración de salud únicamente en **salud / asistencia médica** y en **vida con cobertura de muerte por causa natural** (sin poder rechazar por aspectos no preguntados).',
      distractorNotes: {
        A: 'Es correcta pero incompleta: falta vida con muerte por causa natural.',
        B: 'Robo y asalto es un ramo patrimonial; no admite declaración de salud.',
        C: 'Es correcta pero incompleta: falta salud / asistencia médica.',
        D: 'Correcta: agrupa exactamente las dos únicas excepciones del Art. 7° (Guía pág. 8).',
      },
      sourceRef: 'Estilo Examen ESSEG (Murga Tisoc) · Art. 7° · Guía pág. 8',
      tags: ['Normativa'],
    },
  ],

  errata: [],
};
