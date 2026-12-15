import type { CourseData } from '../../types/study';
import { COURSE_REGISTRY } from './index';

export const COURSE_1_INTRO: CourseData = {
  id: 'c1',
  meta: COURSE_REGISTRY[0].meta,
  modules: [
    /* =====================================================================
     * MÓDULO I: INDUCCIÓN AL SISTEMA ASEGURADOR (Láminas 5–38)
     * =================================================================== */
    {
      id: 'c1-m1',
      courseId: 'c1',
      order: 1,
      code: 'Módulo I',
      title: 'Inducción al Sistema Asegurador',
      sourceRef: 'Láminas 5–38 · Guía',
      summary:
        'Esquema técnico-regulado, cadena de valor de actores, composición y cifras SBS 2025–2026 (primas, siniestralidad, penetración) e historia del seguro en el mundo, LATAM y las 4 etapas en el Perú.',
      syllabusTopics: [
        '1.1 Esquema y sistema técnico-regulado de los seguros (Láminas 5–17, 20)',
        '1.2 Composición, Market-Share y Vista Financiera — Cifras SBS 2025–2026 (Láminas 14–15, 20–24)',
        '1.3 Historia del Seguro: Mundo, LATAM y las 4 etapas en el Perú (Láminas 27–38)',
      ],
      subsections: [
        {
          id: 'c1-m1-ficha',
          code: 'Ficha',
          title: 'Ficha Operativa del Curso',
          sourceRef: 'Láminas 2–3, 9, 103 · Guía',
          blocks: [
            {
              kind: 'bullets',
              items: [
                {
                  label: 'Programa y Docente',
                  text: 'PAGRYS (ESSEG – APECOSE). Docente: Esp. Daniel Orbegozo B. (Mgtr. Risk Management & Salud, Administrador Cert. Risk Manager, Mgtr. Gestión Servicios de Salud).',
                },
                {
                  label: 'Sesiones y horario',
                  text: '5 sesiones, inicio lunes 23 de noviembre de 2026 (Lunes 23 nov. 06:30–09:45 hrs; Miércoles 25 nov. 06:30–09:45 hrs; Jueves 26 nov. 08:15–09:55 hrs; Break 08:00–08:15 hrs).',
                  sourceRef: 'Lám. 9',
                },
                {
                  label: 'Sistema de evaluación',
                  text: 'Asistencia **40%** | Examen General **60%**.',
                  sourceRef: 'Lám. 9',
                },
              ],
            },
          ],
        },
        {
          id: 'c1-m1-s1',
          code: '1.1',
          title: 'Esquema y sistema técnico-regulado de los seguros',
          sourceRef: 'Láminas 5–17, 20',
          blocks: [
            {
              kind: 'bullets',
              items: [
                {
                  label: 'Visión básica ("Lo que TODOS sabemos")',
                  text: 'Intercambio simple entre Asegurado (pago de prima de seguros) y Aseguradora (pago de siniestros). Es solo la superficie del sistema.',
                  sourceRef: 'Láms. 5 y 12',
                },
                {
                  label: 'Visión técnica real ("Lo que AHORA TODOS sabemos")',
                  text: 'El seguro opera como un entorno técnico y sistema de protección del mercado mediante la **diversificación del riesgo**. La cadena de valor permite la coexistencia de intermediarios y auxiliares del medio asegurador y cuenta con mecanismos que garantizan la existencia futura de la industria.',
                  sourceRef: 'Láms. 11, 16–17',
                },
              ],
            },
            {
              kind: 'callout',
              tone: 'info',
              title: 'Principio de Homogeneidad (Fuente: Rímac Seguros)',
              body: '"Mientras más común sean los riesgos por su clase o naturaleza, mejor opción de administrarlos." Agrupar riesgos homogéneos vuelve predecible el comportamiento estadístico del conjunto.',
              sourceRef: 'Láms. 8 y 92',
            },
            {
              kind: 'bullets',
              ordered: true,
              title: 'Actores que intervienen en un siniestro real (Caso Alicorp)',
              items: [
                {
                  label: 'Asegurado',
                  text: 'Ej. Alicorp (cliente corporativo). Reporta la pérdida.',
                },
                {
                  label: 'Brókers (Corredores de Seguros)',
                  text: 'Ej. Marsh. Asesoran técnicamente al asegurado y defienden su reclamo.',
                },
                {
                  label: 'Aseguradora',
                  text: 'Ej. Rímac, La Positiva. Asume el riesgo directo y emite la póliza.',
                },
                {
                  label: 'Ajustador',
                  text: 'Ej. Charles Taylor. Auxiliar independiente que investiga el siniestro, valida cobertura y liquida el daño.',
                },
                {
                  label: 'Reaseguradoras',
                  text: 'Ej. Munich Re, Hannover Re, Swiss Re, Gen Re. Absorben riesgos mayores transferidos por la aseguradora.',
                },
                {
                  label: 'Entidades Reguladoras y de Control',
                  text: 'SBS (solvencia y supervisión), SUNAT (tributos) y UIF (prevención de lavado de activos).',
                },
              ],
            },
            {
              kind: 'table',
              id: 'c1-t-ecosistema',
              title: 'Ecosistema del Sistema Financiero, Previsional y Asegurador en el Perú',
              headers: ['Segmento', 'Detalle y Cifras Oficiales'],
              rows: [
                [
                  'Mercado Asegurador (detalle 2025–2026)',
                  '**18** empresas de Seguros y Reaseguros autorizadas (set. 2026); **1,394** Corredores de Seguros (acum. dic. 2025; **1,001 PN = 71%**); **15** Corredores de Reaseguros (**0% PN = 100% PJ** por exigencia técnica y financiera); **48** Ajustadores y Peritos de Seguros (**18 PN = 38%**; **62% PJ**); **40** AFOCAT (Asociaciones de Fondos Regionales o Provinciales contra Accidentes de Tránsito).',
                ],
                ['Sistema Privado de Pensiones', '**4** AFP.'],
                [
                  'Sistema Financiero — Operaciones Múltiples (206)',
                  '16 Bancos, 14 Financieras, 12 Cajas Municipales (CMAC/CMCP), 6 Cajas Rurales de Ahorro y Crédito, 8 EDPYME y 150 Cooperativas.',
                ],
                [
                  'Empresas Especializadas (35)',
                  '1 Capitalización Inmobiliaria, 1 Fondo MiVivienda, 1 Factoring, 1 Arrendamiento Financiero, 1 Afianzadora y de Garantía, 23 Representantes del exterior, 3 Servicios Fiduciarios, 1 Administradora Hipotecaria, 1 Banco de Inversión, entre otros.',
                ],
                [
                  'Servicios Complementarios (17) y Mercado de Capitales',
                  '4 Almacenes generales de depósito, 3 Transporte/custodia y adm. de numerario, 3 Casas de cambio/préstamos/empeños, 1 Servicios de canje, 6 Transferencia de fondos, 4 Emisoras de dinero electrónico; además Bolsa de Valores, CAVALI, Agentes de Bolsa, Clasificadoras de Riesgo, Fondos Mutuos, Fondos de Inversión y Sociedades Titulizadoras.',
                ],
              ],
              sourceRef: 'Láms. 20–22',
            },
          ],
        },
        {
          id: 'c1-m1-s2',
          code: '1.2',
          title: 'Composición, Market-Share y Vista Financiera — Cifras SBS 2025–2026',
          sourceRef: 'Láminas 14–15, 21–24',
          blocks: [
            {
              kind: 'bullets',
              items: [
                {
                  label: 'Composición de aseguradoras (3er Trim. / setiembre 2026)',
                  text: 'Total: **18 empresas autorizadas** — **7 No Vida**, **8 Mixtas** y **3 Vida**. Dato puntual de clase: *Vivir Seguros actualmente vende SOAT*.',
                  sourceRef: 'Lám. 21',
                },
                {
                  label: 'Concentración de mercado',
                  text: 'Las principales aseguradoras concentran el **85%** del mercado.',
                  sourceRef: 'Lám. 21',
                },
                {
                  label: 'Volumen de primas cierre 2025',
                  text: '**S/ 24,980 millones** (con **17 compañías de seguros** activas en ese ejercicio). Market Share top 64% (primas líderes S/ 6,835M = 28.4%; S/ 5,425M = 22.6%; S/ 3,122M = 13.0%); prima cedida / reaseguro y promedios de mercado.',
                  sourceRef: 'Lám. 22',
                },
                {
                  label: 'Penetración sobre el PBI (2025) y Benchmarking LATAM',
                  text: 'Perú al 2025: **2.04% del PBI**. Benchmarking LATAM: **2.21%**, **3.0%**, **3.1%**, **3.6%** y pico de **7.1%**. Evidencia una brecha importante de crecimiento frente a la región.',
                  sourceRef: 'Lám. 24 · SBS / Fundación Mapfre / Statista',
                },
              ],
            },
            {
              kind: 'chart',
              id: 'c1-ch-ramos',
              title: 'Participación por Ramos (Datos 2024)',
              subtitle: 'Liderazgo de Seguros de Vida frente a Ramos Generales',
              unit: '% del total',
              variant: 'bar-horizontal',
              items: [
                { label: 'Seguros de Vida', value: 40, formattedValue: '40%', highlight: true },
                { label: 'Ramos Generales', value: 35, formattedValue: '35%' },
                { label: 'Accidentes y Enfermedades', value: 15, formattedValue: '15%' },
                { label: 'Seguros del SPP', value: 10, formattedValue: '10%' },
              ],
              sourceRef: 'Lám. 23',
              note: 'La lámina 23 muestra también un segundo bloque gráfico con distribución 50% / 27% / 12% / 11% y variaciones interanuales históricas.',
            },
            {
              kind: 'chart',
              id: 'c1-ch-siniestralidad',
              title: 'Índice de Siniestralidad Anualizada (SBS: 2025 vs. 2026)',
              subtitle: 'Mide cuántos soles de cada S/ 100 de prima se destinan a pagar siniestros',
              unit: '% siniestralidad',
              variant: 'bar-vertical',
              items: [
                { label: 'Dir. 2025', value: 39.4, formattedValue: '39.4%' },
                { label: 'Ced. 2025', value: 39.9, formattedValue: '39.9%' },
                { label: 'Ret. 2025', value: 39.3, formattedValue: '39.3%' },
                { label: 'Dir. 2026', value: 46.3, formattedValue: '46.3%' },
                { label: 'Ced. 2026', value: 51.0, formattedValue: '51.0%', highlight: true },
                { label: 'Ret. 2026', value: 45.3, formattedValue: '45.3%' },
              ],
              sourceRef: 'Láms. 14 y 22',
              note: 'Variaciones 2025: Directa -3.7 pp | Cedida -6.0 pp | Retenida -2.9 pp.',
            },
            {
              kind: 'rule',
              id: 'c1-rule-sin',
              title: 'Regla de lectura de Siniestralidad y Reaseguro',
              condition:
                'La siniestralidad cedida (**51.0%** en 2026) supera a la siniestralidad directa (**46.3%**).',
              then: 'El reaseguro absorbió una proporción mayor de siniestros y **protegió** el resultado retenido local (**45.3%**).',
              sourceRef: 'Lám. 14 · Guía',
              priority: 'high',
            },
          ],
        },
        {
          id: 'c1-m1-s3',
          code: '1.3',
          title: 'Historia del Seguro: Mundo, LATAM y las 4 etapas en el Perú',
          sourceRef: 'Láminas 27–38',
          blocks: [
            {
              kind: 'bullets',
              title: 'Evolución mundial (Láminas 27–30)',
              items: [
                {
                  label: 'Edad Antigua (3000 a.C. – 476 d.C.)',
                  text: 'Civilizaciones griegas, romanas y babilónicas. Búsqueda de protección personal y comunitaria. Unirse en grupo era más fácil que enfrentar adversidades individualmente. Surge el **"préstamo a la gruesa ventura"**, donde el riesgo marítimo lo asumía el prestamista.',
                  sourceRef: 'Lám. 27',
                },
                {
                  label: 'Edad Media (476 d.C. – 1492 d.C.)',
                  text: 'Mayor desarrollo en Inglaterra, impulsado por el crecimiento comercial. El préstamo a la gruesa ventura evoluciona hasta asegurar buques y carga. Nacen las **"guildas"** (gremios) y aparecen los primeros **seguros de vida**.',
                  sourceRef: 'Lám. 28',
                  badge: {
                    kind: 'errata',
                    label: 'Fe de Erratas',
                    detail: 'Lám. 28 imprime "1942"; año histórico correcto: 1492.',
                  },
                },
                {
                  label: 'Edad Moderna (1492 – 1789)',
                  text: 'Protagonismo de España e Inglaterra. En España, **Carlos I** dicta la primera ley que regula como obligatorio el contrato de **Seguro Marítimo**. En Inglaterra, la **cafetería Lloyd\'s** origina el sistema de bolsa de seguros y la primera asociación de aseguradores particulares: **Lloyd\'s Underwriters**.',
                  sourceRef: 'Lám. 29',
                  badge: {
                    kind: 'errata',
                    label: 'Fe de Erratas',
                    detail: 'Lám. 29 imprime "1942"; año histórico correcto: 1492.',
                  },
                },
                {
                  label: 'Expansión en Siglos XIX y XX',
                  text: 'Inicios s. XIX: ~**30** compañías → **1850**: **300** compañías en 14 países → **1900**: **1,300** en 26 países → **1969**: **10,000** en 71 países → **1996**: ~**13,000** empresas ligadas a la industria (aseguradoras, reaseguradoras, corredores, ajustadores). Catalizador en América Latina: intervención europea (Inglaterra, España y Francia).',
                  sourceRef: 'Lám. 30',
                },
              ],
            },
            {
              kind: 'bullets',
              title: 'Llegada a LATAM y el Caribe y antecedentes en el Perú (Láminas 31–32)',
              items: [
                {
                  label: 'Cronología LATAM',
                  text: 'Argentina (**1784**), México (**1789**), Cuba (**1795**), Brasil (**1808**), Uruguay (**1854**), Venezuela (**1866**), Colombia (**1874**), Ecuador (**1886**) y Perú (**1895**).',
                  sourceRef: 'Lám. 31',
                },
                {
                  label: 'Antecedentes previos a 1895 en Perú',
                  text: 'Operaron **30 agencias británicas** a pequeña escala en Lima, Callao y puertos del litoral por capitales aproximados de **£4 millones** en riesgos marítimos y de incendio. En **1862** se fundó el primer banco en el Perú (**La Providencia**). En **1865** se fundaron 2 compañías locales: **Sudamericana de Seguros** y **Peruana de Seguros**; en **1867** se fundó **La Paternal**. La **única** que sobrevivió al conflicto con Chile fue **Sudamericana de Seguros**.',
                  sourceRef: 'Láms. 31–32',
                  badge: {
                    kind: 'errata',
                    label: 'Fe de Erratas',
                    detail: 'Nota al pie Lám. 32 indica "1965"; año correcto: 1865.',
                  },
                },
                {
                  label: 'Impulso formal en 1895 (gobierno de Nicolás de Piérola)',
                  text: 'En **1895** se funda **Cía. Internacional de Seguros del Perú** y en **1896** se funda **Cía. de Seguros Rímac** (Rímac Internacional es una de las aseguradoras más antiguas vigentes del país).',
                  sourceRef: 'Lám. 32',
                },
              ],
            },
            {
              kind: 'bullets',
              ordered: true,
              title: 'Las 4 Etapas del Seguro y Reaseguro en el Perú (Láminas 32–38)',
              items: [
                {
                  label: 'Etapa 1 — Hasta 1970 (Reaseguro Libre)',
                  text: 'Cada asegurador contrataba reaseguros independientemente en el exterior. Gran mayoría eran subsidiarias asociadas a grupos internacionales (colocaban en casas matrices o vía corredores internacionales). Tarifas acordadas entre compañías vía el gremio (hoy **APESEG**). Creación de **pooles de reaseguros** para gestionar retenciones.',
                  sourceRef: 'Lám. 33',
                },
                {
                  label: 'Etapa 2 — Desde 1970 hasta 1991 (Monopolio Estatal)',
                  text: 'Gobiernos de facto y estatizaciones: se **estatiza el reaseguro** (Reaseguradora Peruana). Un solo canal de reaseguro, un solo tipo de suscripción, tarifa y condiciones (**"cartel" de los seguros** bajo sanción por incumplimiento). Efectos (a–h): retenciones dentro de parámetros ya negociados; cero injerencia sobre comisiones, capacidades, exclusiones o limitaciones; aseguradoras sin estadísticas propias (solo cuentas técnicas); no interesaba el resultado bruto sino el **neto**; condiciones iguales para todos; bróker con poca maniobra; el diferencial de las aseguradoras era su **solidez** (liquidez y calidad de servicio). El sistema monopólico "garantizaba" el reaseguro.',
                  sourceRef: 'Láms. 34–35',
                },
                {
                  label: 'Etapa 3 — Después de 1991 (Liberalización)',
                  text: 'En **marzo de 1991**, mediante el **D.S. N° 038-91**, se liberaliza el Seguro y el Reaseguro. Los riesgos **"nobles"** empezaron a ser menos costosos; el libre mercado rompe la igualdad de todo para todos (contratos de reaseguro, condicionados, clausulados, tarificación y tasas); el reaseguro se vuelve factor decisor ("no es lo mismo asegurar un riesgo de $5K que uno de $5MM"); tarifas diferenciadas y **mayor injerencia técnica del asesor/bróker de seguros**.',
                  sourceRef: 'Lám. 36',
                },
                {
                  label: 'Etapa 4 — Después del COVID-19 (hasta 06 may. 2026)',
                  text: 'Impacto de la pandemia y dinámica de consolidación del mercado (2013–2026, hitos hasta Nov 23, Dic 25 y **06 May 26**): altas, bajas, cambios de nombre, fusiones, absorciones, inversiones y ventas de cartera.',
                  sourceRef: 'Láms. 37–38',
                },
              ],
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO II: CONCEPTOS TÉCNICOS DEL RIESGO Y LOS RAMOS (Láminas 39–70)
     * =================================================================== */
    {
      id: 'c1-m2',
      courseId: 'c1',
      order: 2,
      code: 'Módulo II',
      title: 'Conceptos Técnicos del Riesgo y los Ramos',
      sourceRef: 'Láminas 39–70 · Guía',
      summary:
        'Peligro vs. Riesgo, 3 variables de evaluación, Riesgo Puro vs. Especulativo, 4 tratamientos del riesgo, requisitos de asegurabilidad, Todo Riesgo vs. Riesgos Enumerados y el mapa completo de ramos humanos y generales.',
      syllabusTopics: [
        '2.1 El Riesgo: Peligro vs. Riesgo, variables de evaluación y alternativas de tratamiento del Riesgo Puro (Láminas 40–44)',
        '2.2 Riesgos Asegurables: requisitos técnicos y gestión dentro de la póliza (Todo Riesgo vs. Riesgos Enumerados) (Láminas 46, 49–50)',
        '2.3 Mapa de Ramos: Riesgos Humanos / Personas (11 ramos) y Riesgos Generales / Patrimoniales y Responsabilidades (4 familias) (Láminas 47–48, 51–70)',
      ],
      subsections: [
        {
          id: 'c1-m2-s1',
          code: '2.1',
          title: 'El Riesgo: Peligro vs. Riesgo y Tratamiento del Riesgo Puro',
          sourceRef: 'Láminas 40–44',
          blocks: [
            {
              kind: 'bullets',
              title: 'Diferencia fundamental (Láminas 41–42)',
              items: [
                {
                  label: 'PELIGRO (se IDENTIFICA)',
                  text: 'Es algo que puede o no causar un daño (fuente de exposición). Tiene que ver con la **percepción** de cada uno (ej. cable pelado junto a cartones).',
                },
                {
                  label: 'RIESGO (se EVALÚA — Bajo, Medio o Alto)',
                  text: 'Se obtiene al calcular **3 variables objetivas**: (1) **Exposición** (Causa), (2) **Probabilidad** (Frecuencia) y (3) **Consecuencia** (Severidad).',
                },
              ],
            },
            {
              kind: 'bullets',
              title: 'Riesgo Puro vs. Riesgo Especulativo (Láminas 44, 46; Guía)',
              items: [
                {
                  label: 'Riesgo Especulativo',
                  text: 'Admite posibilidad de pérdida o de ganancia (ej. invertir en bolsa). **NUNCA es asegurable.**',
                },
                {
                  label: 'Riesgo Puro',
                  text: 'Solo admite impacto negativo (pérdida o no pérdida). Es el **ÚNICO riesgo asegurable**.',
                },
              ],
            },
            {
              kind: 'bullets',
              ordered: true,
              title: 'Gerencia y Administración de Riesgos — 4 Alternativas de Tratamiento del Riesgo Puro',
              items: [
                { label: 'Eliminación del Riesgo', text: 'Riesgo eliminado.' },
                {
                  label: 'Reducción del Riesgo',
                  text: 'Medidas preventivas o de mitigación (ej. rociadores).',
                },
                {
                  label: 'Retención del Riesgo',
                  text: 'Asumir parte o todo con patrimonio propio (ej. deducible).',
                },
                {
                  label: 'Transferencia del Riesgo',
                  text: '**COMPRAR UN SEGURO** (póliza).',
                  sourceRef: 'Láms. 43–44',
                },
              ],
            },
          ],
        },
        {
          id: 'c1-m2-s2',
          code: '2.2',
          title: 'Requisitos del Riesgo Asegurable y Gestión en la Póliza',
          sourceRef: 'Láminas 46, 49–50, 100',
          blocks: [
            {
              kind: 'bullets',
              title: 'Requisitos del Riesgo Asegurable (Lámina 46)',
              items: [
                {
                  label: 'Debe ser PURO',
                  text: 'Tener únicamente impacto negativo y cumplir con ser: **Posible** (que pueda ocurrir), **Incierto** (no se sabe si ocurrirá ni cuándo), **Aleatorio** (sujeto al azar) y **Fortuito – Accidental** (ajeno a la voluntad deliberada).',
                },
              ],
            },
            {
              kind: 'rule',
              id: 'c1-rule-natural',
              title: 'Debate de clase: ¿Lo "Natural" es asegurable?',
              condition:
                'Un evento tiene origen natural (desgaste natural, fenómenos naturales o muerte natural).',
              then: '**Desgaste natural** progresivo por uso → **NO es asegurable** (es cierto, no fortuito). **Eventos de la naturaleza** (sismo, inundación) → requieren líneas aliadas/cláusulas.',
              exception:
                '**Muerte natural en Seguro de Vida** → **SÍ es asegurable**, porque aunque es segura, su fecha exacta es incierta.',
              sourceRef: 'Lám. 46 · Guía',
              priority: 'high',
            },
            {
              kind: 'bullets',
              title: 'Gestión del riesgo dentro de la póliza (Láminas 49–50 y 100)',
              items: [
                {
                  label: 'Póliza de Todo Riesgo (TR) / Modalidad a Todo Riesgo',
                  text: 'Cubre todo evento accidental que afecte al objeto asegurado, **SALVO lo explícitamente excluido**. Ejemplos de clase: **Asistencia Médica (TR)** y **Accidentes Personales (TR)**.',
                  sourceRef: 'Lám. 50',
                },
                {
                  label: 'Póliza de Riesgos Enumerados (RE) / Modalidad a Riesgos Nombrados',
                  text: 'Cubre **ÚNICAMENTE** los eventos/riesgos explícitamente indicados en la póliza. Ejemplo de clase: **Vida Ley (RE)**.',
                  sourceRef: 'Lám. 50',
                },
              ],
            },
          ],
        },
        {
          id: 'c1-m2-s3',
          code: '2.3',
          title: 'Mapa Completo de Ramos (Humanos y Generales)',
          sourceRef: 'Láminas 47–48, 51–70',
          blocks: [
            {
              kind: 'table',
              id: 'c1-t-humanos',
              title: 'A. Riesgos Humanos / Personas (11 ramos en 3 familias)',
              headers: ['Familia', 'Ramo / Producto', 'Alcance exacto de la fuente'],
              rows: [
                [
                  'Obligatorios por Ley',
                  '**SOAT** (Lám. 53)',
                  'Seguro Obligatorio de Accidentes de Tránsito (sin investigar culpa; Ley N° 27181).',
                ],
                [
                  'Obligatorios por Ley',
                  '**SCTR** (Lám. 52)',
                  'Seguro Complementario de Trabajo de Riesgo (salud y pensión en labores de alto riesgo).',
                ],
                [
                  'Obligatorios por Ley',
                  '**Vida Ley** (Lám. 56)',
                  'Seguro de Vida grupal obligatorio a cargo del empleador (opera como RE).',
                ],
                [
                  'Obligatorios por Ley',
                  '**FOLA** (Lám. 54)',
                  'Seguro para Formación Laboral (practicantes).',
                ],
                [
                  'Salud y Accidentes',
                  '**Asistencia Médica — AMC / AMI** (Lám. 58)',
                  'Seguro de asistencia médica (Colectiva / Individual; opera como TR).',
                ],
                [
                  'Salud y Accidentes',
                  '**(*) EPS Salud** (Lám. 47)',
                  'Entidad Prestadora de Salud (plan complementario laboral).',
                ],
                [
                  'Salud y Accidentes',
                  '**Accidentes Personales — AP** (Lám. 51)',
                  'Cubre solo accidentes (opera como TR).',
                ],
                [
                  'Salud y Accidentes',
                  '**Viaje** (Lám. 59)',
                  'Seguro de asistencia médica en viajes ("¿y más?" — incluye asistencias conexas de viaje).',
                ],
                [
                  'Protección Financiera y Previsional',
                  '**Vida** (Lám. 55)',
                  'Seguro de Vida Individual, Grupal / Colectivo y Desgravamen (para deudas).',
                ],
                [
                  'Protección Financiera y Previsional',
                  '**Renta Vitalicia** (Lám. 47)',
                  'Seguros previsionales.',
                ],
                [
                  'Protección Financiera y Previsional',
                  '**Sepelio** (Lám. 57)',
                  'Seguro para gastos de sepelio.',
                ],
              ],
              sourceRef: 'Láms. 47, 51–59',
            },
            {
              kind: 'table',
              id: 'c1-t-generales',
              title: 'B. Riesgos Generales — Patrimoniales y Responsabilidades (4 familias)',
              headers: ['Familia', 'Ramos incluidos y precisiones de clase'],
              rows: [
                [
                  'Familia 1 — Daños directos a bienes',
                  '**Incendio y Líneas Aliadas** (Láms. 48, 64); **Vehicular** (Daño propio, Pérdida Parcial/Total, Accidentes de Ocupantes, RC frente a 3ros — Lám. 60); **Robo y Asalto / Riesgos de Robo** (exige violencia o fuerza; NO cubre hurto simple — Lám. 61); **Deshonestidad 3D** (Deshonestidad de empleados, Desaparición y Destrucción — Lám. 62); **Transporte** (Recreo, Competencia, Pesqueros, Remolques, Chatas, Dragas, Transporte de Carga, Transporte de Personal, Tranqueras, Motos acuáticas, Otros — Láms. 66–67); **Cascos** (Terrestre, Marítimo, Aéreo, Fluvial, Lacustre, Multimodal — Lám. 68); **Aviación** (Lám. 48); **Ciber Seguridad** (Lám. 48).',
                ],
                [
                  'Familia 2 — Ramos Técnicos de Ingeniería (Láms. 48, 65)',
                  '**Equipo Electrónico**, **Rotura de Maquinaria**, **Todo Riesgo para Contratistas (TRC)**, **Todo Riesgo para Equipo de Contratistas (TREC)**, **Izaje / Montaje**, **Explosión de Calderas**, y **OCT – ALOP** (pérdida anticipada de beneficios por retraso en inicio de obra u operación tras daño material cubierto).',
                ],
                [
                  'Familia 3 — Pérdida de ingresos (Láms. 48, 63)',
                  '**Lucro Cesante**: cubre utilidad bruta y gastos fijos dejados de percibir por paralización; exige daño material previo cubierto (ej. incendio en Alicorp).',
                ],
                [
                  'Familia 4 — Responsabilidades y Garantías (Láms. 48, 69–70)',
                  '**Responsabilidad Civil (RC) frente a 3ros (5 tipos):** Contractual, Extracontractual, Patronal, de Productos y Profesional (Lám. 69). **Fianzas, Cauciones y Crédito:** incluye **Crédito a la exportación** (Lám. 70).',
                ],
              ],
              sourceRef: 'Láms. 48, 60–70',
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO III: ASPECTOS GENERALES, MARCO JURÍDICO Y FUNDAMENTOS TÉCNICOS
     * =================================================================== */
    {
      id: 'c1-m3',
      courseId: 'c1',
      order: 3,
      code: 'Módulo III',
      title: 'Aspectos Generales, Marco Jurídico y Fundamentos Técnicos',
      sourceRef: 'Láminas 71–97 · Guía',
      summary:
        'Los 6 Principios Legales de la Ley N° 29946, anatomía de la LCS y normas complementarias (Consumidor, SOAT, Laborales, Res. SBS 808 y 809-2019), fundamentos matemáticos/estadísticos (Probabilidades, Grandes Números) y Reservas Técnicas (RRC y Reserva Matemática).',
      syllabusTopics: [
        '3.1 Normas Técnicas y Principios Legales del Contrato de Seguro — Ley N° 29946 (Lámina 72)',
        '3.2 Marco Jurídico del Contrato de Seguro: LCS N° 29946, protección al consumidor, SOAT, beneficios sociales, Res. SBS 808/809-2019, SBS e INDECOPI (Láminas 74–84)',
        '3.3 Fundamentos Matemáticos y Estadísticos: Mutualidad, Cálculo de Probabilidades, Ley de los Grandes Números, Homogeneidad, RRC y Reserva Matemática (Láminas 85–96)',
        '3.4 Homogeneidad cualitativa y cuantitativa (Solo listado en malla Lám. 97)',
      ],
      subsections: [
        {
          id: 'c1-m3-s1',
          code: '3.1',
          title: 'Los 6 Principios Legales del Contrato de Seguro — Ley N° 29946',
          sourceRef: 'Lámina 72',
          blocks: [
            {
              kind: 'bullets',
              ordered: true,
              items: [
                {
                  label: 'Máxima Buena Fe',
                  text: 'Honestidad y transparencia total al declarar el riesgo y redactar condiciones (ocultar información relevante = reticencia).',
                },
                {
                  label: 'Indemnización',
                  text: 'Reponer al asegurado al estado económico previo al siniestro; el seguro jamás es fuente de lucro.',
                },
                {
                  label: 'Mutualidad',
                  text: 'Fondo común alimentado por muchos asegurados expuestos a riesgos similares para indemnizar a quienes sufran pérdidas.',
                },
                {
                  label: 'Interés Asegurable',
                  text: 'Vínculo económico o legal legítimo con el bien o persona asegurada.',
                },
                {
                  label: 'Causa Adecuada',
                  text: 'El daño debe derivar directa y eficientemente de un riesgo cubierto (ej. si bomberos derriban una pared sana para frenar un incendio cubierto, la causa adecuada sigue siendo el incendio → SÍ se cubre).',
                },
                {
                  label: 'Interpretación a favor del asegurado en caso de DUDA (in dubio pro asegurado)',
                  text: 'Cláusulas ambiguas se resuelven a favor del asegurado.',
                  badge: {
                    kind: 'errata',
                    label: 'Fe de Erratas',
                    detail: 'La Lám. 72 imprime "en caso de deuda"; el principio legal correcto es "en caso de DUDA".',
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'c1-m3-s2',
          code: '3.2',
          title: 'Marco Jurídico del Contrato de Seguro',
          sourceRef: 'Láminas 74–84',
          blocks: [
            {
              kind: 'callout',
              tone: 'info',
              title: 'Ley del Contrato de Seguro — LCS Ley N° 29946',
              body: 'Presidente: **Ollanta Humala Tasso** | **139 Artículos**, **3 Títulos**, **13 Disposiciones Finales y Complementarias**. Fecha citada en lámina: 06.11.2012 (publicación oficial en El Peruano: **27.11.2012**; vigencia: **26.05.2013** según Guía).',
              sourceRef: 'Lám. 74',
            },
            {
              kind: 'bullets',
              title: 'Estructura exacta de la LCS N° 29946 (Lámina 74)',
              items: [
                { label: 'Título 01', text: 'Disposiciones Generales.' },
                {
                  label: 'Título 02 — Contrato de Seguros (Cap. I)',
                  text: 'Disposiciones generales, Concepto, Celebración, Reticencia y/o declaración inexacta, Prima, Póliza, Cobertura Provisional, Participación de corredores, ajustadores y otros, Cláusulas y prácticas abusivas, Comunicaciones, Competencia, Vigencia, Resolución, Seguro por cuenta ajena, Caducidad, Agravación o disminución del riesgo, Aviso del siniestro, Indemnización, Prescripción.',
                },
                {
                  label: 'Título 02 — Cap. II',
                  text: '**Seguro de Daños Patrimoniales** (Incendio, RC, Caución) — **Pluralidad**.',
                },
                {
                  label: 'Título 02 — Cap. III',
                  text: '**Seguro de Personas** (Salud, Vida, AP) — **Preexistencias**.',
                },
                { label: 'Título 02 — Cap. IV', text: '**Seguro Grupo**.' },
                { label: 'Título 03', text: 'Contrato de Reaseguro.' },
              ],
            },
            {
              kind: 'bullets',
              ordered: true,
              title: '7 conceptos clave de la LCS (Guía + Lámina 74)',
              items: [
                {
                  label: 'Reticencia / declaración inexacta (Cap. I)',
                  text: 'Ocultar o falsear datos relevantes del riesgo al contratar (vulnera Máxima Buena Fe).',
                },
                {
                  label: 'Cobertura provisional (Cap. I)',
                  text: 'Protección temporal mientras se emite la póliza definitiva.',
                },
                {
                  label: 'Cláusulas y prácticas abusivas (Cap. I)',
                  text: 'Estipulaciones no negociadas que generan desequilibrio importante contra el asegurado; nulas de pleno derecho.',
                },
                {
                  label: 'Agravación del riesgo (Cap. I)',
                  text: 'Aumento sustancial del riesgo durante la vigencia; exige notificación.',
                },
                {
                  label: 'Caducidad vs. Prescripción (Cap. I)',
                  text: 'Caducidad = pérdida del derecho por incumplir carga contractual; Prescripción = vencimiento del plazo legal para reclamar.',
                },
                {
                  label: 'Pluralidad de seguros (Cap. II)',
                  text: 'Asegurar el mismo interés en dos o más pólizas (impide cobrar doble por Indemnización).',
                },
                {
                  label: 'Preexistencias (Cap. III)',
                  text: 'Enfermedades o condiciones previas a la contratación de la póliza.',
                },
              ],
            },
            {
              kind: 'table',
              id: 'c1-t-normas-comp',
              title: 'Normas Complementarias: Consumidor, SOAT, Laborales y Reglamentos SBS',
              headers: ['Bloque Normativo', 'Normas y Disposiciones Exactas'],
              rows: [
                [
                  'Protección del Consumidor de Seguros (Lám. 75)',
                  '**Ley N° 29878** y **D.S. N° 174-2012-EF** (medidas de protección y supervisión de condiciones generales de seguros médicos/salud/asistencia médica); **Ley N° 28770** (preexistencias en nuevo seguro de enfermedades/asistencia médica con la **misma compañía** del período inmediato anterior); **Ley N° 29355** y **D.S. N° 271-2009-EF** (Registro Nacional de Información de Contratos de Seguros de Vida y AP con cobertura de fallecimiento o muerte accidental).',
                ],
                [
                  'Normas sobre el SOAT (Lám. 76)',
                  '**Ley N° 27181** (Ley General de Transporte y Tránsito Terrestre — Título V: RC y Seguros Obligatorios); **D.S. N° 024-2002-MTC** (TUO del Reglamento Nacional de RC y Seguros Obligatorios por Accidentes de Tránsito); **Ley N° 28515** (transparencia de la información del SOAT); **D.S. N° 024-2004-MTC** y **D.S. N° 017-2022-MTC** (Reglamento del Fondo de Compensación del SOAT).',
                ],
                [
                  'Beneficios Sociales Laborales y Supletoriedad (Lám. 77)',
                  '**D.L. N° 688** (Ley de Consolidación de Beneficios Sociales — Vida Ley); **Ley N° 29549** y **D.S. N° 003-2011-TR** (modificatoria del D.L. 688); **D.S. N° 003-98-SA** (Normas Técnicas del SCTR); **Aplicación supletoria — Ley N° 29571** (Código de Protección y Defensa del Consumidor: aplica cuando contratante o asegurado tiene condición de consumidor o usuario).',
                ],
                [
                  'Res. SBS N° 808-2019 (Láms. 78–80)',
                  'Reglamento del **Registro** de intermediarios y auxiliares de seguros, reaseguradoras del exterior y seguros transfronterizos (emitida 27.02.2019, El Peruano **07.03.2019**; **24 Artículos**, **13 Disposiciones**). **Infracción GRAVE (Num. 106):** Comunicar tardíamente o no comunicar actualizaciones al Registro que impliquen impedimento **sobreviniente** (errata en lámina: "sobreviviente"). **Infracción MUY GRAVE (Num. 4):** Presentar documentación falsa para lograr la inscripción.',
                ],
                [
                  'Res. SBS N° 809-2019 (Láms. 78, 81–82)',
                  'Reglamento de **Supervisión y Control** de los Corredores y Auxiliares de Seguros (emitida 27.02.2019, El Peruano **07.03.2019**; **24 Artículos**, **10 Disposiciones**). **Infracción MUY GRAVE (Num. 3):** Inducir al contratante y/o asegurado a ocultar información o presentar declaración/información incorrecta para lograr cobertura.',
                ],
                [
                  'Entidades de supervisión y defensa (Láms. 83–84)',
                  '**SBS** (Superintendencia de Banca, Seguros y AFP — sbs.gob.pe) e **INDECOPI** (indecopi.gob.pe).',
                ],
              ],
              sourceRef: 'Láms. 75–84',
            },
          ],
        },
        {
          id: 'c1-m3-s3',
          code: '3.3',
          title: 'Fundamentos Matemáticos, Estadísticos y Reservas Técnicas',
          sourceRef: 'Láminas 85–96',
          blocks: [
            {
              kind: 'paragraph',
              text: '**Mutualidad (enfoque económico-matemático):** Operación económica mediante la cual, con la contribución de muchos sujetos igualmente expuestos a eventos económicamente desfavorables, se acumula riqueza para quedar a disposición de aquellos a quienes se presente la necesidad. El asegurador acumula pequeñas contribuciones para crear un fondo que recompense a quienes sufren el daño aleatorio.',
              sourceRef: 'Lám. 88',
            },
            {
              kind: 'formula',
              id: 'c1-f-prob',
              label: 'Cálculo de las Probabilidades',
              lhs: 'Probabilidad',
              numerator: 'Cantidad de casos desfavorables',
              denominator: 'Cantidad de casos posibles',
              note: 'Técnica que, mediante métodos estadísticos, establece con relativa exactitud el grado de probabilidad de que ocurra determinado evento (siniestro), dentro de un número de casos posibles (riesgo) y en el ámbito de una muestra.',
              sourceRef: 'Lám. 90',
            },
            {
              kind: 'formula',
              id: 'c1-f-lgn',
              label: 'Ley de los Grandes Números — Demostración de clase (24,000 lanzamientos)',
              lhs: 'Fr',
              numerator: '12,012',
              denominator: '24,000',
              result: '50.05%',
              note: 'Mientras más veces se repite un evento su resultado se vuelve más predecible: a mayor número de siniestros homogéneos (casos iguales), el cálculo de la posible pérdida es más preciso. En 24,000 lanzamientos de moneda converge hacia la probabilidad teórica de 50%.',
              sourceRef: 'Lám. 91',
            },
            {
              kind: 'table',
              id: 'c1-t-rrc',
              title: 'Reserva de Riesgo en Curso (RRC) vs. Liberación de Reserva (10 riesgos × 100 = 1,000)',
              headers: ['Fecha', 'Reserva de Riesgo en Curso (pendiente)', 'Liberación de Reserva (devengada)', 'Verificación'],
              rows: [
                [
                  '**02/12/2026** (Lám. 94)',
                  '`0 + 0 + 15 + 30 + 50 + 70 + 80 + 95 + 100 + 100` = **540**',
                  '`100 + 100 + 85 + 70 + 50 + 30 + 20 + 5 + 0 + 0` = **460**',
                  '`540 + 460 = 1,000`',
                ],
                [
                  '**03/12/2026** (Lám. 95)',
                  '`0 + 0 + 5 + 20 + 40 + 60 + 70 + 90 + 100 + 100` = **485** (-55)',
                  '`100 + 100 + 95 + 80 + 60 + 40 + 30 + 10 + 0 + 0` = **515** (+55)',
                  '`485 + 515 = 1,000`',
                ],
              ],
              sourceRef: 'Láms. 93–95',
              note: 'La RRC representa la porción de la prima no devengada que respalda el tiempo de cobertura aún pendiente de correr; conforme transcurre el tiempo, se libera día a día.',
            },
            {
              kind: 'chart',
              id: 'c1-ch-rmat',
              title: 'Reserva Matemática (Seguros de Vida): Prima de Riesgo Natural vs. Prima Flat (145)',
              subtitle: 'A los 35 años: Prima Flat (145) − Prima de Riesgo (130) = Exceso de 15 (Inversión → Reserva Matemática)',
              unit: 'Prima (edad 20–65)',
              variant: 'bar-vertical',
              items: [
                { label: '20a', value: 100, formattedValue: '100' },
                { label: '25a', value: 110, formattedValue: '110' },
                { label: '30a', value: 120, formattedValue: '120' },
                { label: '35a', value: 130, formattedValue: '130 (+15)', highlight: true },
                { label: '40a', value: 140, formattedValue: '140' },
                { label: '45a', value: 150, formattedValue: '150' },
                { label: '50a', value: 160, formattedValue: '160' },
                { label: '55a', value: 170, formattedValue: '170' },
                { label: '60a', value: 180, formattedValue: '180' },
                { label: '65a', value: 190, formattedValue: '190' },
              ],
              sourceRef: 'Láms. 93 y 96',
              note: 'La Prima Nivelada (Flat) es constante en 145 en todas las edades. En los primeros años el exceso (Flat > Natural) se acumula e invierte para compensar los años futuros cuando la Prima Natural supera 145.',
            },
          ],
        },
        {
          id: 'c1-m3-s4',
          code: '3.4',
          title: 'Homogeneidad cualitativa y cuantitativa',
          sourceRef: 'Lámina 97',
          badge: {
            kind: 'syllabus-only',
            label: 'Solo listado en malla Lám. 97',
            detail: 'Mencionado en el punto III.d de la malla curricular sin desarrollo en lámina adicional.',
          },
          blocks: [
            {
              kind: 'paragraph',
              text: 'Reitera como base técnica el Principio de Homogeneidad (Lám. 92; Fuente: Rímac Seguros): *"Mientras más común sean los riesgos por su clase o naturaleza, mejor opción de administrarlos."* La distinción "Homogeneidad cualitativa y cuantitativa" figura únicamente como epígrafe en la malla de la Lámina 97.',
              sourceRef: 'Láms. 92 y 97',
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO IV (ANEXO TÉCNICO): DEFINICIONES, TERMINOLOGÍA Y CARACTERÍSTICAS
     * =================================================================== */
    {
      id: 'c1-m4',
      courseId: 'c1',
      order: 4,
      code: 'Módulo IV',
      title: 'Anexo Técnico: Definiciones, Terminología y Características',
      sourceRef: 'Láminas 98–102',
      summary:
        'Sujetos del contrato, estructura de la póliza (Condiciones Generales, Particulares y Especiales), cobertura, modalidades, límites (LAA y LUC), deducible/franquicia/infraseguro/coaseguro, carencia, latencia EPS y fórmulas de prima.',
      syllabusTopics: [
        '4.1 Sujetos del contrato y estructura de la póliza (Láminas 98–99)',
        '4.2 Alcance de cobertura, modalidades, límites, ramo y garantía (Lámina 100)',
        '4.3 Siniestro, daño, deducible, franquicia, infraseguro y coaseguro (Lámina 101)',
        '4.4 Periodos (carencia y latencia EPS), prima neta/total y tasa de riesgo (Lámina 102)',
      ],
      subsections: [
        {
          id: 'c1-m4-s1',
          code: '4.1',
          title: 'Sujetos del contrato y estructura de la póliza',
          sourceRef: 'Láminas 98–99',
          blocks: [
            {
              kind: 'glossary',
              id: 'c1-glo-sujetos',
              title: 'Sujetos y Condiciones de la Póliza',
              items: [
                {
                  term: 'Asegurador',
                  definition:
                    'Es la compañía de seguros. A cambio de cobrar una prima, asume la obligación de indemnizar al asegurado o beneficiario una determinada cantidad de dinero, en caso de que ocurra una contingencia determinada.',
                  sourceRef: 'Lám. 98',
                },
                {
                  term: 'Tomador',
                  definition: 'Es la persona o empresa que contrata el seguro y paga la prima.',
                  sourceRef: 'Lám. 98',
                },
                {
                  term: 'Asegurado',
                  definition:
                    'Es la persona expuesta al riesgo cubierto por el contrato de seguro (sobre su propia persona, bienes con interés económico o patrimonio globalmente considerado).',
                  sourceRef: 'Lám. 98',
                },
                {
                  term: 'Beneficiario',
                  definition:
                    'Es la persona o empresa que tiene derecho a recibir la contraprestación convenida en el contrato.',
                  sourceRef: 'Lám. 98',
                },
                {
                  term: 'Póliza de Seguro',
                  definition:
                    'Documento en el que constan las condiciones del contrato de seguro (normas generales, particulares o especiales).',
                  sourceRef: 'Lám. 98',
                },
                {
                  term: 'Condiciones Generales',
                  definition:
                    'Principios básicos que establece el asegurador para regular todos los contratos que emita en el mismo ramo o modalidad (extensión y objeto, exclusiones generales, liquidación de siniestros, indemnizaciones, recibos, comunicaciones, jurisdicción, subrogación, etc.).',
                  sourceRef: 'Lám. 98',
                },
                {
                  term: 'Condiciones Particulares',
                  definition:
                    'Recogen los aspectos concretos del **riesgo individualizado**: (1) nombre/domicilio de partes y designación de asegurado/beneficiario; (2) naturaleza del riesgo y objetos asegurados y su situación; (3) suma asegurada o alcance; (4) importe de prima, recargos e impuestos; (5) vencimiento, lugar y forma de pago; (6) vigencia (inicio y fin de efectos).',
                  sourceRef: 'Lám. 99',
                },
                {
                  term: 'Condiciones Especiales',
                  definition:
                    'Su misión más frecuente es **matizar o perfilar** normas de las condiciones generales/particulares (ej. establecimiento de franquicias/deducibles, supresión de exclusiones e inclusión de otras nuevas).',
                  sourceRef: 'Lám. 99',
                },
              ],
              sourceRef: 'Láms. 98–99',
            },
          ],
        },
        {
          id: 'c1-m4-s2',
          code: '4.2',
          title: 'Cobertura, modalidades, límites, ramo y garantía',
          sourceRef: 'Lámina 100',
          blocks: [
            {
              kind: 'glossary',
              id: 'c1-glo-cobertura',
              title: 'Alcance, Límites y Garantía',
              items: [
                {
                  term: 'Cobertura',
                  definition:
                    'Obligación principal del asegurador de hacerse cargo, hasta el límite de la suma asegurada, de las consecuencias económicas de un siniestro. También designa riesgos específicos dentro de la cobertura principal (explotación, productos, contaminación, etc.).',
                },
                {
                  term: 'Modalidad a Todo Riesgo',
                  definition:
                    'Garantiza conjunta y simultáneamente todos los riesgos que puedan afectar al objeto asegurado; cubre todo **menos lo explícitamente excluido**.',
                },
                {
                  term: 'Modalidad a Riesgos Nombrados',
                  definition:
                    'Solamente están cubiertos los riesgos **explícitamente indicados** en la póliza.',
                },
                {
                  term: 'Límite Agregado (LAA)',
                  definition:
                    'Máxima responsabilidad a cargo del asegurador por **varios siniestros**. Normalmente se establece como Límite Agregado Anual (LAA) durante la vigencia anual.',
                },
                {
                  term: 'Límite Único Combinado (LUC)',
                  definition:
                    'Un solo límite global para las coberturas de **lesiones corporales y daños a la propiedad ajena**, por evento o por accidente.',
                },
                {
                  term: 'Ramo',
                  definition:
                    'Modalidad o conjunto de modalidades de seguro relativas a riesgos de características o naturaleza semejantes (ej. Automóviles, Incendios).',
                },
                {
                  term: 'Garantía',
                  definition:
                    'Compromiso aceptado por el asegurado para mitigar el riesgo según lo establecido por la aseguradora. En caso de incumplimiento, no podrá reclamar la indemnización del riesgo afectado.',
                },
              ],
              sourceRef: 'Lám. 100',
            },
          ],
        },
        {
          id: 'c1-m4-s3',
          code: '4.3',
          title: 'Siniestro, daño, deducible, franquicia, infraseguro y coaseguro',
          sourceRef: 'Lámina 101',
          blocks: [
            {
              kind: 'glossary',
              id: 'c1-glo-siniestro',
              title: 'Conceptos de Siniestro y Participación en el Daño',
              items: [
                {
                  term: 'Siniestro',
                  definition:
                    'Manifestación concreta del riesgo asegurado que produce daños garantizados en la póliza hasta determinada cuantía.',
                },
                {
                  term: 'Daño',
                  definition:
                    'Pérdida personal o material producida a consecuencia directa de un siniestro.',
                },
                {
                  term: 'Deducible',
                  definition:
                    'Cantidad por la que el asegurado es propio asegurador de sus riesgos y en virtud de la cual, en caso de siniestro, soportará con su patrimonio la parte de los daños que le corresponda.',
                },
                {
                  term: 'Franquicia',
                  definition:
                    'Cantidad o porcentaje establecido en una póliza cuyo importe **ha de superarse** para que se pague la reclamación.',
                },
                {
                  term: 'Infraseguro',
                  definition:
                    'Situación que se origina cuando el valor atribuido al objeto garantizado en una póliza es **inferior** al que realmente tiene.',
                },
                {
                  term: 'Coaseguro',
                  definition:
                    'Usualmente en seguro de gastos médicos: porcentaje del gasto cubierto por el seguro que tiene que pagar el asegurado. Junto con el deducible, hace participar al asegurado en los costos del tratamiento.',
                },
              ],
              sourceRef: 'Lám. 101',
            },
          ],
        },
        {
          id: 'c1-m4-s4',
          code: '4.4',
          title: 'Periodos (carencia y latencia EPS), prima y tasa de riesgo',
          sourceRef: 'Lámina 102',
          blocks: [
            {
              kind: 'glossary',
              id: 'c1-glo-periodos',
              title: 'Periodos, Primas y Tasa',
              items: [
                {
                  term: 'Periodo de Carencia',
                  definition:
                    'Tiempo que tiene que transcurrir desde que entra en vigor el seguro hasta que se puede comenzar a utilizar el servicio contratado con esta cláusula.',
                },
                {
                  term: 'Período de Latencia (EPS)',
                  definition:
                    'Tiempo por el que se puede acceder a servicios médicos a pesar de encontrarse desempleado. Requisito mínimo: **5 aportaciones en los últimos 3 años** antes del cese; regla: **2 meses de latencia por cada 5 meses de aportación**; tope máximo: **12 meses**.',
                },
                {
                  term: 'Prima Neta y Prima Total',
                  definition:
                    '`Prima Neta = Valor declarado (suma asegurada o exposición) × Tasa de riesgo`. `Prima Total = Prima Neta + gastos administrativos + impuesto respectivo`.',
                },
                {
                  term: 'Tasa de Riesgo',
                  definition:
                    'Proporción de riesgo que la aseguradora transfiere al cliente para que comparta el riesgo; se basa en el análisis del riesgo a asegurar (evaluando **probabilidad** e **impacto**).',
                },
              ],
              sourceRef: 'Lám. 102',
            },
            {
              kind: 'rule',
              id: 'c1-rule-eps',
              title: 'Regla de Cálculo del Período de Latencia en EPS',
              condition:
                'Un trabajador afiliado a EPS cesa laboralmente con al menos **5 aportaciones en los últimos 3 años**.',
              then: 'Obtiene **2 meses de latencia por cada 5 meses de aportación**, hasta un tope máximo de **12 meses**.',
              exception:
                'Si tiene menos de **5 aportaciones** en los últimos 3 años, le corresponde **0 meses** de latencia.',
              deadline: 'Máx. 12 meses',
              sourceRef: 'Lám. 102',
              priority: 'high',
            },
            {
              kind: 'calculator',
              calculatorId: 'eps-latency',
            },
          ],
        },
      ],
    },
  ],

  /* =======================================================================
   * ## 3. FÓRMULAS, CIFRAS Y DATOS CLAVE PARA MEMORIZAR (Matriz Maestra)
   * ===================================================================== */
  masterFacts: [
    {
      id: 'c1-fact-01',
      courseId: 'c1',
      category: 'formula',
      dayType: 'otro',
      concept: 'Cálculo de Probabilidades',
      value: 'Casos desfavorables / Casos posibles',
      triggerOrRule: 'Establece estadísticamente el grado de probabilidad de siniestro dentro de la muestra.',
      normAndSource: 'Curso 1 · Lám. 90',
    },
    {
      id: 'c1-fact-02',
      courseId: 'c1',
      category: 'formula',
      dayType: 'cifra_uit',
      concept: 'Ley de los Grandes Números (ejemplo moneda)',
      value: '12,012 / 24,000 = 50.05%',
      triggerOrRule: 'Convergencia hacia probabilidad teórica de 50% al aumentar casos homogéneos.',
      normAndSource: 'Curso 1 · Lám. 91',
    },
    {
      id: 'c1-fact-03',
      courseId: 'c1',
      category: 'formula',
      dayType: 'cifra_uit',
      concept: 'Reserva de Riesgo en Curso (RRC) + Liberación',
      value: '540 + 460 = 1,000 → 485 + 515 = 1,000',
      triggerOrRule: '02/12/2026 (RRC 540 / Lib. 460) vs. 03/12/2026 (RRC 485 / Lib. 515; variación ±55).',
      normAndSource: 'Curso 1 · Láms. 94–95',
    },
    {
      id: 'c1-fact-04',
      courseId: 'c1',
      category: 'formula',
      dayType: 'cifra_uit',
      concept: 'Reserva Matemática (Vida — edad 35 años)',
      value: '145 − 130 = 15 (Exceso)',
      triggerOrRule: 'Prima Flat constante (145) menos Prima de Riesgo natural (130) se invierte como Reserva Matemática.',
      normAndSource: 'Curso 1 · Lám. 96',
    },
    {
      id: 'c1-fact-05',
      courseId: 'c1',
      category: 'formula',
      dayType: 'otro',
      concept: 'Prima Neta y Prima Total',
      value: 'Valor declarado × Tasa de riesgo',
      triggerOrRule: 'Prima Total = Prima Neta + Gastos administrativos + Impuesto respectivo.',
      normAndSource: 'Curso 1 · Lám. 102',
    },
    {
      id: 'c1-fact-06',
      courseId: 'c1',
      category: 'plazo',
      dayType: 'calendario',
      concept: 'Período de Latencia en EPS',
      value: '2 meses c/ 5 aportes (máx. 12m)',
      triggerOrRule: 'Exige mínimo 5 aportaciones en los últimos 3 años previos al cese.',
      normAndSource: 'Curso 1 · Lám. 102',
      priority: 'high',
    },
    {
      id: 'c1-fact-07',
      courseId: 'c1',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Aseguradoras autorizadas en Perú (set. 2026)',
      value: '18 (7 No Vida, 8 Mixtas, 3 Vida)',
      triggerOrRule: 'Líderes concentran 85% del mercado; Vivir Seguros vende SOAT.',
      normAndSource: 'SBS 3er Trim. 2026 · Lám. 21',
      priority: 'high',
    },
    {
      id: 'c1-fact-08',
      courseId: 'c1',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Primas totales y penetración sobre el PBI (2025)',
      value: 'S/ 24,980 millones · 2.04% PBI',
      triggerOrRule: '17 aseguradoras activas al cierre 2025. Benchmarking LATAM: 2.21%–3.6% (pico 7.1%).',
      normAndSource: 'SBS 2025 · Láms. 22 y 24',
      priority: 'high',
    },
    {
      id: 'c1-fact-09',
      courseId: 'c1',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Participación por ramos (2024)',
      value: 'Vida 40% | Gen. 35% | Acc/Enf 15% | SPP 10%',
      triggerOrRule: 'Seguros de Vida lidera la participación del mercado peruano.',
      normAndSource: 'SBS · Lám. 23',
    },
    {
      id: 'c1-fact-10',
      courseId: 'c1',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Siniestralidad Anualizada (2025 vs. 2026)',
      value: '2025: 39.4% / 39.9% / 39.3% · 2026: 46.3% / 51.0% / 45.3%',
      triggerOrRule: 'Directa / Cedida / Retenida. Cuando Cedida > Directa, el reaseguro protege el resultado retenido.',
      normAndSource: 'SBS · Láms. 14 y 22',
      priority: 'high',
    },
    {
      id: 'c1-fact-11',
      courseId: 'c1',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Intermediarios y Auxiliares supervisados (dic. 2025)',
      value: '1,394 Corr. Seg. (71% PN) · 15 Corr. Reas. (0% PN) · 48 Ajust. (38% PN)',
      triggerOrRule: 'Además 40 AFOCAT y 4 AFP. Corredores de Reaseguros son 100% Personas Jurídicas.',
      normAndSource: 'SBS dic. 2025 · Láms. 20 y 22',
      priority: 'high',
    },
    {
      id: 'c1-fact-12',
      courseId: 'c1',
      category: 'norma',
      dayType: 'otro',
      concept: 'Liberalización del Seguro y Reaseguro en Perú',
      value: 'Marzo 1991 · D.S. N° 038-91',
      triggerOrRule: 'Pone fin al monopolio estatal y cartel de tarifa única (1970–1991); abarata riesgos nobles.',
      normAndSource: 'D.S. N° 038-91 · Lám. 36',
      priority: 'high',
    },
    {
      id: 'c1-fact-13',
      courseId: 'c1',
      category: 'norma',
      dayType: 'otro',
      concept: 'Estructura de la Ley del Contrato de Seguro',
      value: '139 arts., 3 Títulos, 13 Disp.',
      triggerOrRule: 'Publicación oficial El Peruano: 27.11.2012; vigencia: 26.05.2013 (lámina cita 06.11.2012).',
      normAndSource: 'Ley N° 29946 · Lám. 74',
    },
    {
      id: 'c1-fact-14',
      courseId: 'c1',
      category: 'norma',
      dayType: 'otro',
      concept: 'Res. SBS N° 808-2019 (Registro) vs. Res. SBS N° 809-2019 (Supervisión)',
      value: '808: 24 arts., 13 disp. | 809: 24 arts., 10 disp.',
      triggerOrRule: '808: Grave Num. 106 (impedimento sobreviniente) y Muy Grave Num. 4 (doc. falsa). 809: Muy Grave Num. 3 (inducir a ocultar info).',
      normAndSource: 'Res. SBS 808 y 809-2019 · Láms. 78–82',
      priority: 'high',
    },
    {
      id: 'c1-fact-15',
      courseId: 'c1',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Evaluación del Curso 1',
      value: 'Asistencia 40% | Examen General 60%',
      triggerOrRule: '5 sesiones, inicio lunes 23 de noviembre de 2026.',
      normAndSource: 'Curso 1 · Lám. 9',
    },
  ],

  /* =======================================================================
   * ## 4. TABLAS COMPARATIVAS Y CONCEPTOS CONFUNDIBLES (7 tablas exactas)
   * ===================================================================== */
  comparisons: [
    {
      id: 'c1-cmp-01',
      courseId: 'c1',
      title: 'Tabla 1: Siniestralidad Directa vs. Cedida vs. Retenida',
      headers: ['Tipo', 'Qué mide', 'Cierre 2025', 'Dato 2026', 'Interpretación clave'],
      rows: [
        {
          criterion: 'Directa',
          values: [
            'Siniestros totales sobre primas directas antes de reaseguro',
            '39.4% (-3.7 pp)',
            '46.3%',
            'Referencia bruta del mercado local',
          ],
        },
        {
          criterion: 'Cedida',
          values: [
            'Siniestralidad de la porción transferida a reaseguradoras',
            '39.9% (-6.0 pp)',
            '51.0%',
            'Si supera a la Directa, el reaseguro absorbe mayor proporción de pérdidas',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Retenida',
          values: [
            'Siniestralidad neta que asume finalmente la aseguradora local',
            '39.3% (-2.9 pp)',
            '45.3%',
            'Resultado técnico neto protegido cuando Cedida > Directa',
          ],
        },
      ],
      sourceRef: 'Láminas 14 y 22 · Guía',
    },
    {
      id: 'c1-cmp-02',
      courseId: 'c1',
      title: 'Tabla 2: Las 4 Etapas Históricas del Seguro en el Perú',
      headers: ['Etapa', 'Mercado y Tarifas', 'Aseguradoras y Brókers', 'Rasgo decisivo'],
      rows: [
        {
          criterion: '1. Hasta 1970 (Reaseguro libre)',
          values: [
            'Reaseguro libre en el exterior (casas matrices o corredores internacionales). Tarifas acordadas vía gremio (hoy APESEG) y pooles',
            'Mayoría subsidiarias de grupos internacionales',
            'Reaseguro abierto, tarifas locales consensuadas',
          ],
        },
        {
          criterion: '2. 1970–1991 (Monopolio estatal)',
          values: [
            'Estatización del reaseguro: canal único, tarifa y condiciones iguales para todos ("cartel" bajo sanción)',
            'Sin estadística propia (miraban resultado neto, no bruto). Bróker con mínima maniobra',
            'El monopolio "garantizaba" el reaseguro; diferencial en liquidez y servicio',
          ],
          highlightDiff: true,
        },
        {
          criterion: '3. Desde 1991 (Liberalización)',
          values: [
            'D.S. N° 038-91 (marzo 1991) liberaliza seguro y reaseguro. Tarifas y clausulados diferenciados',
            'Reaseguro pasa a ser decisor ($5K vs. $5MM). Auge técnico del bróker',
            'Los riesgos "nobles" se abaratan; competencia real',
          ],
          highlightDiff: true,
        },
        {
          criterion: '4. Post COVID-19 (hasta 06 may. 2026)',
          values: [
            'Impacto de la pandemia y reconfiguración competitiva',
            'Fusiones, absorciones, cambios de nombre, inversiones, altas/bajas y ventas de cartera',
            'Consolidación de grupos aseguradores y brókers',
          ],
        },
      ],
      sourceRef: 'Láminas 32–38 · Guía',
    },
    {
      id: 'c1-cmp-03',
      courseId: 'c1',
      title: 'Tabla 3: Peligro vs. Riesgo y Riesgo Puro vs. Especulativo',
      headers: ['Concepto A', 'Concepto B', 'Criterio exacto de diferenciación según la fuente'],
      rows: [
        {
          criterion: 'Peligro',
          values: [
            'Riesgo',
            'El peligro se **identifica** y depende de la percepción (puede o no causar daño). El riesgo se **evalúa** (Bajo/Medio/Alto) calculando 3 variables: Exposición (Causa), Probabilidad (Frecuencia) y Consecuencia (Severidad).',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Riesgo Puro',
          values: [
            'Riesgo Especulativo',
            'El Riesgo Puro solo tiene impacto negativo (pérdida o no pérdida) y es el **único asegurable**. El Especulativo admite ganancia o pérdida y **nunca** es asegurable.',
          ],
          highlightDiff: true,
        },
      ],
      sourceRef: 'Láminas 41–44, 46',
    },
    {
      id: 'c1-cmp-04',
      courseId: 'c1',
      title: 'Tabla 4: Todo Riesgo (TR) vs. Riesgos Enumerados / Nombrados (RE)',
      headers: ['Modalidad', 'Qué cubre', 'Qué queda fuera', 'Ejemplos exactos de clase'],
      rows: [
        {
          criterion: 'Todo Riesgo (TR)',
          values: [
            'Todos los riesgos accidentales que afecten al objeto asegurado',
            'Únicamente lo **explícitamente excluido**',
            'Asistencia Médica (TR), Accidentes Personales (TR)',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Riesgos Enumerados / Nombrados (RE)',
          values: [
            'Únicamente los riesgos **explícitamente indicados** en la póliza',
            'Todo riesgo no listado expresamente',
            'Vida Ley (RE)',
          ],
          highlightDiff: true,
        },
      ],
      sourceRef: 'Láminas 49–50, 100',
    },
    {
      id: 'c1-cmp-05',
      courseId: 'c1',
      title: 'Tabla 5: Familias de Riesgos Generales y Ramos Confundibles',
      headers: ['Par / Grupo Confundible', 'Criterio exacto de diferenciación según la fuente'],
      rows: [
        {
          criterion: 'Robo y Asalto vs. Deshonestidad 3D',
          values: [
            '**Robo y Asalto** exige violencia o fuerza (no cubre hurto simple). **Deshonestidad 3D** cubre Deshonestidad (empleados), Desaparición y Destrucción.',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Cascos vs. Transporte',
          values: [
            '**Cascos** cubre la nave o vehículo (terrestre, marítimo, aéreo, fluvial, lacustre, multimodal). **Transporte** cubre la carga u operación (carga, personal, embarcaciones, remolques, chatas, dragas, competencia, recreo, motos acuáticas, tranqueras).',
          ],
        },
        {
          criterion: 'Lucro Cesante vs. OCT – ALOP',
          values: [
            '**Lucro Cesante** cubre utilidad bruta y gastos fijos por paralización de una operación existente tras daño material cubierto. **OCT – ALOP** (Ramo Técnico de Ingeniería) cubre la pérdida anticipada de beneficios por retraso en el inicio de obra/operación.',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Bróker (Marsh) vs. Ajustador (Charles Taylor)',
          values: [
            'El **Bróker** asesora y defiende técnicamente al asegurado. El **Ajustador** es auxiliar independiente que investiga el siniestro, valida cobertura y liquida la indemnización.',
          ],
        },
        {
          criterion: 'Corredores de Seguros vs. Corredores de Reaseguros',
          values: [
            'Seguros: **1,394** inscritos (**71% PN** = 1,001). Reaseguros: **15** inscritos (**0% PN** = 100% Personas Jurídicas).',
          ],
          highlightDiff: true,
        },
      ],
      sourceRef: 'Láminas 48, 60–70 · Guía',
    },
    {
      id: 'c1-cmp-06',
      courseId: 'c1',
      title: 'Tabla 6: Res. SBS N° 808-2019 vs. Res. SBS N° 809-2019',
      headers: ['Norma', 'Objeto y estructura', 'Infracciones evaluables citadas en láminas'],
      rows: [
        {
          criterion: 'Res. SBS N° 808-2019',
          values: [
            'Reglamento del **Registro** de intermediarios, auxiliares, reaseguradoras del exterior y seguros transfronterizos (24 arts., 13 disp.; 27.02.2019)',
            '**GRAVE (Num. 106):** Comunicar tardíamente o no comunicar actualizaciones que impliquen impedimento sobreviniente. **MUY GRAVE (Num. 4):** Presentar documentación falsa para lograr la inscripción.',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Res. SBS N° 809-2019',
          values: [
            'Reglamento de **Supervisión y Control** de corredores y auxiliares de seguros (24 arts., 10 disp.; 27.02.2019)',
            '**MUY GRAVE (Num. 3):** Inducir al contratante y/o asegurado a ocultar información o presentar declaración/información incorrecta para lograr cobertura.',
          ],
          highlightDiff: true,
        },
      ],
      sourceRef: 'Láminas 78–82',
    },
    {
      id: 'c1-cmp-07',
      courseId: 'c1',
      title: 'Tabla 7: Reservas Técnicas y Terminología Confundible',
      headers: ['Concepto A', 'Concepto B', 'Criterio exacto de diferenciación según la fuente'],
      rows: [
        {
          criterion: 'Reserva de Riesgo en Curso (RRC)',
          values: [
            'Reserva Matemática',
            '**RRC:** Prima no devengada de riesgos vigentes que se va liberando día a día (ej. 540 → 485). **Reserva Matemática:** Exclusiva de **Seguros de Vida**; acumula e invierte el exceso de la Prima Flat sobre la Prima de Riesgo natural en los primeros años (ej. 145 − 130 = 15 a los 35 años).',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Tomador vs. Asegurado vs. Beneficiario',
          values: [
            'Sujetos del contrato',
            '**Tomador:** Contrata el seguro y paga la prima. **Asegurado:** Persona expuesta al riesgo cubierto. **Beneficiario:** Quien tiene derecho a recibir la contraprestación convenida.',
          ],
        },
        {
          criterion: 'Condiciones Generales vs. Particulares vs. Especiales',
          values: [
            'Jerarquía/función en la póliza',
            '**Generales:** Principios básicos comunes a todo el ramo. **Particulares:** Aspectos del riesgo individualizado (partes, objeto, suma asegurada, prima, pago, vigencia). **Especiales:** Matizan/perfilan normas (deducibles, franquicias, suprimir o añadir exclusiones).',
          ],
        },
        {
          criterion: 'Deducible vs. Franquicia vs. Coaseguro',
          values: [
            'Participación del asegurado en el siniestro',
            '**Deducible:** Monto que el asegurado soporta con su patrimonio como propio asegurador. **Franquicia:** Monto o porcentaje cuyo importe **ha de superarse** para que se pague la reclamación. **Coaseguro:** Porcentaje del gasto médico cubierto que paga el asegurado (junto con el deducible).',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Límite Agregado (LAA) vs. Límite Único Combinado (LUC)',
          values: [
            'Tipos de límite de responsabilidad',
            '**LAA:** Máxima responsabilidad del asegurador por **varios siniestros** durante la vigencia anual. **LUC:** Un solo límite global para **lesiones corporales y daños a propiedad ajena** por evento/accidente.',
          ],
        },
        {
          criterion: 'Periodo de Carencia vs. Período de Latencia',
          values: [
            'Plazos en seguros de salud / EPS',
            '**Carencia:** Tiempo desde el inicio de vigencia antes de poder usar el servicio contratado. **Latencia (EPS):** Tiempo de acceso a servicios médicos estando **desempleado** (mín. 5 aportes en últimos 3 años; 2 meses por cada 5 meses de aporte; máx. 12 meses).',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Caducidad vs. Prescripción',
          values: [
            'Pérdida de derechos (LCS Cap. I)',
            '**Caducidad:** Pérdida del derecho por incumplir una carga contractual. **Prescripción:** Vencimiento del plazo legal para reclamar.',
          ],
        },
      ],
      sourceRef: 'Láminas 93–96, 98–102',
    },
  ],

  /* =======================================================================
   * ## 5. CASOS TRAMPA (10 casos literales)
   * ===================================================================== */
  trapCases: [
    {
      id: 'c1-trap-01',
      courseId: 'c1',
      number: 1,
      title: 'Siniestralidad cedida más alta que la directa',
      situation:
        'En 2026 la siniestralidad Directa subió a 46.3%, la Retenida a 45.3% y la Cedida saltó a 51.0%.',
      commonError:
        'Pensar que el reaseguro perjudicó a las aseguradoras locales porque el porcentaje cedido es el más alto.',
      correctAnswer:
        '**Protegió** el resultado local. Al ser la Cedida (51.0%) mayor que la Directa (46.3%), las reaseguradoras absorbieron una proporción mayor de siniestros, manteniendo la Retenida (45.3%) por debajo de la Directa.',
      sourceRef: 'Lámina 14 · Guía Tabla 1',
      tags: ['Cifras/UIT', 'Conceptos'],
    },
    {
      id: 'c1-trap-02',
      courseId: 'c1',
      number: 2,
      title: 'Tarifa rebajada en 1982 para una planta muy segura',
      situation:
        'En 1982 una planta industrial con excelentes medidas de prevención pide una tarifa rebajada a su aseguradora peruana.',
      commonError: 'Responder que sí procedía por buen riesgo ("riesgo noble").',
      correctAnswer:
        '**No procedía.** Entre 1970 y 1991 regía el monopolio estatal del reaseguro y el "cartel" de tarifa y condiciones únicas bajo sanción por incumplimiento. Recién desde **marzo de 1991 (D.S. N° 038-91)** se liberalizó el mercado y los riesgos "nobles" se abarataron.',
      sourceRef: 'Láminas 34–36',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c1-trap-03',
      courseId: 'c1',
      number: 3,
      title: 'Hurto interno de laptops vs. Robo y Asalto',
      situation:
        'Un trabajador sustrae 3 laptops de la oficina sin forzar cerraduras ni ejercer violencia.',
      commonError: 'Reclamar bajo la póliza de Robo y Asalto.',
      correctAnswer:
        '**NO paga Robo y Asalto** (que exige violencia o fuerza, no hurto simple). Corresponde analizar cobertura bajo **Deshonestidad 3D** (Deshonestidad de empleados, Desaparición y Destrucción).',
      sourceRef: 'Láminas 61–62 · Guía',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-trap-04',
      courseId: 'c1',
      number: 4,
      title: '¿Lo "natural" es asegurable? (Desgaste vs. Muerte natural)',
      situation:
        'Se pregunta si una máquina que falla por desgaste natural y la muerte natural de una persona son asegurables.',
      commonError: 'Responder "ninguno es asegurable" o "ambos son asegurables".',
      correctAnswer:
        'El **desgaste natural** por uso **NO** es asegurable (es cierto, no fortuito). La **muerte natural** en Seguro de Vida **SÍ** es asegurable porque su fecha exacta es incierta. Los eventos de la naturaleza (sismo, inundación) requieren líneas aliadas/cláusulas.',
      sourceRef: 'Lámina 46 · Guía',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-trap-05',
      courseId: 'c1',
      number: 5,
      title: 'Pared sana derribada por bomberos (Causa Adecuada)',
      situation:
        'Durante un incendio cubierto en Alicorp, los bomberos derriban una pared sana que el fuego nunca tocó para evitar la propagación.',
      commonError: 'Rechazar la pared alegando que no se quemó directamente.',
      correctAnswer:
        '**SÍ se cubre** en aplicación del principio de **Causa Adecuada** (Ley N° 29946): la causa directa y eficiente del daño sigue siendo el incendio cubierto.',
      sourceRef: 'Lámina 72 · Guía Tabla 4',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c1-trap-06',
      courseId: 'c1',
      number: 6,
      title: 'Gravedad de infracciones en Res. SBS 808-2019 y 809-2019',
      situation:
        'Corredor A omite informar a la SBS un impedimento sobreviniente; Postulante B presenta documentación falsa para inscribirse; Corredor C induce a su cliente a ocultar una preexistencia para lograr cobertura.',
      commonError:
        'Clasificar las tres conductas con la misma gravedad o confundir la 808 con la 809.',
      correctAnswer:
        'Corredor A = **Infracción GRAVE** (Res. SBS 808-2019, Num. 106); Postulante B = **Infracción MUY GRAVE** (Res. SBS 808-2019, Num. 4); Corredor C = **Infracción MUY GRAVE** (Res. SBS 809-2019, Num. 3).',
      sourceRef: 'Láminas 80 y 82',
      tags: ['Normativa'],
    },
    {
      id: 'c1-trap-07',
      courseId: 'c1',
      number: 7,
      title: 'Errata del PDF en Principio 6 de la LCS ("deuda" vs. "duda")',
      situation:
        'En examen aparece el Principio 6 de la Ley N° 29946 redactado como interpretación a favor del asegurado.',
      commonError:
        'Memorizar literalmente "en caso de deuda" por el error tipográfico de la lámina 72.',
      correctAnswer:
        'El principio legal correcto es interpretación a favor del asegurado **en caso de DUDA** (*in dubio pro asegurado*), aunque la lámina 72 imprima "deuda" por errata.',
      sourceRef: 'Lámina 72 · Fe de Erratas de la Guía',
      tags: ['Normativa'],
    },
    {
      id: 'c1-trap-08',
      courseId: 'c1',
      number: 8,
      title: 'Doble indemnización en Pluralidad de Seguros',
      situation:
        'Un asegurado contrata dos pólizas de incendio por el 100% del valor del mismo inmueble en dos compañías distintas y ocurre pérdida total.',
      commonError: 'Creer que cobra 200% porque pagó dos primas.',
      correctAnswer:
        '**No puede cobrar el 200%.** Lo impide el principio de **Indemnización** (el seguro nunca genera lucro) y la regulación de **Pluralidad de Seguros** del Título II, Capítulo II de la LCS N° 29946.',
      sourceRef: 'Láminas 72 y 74 · Guía',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c1-trap-09',
      courseId: 'c1',
      number: 9,
      title: 'Cálculo de Período de Latencia en EPS',
      situation:
        'Un trabajador cesa con 4 meses de aportaciones en los últimos 3 años; otro cesa con 35 meses de aportaciones en los últimos 3 años.',
      commonError: 'Dar latencia proporcional al primero o dar 14 meses al segundo.',
      correctAnswer:
        'El primero tiene **0 meses** (no cumple el mínimo de 5 aportaciones en los últimos 3 años). El segundo tiene **12 meses** (el cálculo `35/5 × 2 = 14` se topa en el máximo legal de **12 meses**).',
      sourceRef: 'Lámina 102',
      tags: ['Plazos', 'Cifras/UIT'],
    },
    {
      id: 'c1-trap-10',
      courseId: 'c1',
      number: 10,
      title: 'Corredores de Reaseguros como Personas Naturales',
      situation:
        'Se afirma que la mayoría de los corredores de reaseguros en Perú son personas naturales, al igual que los corredores de seguros.',
      commonError: 'Aplicar el 71% PN a ambos tipos de corredores.',
      correctAnswer:
        '**Falso.** Los corredores de seguros son **71% PN** (1,001 de 1,394), pero los **15 corredores de reaseguros son 0% PN** (100% Personas Jurídicas).',
      sourceRef: 'Láminas 20 y 22',
      tags: ['Cifras/UIT'],
    },
  ],

  /* =======================================================================
   * ## 6. BANCO DE FLASHCARDS (20 tarjetas literales)
   * ===================================================================== */
  flashcards: [
    {
      id: 'c1-fc-01',
      courseId: 'c1',
      number: 1,
      question:
        '¿Cuál es el Principio de Homogeneidad citado en clase (Fuente: Rímac Seguros)?',
      answer:
        '"Mientras más común sean los riesgos por su clase o naturaleza, mejor opción de administrarlos." Agrupar riesgos homogéneos permite aplicar la estadística y predecir mejor el comportamiento del conjunto.',
      sourceRef: 'Láminas 8 y 92',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-fc-02',
      courseId: 'c1',
      number: 2,
      question:
        'Según cifras SBS al cierre 2025, ¿qué porcentaje de Personas Naturales (PN) registran los Corredores de Seguros frente a los Corredores de Reaseguros?',
      answer:
        '**71% y 0%.** Hay 1,394 corredores de seguros (1,001 PN = 71%) y 15 corredores de reaseguros (0% PN, 100% PJ).',
      sourceRef: 'Lámina 22',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c1-fc-03',
      courseId: 'c1',
      number: 3,
      question:
        'Al 3er trimestre / setiembre 2026, ¿cuántas empresas de seguros autorizadas operan en el Perú y cómo se distribuyen por tipo?',
      answer:
        '18 empresas: **7 No Vida, 8 Mixtas y 3 Vida**. Además, las principales concentran el 85% del mercado y Vivir Seguros vende SOAT.',
      sourceRef: 'Lámina 21',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c1-fc-04',
      courseId: 'c1',
      number: 4,
      question:
        'En 2026 la siniestralidad Directa fue 46.3%, la Cedida 51.0% y la Retenida 45.3%. ¿El reaseguro alivió o empeoró el resultado retenido local?',
      answer:
        '**Alivió (protegió)** el resultado retenido local. Como la Cedida (51.0%) supera a la Directa (46.3%), el reaseguro absorbió proporcionalmente más siniestros, bajando la Retenida a 45.3%.',
      sourceRef: 'Lámina 14 · Guía',
      tags: ['Cifras/UIT', 'Conceptos'],
    },
    {
      id: 'c1-fc-05',
      courseId: 'c1',
      number: 5,
      question:
        '¿Cuál fue el volumen total de primas del mercado peruano al cierre 2025 y cuál fue la penetración sobre el PBI?',
      answer:
        '**S/ 24,980 millones** (17 aseguradoras activas) y **2.04% del PBI**. La penetración de Perú (2.04%) está por debajo del benchmarking LATAM (2.21% a 3.6%, con pico de 7.1%).',
      sourceRef: 'Láminas 22 y 24',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c1-fc-06',
      courseId: 'c1',
      number: 6,
      question:
        'En el caso Alicorp, ¿en qué se diferencia el rol de Marsh frente al de Charles Taylor?',
      answer:
        '**Marsh (bróker)** asesora y defiende técnicamente al asegurado; **Charles Taylor (ajustador)** es auxiliar independiente que investiga el siniestro, valida cobertura y liquida la indemnización.',
      sourceRef: 'Lámina 17 · Guía Módulo I',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-fc-07',
      courseId: 'c1',
      number: 7,
      question: '¿Qué norma y en qué fecha rompió el monopolio estatal del reaseguro en el Perú?',
      answer:
        '**D.S. N° 038-91**, en **marzo de 1991**. Liberalizó el seguro y reaseguro, puso fin al cartel de tarifa única (1970–1991) y abarató los riesgos "nobles".',
      sourceRef: 'Lámina 36',
      tags: ['Normativa'],
    },
    {
      id: 'c1-fc-08',
      courseId: 'c1',
      number: 8,
      question:
        '¿Qué compañía local fundada en 1865 sobrevivió al conflicto con Chile y en qué año se fundaron Internacional y Rímac?',
      answer:
        'Sobrevivió **Sudamericana de Seguros**; **Internacional** se fundó en **1895** y **Rímac** en **1896** (gobierno de Nicolás de Piérola; corrigiendo errata "1965" por 1865).',
      sourceRef: 'Lámina 32',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-fc-09',
      courseId: 'c1',
      number: 9,
      question:
        '¿Cuál es la diferencia técnica entre Peligro y Riesgo y cuáles son las 3 variables para evaluar el Riesgo?',
      answer:
        'El **Peligro se identifica** (percepción); el **Riesgo se evalúa** (Bajo/Medio/Alto) calculando: 1) **Exposición (Causa)**, 2) **Probabilidad (Frecuencia)** y 3) **Consecuencia (Severidad)**.',
      sourceRef: 'Láminas 41–42',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-fc-10',
      courseId: 'c1',
      number: 10,
      question:
        'Un gerente instala rociadores en su almacén y contrata una póliza con deducible de US$ 2,500. ¿Qué tres tratamientos del riesgo puro combina?',
      answer:
        '**Reducción** (rociadores), **Retención** (deducible) y **Transferencia** (comprar el seguro). Son 3 de las 4 alternativas; la cuarta es la Eliminación.',
      sourceRef: 'Lámina 44 · Guía',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-fc-11',
      courseId: 'c1',
      number: 11,
      question:
        '¿Qué combinación asigna correctamente Todo Riesgo (TR) vs. Riesgos Enumerados (RE) según los ejemplos de clase?',
      answer:
        '**Asistencia Médica = TR**, **Accidentes Personales = TR** y **Vida Ley = RE**.',
      sourceRef: 'Lámina 50',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-fc-12',
      courseId: 'c1',
      number: 12,
      question:
        'En el incendio de Alicorp (nave quemada, 15 días de paralización, operario herido y humo que daña el almacén vecino), ¿qué 4 ramos se activan?',
      answer:
        '**Incendio y Líneas Aliadas** (nave), **Lucro Cesante** (paralización), **SCTR** (operario herido) y **Responsabilidad Civil Extracontractual** (humo al vecino).',
      sourceRef: 'Láminas 52, 63–64, 69 · Guía',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-fc-13',
      courseId: 'c1',
      number: 13,
      question:
        'Una planta industrial nueva retrasa su inauguración porque se quemó una turbina cubierta durante el montaje. ¿Qué ramo técnico de ingeniería cubre la pérdida anticipada de beneficios?',
      answer: '**OCT – ALOP.** Pertenece a los Ramos Técnicos de Ingeniería.',
      sourceRef: 'Láminas 48 y 65 · Guía',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-fc-14',
      courseId: 'c1',
      number: 14,
      question:
        '¿A qué capítulos del Título II de la Ley N° 29946 pertenecen respectivamente la Pluralidad de Seguros y las Preexistencias?',
      answer:
        '**Cap. II (Seguro de Daños Patrimoniales)** para Pluralidad y **Cap. III (Seguro de Personas)** para Preexistencias.',
      sourceRef: 'Lámina 74',
      tags: ['Normativa'],
    },
    {
      id: 'c1-fc-15',
      courseId: 'c1',
      number: 15,
      question:
        '¿Qué norma se aplica de manera supletoria a los contratos de seguro cuando el contratante o asegurado tiene la condición de consumidor o usuario?',
      answer:
        '**Ley N° 29571** (Código de Protección y Defensa del Consumidor).',
      sourceRef: 'Lámina 77',
      tags: ['Normativa'],
    },
    {
      id: 'c1-fc-16',
      courseId: 'c1',
      number: 16,
      question:
        '¿Qué infracción tipifica el numeral 3 de la Res. SBS N° 809-2019 y cuál es su gravedad?',
      answer:
        '**Infracción MUY GRAVE:** Inducir al contratante y/o asegurado a ocultar información o presentar una declaración/información incorrecta para lograr la cobertura del seguro.',
      sourceRef: 'Láminas 80 y 82',
      tags: ['Normativa'],
    },
    {
      id: 'c1-fc-17',
      courseId: 'c1',
      number: 17,
      question:
        '¿Cuál es la fórmula del Cálculo de Probabilidades y cómo se demuestra la Ley de los Grandes Números en clase?',
      answer:
        '`Probabilidad = Cantidad de casos desfavorables / Cantidad de casos posibles`. Se demuestra con **24,000 lanzamientos de moneda**: `Fr = 12,012 / 24,000 = 50.05%`, convergiendo a la probabilidad teórica de 50%.',
      sourceRef: 'Láminas 90–91',
      tags: ['Cifras/UIT', 'Conceptos'],
    },
    {
      id: 'c1-fc-18',
      courseId: 'c1',
      number: 18,
      question:
        'En el ejemplo de Reserva Matemática en Seguros de Vida a los 35 años, ¿cuál es la Prima de Riesgo, la Prima Flat y el Exceso destinado a inversión?',
      answer:
        'Prima de Riesgo = **130**, Prima Flat = **145**, Exceso (Inversión) = **15**. El exceso de la prima nivelada sobre la prima natural en edades tempranas financia la Reserva Matemática.',
      sourceRef: 'Lámina 96',
      tags: ['Cifras/UIT', 'Conceptos'],
    },
    {
      id: 'c1-fc-19',
      courseId: 'c1',
      number: 19,
      question:
        'Según las definiciones del curso, ¿en qué se diferencia un Deducible de una Franquicia?',
      answer:
        'En el **Deducible**, el asegurado soporta con su patrimonio esa parte de los daños (es propio asegurador de esa porción). En la **Franquicia**, es una cantidad o porcentaje cuyo importe **ha de superarse** para que se pague la reclamación.',
      sourceRef: 'Lámina 101',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-fc-20',
      courseId: 'c1',
      number: 20,
      question:
        '¿Cuáles son los tres parámetros numéricos del Período de Latencia en EPS y cuál es la fórmula de la Prima Neta?',
      answer:
        'Latencia EPS: mínimo **5 aportaciones en los últimos 3 años**, **2 meses de latencia por cada 5 meses de aportación**, y tope máximo de **12 meses**. Prima Neta = **Valor declarado (suma asegurada o exposición) × Tasa de riesgo** (la Prima Total suma gastos administrativos e impuesto).',
      sourceRef: 'Lámina 102',
      tags: ['Plazos', 'Cifras/UIT'],
    },
  ],

  /* =======================================================================
   * BANCO DE 20 PREGUNTAS OPCIÓN MÚLTIPLE (A/B/C/D · 0 Sí/No · 0 V/F)
   * Distractores 100% construidos con cifras/normas/conceptos del compendio.
   * ===================================================================== */
  mcqQuestions: [
    {
      id: 'c1-q-01',
      courseId: 'c1',
      moduleId: 'c1-m1',
      stem: 'Según cifras SBS al cierre 2025, ¿qué porcentaje de Personas Naturales (PN) registran los Corredores de Seguros frente a los Corredores de Reaseguros?',
      options: [
        { key: 'A', text: '38% y 15%' },
        { key: 'B', text: '71% y 0%' },
        { key: 'C', text: '85% y 38%' },
        { key: 'D', text: '62% y 71%' },
      ],
      correctKey: 'B',
      explanation:
        'Al cierre dic. 2025 hay 1,394 corredores de seguros (1,001 PN = **71%**) y 15 corredores de reaseguros (**0% PN** = 100% Personas Jurídicas).',
      distractorNotes: {
        A: '38% corresponde a PN en Ajustadores/Peritos (18 de 48) y 15 es el número total de corredores de reaseguros.',
        B: 'Correcto: 71% PN en corredores de seguros y 0% PN en corredores de reaseguros.',
        C: '85% es la concentración de las aseguradoras líderes y 38% el % de PN en ajustadores.',
        D: '62% es el porcentaje de Personas Jurídicas entre ajustadores y peritos.',
      },
      sourceRef: 'Láminas 20–22',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c1-q-02',
      courseId: 'c1',
      moduleId: 'c1-m1',
      stem: 'Al 3er trimestre / setiembre 2026 (SBS), ¿cuántas empresas de seguros autorizadas operan en el Perú y cuál es su distribución exacta por tipo?',
      options: [
        { key: 'A', text: '17 empresas: 7 No Vida, 7 Mixtas y 3 Vida' },
        { key: 'B', text: '18 empresas: 7 No Vida, 8 Mixtas y 3 Vida' },
        { key: 'C', text: '18 empresas: 8 No Vida, 7 Mixtas y 3 Vida' },
        { key: 'D', text: '15 empresas: 6 No Vida, 6 Mixtas y 3 Vida' },
      ],
      correctKey: 'B',
      explanation:
        'La Lámina 21 reporta **18 empresas autorizadas** al 3er trimestre / set. 2026: **7 No Vida**, **8 Mixtas** y **3 Vida**.',
      distractorNotes: {
        A: '17 corresponde a las compañías activas al cierre 2025 (Lám. 22), no a set. 2026.',
        B: 'Correcto: 18 empresas (7 No Vida, 8 Mixtas y 3 Vida).',
        C: 'Invierte las cantidades de No Vida (7) y Mixtas (8).',
        D: '15 es el número de Corredores de Reaseguros inscritos al dic. 2025.',
      },
      sourceRef: 'Lámina 21',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c1-q-03',
      courseId: 'c1',
      moduleId: 'c1-m1',
      stem: 'En 2026 la siniestralidad Directa fue 46.3%, la Cedida 51.0% y la Retenida 45.3%. ¿Qué conclusión técnica corresponde según la regla del curso?',
      options: [
        { key: 'A', text: 'El reaseguro perjudicó la cuenta local porque superó el 50%' },
        { key: 'B', text: 'El reaseguro absorbió mayor proporción de pérdidas y protegió el resultado retenido local' },
        { key: 'C', text: 'La siniestralidad retenida siempre debe ser mayor que la directa para ser rentable' },
        { key: 'D', text: 'No hubo transferencia de riesgo porque la directa y la retenida son cercanas' },
      ],
      correctKey: 'B',
      explanation:
        'Cuando la siniestralidad Cedida (**51.0%**) supera a la Directa (**46.3%**), el reaseguro absorbió una proporción mayor de siniestros y **protegió** el resultado retenido (**45.3%**).',
      distractorNotes: {
        A: 'Confunde un porcentaje cedido alto con perjuicio local; en realidad significa que las reaseguradoras asumieron mayor carga siniestral.',
        B: 'Correcto: regla SI → ENTONCES de Lámina 14 y Guía.',
        C: 'Lo contrario: el reaseguro busca contener o reducir la retenida frente a la directa.',
        D: 'La diferencia entre Directa (46.3%) y Cedida (51.0%) demuestra transferencia efectiva de siniestros.',
      },
      sourceRef: 'Lámina 14 · Guía',
      tags: ['Cifras/UIT', 'Conceptos'],
    },
    {
      id: 'c1-q-04',
      courseId: 'c1',
      moduleId: 'c1-m1',
      stem: '¿Cuál fue el volumen total de primas del mercado asegurador peruano al cierre 2025 y cuál su penetración sobre el PBI?',
      options: [
        { key: 'A', text: 'S/ 24,980 millones y 2.04% del PBI' },
        { key: 'B', text: 'S/ 24,980 millones y 3.60% del PBI' },
        { key: 'C', text: 'S/ 6,835 millones y 2.21% del PBI' },
        { key: 'D', text: 'S/ 24,000 millones y 7.10% del PBI' },
      ],
      correctKey: 'A',
      explanation:
        'Al cierre 2025 el mercado registró **S/ 24,980 millones** (17 aseguradoras activas) y una penetración de **2.04% del PBI**.',
      distractorNotes: {
        A: 'Correcto: cifras exactas SBS de Láminas 22 y 24.',
        B: '3.6% pertenece al rango de benchmarking LATAM, no al Perú.',
        C: 'S/ 6,835 millones es la prima de la aseguradora líder (28.4%), y 2.21% es un dato del benchmarking LATAM.',
        D: '24,000 es la muestra de lanzamientos de moneda en Ley de los Grandes Números y 7.1% es el pico regional LATAM.',
      },
      sourceRef: 'Láminas 22 y 24',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c1-q-05',
      courseId: 'c1',
      moduleId: 'c1-m1',
      stem: 'Según la distribución por ramos (datos 2024, Lámina 23), ¿qué participación exacta corresponde a Seguros de Vida, Ramos Generales, Accidentes y Enfermedades y Seguros del SPP?',
      options: [
        { key: 'A', text: 'Vida 35%, Ramos Generales 40%, Acc. y Enf. 15%, SPP 10%' },
        { key: 'B', text: 'Vida 40%, Ramos Generales 35%, Acc. y Enf. 15%, SPP 10%' },
        { key: 'C', text: 'Vida 40%, Ramos Generales 35%, Acc. y Enf. 10%, SPP 15%' },
        { key: 'D', text: 'Vida 46.3%, Ramos Generales 39.4%, Acc. y Enf. 10%, SPP 4.3%' },
      ],
      correctKey: 'B',
      explanation:
        'En 2024 la distribución es: **Vida 40%** (líder), **Ramos Generales 35%**, **Accidentes y Enfermedades 15%** y **Seguros del SPP 10%**.',
      distractorNotes: {
        A: 'Invierte Vida (40%) y Ramos Generales (35%).',
        B: 'Correcto: cifras exactas de Lámina 23.',
        C: 'Invierte Accidentes y Enfermedades (15%) con Seguros del SPP (10%).',
        D: '46.3% y 39.4% son tasas de siniestralidad directa (2026 y 2025), no participación por ramos.',
      },
      sourceRef: 'Lámina 23',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c1-q-06',
      courseId: 'c1',
      moduleId: 'c1-m1',
      stem: '¿Qué norma y fecha exacta marcaron el inicio de la Etapa 3 (liberalización del seguro y reaseguro en el Perú), poniendo fin al monopolio estatal y cartel de tarifas?',
      options: [
        { key: 'A', text: 'Ley N° 29946, en noviembre de 2012' },
        { key: 'B', text: 'D.S. N° 038-91, en marzo de 1991' },
        { key: 'C', text: 'D.L. N° 688, en mayo de 1991' },
        { key: 'D', text: 'D.S. N° 024-2002-MTC, en julio de 1970' },
      ],
      correctKey: 'B',
      explanation:
        'En **marzo de 1991**, el **D.S. N° 038-91** liberalizó el seguro y el reaseguro, rompiendo el monopolio estatal (1970–1991) y abaratando los riesgos "nobles".',
      distractorNotes: {
        A: 'La Ley N° 29946 es la Ley del Contrato de Seguro (2012).',
        B: 'Correcto: D.S. N° 038-91 en marzo de 1991 (Lám. 36).',
        C: 'El D.L. N° 688 regula Vida Ley (Consolidación de Beneficios Sociales).',
        D: 'El D.S. N° 024-2002-MTC es el TUO del Reglamento del SOAT; 1970 fue el inicio del monopolio, no su fin.',
      },
      sourceRef: 'Lámina 36',
      tags: ['Normativa'],
    },
    {
      id: 'c1-q-07',
      courseId: 'c1',
      moduleId: 'c1-m1',
      stem: 'En la historia del seguro peruano previo a 1900, ¿qué aseguradora fundada en 1865 sobrevivió al conflicto con Chile y en qué años se fundaron Internacional y Rímac?',
      options: [
        { key: 'A', text: 'La Paternal; Internacional en 1865 y Rímac en 1867' },
        { key: 'B', text: 'Peruana de Seguros; Internacional en 1896 y Rímac en 1895' },
        { key: 'C', text: 'Sudamericana de Seguros; Internacional en 1895 y Rímac en 1896' },
        { key: 'D', text: 'La Providencia; Internacional en 1886 y Rímac en 1895' },
      ],
      correctKey: 'C',
      explanation:
        'En **1865** (errata en lámina: "1965") nacieron Sudamericana y Peruana de Seguros; solo **Sudamericana de Seguros** sobrevivió al conflicto con Chile. Luego **Internacional** se fundó en **1895** y **Rímac** en **1896**.',
      distractorNotes: {
        A: 'La Paternal se fundó en 1867 y no sobrevivió al conflicto con Chile.',
        B: 'Peruana de Seguros no sobrevivió, y además invierte los años de Internacional (1895) y Rímac (1896).',
        C: 'Correcto: datos verificados de Lámina 32 y Fe de Erratas #2.',
        D: 'La Providencia (1862) fue el primer banco del Perú; 1886 corresponde a la llegada del seguro a Ecuador.',
      },
      sourceRef: 'Láminas 31–32 · Fe de Erratas #2',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-q-08',
      courseId: 'c1',
      moduleId: 'c1-m1',
      stem: 'En el siniestro real del Caso Alicorp, ¿cuál es el par correcto de actor y función técnica?',
      options: [
        { key: 'A', text: 'Marsh (ajustador independiente) y Charles Taylor (bróker del asegurado)' },
        { key: 'B', text: 'Marsh (bróker que asesora y defiende al asegurado) y Charles Taylor (ajustador independiente que investiga y liquida)' },
        { key: 'C', text: 'Munich Re (aseguradora directa) y Rímac (reaseguradora exterior)' },
        { key: 'D', text: 'UIF (supervisa solvencia técnica) y SBS (recauda tributos del siniestro)' },
      ],
      correctKey: 'B',
      explanation:
        'En la cadena de actores (Lám. 17), **Marsh** es el bróker que asesora y defiende al asegurado y **Charles Taylor** es el ajustador independiente que investiga, valida cobertura y liquida el daño.',
      distractorNotes: {
        A: 'Invierte exactamente los roles de bróker y ajustador.',
        B: 'Correcto: cadena de valor de Lámina 17 y Guía Módulo I.',
        C: 'Invierte aseguradora directa (Rímac/La Positiva) con reaseguradora (Munich Re/Swiss Re).',
        D: 'SBS supervisa solvencia, SUNAT tributos y UIF prevención de lavado de activos.',
      },
      sourceRef: 'Lámina 17 · Guía',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-q-09',
      courseId: 'c1',
      moduleId: 'c1-m2',
      stem: 'Según el Módulo II, ¿cuáles son las 3 variables objetivas que permiten EVALUAR el Riesgo (Bajo, Medio o Alto)?',
      options: [
        { key: 'A', text: 'Peligro, Percepción y Posibilidad' },
        { key: 'B', text: 'Exposición (Causa), Probabilidad (Frecuencia) y Consecuencia (Severidad)' },
        { key: 'C', text: 'Eliminación, Reducción y Retención' },
        { key: 'D', text: 'Incertidumbre, Aleatoriedad y Fortuitidad' },
      ],
      correctKey: 'B',
      explanation:
        'Mientras el Peligro se identifica (percepción), el **Riesgo se evalúa** calculando: **Exposición (Causa)**, **Probabilidad (Frecuencia)** y **Consecuencia (Severidad)**.',
      distractorNotes: {
        A: 'Percepción corresponde a la identificación del peligro, no a las 3 variables del riesgo.',
        B: 'Correcto: fórmula conceptual de Lámina 42.',
        C: 'Son 3 de las 4 alternativas de tratamiento del Riesgo Puro (junto con Transferencia).',
        D: 'Son requisitos del riesgo asegurable (Lám. 46), no las 3 variables de evaluación.',
      },
      sourceRef: 'Láminas 41–42',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-q-10',
      courseId: 'c1',
      moduleId: 'c1-m2',
      stem: '¿Qué combinación asigna correctamente el tipo de póliza (Todo Riesgo vs. Riesgos Enumerados) visto explícitamente en clase?',
      options: [
        { key: 'A', text: 'Vida Ley = TR / Asistencia Médica = RE / Accidentes Personales = RE' },
        { key: 'B', text: 'Asistencia Médica = TR / Accidentes Personales = TR / Vida Ley = RE' },
        { key: 'C', text: 'Accidentes Personales = RE / Vida Ley = TR / Asistencia Médica = TR' },
        { key: 'D', text: 'Asistencia Médica = RE / Accidentes Personales = RE / Vida Ley = RE' },
      ],
      correctKey: 'B',
      explanation:
        'La Lámina 50 clasifica explícitamente a **Asistencia Médica (TR)** y **Accidentes Personales (TR)** como Todo Riesgo, y a **Vida Ley (RE)** como Riesgos Enumerados.',
      distractorNotes: {
        A: 'Invierte Vida Ley (RE) con Asistencia Médica y Accidentes Personales (TR).',
        B: 'Correcto: clasificación literal de Lámina 50.',
        C: 'Asigna erróneamente Accidentes Personales como RE y Vida Ley como TR.',
        D: 'Clasifica erróneamente los 3 ramos como RE.',
      },
      sourceRef: 'Lámina 50',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-q-11',
      courseId: 'c1',
      moduleId: 'c1-m2',
      stem: 'Un empleado sustrae 3 laptops sin forzar cerraduras ni usar violencia; simultáneamente una planta nueva retrasa su inauguración por daño cubierto en una turbina durante el montaje. ¿Qué ramos corresponden a cada evento?',
      options: [
        { key: 'A', text: 'Robo y Asalto / Lucro Cesante' },
        { key: 'B', text: 'Deshonestidad 3D / OCT – ALOP' },
        { key: 'C', text: 'Robo y Asalto / Todo Riesgo para Equipo de Contratistas (TREC)' },
        { key: 'D', text: 'Responsabilidad Civil Patronal / Rotura de Maquinaria' },
      ],
      correctKey: 'B',
      explanation:
        'El hurto interno sin violencia se analiza en **Deshonestidad 3D** (Robo y Asalto exige violencia o fuerza), y la pérdida anticipada de beneficios por retraso en inicio de obra/operación corresponde a **OCT – ALOP**.',
      distractorNotes: {
        A: 'Robo y Asalto no cubre hurto simple; Lucro Cesante cubre paralización de operación ya existente, no retraso de inauguración.',
        B: 'Correcto: Láminas 61–62, 63 y 65.',
        C: 'TREC cubre equipos de contratistas, no la pérdida anticipada de beneficios por retraso.',
        D: 'RC Patronal cubre responsabilidad frente a trabajadores y Rotura de Maquinaria cubre daño material de máquinas, no hurto ni retraso de beneficios.',
      },
      sourceRef: 'Láminas 61–65 · Guía',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-q-12',
      courseId: 'c1',
      moduleId: 'c1-m2',
      stem: 'Respecto al debate de clase sobre si lo "natural" es asegurable (Lámina 46), ¿cuál afirmación es 100% exacta?',
      options: [
        { key: 'A', text: 'Ni el desgaste natural ni la muerte natural son asegurables por ser eventos ciertos' },
        { key: 'B', text: 'El desgaste natural por uso no es asegurable, pero la muerte natural en Seguro de Vida sí lo es porque su fecha exacta es incierta' },
        { key: 'C', text: 'Tanto el desgaste natural como los eventos de la naturaleza se cubren automáticamente sin cláusulas aliadas' },
        { key: 'D', text: 'Solo el desgaste natural es asegurable si se clasifica como riesgo especulativo' },
      ],
      correctKey: 'B',
      explanation:
        'El **desgaste natural** no es asegurable (es cierto, no fortuito), los eventos de la naturaleza requieren líneas aliadas/cláusulas, y la **muerte natural** en Vida **sí** es asegurable porque su fecha exacta es incierta.',
      distractorNotes: {
        A: 'Omite que la muerte natural en Seguro de Vida sí es asegurable por incertidumbre en la fecha.',
        B: 'Correcto: regla exacta de Lámina 46 y Caso Trampa #4.',
        C: 'El desgaste natural nunca es asegurable y sismo/inundación requieren líneas aliadas o cláusulas.',
        D: 'El riesgo especulativo nunca es asegurable.',
      },
      sourceRef: 'Lámina 46 · Guía',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-q-13',
      courseId: 'c1',
      moduleId: 'c1-m3',
      stem: '¿A qué capítulos del Título II de la Ley N° 29946 pertenecen respectivamente la Pluralidad de Seguros y las Preexistencias?',
      options: [
        { key: 'A', text: 'Capítulo I (Disposiciones Generales) y Capítulo IV (Seguro Grupo)' },
        { key: 'B', text: 'Capítulo II (Seguro de Daños Patrimoniales) y Capítulo III (Seguro de Personas)' },
        { key: 'C', text: 'Título I (Disposiciones Generales) y Título III (Reaseguro)' },
        { key: 'D', text: 'Capítulo III (Seguro de Personas) y Capítulo II (Seguro de Daños Patrimoniales)' },
      ],
      correctKey: 'B',
      explanation:
        'En la anatomía de la LCS N° 29946 (Lám. 74), **Pluralidad** está en el **Título II, Cap. II (Daños Patrimoniales)** y **Preexistencias** en el **Título II, Cap. III (Seguro de Personas)**.',
      distractorNotes: {
        A: 'Cap. I contiene reticencia, prima, caducidad y prescripción; Cap. IV trata Seguro Grupo.',
        B: 'Correcto: estructura exacta de Lámina 74.',
        C: 'Título III regula el Contrato de Reaseguro.',
        D: 'Invierte ambos capítulos.',
      },
      sourceRef: 'Lámina 74',
      tags: ['Normativa'],
    },
    {
      id: 'c1-q-14',
      courseId: 'c1',
      moduleId: 'c1-m3',
      stem: '¿Cuál es la estructura cuantitativa de la Ley N° 29946 y sus fechas verificadas de publicación oficial en El Peruano y entrada en vigencia?',
      options: [
        { key: 'A', text: '24 artículos, 13 disposiciones; publicada 27.02.2019 y vigente 07.03.2019' },
        { key: 'B', text: '139 artículos, 3 Títulos, 13 Disposiciones Finales y Complementarias; publicada 27.11.2012 y vigente 26.05.2013' },
        { key: 'C', text: '139 artículos, 4 Títulos, 10 Disposiciones; publicada 06.11.2012 y vigente 27.11.2012' },
        { key: 'D', text: '24 artículos, 3 Títulos, 10 Disposiciones; publicada 27.11.2012 y vigente 26.05.2013' },
      ],
      correctKey: 'B',
      explanation:
        'La LCS N° 29946 tiene **139 artículos, 3 Títulos y 13 Disposiciones**; fue publicada oficialmente en El Peruano el **27.11.2012** y entró en vigencia el **26.05.2013** (Fe de Erratas #4 sobre 06.11.2012 en lámina).',
      distractorNotes: {
        A: '24 artículos, 13 disposiciones y fechas feb/mar 2019 corresponden a la Res. SBS N° 808-2019.',
        B: 'Correcto: Lámina 74 + Fe de Erratas #4.',
        C: 'Son 3 Títulos y 13 Disposiciones (no 4 y 10), y 06.11.2012 es el dato corregido por Fe de Erratas.',
        D: '24 artículos y 10 disposiciones corresponden a la Res. SBS N° 809-2019.',
      },
      sourceRef: 'Lámina 74 · Fe de Erratas #4',
      tags: ['Normativa'],
    },
    {
      id: 'c1-q-15',
      courseId: 'c1',
      moduleId: 'c1-m3',
      stem: '¿Qué norma regula las preexistencias al contratar un nuevo seguro de enfermedades/asistencia médica con la MISMA compañía del período inmediato anterior, y cuál se aplica de forma supletoria si el asegurado es consumidor?',
      options: [
        { key: 'A', text: 'Ley N° 29355 y Ley N° 27181' },
        { key: 'B', text: 'Ley N° 28770 y Ley N° 29571' },
        { key: 'C', text: 'Ley N° 29878 y Ley N° 28515' },
        { key: 'D', text: 'Ley N° 29549 y D.L. N° 688' },
      ],
      correctKey: 'B',
      explanation:
        'La **Ley N° 28770** regula preexistencias con la misma compañía del período inmediato anterior (Lám. 75), y la **Ley N° 29571** (Código de Protección y Defensa del Consumidor) se aplica supletoriamente (Lám. 77).',
      distractorNotes: {
        A: 'Ley 29355 crea el Registro Nacional de Seguros de Vida/AP; Ley 27181 es la Ley de Transporte (SOAT).',
        B: 'Correcto: Láminas 75 y 77.',
        C: 'Ley 29878 supervisa condiciones generales de seguros médicos y Ley 28515 promueve transparencia del SOAT.',
        D: 'Ley 29549 y D.L. 688 regulan Vida Ley (beneficios sociales laborales).',
      },
      sourceRef: 'Láminas 75 y 77',
      tags: ['Normativa'],
    },
    {
      id: 'c1-q-16',
      courseId: 'c1',
      moduleId: 'c1-m3',
      stem: 'Respecto a las Resoluciones SBS N° 808-2019 y 809-2019, ¿qué calificación de infracción corresponde exactamente a: (1) no comunicar un impedimento sobreviniente al Registro, (2) presentar documentación falsa para inscribirse y (3) inducir al asegurado a ocultar información para lograr cobertura?',
      options: [
        { key: 'A', text: '(1) Muy Grave 808 Num. 106; (2) Grave 808 Num. 4; (3) Grave 809 Num. 3' },
        { key: 'B', text: '(1) Grave 808 Num. 106; (2) Muy Grave 808 Num. 4; (3) Muy Grave 809 Num. 3' },
        { key: 'C', text: '(1) Grave 809 Num. 106; (2) Muy Grave 809 Num. 4; (3) Muy Grave 808 Num. 3' },
        { key: 'D', text: '(1) Muy Grave 808 Num. 4; (2) Grave 808 Num. 106; (3) Muy Grave 809 Num. 3' },
      ],
      correctKey: 'B',
      explanation:
        'En **Res. SBS 808-2019** (Registro): **GRAVE Num. 106** (impedimento sobreviniente) y **MUY GRAVE Num. 4** (documentación falsa). En **Res. SBS 809-2019** (Supervisión): **MUY GRAVE Num. 3** (inducir a ocultar información).',
      distractorNotes: {
        A: 'Intercambia la gravedad de los numerales 106 y 4, y rebaja el numeral 3 de la 809.',
        B: 'Correcto: Láminas 80 y 82 + Fe de Erratas #6.',
        C: 'Confunde la 808 (Registro) con la 809 (Supervisión y Control).',
        D: 'Invierte el supuesto del Num. 4 con el del Num. 106.',
      },
      sourceRef: 'Láminas 78–82',
      tags: ['Normativa'],
    },
    {
      id: 'c1-q-17',
      courseId: 'c1',
      moduleId: 'c1-m3',
      stem: 'En el ejemplo de Reserva de Riesgo en Curso (RRC) de 10 riesgos por 100 cada uno (total 1,000), al pasar del 02/12/2026 al 03/12/2026, ¿cómo cambian la RRC y la Liberación de Reserva?',
      options: [
        { key: 'A', text: 'RRC baja de 540 a 485 (-55) y Liberación sube de 460 a 515 (+55)' },
        { key: 'B', text: 'RRC sube de 460 a 515 (+55) y Liberación baja de 540 a 485 (-55)' },
        { key: 'C', text: 'RRC baja de 540 a 515 (-25) y Liberación sube de 460 a 485 (+25)' },
        { key: 'D', text: 'RRC permanece constante en 145 y la diferencia de 15 pasa a inversión' },
      ],
      correctKey: 'A',
      explanation:
        'Al 02/12/2026: RRC = **540** y Liberación = **460**. Al 03/12/2026: RRC = **485** (-55) y Liberación = **515** (+55), manteniéndose la suma en 1,000.',
      distractorNotes: {
        A: 'Correcto: evolución diaria exacta de Láminas 94–95.',
        B: 'Invierte RRC con Liberación; conforme pasan los días la reserva pendiente disminuye y la liberada aumenta.',
        C: 'Usa 515 y 485 en las columnas incorrectas y altera la variación real (-55 / +55).',
        D: '145 y 15 pertenecen al ejemplo de Reserva Matemática en Seguros de Vida (Lám. 96), no a RRC.',
      },
      sourceRef: 'Láminas 94–95',
      tags: ['Cifras/UIT', 'Conceptos'],
    },
    {
      id: 'c1-q-18',
      courseId: 'c1',
      moduleId: 'c1-m3',
      stem: 'En el modelo de Reserva Matemática de Seguros de Vida visto en clase (edades 20 a 65 años), a los 35 años de edad, ¿cuáles son los valores de Prima de Riesgo (Natural), Prima Flat y Exceso para inversión?',
      options: [
        { key: 'A', text: 'Prima de Riesgo 145, Prima Flat 130, Exceso 15' },
        { key: 'B', text: 'Prima de Riesgo 130, Prima Flat 145, Exceso 15' },
        { key: 'C', text: 'Prima de Riesgo 120, Prima Flat 145, Exceso 25' },
        { key: 'D', text: 'Prima de Riesgo 150, Prima Flat 145, Déficit 5' },
      ],
      correctKey: 'B',
      explanation:
        'A los 35 años la Prima de Riesgo (Natural) es **130**, la Prima Nivelada (Flat) constante es **145**, generando un **Exceso de 15** destinado a inversión (Reserva Matemática).',
      distractorNotes: {
        A: 'Invierte Prima de Riesgo (130) con Prima Flat (145).',
        B: 'Correcto: cálculo exacto destacado en Lámina 96.',
        C: '120 corresponde a la Prima de Riesgo a los 30 años, no a los 35.',
        D: '150 corresponde a la Prima de Riesgo a los 45 años, cuando ya supera a la Prima Flat.',
      },
      sourceRef: 'Lámina 96',
      tags: ['Cifras/UIT', 'Conceptos'],
    },
    {
      id: 'c1-q-19',
      courseId: 'c1',
      moduleId: 'c1-m4',
      stem: 'Según la terminología del Módulo IV (Láminas 99–101), ¿qué diferencia exactamente a la Franquicia del Deducible y a las Condiciones Especiales de las Particulares?',
      options: [
        { key: 'A', text: 'Franquicia es porcentaje médico y Deducible solo aplica a Vida; Condiciones Especiales fijan la suma asegurada' },
        { key: 'B', text: 'Franquicia es un monto/porcentaje que ha de superarse para pagar la reclamación y Deducible es la parte soportada por el asegurado; Condiciones Especiales matizan/perfilan normas (franquicias, deducibles, exclusiones)' },
        { key: 'C', text: 'Franquicia y Deducible son sinónimos exactos; Condiciones Especiales son los principios básicos comunes a todo el ramo' },
        { key: 'D', text: 'Franquicia se activa por infraseguro; Condiciones Especiales recogen únicamente el nombre y domicilio de las partes' },
      ],
      correctKey: 'B',
      explanation:
        'La **Franquicia** debe superarse para que se pague la reclamación; en el **Deducible** el asegurado soporta su parte del daño. Las **Condiciones Especiales** matizan/perfilan normas (deducibles, franquicias, suprimir o añadir exclusiones).',
      distractorNotes: {
        A: 'El porcentaje del gasto médico cubierto que paga el asegurado es el Coaseguro; la suma asegurada va en Condiciones Particulares.',
        B: 'Correcto: definiciones textuales de Láminas 99 y 101.',
        C: 'Los principios básicos comunes a todo el ramo son las Condiciones Generales.',
        D: 'Nombre y domicilio de las partes corresponden a Condiciones Particulares.',
      },
      sourceRef: 'Láminas 98–101',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-q-20',
      courseId: 'c1',
      moduleId: 'c1-m4',
      stem: 'Dos trabajadores afiliados a EPS cesan hoy: Ana tiene 4 meses aportados en los últimos 3 años y Luis tiene 35 meses aportados en los últimos 3 años. ¿Cuántos meses de Período de Latencia les corresponden respectivamente?',
      options: [
        { key: 'A', text: 'Ana: 1 mes | Luis: 14 meses' },
        { key: 'B', text: 'Ana: 0 meses | Luis: 12 meses' },
        { key: 'C', text: 'Ana: 2 meses | Luis: 12 meses' },
        { key: 'D', text: 'Ana: 0 meses | Luis: 14 meses' },
      ],
      correctKey: 'B',
      explanation:
        'Ana tiene **0 meses** (no cumple el mínimo de 5 aportaciones en los últimos 3 años). Luis calcula `35/5 × 2 = 14`, pero rige el tope máximo legal de **12 meses**.',
      distractorNotes: {
        A: 'No existe latencia proporcional por debajo de 5 aportes ni puede superarse el tope de 12 meses.',
        B: 'Correcto: Lámina 102 y Caso Trampa #9.',
        C: 'Con 4 aportaciones no se accede a los 2 meses iniciales (requiere 5).',
        D: 'Aplica bien el mínimo para Ana pero olvida el tope máximo de 12 meses para Luis.',
      },
      sourceRef: 'Lámina 102',
      tags: ['Plazos', 'Cifras/UIT'],
    },
    {
      id: 'c1-q-21',
      courseId: 'c1',
      moduleId: 'c1-m4',
      stem: 'Cuando ocurre un siniestro, la cantidad por la que el asegurado es su propio asegurador de sus riesgos, y en virtud de ello soportará con su patrimonio la parte de los daños que le corresponda (por lo general valor fijo), se denomina:',
      options: [
        { key: 'A', text: 'Deducible.' },
        { key: 'B', text: 'Coaseguro.' },
        { key: 'C', text: 'Franquicia.' },
        { key: 'D', text: 'Prima neta.' },
      ],
      correctKey: 'A',
      explanation:
        'En el **Deducible**, el asegurado es su propio asegurador por la parte inicial del daño (por lo general un valor fijo) que soporta con su patrimonio. En cambio, el **Coaseguro** es una parte proporcional (porcentaje) de participación y la **Franquicia** es un umbral que debe superarse para activar el pago.',
      distractorNotes: {
        A: 'Correcta: definición literal del examen ESSEG–APECOSE (P6 · Lám. 99).',
        B: 'El Coaseguro es una parte proporcional de los gastos del siniestro (P11).',
        C: 'La Franquicia es el importe que ha de superarse para pagar la reclamación (trampa clásica de P6).',
        D: 'La Prima neta es la contraprestación por la cobertura (valor declarado × tasa de riesgo).',
      },
      sourceRef: 'Estilo Examen ESSEG (Orbegozo) · Lám. 99',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-q-22',
      courseId: 'c1',
      moduleId: 'c1-m4',
      stem: 'Defina el concepto de INFRASEGURO:',
      options: [
        {
          key: 'A',
          text: 'Situación que se origina cuando el valor que el asegurado o contratante atribuye al objeto garantizado en una póliza es inferior al que realmente tiene.',
        },
        {
          key: 'B',
          text: 'Situación que se origina cuando el valor que el asegurador atribuye al objeto garantizado en una póliza es inferior al que realmente tiene.',
        },
        {
          key: 'C',
          text: 'Situación que se origina cuando el valor que el suscriptor atribuye al objeto garantizado en una póliza es inferior al que realmente tiene.',
        },
        { key: 'D', text: 'Ninguna de las anteriores.' },
      ],
      correctKey: 'A',
      explanation:
        'El infraseguro se produce cuando el **asegurado o contratante** atribuye al bien asegurado un valor inferior a su valor real.',
      distractorNotes: {
        A: 'Correcta: sujeto exacto ("asegurado o contratante") según examen ESSEG (P14).',
        B: 'Cambia el sujeto al asegurador; quien declara el valor del objeto es el asegurado o contratante.',
        C: 'Cambia el sujeto al suscriptor.',
        D: 'La alternativa A recoge exactamente la definición.',
      },
      sourceRef: 'Estilo Examen ESSEG (Orbegozo) · Módulo IV',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-q-23',
      courseId: 'c1',
      moduleId: 'c1-m2',
      stem: '¿Cuál de estos grupos de RAMOS TÉCNICOS pertenece íntegramente al grupo de Seguros de Personas (Riesgos Humanos)?',
      options: [
        { key: 'A', text: 'Asistencia Médica, Caución, Izaje y Accidentes Personales.' },
        { key: 'B', text: 'Lucro Cesante, Sepelio, Viaje y Equipo Electrónico.' },
        { key: 'C', text: 'Salud, SCTR, SOAT y FOLA.' },
        { key: 'D', text: 'Incendio, RC, Transportes y Casco Marítimo.' },
      ],
      correctKey: 'C',
      explanation:
        '**Salud, SCTR, SOAT y FOLA** corresponden íntegramente al grupo de **Seguros de Personas (Riesgos Humanos)** en la clasificación de ramos técnicos del curso.',
      distractorNotes: {
        A: 'Contiene ramos patrimoniales/fianzas intrusos: Caución e Izaje.',
        B: 'Contiene ramos patrimoniales intrusos: Lucro Cesante y Equipo Electrónico.',
        C: 'Correcta: los 4 ramos pertenecen a Seguros de Personas (examen ESSEG P2).',
        D: 'Todos pertenecen a Seguros Generales / Patrimoniales.',
      },
      sourceRef: 'Estilo Examen ESSEG (Orbegozo) · Módulo II',
      tags: ['Conceptos'],
    },
    {
      id: 'c1-q-24',
      courseId: 'c1',
      moduleId: 'c1-m3',
      stem: '¿Cuál es la normativa que regula el marco jurídico (registro, supervisión y control) de los Intermediarios y Auxiliares de Seguros?',
      options: [
        { key: 'A', text: 'La Res. SBS N° 808-2019 (Registro).' },
        { key: 'B', text: 'La Res. SBS N° 809-2019 (Supervisión y Control).' },
        { key: 'C', text: 'La Ley 29783 (Seguridad y Salud en el Trabajo).' },
        { key: 'D', text: 'A y B son correctas.' },
      ],
      correctKey: 'D',
      explanation:
        'El marco jurídico de Intermediarios y Auxiliares de Seguros se integra por **ambas** resoluciones emitidas el 27.02.2019 y publicadas el 07.03.2019: **Res. SBS N° 808-2019** (Registro) y **Res. SBS N° 809-2019** (Supervisión y Control).',
      distractorNotes: {
        A: 'Es correcta pero incompleta: solo cubre el Registro.',
        B: 'Es correcta pero incompleta: solo cubre la Supervisión y Control.',
        C: 'La Ley 29783 regula Seguridad y Salud en el Trabajo, no corredores/auxiliares SBS.',
        D: 'Correcta: patrón combinado clásico del examen ESSEG (P7 · Láms. 78–82).',
      },
      sourceRef: 'Estilo Examen ESSEG (Orbegozo) · Láms. 78–82',
      tags: ['Normativa'],
    },
    {
      id: 'c1-q-25',
      courseId: 'c1',
      moduleId: 'c1-m1',
      stem: 'Complete el enunciado: "Dentro del esquema de la industria del seguro, un ______________ es un profesional calificado que determina la indemnización de los riesgos contratados en las pólizas, actúa bajo contrato mercantil de servicios profesionales revisado por la SBS y elabora un informe de liquidación para las partes":',
      options: [
        { key: 'A', text: 'Bróker de Seguros.' },
        { key: 'B', text: 'Coasegurador.' },
        { key: 'C', text: 'Ajustador de Seguros.' },
        { key: 'D', text: 'Bróker de Reaseguros.' },
      ],
      correctKey: 'C',
      explanation:
        'El **Ajustador de Seguros** es el auxiliar independiente supervisado por la SBS que investiga el siniestro, determina la indemnización y emite el **informe de liquidación** para las partes.',
      distractorNotes: {
        A: 'El bróker asesora y representa al asegurado en la contratación y reclamo, no emite el informe de liquidación.',
        B: 'El coasegurador comparte el riesgo junto con otras aseguradoras.',
        C: 'Correcta: definición literal del examen ESSEG (P9 · Módulo I).',
        D: 'El bróker de reaseguros intermedia entre aseguradoras y reaseguradoras.',
      },
      sourceRef: 'Estilo Examen ESSEG (Orbegozo) · Módulo I',
      tags: ['Conceptos', 'Normativa'],
    },
  ],

  /* =======================================================================
   * CONTROL DE FE DE ERRATAS (6 erratas verificadas del PDF fuente)
   * ===================================================================== */
  errata: [
    {
      id: 'c1-err-01',
      courseId: 'c1',
      kind: 'fe-de-erratas',
      location: 'Láminas 28–29 (Edad Media / Edad Moderna)',
      sourceText: 'El PDF indica "1942".',
      correction: 'El año histórico correcto es **1492**.',
      sourceRef: 'Control Fe de Erratas #1 · Láms. 28–29',
    },
    {
      id: 'c1-err-02',
      courseId: 'c1',
      kind: 'fe-de-erratas',
      location: 'Lámina 32 (Fundación de Sudamericana y Peruana de Seguros)',
      sourceText: 'La nota al pie indica "1965".',
      correction: 'El año correcto es **1865**.',
      sourceRef: 'Control Fe de Erratas #2 · Lám. 32',
    },
    {
      id: 'c1-err-03',
      courseId: 'c1',
      kind: 'fe-de-erratas',
      location: 'Lámina 72 (Principio 6 de la Ley N° 29946)',
      sourceText: 'La lámina dice "en caso de deuda".',
      correction: 'El principio legal correcto es "en caso de **DUDA**" (*in dubio pro asegurado*).',
      sourceRef: 'Control Fe de Erratas #3 · Lám. 72',
    },
    {
      id: 'c1-err-04',
      courseId: 'c1',
      kind: 'fe-de-erratas',
      location: 'Lámina 74 (Fecha de la Ley N° 29946)',
      sourceText: 'La lámina cita 06.11.2012.',
      correction: 'La publicación oficial en El Peruano fue el **27.11.2012** (vigencia **26.05.2013**).',
      sourceRef: 'Control Fe de Erratas #4 · Lám. 74',
    },
    {
      id: 'c1-err-05',
      courseId: 'c1',
      kind: 'fe-de-erratas',
      location: 'Láminas 79 y 81 (Res. SBS 808-2019 y 809-2019)',
      sourceText: 'Las láminas indican "Publicado el 27.02.2019".',
      correction: 'Fueron emitidas el 27.02.2019 y publicadas en El Peruano el **07.03.2019** (Guía).',
      sourceRef: 'Control Fe de Erratas #5 · Láms. 79 y 81',
    },
    {
      id: 'c1-err-06',
      courseId: 'c1',
      kind: 'fe-de-erratas',
      location: 'Lámina 80 (Numeral 106, Res. SBS 808-2019)',
      sourceText: 'La lámina imprime "impedimento sobreviviente".',
      correction: 'El término correcto es "impedimento **sobreviniente**".',
      sourceRef: 'Control Fe de Erratas #6 · Lám. 80',
    },
  ],
};
