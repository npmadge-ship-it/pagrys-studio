import type { CourseData, MandatoryInsurance } from '../../types/study';
import { COURSE_REGISTRY } from './index';

const MANDATORY_INSURANCES: MandatoryInsurance[] = [
  /* ======================= GRUPO A: LABORALES (5) ======================= */
  {
    id: 'c4-seg-01',
    number: 1,
    code: '#01',
    name: 'SCTR Pensiones (Seguro Complementario de Trabajo de Riesgo – Pensiones)',
    group: 'A',
    groupLabel: 'Grupo A · Laborales',
    legalBasis:
      'Ley N° 26790, DS N° 009-97-SA, DS N° 003-98-SA, DS N° 043-2016-SA, DS N° 002-2017-SA y DS N° 008-2022-SA.',
    objectAndCoverage:
      'Pensiones por invalidez o muerte y gastos de sepelio por accidentes de trabajo o enfermedades profesionales.',
    obligatedParty:
      'Empleadores que realizan las actividades de riesgo obligadas. Desde el **3 de julio de 2022**, se incrementaron de **200 a 270** las actividades obligadas.',
    beneficiaries: 'El colaborador asegurado (invalidez) y sus beneficiarios/derechohabientes (muerte y sepelio).',
    insuredSum: 'Pensiones por invalidez o muerte y gastos de sepelio según ley.',
    units: ['Otro'],
    supervision:
      '2.° en primas 2025 (**US$ 251 millones**; siniestros **US$ 174 millones**). 6 aseguradoras privadas; líder **La Positiva Vida**. También se adquiere vía **ONP** (no entra en ingresos del sector).',
    sourceRef: 'Guía Pág. 1–2 · PPT Lám. 9, 19–20',
    missingInSource: ['SCTR Salud', 'montos/fórmulas de pensión', 'exclusiones', 'plazos', 'vigencia', 'sanciones'],
  },
  {
    id: 'c4-seg-02',
    number: 2,
    code: '#02',
    name: 'Vida Ley Trabajadores',
    group: 'A',
    groupLabel: 'Grupo A · Laborales',
    legalBasis:
      'Ley N° 4916, Ley N° 29549, DL N° 688-91, Ley N° 31149, DU N° 044-2019 (en paréntesis final de normas figura DU N° 009-2019) y DS N° 009-2020-TR.',
    objectAndCoverage:
      'Fallecimiento natural, fallecimiento por accidente e invalidez total o permanente por accidente. Obligatorio **desde el primer día de labores** (desde 12.02.2020; DS N° 009-2020-TR vigente el 11.02.2020). Progresividad: hasta 31.12.2020 solo accidente (salvo trabajadores con 4 años de servicios antes del 01.01.2021); desde 01.01.2021 cobertura total (incluye muerte natural).',
    obligatedParty: 'El empleador (para todo trabajador desde el primer día de labores).',
    beneficiaries: 'El trabajador asegurado (invalidez) y sus beneficiarios en caso de fallecimiento.',
    insuredSum:
      'Muerte natural: **16 sueldos**; Muerte accidental: **32 sueldos**; Invalidez total o permanente por accidente: **32 sueldos**.',
    units: ['Sueldos/Subvenciones'],
    supervision:
      '4.° en primas 2025 (**US$ 123 millones**; siniestros **US$ 51 millones**). 8 aseguradoras; líder **Mapfre**.',
    sourceRef: 'Guía Pág. 1–2 · PPT Lám. 9, 19–20',
    missingInSource: ['exclusiones', 'plazos de aviso/pago', 'sanciones'],
    sourceNote:
      'La Guía Pág. 2 cita DU N° 044-2019 en el texto y consigna "DU N° 009-2019" en el paréntesis final de normas; se conservan ambas referencias literales.',
  },
  {
    id: 'c4-seg-03',
    number: 3,
    code: '#03',
    name: 'Seguro del Sistema Privado de Pensiones (SPP / Seguro Previsional)',
    group: 'A',
    groupLabel: 'Grupo A · Laborales',
    legalBasis:
      'Ley N° 25897, Ley N° 29903, DS N° 054-097EF, DS N° 004-98-EF, Res. SBS N° 4985-2013 y Res. SBS N° 6271-2013.',
    objectAndCoverage:
      'Protege al afiliado y beneficiarios ante invalidez (enfermedad o accidente) o fallecimiento; garantiza fondos para **pensiones de invalidez y sobrevivencia** y cubre **gastos de sepelio**.',
    obligatedParty: 'Afiliados al Sistema Privado de Pensiones / sistema previsional.',
    beneficiaries: 'El afiliado y sus beneficiarios.',
    insuredSum:
      'Según remuneración máxima asegurable publicada en la web SBS (`sbs.gob.pe/app/spp/Remun_max_aseg/RemMaxAsg.asp`).',
    units: ['Otro'],
    supervision:
      'Se licita **cada 2 años**, **máximo 2 tramos por compañía**. 1.° en aportes 2025 (**US$ 838 millones** primas; **US$ 872 millones** siniestros — único donde siniestros superan primas); líder **Vivir Seguros**.',
    sourceRef: 'Guía Pág. 1–3 · PPT Lám. 9, 19–20',
    missingInSource: ['monto exacto de remuneración máxima', 'exclusiones', 'plazos', 'sanciones'],
    sourceNote: 'La Guía Pág. 2 imprime literalmente "DS N° 054-097EF" (errata tipográfica de origen).',
  },
  {
    id: 'c4-seg-04',
    number: 4,
    code: '#04',
    name: 'Seguro de accidentes personales para empresas y cooperativas de estiba y desestiba',
    group: 'A',
    groupLabel: 'Grupo A · Laborales',
    legalBasis:
      'DS N° 010-99-MTC, RD N° 379-99-MTC, RD N° 361-2003-MTC-13 y AD N° 009-2006-APN-DIR (incluye nota SNI sobre restitución de póliza vigente).',
    objectAndCoverage: 'Accidentes personales: muerte o invalidez permanente e incapacidad temporal.',
    obligatedParty: 'Empresas y cooperativas de estiba y desestiba.',
    beneficiaries: 'Colaboradores/trabajadores de estiba y desestiba.',
    insuredSum:
      '**7 puertos principales** (Callao, Paita, Chimbote, Salaverry, Pisco, Ilo y Matarani): Muerte/Inv. perm. **US$ 10,000**; Incap. temp. **US$ 10 diarios** (máx. **120 días**). **Demás puertos:** Muerte/Inv. perm. **US$ 5,000**; Incap. temp. **US$ 8 diarios** (máx. **120 días**).',
    units: ['USD'],
    sourceRef: 'Guía Pág. 3 · PPT Lám. 9',
    missingInSource: ['gastos médicos/sepelio', 'exclusiones', 'vigencia', 'sanciones'],
  },
  {
    id: 'c4-seg-05',
    number: 5,
    code: '#05',
    name: 'Seguro de formación laboral (FOLA)',
    group: 'A',
    groupLabel: 'Grupo A · Laborales',
    legalBasis: 'Ley N° 28518.',
    objectAndCoverage:
      '6 coberturas: (1) emergencias accidentales ambulatorias, (2) atenciones ambulatorias, (3) atenciones hospitalarias, (4) oncología (ambulatoria y hospitalaria), (5) sepelio (si el fallecimiento deriva de enfermedad o accidente cubierto) y (6) atenciones oftalmológicas.',
    obligatedParty: 'El empleador (obligado a contratar y asumir el pago).',
    beneficiaries: 'Practicantes preprofesionales y profesionales bajo modalidad formativa laboral.',
    insuredSum:
      'Enfermedades: hasta **14 subvenciones mensuales**; Accidentes: hasta **30 subvenciones mensuales**.',
    units: ['Sueldos/Subvenciones'],
    sourceRef: 'Guía Pág. 3 · PPT Lám. 9',
    missingInSource: ['exclusiones', 'plazos', 'vigencia', 'sanciones'],
  },

  /* ========= SUBGRUPO B.1: SERVICIO, COMERCIO O MANUFACTURA (12) ========= */
  {
    id: 'c4-seg-06',
    number: 6,
    code: '#06',
    name: 'Responsabilidad civil para el almacenamiento de hidrocarburos',
    group: 'B.1',
    groupLabel: 'B.1 · Servicio, comercio o manufactura',
    legalBasis: 'Ley N° 26221 y DS N° 052-93-EM.',
    objectAndCoverage: 'Responsabilidad civil frente a terceros.',
    obligatedParty: 'Quienes realizan almacenamiento de hidrocarburos.',
    beneficiaries: 'Terceros afectados.',
    insuredSum:
      '**Zonas rurales:** **2,000 UIT** (US$ 3.24 millones). **Áreas urbanas o suburbanas:** **5,000 UIT** (US$ 8.1 millones).',
    units: ['UIT', 'USD'],
    sourceRef: 'Guía Pág. 4 · PPT Lám. 10',
    missingInSource: ['exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-07',
    number: 7,
    code: '#07',
    name: 'Seguro para instalaciones portuarias de manipuleo de hidrocarburos líquidos',
    group: 'B.1',
    groupLabel: 'B.1 · Servicio, comercio o manufactura',
    legalBasis: 'DS N° 026-94.',
    objectAndCoverage: 'Pérdida de hidrocarburo líquido, siniestros generales, responsabilidad civil y daños o pérdidas.',
    obligatedParty: 'Propietarios y/u operadores de instalaciones portuarias de manipuleo de hidrocarburos líquidos.',
    beneficiaries: 'Asegurado y terceros afectados según cobertura.',
    insuredSum: 'No detallada en fuente base.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 4 · PPT Lám. 10',
    missingInSource: ['sumas aseguradas', 'exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-08',
    number: 8,
    code: '#08',
    name: 'Responsabilidad civil y daños al medio ambiente para comercializadores de combustibles líquidos y derivados',
    group: 'B.1',
    groupLabel: 'B.1 · Servicio, comercio o manufactura',
    legalBasis: 'DS N° 030-98-EM, DS N° 045-2001-EM, RD N° 134-2001-EM y RM N° 195-2010-MEM.',
    objectAndCoverage: 'Responsabilidad civil y daños al medio ambiente (según capacidad de almacenaje).',
    obligatedParty:
      'Comercializadores de combustibles líquidos y derivados (plantas de abastecimiento, terminales y plantas en aeropuertos).',
    beneficiaries: 'Terceros afectados y remediación ambiental.',
    insuredSum:
      '**Plantas de abastecimiento y terminales:** **1,500 UIT** (US$ 2.43 millones) a **10,000 UIT** (US$ 16.21 millones). **Plantas en aeropuertos:** **50 UIT** (US$ 81,025) a **250 UIT** (US$ 405,027).',
    units: ['UIT', 'USD'],
    sourceRef: 'Guía Pág. 4 · PPT Lám. 10',
    missingInSource: ['exclusiones', 'plazos', 'sanciones'],
    sourceNote:
      'Aeropuertos (250 UIT): la fuente consigna literalmente US$ 405,027; el cálculo exacto con 1 UIT = US$ 1,620.51 resulta US$ 405,128 (405,127.50).',
  },
  {
    id: 'c4-seg-09',
    number: 9,
    code: '#09',
    name: 'Responsabilidad civil para venta al público y consumidores directos de GNV',
    group: 'B.1',
    groupLabel: 'B.1 · Servicio, comercio o manufactura',
    legalBasis: 'Ley N° 26221 y DS N° 006-2005-EM.',
    objectAndCoverage: 'Responsabilidad civil en expendio y consumo directo de gas natural vehicular (GNV).',
    obligatedParty: 'Establecimientos de venta al público de GNV y consumidores directos de GNV.',
    beneficiaries: 'Terceros afectados.',
    insuredSum:
      '**Venta al público de GNV:** **25 UIT** (US$ 40,513) a **150 UIT** (US$ 243,076). **Consumidores directos de GNV:** **100 UIT** (US$ 162,501).',
    units: ['UIT', 'USD'],
    sourceRef: 'Guía Pág. 4 · PPT Lám. 10',
    missingInSource: ['exclusiones', 'plazos', 'sanciones'],
    sourceNote:
      'Consumidor directo (100 UIT): la fuente consigna literalmente US$ 162,501; el cálculo exacto 100 × 1,620.51 resulta US$ 162,051.',
  },
  {
    id: 'c4-seg-10',
    number: 10,
    code: '#10',
    name: 'Responsabilidad civil para talleres instaladores de gas natural vehicular (GNV)',
    group: 'B.1',
    groupLabel: 'B.1 · Servicio, comercio o manufactura',
    legalBasis: 'RD N° 3990-2005-MTC-15.',
    objectAndCoverage: 'Responsabilidad civil.',
    obligatedParty: 'Talleres instaladores de gas natural vehicular (GNV).',
    beneficiaries: 'Terceros afectados.',
    insuredSum: 'No detallada en fuente base.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 4 · PPT Lám. 10',
    missingInSource: ['sumas aseguradas', 'exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-11',
    number: 11,
    code: '#11',
    name: 'Responsabilidad civil para establecimientos de venta de GLP automotor en gasocentros',
    group: 'B.1',
    groupLabel: 'B.1 · Servicio, comercio o manufactura',
    legalBasis: 'DS N° 019-97-EM.',
    objectAndCoverage: 'Responsabilidad civil en gasocentros de GLP automotor.',
    obligatedParty: 'Establecimientos de venta de GLP para uso automotor en gasocentros.',
    beneficiaries: 'Terceros afectados.',
    insuredSum: '**300 UIT** (US$ 486,152).',
    units: ['UIT', 'USD'],
    sourceRef: 'Guía Pág. 4 · PPT Lám. 10',
    missingInSource: ['exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-12',
    number: 12,
    code: '#12',
    name: 'Responsabilidad civil para empresas comercializadoras de gas licuado de petróleo (GLP)',
    group: 'B.1',
    groupLabel: 'B.1 · Servicio, comercio o manufactura',
    legalBasis: 'DS N° 01-94-EM.',
    objectAndCoverage:
      'Responsabilidad civil (variable activadora: capacidad de almacenamiento y ubicación).',
    obligatedParty:
      'Empresas comercializadoras de GLP (plantas envasadoras, producción, abastecimiento, redes de distribución y locales de venta).',
    beneficiaries: 'Terceros afectados.',
    insuredSum:
      '**Plantas envasadoras, producción, abastecimiento y redes:** **300 UIT** (US$ 486,152) a **2,500 UIT** (US$ 4.05 millones). **Locales de venta:** **200 UIT** (US$ 324,101) a **500 UIT** (US$ 810,253).',
    units: ['UIT', 'USD'],
    sourceRef: 'Guía Pág. 4 · PPT Lám. 11',
    missingInSource: ['exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-13',
    number: 13,
    code: '#13',
    name: 'Responsabilidad civil para la gestión integral de residuos sólidos',
    group: 'B.1',
    groupLabel: 'B.1 · Servicio, comercio o manufactura',
    legalBasis: 'Ley N° 27314, DL N° 1278 y DS N° 014-2017-MINAM.',
    objectAndCoverage: 'Responsabilidad civil.',
    obligatedParty: 'Empresas/operadores de gestión integral de residuos sólidos.',
    beneficiaries: 'Terceros afectados.',
    insuredSum: 'No detallada en fuente base.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 5 · PPT Lám. 11',
    missingInSource: ['sumas aseguradas', 'exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-14',
    number: 14,
    code: '#14',
    name: 'Seguro para organizadores de espectáculos públicos no deportivos con gran concentración de personas',
    group: 'B.1',
    groupLabel: 'B.1 · Servicio, comercio o manufactura',
    legalBasis: 'Ley N° 27276.',
    objectAndCoverage:
      'Accidentes personales, muerte o invalidez temporal o permanente de los asistentes, gastos de curación y transporte de heridos.',
    obligatedParty: 'El organizador del espectáculo público no deportivo con gran concentración de personas.',
    beneficiaries: 'Los asistentes al espectáculo.',
    insuredSum: 'No detallada en fuente base.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 5 · PPT Lám. 11',
    missingInSource: ['sumas aseguradas', 'exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-15',
    number: 15,
    code: '#15',
    name: 'Seguro Obligatorio para Espectáculos Deportivos (SOED)',
    group: 'B.1',
    groupLabel: 'B.1 · Servicio, comercio o manufactura',
    legalBasis: 'Ley N° 30037 y DS N° 007-2016-IN.',
    objectAndCoverage: 'Gastos médicos, muerte, invalidez permanente o incapacidad temporal y gastos de sepelio.',
    obligatedParty: 'Organizador / espectáculo deportivo (según norma).',
    beneficiaries: 'Asistentes / afectados en espectáculos deportivos.',
    insuredSum:
      'Gastos médicos: **5 UIT** (US$ 8,103); Muerte, invalidez permanente o **incapacidad temporal**: **4 UIT** (US$ 6,482); Gastos de sepelio: **1 UIT** (US$ 1,621).',
    units: ['UIT', 'USD'],
    sourceRef: 'Guía Pág. 5 · PPT Lám. 11',
    missingInSource: ['obligados específicos', 'exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-16',
    number: 16,
    code: '#16',
    name: 'Responsabilidad civil profesional para corredores de seguros y corredores de reaseguros',
    group: 'B.1',
    groupLabel: 'B.1 · Servicio, comercio o manufactura',
    legalBasis:
      'Res. SBS N° 1058-99, Res. SBS N° 1797-2011, Res. SBS N° 808-2019, OM N° 43502-2019-SBS y Res. SBS N° 810-2019.',
    objectAndCoverage: 'Responsabilidad civil profesional.',
    obligatedParty: 'Corredores de seguros y corredores de reaseguros.',
    beneficiaries: 'Terceros / clientes perjudicados por negligencia, errores u omisiones.',
    insuredSum:
      '**Corredores de seguros:** **30%** de ingresos operativos anuales del periodo anterior, mín. **S/ 15,000** (US$ 4,420) y máx. **S/ 40 millones** (US$ 11.79 millones). **Corredores de reaseguros:** suma asegurada mínima de **US$ 5 millones**.',
    units: ['USD', 'Otro'],
    sourceRef: 'Guía Pág. 5 · PPT Lám. 11',
    missingInSource: ['exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-17',
    number: 17,
    code: '#17',
    name: 'Seguro de incendio para almacenes de depósito',
    group: 'B.1',
    groupLabel: 'B.1 · Servicio, comercio o manufactura',
    legalBasis: 'Res. SBS N° 040-2002 y Res. SBS N° 926-2007.',
    objectAndCoverage:
      'Obligatorio de **incendio** sobre bienes recibidos en depósito; además evaluar, según modalidad y naturaleza de bienes, **robo y/o asalto, deshonestidad** u otros riesgos razonables.',
    obligatedParty: 'Almacenes de depósito.',
    beneficiaries: 'Depositantes / titulares de bienes recibidos en depósito.',
    insuredSum: 'No detallada en fuente base.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 5 · PPT Lám. 11',
    missingInSource: ['sumas aseguradas', 'exclusiones', 'plazos', 'sanciones'],
  },

  /* ==================== SUBGRUPO B.2: TRANSPORTE (5) ==================== */
  {
    id: 'c4-seg-18',
    number: 18,
    code: '#18',
    name: 'Responsabilidad civil y daños materiales para distribución de gas natural por red de ductos',
    group: 'B.2',
    groupLabel: 'B.2 · Transporte',
    legalBasis: 'Ley N° 26221, DS N° 42-99-EM, DS N° 15-2002-EM y DS N° 040-2008-EM.',
    objectAndCoverage:
      'Daños materiales a bienes de la Concesión y responsabilidad civil frente a terceros (daños personales y patrimoniales).',
    obligatedParty: 'Concesionario de distribución de gas natural por red de ductos.',
    beneficiaries: 'Concesión / Estado y terceros afectados.',
    insuredSum:
      '**Daños materiales:** igual a la **pérdida máxima probable** según estudio de riesgo aprobado por la **DGH**. **RC terceros:** no menor al **50%** del monto calculado en dicho estudio.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 5 · PPT Lám. 12',
    missingInSource: ['exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-19',
    number: 19,
    code: '#19',
    name: 'Responsabilidad civil del transportador por carretera en viaje internacional',
    group: 'B.2',
    groupLabel: 'B.2 · Transporte',
    legalBasis: 'Decisión 290 del Acuerdo de Cartagena y Res. SBS N° 637-91.',
    objectAndCoverage: 'Responsabilidad civil por **daños a la carga** del transportista.',
    obligatedParty: 'Transportador por carretera en viaje internacional.',
    beneficiaries: 'Terceros / propietarios de la carga.',
    insuredSum: 'No detallada en fuente base.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 5 · PPT Lám. 12',
    missingInSource: ['sumas aseguradas', 'exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-20',
    number: 20,
    code: '#20',
    name: 'Seguro de la aviación civil',
    group: 'B.2',
    groupLabel: 'B.2 · Transporte',
    legalBasis: 'Ley N° 27261 y DS N° 050-2001-MTC (Art. 267°).',
    objectAndCoverage:
      'Accidentes personales (tripulación y pasajeros) y responsabilidad civil en exceso según peso máximo de despegue de la aeronave.',
    obligatedParty: 'Operador aéreo / aviación civil.',
    beneficiaries: 'Tripulación, pasajeros y terceros afectados.',
    insuredSum:
      '**Accidentes personales:** hasta **45,000 DEG**. **RC en exceso:** según peso máx. de despegue (ejemplo: aeronave > **30,001 kg** = mínimo **900,000 DEG**).',
    units: ['DEG'],
    supervision:
      '5.° en primas 2025 (**US$ 35 millones**; siniestros **US$ 32 millones**). 4 aseguradoras; líder **Rimac**.',
    sourceRef: 'Guía Pág. 1, 5–6 · PPT Lám. 12, 19–20',
    missingInSource: ['obligados específicos', 'exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-21',
    number: 21,
    code: '#21',
    name: 'Accidentes personales para transporte fluvial (carga, pasajeros, mixto y turístico)',
    group: 'B.2',
    groupLabel: 'B.2 · Transporte',
    legalBasis: 'DL N° 683, DS N° 005-2001-MTC, RD N° 101-2002-MTC y DS N° 014-2006-MTC.',
    objectAndCoverage:
      'Accidentes personales: muerte accidental o invalidez permanente, incapacidad temporal, gastos médicos/hospitalarios/quirúrgicos y sepelio.',
    obligatedParty: 'Embarcaciones de transporte fluvial (carga, pasajeros, mixto y turístico).',
    beneficiaries: 'Pasajeros y tripulantes.',
    insuredSum:
      'Muerte accidental o invalidez permanente: **US$ 5,000**; Incapacidad temporal: **US$ 10/día**; Gastos médicos, hospitalarios y quirúrgicos: **US$ 2,000**; Gastos de sepelio: **US$ 1,000**.',
    units: ['USD'],
    sourceRef: 'Guía Pág. 6 · PPT Lám. 12',
    missingInSource: ['límite de días de incapacidad temporal', 'exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-22',
    number: 22,
    code: '#22',
    name: 'Seguro para empresas de transportes acuáticos y conexos en tráfico de bahía y áreas portuarias',
    group: 'B.2',
    groupLabel: 'B.2 · Transporte',
    legalBasis: 'RM N° 259-2003-MTC.',
    objectAndCoverage:
      'Comprende 7 servicios literales: (1) Remolcaje, (2) Avituallamiento de Naves, (3) Transporte de Personas, (4) Abastecimiento de Combustible, (5) Practicaje prestado por Personas Jurídicas, (6) Dragado y (7) Recojo de Residuos.',
    obligatedParty: 'Empresas de los 7 servicios portuarios y de bahía indicados.',
    beneficiaries: 'No detallados en fuente base.',
    insuredSum: 'No detallada en fuente base.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 6 · PPT Lám. 12',
    missingInSource: ['coberturas específicas', 'sumas aseguradas', 'exclusiones', 'plazos', 'sanciones'],
  },

  /* =============== SUBGRUPO B.3: OTROS SECTORES ECONÓMICOS (5) =============== */
  {
    id: 'c4-seg-23',
    number: 23,
    code: '#23',
    name: 'Responsabilidad civil para artículos pirotécnicos detonantes y deflagrantes',
    group: 'B.3',
    groupLabel: 'B.3 · Otros sectores económicos',
    legalBasis: 'Ley N° 27718, RM N° 827-2003-IN-1701, DS N° 14-2002-IN, Ley N° 30299 y DS N° 010-2017-IN.',
    objectAndCoverage: 'Responsabilidad civil por daños personales y a la propiedad.',
    obligatedParty:
      'Personas naturales o empresas dedicadas a fabricación, importación, depósito, transporte, comercialización y uso de pirotécnicos detonantes y deflagrantes.',
    beneficiaries: 'Terceros afectados.',
    insuredSum: 'No detallada en fuente base.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 6 · PPT Lám. 13',
    missingInSource: ['sumas aseguradas', 'exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-24',
    number: 24,
    code: '#24',
    name: 'Seguro de caución en garantía de obtención y retención de notas de crédito negociables',
    group: 'B.3',
    groupLabel: 'B.3 · Otros sectores económicos',
    legalBasis: 'DS N° 126-94-EF y RM N° 122-99-EF-15.',
    objectAndCoverage: 'Garantiza la obtención y retención de notas de crédito negociables.',
    obligatedParty: 'Quien gestiona obtención y retención de notas de crédito negociables.',
    beneficiaries: 'Entidad garantizada según norma.',
    insuredSum: 'No detallada en fuente base.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 6 · PPT Lám. 13',
    missingInSource: ['obligados específicos', 'sumas aseguradas', 'exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-25',
    number: 25,
    code: '#25',
    name: 'Seguro de todo riesgo para contratistas de edificación de proyectos multifamiliares',
    group: 'B.3',
    groupLabel: 'B.3 · Otros sectores económicos',
    legalBasis: 'Ley N° 29090, DS N° 024-2008 y DS N° 003-2010.',
    objectAndCoverage: 'Seguro de todo riesgo (construcción / contratistas).',
    obligatedParty: 'Contratistas de edificación de proyectos multifamiliares.',
    beneficiaries: 'Propietarios / terceros según póliza.',
    insuredSum: 'No detallada en fuente base.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 6 · PPT Lám. 13',
    missingInSource: ['sumas aseguradas', 'exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-26',
    number: 26,
    code: '#26',
    name: 'Responsabilidad civil para empresas especializadas en redes de distribución de gas natural',
    group: 'B.3',
    groupLabel: 'B.3 · Otros sectores económicos',
    legalBasis: 'Res. OSINERG N° 230-2006-OS-CD.',
    objectAndCoverage: 'Responsabilidad civil.',
    obligatedParty:
      'Empresas especializadas en proyección, diseño, construcción y supervisión de redes de distribución de gas natural.',
    beneficiaries: 'Terceros afectados.',
    insuredSum: 'No detallada en fuente base.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 6 · PPT Lám. 13',
    missingInSource: ['sumas aseguradas', 'exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-27',
    number: 27,
    code: '#27',
    name: 'Seguro de crédito a la exportación para la mediana y pequeña empresa (Pymes exportadoras)',
    group: 'B.3',
    groupLabel: 'B.3 · Otros sectores económicos',
    legalBasis: 'Ley N° 28368, DU N° 050-2002 y DS N° 266-2016-EF.',
    objectAndCoverage:
      'Cubre a los **bancos** respecto de los créditos de **preembarque y postembarque** que otorgan a las **Pymes exportadoras**.',
    obligatedParty: 'Sector exportador Pyme / sistema financiero.',
    beneficiaries: 'Los **bancos** que otorgan el financiamiento.',
    insuredSum: 'Hasta el **50% del valor** de los créditos de preembarque y postembarque.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 6 · PPT Lám. 13',
    missingInSource: ['obligados específicos', 'exclusiones', 'plazos', 'sanciones'],
  },

  /* ======================== GRUPO C: VARIOS (2) ======================== */
  {
    id: 'c4-seg-28',
    number: 28,
    code: '#28',
    name: 'Seguro Obligatorio de Accidentes de Tránsito (SOAT)',
    group: 'C',
    groupLabel: 'Grupo C · Varios',
    legalBasis: 'Ley N° 27181 y DS N° 024-2002-MTC.',
    objectAndCoverage:
      'Accidentes de tránsito causados por vehículos terrestres motorizados (gastos médicos, muerte o invalidez permanente, incapacidad temporal o gastos de sepelio).',
    obligatedParty: 'Todo propietario/poseedor de un vehículo terrestre motorizado.',
    beneficiaries: 'Víctimas de accidentes de tránsito (ocupantes y terceros no ocupantes).',
    insuredSum:
      'Gastos médicos: **5 UIT** (S/ 27,500 / US$ 8,103); Muerte o invalidez permanente: **4 UIT** (S/ 22,000 / US$ 6,482); Incapacidad o gastos de sepelio: **1 UIT** (S/ 5,500 / US$ 1,621).',
    units: ['UIT', 'USD'],
    supervision:
      '3.° en primas 2025 (**US$ 163 millones**; siniestros **US$ 110 millones**). 8 aseguradoras; líder **La Positiva**. Incumplimiento APESEG dic-2025: **3 de 10 autos** y **7 de 10 motos** sin SOAT (>20 años; SOAT Digital ayudó).',
    sourceRef: 'Guía Pág. 1, 7 · PPT Lám. 14, 19–22',
    missingInSource: ['CAT/AFOCAT régimen', 'respuesta caso moto a la fuga', 'exclusiones', 'plazos', 'sanciones'],
  },
  {
    id: 'c4-seg-29',
    number: 29,
    code: '#29',
    name: 'Responsabilidad civil para propietarios de canes potencialmente peligrosos',
    group: 'C',
    groupLabel: 'Grupo C · Varios',
    legalBasis: 'Ley N° 27596 y DS N° 006-2002-SA.',
    objectAndCoverage:
      'Responsabilidad civil frente a terceros. La Guía destaca que representa un *"reto para el mercado asegurador"*.',
    obligatedParty: 'Propietarios de canes considerados potencialmente peligrosos.',
    beneficiaries: 'Terceros afectados.',
    insuredSum: 'No detallada en fuente base.',
    units: ['Otro'],
    sourceRef: 'Guía Pág. 7 · PPT Lám. 14',
    missingInSource: ['sumas aseguradas', 'exclusiones', 'plazos', 'sanciones'],
  },
];

export const COURSE_4_OBLIGATORIOS: CourseData = {
  id: 'c4',
  meta: COURSE_REGISTRY[3].meta,
  mandatoryInsurances: MANDATORY_INSURANCES,
  modules: [
    /* =====================================================================
     * MÓDULO 1 (BLOQUE 01): DEFINICIÓN, IMPORTANCIA Y PARÁMETROS BASE
     * =================================================================== */
    {
      id: 'c4-m1',
      courseId: 'c4',
      order: 1,
      code: 'Bloque 01',
      title: 'Qué son, por qué existen y parámetros monetarios 2026',
      sourceRef: 'Guía Pág. 1, 7–8 · PPT Lám. 1–6, 15–16, 22',
      summary:
        'Definición legal de seguro obligatorio (Res. SBS N° 4143-2019, art. 2 num. 31), los 3 pilares económicos/sociales, distribución del universo de 29 seguros obligatorios en 3 grupos y parámetros UIT 2026 / TC / IGV / DEG.',
      syllabusTopics: [
        '1. Objetivos de la clase y estructura en 3 bloques (PPT Lám. 2–3)',
        '2. Definición legal de seguro obligatorio (Res. SBS N° 4143-2019, art. 2, num. 31) (Guía Pág. 1; PPT Lám. 5)',
        '3. Importancia económica y social: los 3 pilares (Guía Pág. 1; PPT Lám. 6)',
        '4. Universo total (29 seguros) y parámetros monetarios 2026 (UIT, TC, IGV, DEG)',
      ],
      subsections: [
        {
          id: 'c4-m1-s1',
          code: '1.1',
          title: 'Definición Legal, 3 Pilares e Inventario General',
          sourceRef: 'Guía Pág. 1 · PPT Lám. 5–6, 8, 22',
          blocks: [
            {
              kind: 'callout',
              tone: 'info',
              title: 'Definición Legal — Res. SBS N° 4143-2019 (Art. 2°, Num. 31)',
              body: 'Los seguros obligatorios son *"aquellos cuya contratación y condiciones de cobertura son exigidas por norma legal expresa"*, conforme al Reglamento de Gestión de Conducta de Mercado y sus modificatorias.',
              sourceRef: 'Guía Pág. 1 · PPT Lám. 5',
            },
            {
              kind: 'bullets',
              ordered: true,
              title: 'Importancia para el mercado y la economía (3 pilares)',
              items: [
                { label: 'Aumentan la demanda de seguros', text: 'Impulsan el crecimiento y penetración del mercado asegurador peruano.' },
                { label: 'Alivian los gastos del Estado', text: 'Trasladan coberturas sociales y catastróficas hacia mecanismos técnicos asegurados.' },
                { label: 'Protegen a los asegurados', text: 'Fortalecen la protección financiera de la población y la estabilidad económica.' },
              ],
            },
            {
              kind: 'paragraph',
              text: 'En el Perú existen **29 seguros obligatorios** clasificados en **3 grandes grupos**: **Grupo A — Laborales (5)**, **Grupo B — Por sector económico (22: B.1 = 12, B.2 = 5, B.3 = 5)** y **Grupo C — Varios (2)**.',
              sourceRef: 'Guía Pág. 1–7 · PPT Lám. 8, 22',
            },
          ],
        },
        {
          id: 'c4-m1-s2',
          code: '1.2',
          title: 'Parámetros Monetarios 2026 y Unidad DEG',
          sourceRef: 'Guía Pág. 5, 7 · PPT Lám. 10, 11, 14',
          blocks: [
            {
              kind: 'bullets',
              items: [
                { label: 'UIT 2026', text: '**S/ 5,500** o **US$ 1,620.51**.' },
                { label: 'Tipo de cambio de referencia (08/04/2026)', text: '**3.394**.' },
                { label: 'IGV (o IVA)', text: 'Actualmente **18%**.' },
                {
                  label: 'DEG (Derechos Especiales de Giro)',
                  text: 'Unidad monetaria diaria basada en una **cesta de 5 monedas** (**dólar americano, euro, renminbi chino, yen japonés y libra esterlina**). Usada en transporte aéreo para indemnizaciones (ej. pérdida de maletas). El FMI efectuó una nueva asignación en **agosto de 2021**.',
                  sourceRef: 'Guía Pág. 5, 7',
                },
              ],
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
     * MÓDULO 2 (BLOQUE 02): LOS 29 SEGUROS OBLIGATORIOS EN EL PERÚ
     * =================================================================== */
    {
      id: 'c4-m2',
      courseId: 'c4',
      order: 2,
      code: 'Bloque 02',
      title: 'Clasificación y Explorador de los 29 Seguros Obligatorios',
      sourceRef: 'Guía Pág. 2–7 · PPT Lám. 7–14',
      summary:
        'Definición de los 3 grupos (A Laborales, B Sector Económico B.1/B.2/B.3 y C Varios) y explorador interactivo completo de las 29 fichas (#01 a #29) filtrables por grupo, unidad (UIT/USD/DEG/Sueldos) y norma.',
      syllabusTopics: [
        'Grupo A — Seguros Laborales (5 seguros: #01 SCTR Pensiones a #05 FOLA)',
        'Grupo B.1 — Servicio, comercio o manufactura (12 seguros: #06 a #17)',
        'Grupo B.2 — Transporte (5 seguros: #18 a #22)',
        'Grupo B.3 — Otros sectores económicos (5 seguros: #23 a #27)',
        'Grupo C — Seguros Varios (2 seguros: #28 SOAT y #29 Canes potencialmente peligrosos)',
      ],
      subsections: [
        {
          id: 'c4-m2-s1',
          code: '2.1',
          title: 'Definición de los 3 Grupos Normativos',
          sourceRef: 'Guía Pág. 2, 4, 7 · PPT Lám. 8',
          blocks: [
            {
              kind: 'bullets',
              items: [
                {
                  label: 'Grupo A — Seguros Laborales (5 seguros: #01–#05)',
                  text: 'El colaborador de una empresa es el asegurado; coberturas de muerte, invalidez, sepelio y gastos de curación por accidentes o enfermedades según cada ley.',
                },
                {
                  label: 'Grupo B — Seguros por Sector Económico (22 seguros: #06–#27)',
                  text: 'Requeridos por PN o PJ para realizar actividades públicas o privadas (con o sin fines de lucro), adicionales a los riesgos laborales. Cobertura predominante: **RC frente a terceros**, extendida según ley a daños ambientales, accidentes personales o riesgos específicos (incendio, robo, deshonestidad, construcción, crédito a la exportación, caución, fianzas o agrario).',
                },
                {
                  label: 'Grupo C — Seguros Varios (2 seguros: #28–#29)',
                  text: 'Obligatorios por contar con un vehículo terrestre motorizado (**SOAT**) o por tenencia de canes potencialmente peligrosos.',
                },
              ],
            },
          ],
        },
        {
          id: 'c4-m2-s2',
          code: '2.2',
          title: 'Explorador Interactivo de los 29 Seguros Obligatorios (#01–#29)',
          sourceRef: 'Guía Pág. 2–7 · PPT Lám. 9–14',
          blocks: [
            {
              kind: 'mandatory-explorer',
            },
            {
              kind: 'callout',
              tone: 'info',
              title: 'Caso de discusión en clase — Moto sin SOAT a la fuga (PPT Lám. 21)',
              body: '*"Una moto sin SOAT atropella a un peatón y se da a la fuga. ¿Quién cubre la atención del peatón?"* La lámina deja el caso abierto para discusión; la respuesta técnica sobre el Fondo de Compensación del SOAT (D.S. N° 024-2004-MTC / D.S. N° 017-2022-MTC citada en Curso 1 Lám. 76) y el régimen CAT/AFOCAT no se desarrollan en la fuente base del Curso 4.',
              sourceRef: 'PPT Lám. 21 · Guía Pág. 7',
            },
            {
              kind: 'calculator',
              calculatorId: 'broker-rc',
            },
          ],
        },
      ],
    },

    /* =====================================================================
     * MÓDULO 3 (BLOQUE 03): MERCADO EN CIFRAS (2024–2025) Y 25 SIGLAS
     * =================================================================== */
    {
      id: 'c4-m3',
      courseId: 'c4',
      order: 3,
      code: 'Bloque 03',
      title: 'El Mercado en Cifras (2024–2025), Cumplimiento y 25 Siglas',
      sourceRef: 'Guía Pág. 1, 7 · PPT Lám. 17–22',
      summary:
        'Top 5 de seguros obligatorios 2025 (US$ 1,411M = 19.9% del sector; US$ 1,239M siniestros), penetración MAPFRE Economics 2024 (19 países de América Latina), brecha de incumplimiento SOAT y glosario íntegro de 25 siglas.',
      syllabusTopics: [
        '3.1 Los 5 principales seguros obligatorios en el Perú (Cierre 2025 — SBS / Cultura de Seguros)',
        '3.2 Penetración del seguro en América Latina 2024 (MAPFRE Economics — 19 países)',
        '3.3 Brecha de cumplimiento del SOAT (3/10 autos y 7/10 motos)',
        '3.4 Glosario íntegro de 25 siglas de la fuente (Guía Pág. 7)',
      ],
      subsections: [
        {
          id: 'c4-m3-s1',
          code: '3.1',
          title: 'Los 5 Principales Seguros Obligatorios en el Perú (Cierre 2025)',
          sourceRef: 'Guía Pág. 1 · PPT Lám. 19–20, 22',
          blocks: [
            {
              kind: 'chart',
              id: 'c4-ch-top5-2025',
              title: 'Top 5 Seguros Obligatorios por Primas 2025 (Total: US$ 1,411M = 19.9% del sector)',
              subtitle: 'Siniestros totales Top 5: US$ 1,239 millones. Único con siniestros > primas: SPP (US$ 872M vs. US$ 838M)',
              unit: 'US$ millones',
              variant: 'bar-horizontal',
              items: [
                {
                  label: '1. Sistema Privado de Pensiones (Vivir Seguros)',
                  value: 838,
                  formattedValue: 'US$ 838M',
                  share: 'Sin.: US$ 872M',
                  highlight: true,
                },
                {
                  label: '2. SCTR Pensiones (La Positiva Vida · 6 cias.)',
                  value: 251,
                  formattedValue: 'US$ 251M',
                  share: 'Sin.: US$ 174M',
                },
                {
                  label: '3. SOAT (La Positiva · 8 cias.)',
                  value: 163,
                  formattedValue: 'US$ 163M',
                  share: 'Sin.: US$ 110M',
                },
                {
                  label: '4. Vida Ley Trabajadores (Mapfre · 8 cias.)',
                  value: 123,
                  formattedValue: 'US$ 123M',
                  share: 'Sin.: US$ 51M',
                },
                {
                  label: '5. Aviación Civil (Rimac · 4 cias.)',
                  value: 35,
                  formattedValue: 'US$ 35M',
                  share: 'Sin.: US$ 32M',
                },
              ],
              sourceRef: 'SBS / Cultura de Seguros 2025 · PPT Lám. 19–20',
              note: 'Nota aritmética literal: 838 + 251 + 163 + 123 + 35 = 1,410; la fuente reporta US$ 1,411M por redondeo de decimales. ONP (SCTR) no entra en ingresos del sector.',
            },
            {
              kind: 'callout',
              tone: 'exam-tip',
              title: 'Brecha de Cumplimiento SOAT (APESEG / El Comercio, dic. 2025)',
              body: '**3 de cada 10 autos** y **7 de cada 10 motos** circulan sin SOAT pese a haber transcurrido **más de 20 años** desde su creación. El **SOAT Digital** ayudó a recortar la brecha, pero persiste falta de control suficiente.',
              sourceRef: 'Guía Pág. 1 · PPT Lám. 21',
            },
          ],
        },
        {
          id: 'c4-m3-s2',
          code: '3.2',
          title: 'Penetración del Seguro en América Latina 2024 (MAPFRE Economics — 19 Países)',
          sourceRef: 'PPT Lám. 18 · Gráfica 2.2-d',
          blocks: [
            {
              kind: 'chart',
              id: 'c4-ch-mapfre-2024',
              title: 'Penetración (Primas / PIB %) Ajustada + Primas Ligadas a Seguridad Social (2024)',
              subtitle: 'Perú: 2,0% total (1,7% + 0,4%) frente al Promedio América Latina: 3,2% (2,7% + 0,5%)',
              unit: '% PIB',
              variant: 'stacked',
              legend: {
                primary: 'Penetración ajustada (%)',
                secondary: 'Adicional ligadas a seguridad social (%)',
              },
              items: [
                { label: 'Puerto Rico', value: 5.1, secondaryValue: 13.1, formattedValue: '18,2% (5,1 + 13,1)' },
                { label: 'Chile', value: 2.8, secondaryValue: 1.8, formattedValue: '4,6% (2,8 + 1,8)' },
                { label: 'Uruguay', value: 1.5, secondaryValue: 2.1, formattedValue: '3,6% (1,5 + 2,1)' },
                { label: 'Brasil', value: 3.3, formattedValue: '3,3%' },
                { label: 'Colombia', value: 2.2, secondaryValue: 1.1, formattedValue: '3,3% (2,2 + 1,1)' },
                { label: 'Promedio América Latina', value: 2.7, secondaryValue: 0.5, formattedValue: '3,2% (2,7 + 0,5)', highlight: true },
                { label: 'Argentina', value: 2.3, secondaryValue: 0.7, formattedValue: '3,0% (2,3 + 0,7)' },
                { label: 'México', value: 2.6, secondaryValue: 0.1, formattedValue: '2,7% (2,6 + 0,1)' },
                { label: 'El Salvador', value: 2.6, formattedValue: '2,6%' },
                { label: 'Costa Rica', value: 2.0, secondaryValue: 0.4, formattedValue: '2,4% (2,0 + 0,4)' },
                { label: 'Panamá', value: 2.2, formattedValue: '2,2%' },
                { label: 'Perú', value: 1.7, secondaryValue: 0.4, formattedValue: '2,0% (1,7 + 0,4)', highlight: true },
                { label: 'Honduras', value: 2.0, formattedValue: '2,0%' },
                { label: 'Ecuador', value: 1.8, formattedValue: '1,8%' },
                { label: 'Rep. Dominicana', value: 1.8, formattedValue: '1,8%' },
                { label: 'Bolivia', value: 1.6, formattedValue: '1,6%' },
                { label: 'Nicaragua', value: 1.5, formattedValue: '1,5%' },
                { label: 'Guatemala', value: 1.4, formattedValue: '1,4%' },
                { label: 'Paraguay', value: 1.2, formattedValue: '1,2%' },
                { label: 'Venezuela', value: 0.9, formattedValue: '0,9%' },
              ],
              sourceRef: 'MAPFRE Economics 2024 · PPT Lám. 18',
            },
          ],
        },
        {
          id: 'c4-m3-s3',
          code: '3.3',
          title: 'Glosario Íntegro de 25 Siglas de la Fuente',
          sourceRef: 'Guía Pág. 7',
          blocks: [
            {
              kind: 'glossary',
              id: 'c4-glo-siglas',
              title: '25 Siglas Oficiales de la Guía de Seguros Obligatorios',
              items: [
                { term: 'AD', definition: 'Acuerdo de Directorio' },
                { term: 'APN', definition: 'Autoridad Portuaria Nacional' },
                { term: 'CAT', definition: 'Certificado contra Accidentes de Tránsito' },
                {
                  term: 'DEG',
                  definition:
                    'Derechos Especiales de Giro (cesta de 5 monedas: dólar americano, euro, renminbi chino, yen japonés y libra esterlina)',
                },
                { term: 'DGH', definition: 'Dirección General de Hidrocarburos' },
                { term: 'DIR', definition: 'Directorio' },
                { term: 'DL', definition: 'Decreto Legislativo' },
                { term: 'DU', definition: 'Decreto de Urgencia' },
                { term: 'DS', definition: 'Decreto Supremo' },
                { term: 'EF', definition: 'Ministerio de Economía y Finanzas' },
                { term: 'EM', definition: 'Ministerio de Energía y Minas' },
                { term: 'IGV / IVA', definition: 'Impuesto General a las Ventas / Impuesto al Valor Agregado (18%)' },
                { term: 'IN', definition: 'Ministerio del Interior' },
                {
                  term: 'ITINCI',
                  definition:
                    'Ministerio de Industria, Turismo, Integración y Negociaciones Comerciales Internacionales',
                },
                { term: 'MTC', definition: 'Ministerio de Transportes y Comunicaciones' },
                { term: 'OM', definition: 'Oficio Múltiple SBS' },
                { term: 'ONP', definition: 'Oficina de Normalización Previsional' },
                {
                  term: 'OSINERG / OSINERGMIN',
                  definition: 'Organismo Supervisor de la Inversión en Energía y Minería',
                },
                { term: 'PRODUCE', definition: 'Ministerio de la Producción' },
                { term: 'RD', definition: 'Resolución Directoral (en fuente: Resolución Directorial)' },
                { term: 'RM', definition: 'Resolución Ministerial' },
                { term: 'RS', definition: 'Resolución Suprema' },
                { term: 'SA', definition: 'Ministerio de Salud' },
                { term: 'SBS', definition: 'Superintendencia de Banca y Seguros' },
                {
                  term: 'UIT',
                  definition:
                    'Unidad Impositiva Tributaria (2026: S/ 5,500 o US$ 1,620.51; TC al 08/04/2026: 3.394)',
                },
              ],
              sourceRef: 'Guía Pág. 7',
            },
          ],
        },
      ],
    },
  ],

  /* =======================================================================
   * ## 3. TABLA MAESTRA DE COBERTURAS, UIT, PLAZOS Y NORMAS (29 + 3 = 32)
   * ===================================================================== */
  masterFacts: [
    ...MANDATORY_INSURANCES.map((ins) => ({
      id: `c4-fact-${String(ins.number).padStart(2, '0')}`,
      courseId: 'c4' as const,
      category: 'cobertura' as const,
      dayType: (ins.units.includes('UIT') || ins.units.includes('USD') || ins.units.includes('DEG') || ins.units.includes('Sueldos/Subvenciones')
        ? 'cifra_uit'
        : 'otro') as 'cifra_uit' | 'otro',
      concept: `${ins.code} ${ins.name}`,
      value: ins.insuredSum,
      triggerOrRule: `${ins.groupLabel} · Obligado: ${ins.obligatedParty}`,
      normAndSource: `${ins.legalBasis} (${ins.sourceRef})`,
      priority: ([1, 2, 3, 4, 5, 15, 16, 20, 28].includes(ins.number) ? 'high' : undefined) as
        | 'high'
        | undefined,
      sourceNote: ins.sourceNote,
    })),
    {
      id: 'c4-fact-30',
      courseId: 'c4',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Parámetros UIT 2026, TC e IGV (Curso 4)',
      value: '1 UIT = S/ 5,500 / US$ 1,620.51 (TC 3.394) · IGV 18%',
      triggerOrRule: 'TC al 08/04/2026; DEG = cesta de 5 monedas (USD, EUR, CNY, JPY, GBP).',
      normAndSource: 'Guía Pág. 7 · PPT Lám. 10–14',
      priority: 'high',
    },
    {
      id: 'c4-fact-31',
      courseId: 'c4',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Top 5 Seguros Obligatorios 2025 (SBS)',
      value: 'US$ 1,411M primas (19.9% sector) · US$ 1,239M siniestros',
      triggerOrRule: '1° SPP (838M), 2° SCTR (251M), 3° SOAT (163M), 4° Vida Ley (123M), 5° Aviación (35M).',
      normAndSource: 'Guía Pág. 1 · PPT Lám. 19–20',
      priority: 'high',
    },
    {
      id: 'c4-fact-32',
      courseId: 'c4',
      category: 'cifra',
      dayType: 'cifra_uit',
      concept: 'Penetración MAPFRE 2024 (Perú vs. América Latina)',
      value: 'Perú 2,0% (1,7% + 0,4%) vs. LatAm 3,2% (2,7% + 0,5%)',
      triggerOrRule: 'Primas/PIB ajustado + primas ligadas a seguridad social (19 países).',
      normAndSource: 'MAPFRE Economics 2024 · PPT Lám. 18',
    },
  ],

  /* =======================================================================
   * ## 4. TABLAS COMPARATIVAS (5 tablas exactas + nota 4.6 integrada)
   * ===================================================================== */
  comparisons: [
    {
      id: 'c4-cmp-01',
      courseId: 'c4',
      title: '4.1 SOAT vs. SOED (Coberturas en UIT — trampa clásica de examen)',
      headers: ['Criterio', 'SOAT (#28 — Grupo C)', 'SOED (#15 — Grupo B.1)'],
      rows: [
        {
          criterion: 'Ámbito',
          values: ['Vehículos terrestres motorizados (accidentes de tránsito).', 'Espectáculos deportivos.'],
        },
        {
          criterion: 'Base legal',
          values: ['Ley N° 27181 y DS N° 024-2002-MTC.', 'Ley N° 30037 y DS N° 007-2016-IN.'],
        },
        {
          criterion: 'Gastos médicos',
          values: ['**5 UIT** (S/ 27,500 / US$ 8,103).', '**5 UIT** (US$ 8,103).'],
        },
        {
          criterion: 'Muerte / Invalidez permanente',
          values: ['**4 UIT** (S/ 22,000 / US$ 6,482).', '**4 UIT** (US$ 6,482).'],
        },
        {
          criterion: 'Incapacidad temporal',
          values: [
            '**1 UIT** (agrupada en fuente como "Incapacidad o gastos sepelio: 1 UIT").',
            '**4 UIT** (agrupada en fuente con "muerte, invalidez permanente o incapacidad temporal: 4 UIT").',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Gastos de sepelio',
          values: ['**1 UIT** (S/ 5,500 / US$ 1,621).', '**1 UIT** (US$ 1,621).'],
        },
      ],
      sourceRef: 'Guía Pág. 5, 7 · PPT Lám. 11, 14',
      badge: {
        kind: 'not-in-source',
        label: 'Fuente base no detalla',
        detail: 'SOAT vs. CAT/AFOCAT (CAT solo aparece en glosario de siglas; AFOCAT no consta en Curso 4).',
      },
    },
    {
      id: 'c4-cmp-02',
      courseId: 'c4',
      title: '4.2 SCTR Pensiones vs. Vida Ley Trabajadores vs. Seguro del SPP (Grupo A)',
      headers: ['Criterio', 'SCTR Pensiones (#01)', 'Vida Ley Trabajadores (#02)', 'Seguro del SPP (#03)'],
      rows: [
        {
          criterion: 'Cobertura principal',
          values: [
            'Pensiones invalidez/muerte + sepelio por **accidentes de trabajo o enfermedades profesionales**.',
            'Capital en sueldos: muerte natural (**16**), muerte accidental (**32**) e invalidez total/permanente por accidente (**32**).',
            'Pensiones de invalidez (enfermedad o accidente) y sobrevivencia + gastos de sepelio del afiliado.',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Alcance / Obligados',
          values: [
            'Empleadores en **270 actividades** de riesgo (desde 03.07.2022; antes 200).',
            'Todo trabajador **desde el 1.° día** (obligatorio desde 12.02.2020; cobertura total desde 01.01.2021).',
            'Afiliados SPP (licitación **cada 2 años**, **máx. 2 tramos/compañía**).',
          ],
        },
        {
          criterion: 'Primas 2025 / Líder',
          values: [
            '**US$ 251M** (2.°) / La Positiva Vida (6 cias.; también ONP fuera de cifra).',
            '**US$ 123M** (4.°) / Mapfre (8 cias.).',
            '**US$ 838M** (1.°) / Vivir Seguros.',
          ],
        },
        {
          criterion: 'Siniestros 2025',
          values: ['US$ 174M.', 'US$ 51M.', '**US$ 872M** (superan a las primas 2025).'],
          highlightDiff: true,
        },
      ],
      sourceRef: 'Guía Pág. 1–3 · PPT Lám. 9, 19–20',
      badge: {
        kind: 'not-in-source',
        label: 'Fuente base no detalla',
        detail: 'SCTR Salud vs. SCTR Pensión (el Curso 4 desarrolla exclusivamente SCTR Pensiones).',
      },
    },
    {
      id: 'c4-cmp-03',
      courseId: 'c4',
      title: '4.3 Estiba y Desestiba (#04) vs. Transporte Fluvial (#21) vs. FOLA (#05)',
      headers: ['Criterio', 'Estiba y Desestiba (#04 — A)', 'Transporte Fluvial (#21 — B.2)', 'FOLA (#05 — A)'],
      rows: [
        {
          criterion: 'Asegurados',
          values: [
            'Trabajadores de empresas y cooperativas de estiba y desestiba.',
            'Pasajeros y tripulantes de embarcaciones fluviales (carga, pasajeros, mixto y turístico).',
            'Practicantes preprofesionales y profesionales.',
          ],
        },
        {
          criterion: 'Muerte / Inv. Perm.',
          values: [
            '**US$ 10,000** (7 puertos principales) / **US$ 5,000** (demás puertos).',
            '**US$ 5,000** (muerte accidental o invalidez permanente).',
            'Topes en subvenciones (**14** enf. / **30** acc.).',
          ],
          highlightDiff: true,
        },
        {
          criterion: 'Incapacidad temporal',
          values: [
            '**US$ 10/día** (7 puertos) o **US$ 8/día** (demás), máx. **120 días**.',
            '**US$ 10/día** (límite de días no detallado en fuente).',
            'No detallado como subsidio diario.',
          ],
        },
        {
          criterion: 'Gastos médicos / Sepelio',
          values: [
            'No detallado en fuente.',
            'Médicos/hosp./quirúrg.: **US$ 2,000**; Sepelio: **US$ 1,000**.',
            '6 coberturas (incluye oncología, oftalmología y sepelio).',
          ],
        },
      ],
      sourceRef: 'Guía Pág. 3, 6 · PPT Lám. 9, 12',
    },
    {
      id: 'c4-cmp-04',
      courseId: 'c4',
      title: '4.4 Corredores de Seguros vs. Corredores de Reaseguros (#16 — RC Profesional)',
      headers: ['Criterio', 'Corredores de Seguros', 'Corredores de Reaseguros'],
      rows: [
        {
          criterion: 'Cálculo de suma asegurada',
          values: ['**30%** de los ingresos operativos anuales del periodo anterior al cálculo.', 'Monto mínimo fijo.'],
          highlightDiff: true,
        },
        {
          criterion: 'Mínimo / Máximo',
          values: [
            'Mínimo **S/ 15,000** (US$ 4,420) / Máximo **S/ 40 millones** (US$ 11.79 millones).',
            'Mínimo **US$ 5 millones** (máximo no detallado en fuente).',
          ],
          highlightDiff: true,
        },
      ],
      sourceRef: 'Guía Pág. 5 · PPT Lám. 11',
    },
    {
      id: 'c4-cmp-05',
      courseId: 'c4',
      title: '4.5 Seguros de Hidrocarburos y Gas (Grupo B.1 y B.2 — Normas y Sumas en UIT)',
      headers: ['Seguro', 'Norma', 'Variable / Ámbito', 'Suma Asegurada'],
      rows: [
        {
          criterion: 'Almacenamiento de hidrocarburos (#06)',
          values: ['Ley 26221; DS 052-93-EM', 'Zona rural vs. urbana/suburbana', '**2,000 UIT** (rural) / **5,000 UIT** (urbana/suburbana)'],
        },
        {
          criterion: 'Comercializadores combustibles líquidos (#08)',
          values: ['DS 030-98-EM y otras', 'Plantas/terminales vs. aeropuertos', '**1,500–10,000 UIT** (plantas) / **50–250 UIT** (aeropuertos)'],
        },
        {
          criterion: 'Venta y consumidores directos GNV (#09)',
          values: ['Ley 26221; DS 006-2005-EM', 'Venta al público vs. consumidor directo', '**25–150 UIT** (venta) / **100 UIT** (consumidor directo)'],
        },
        {
          criterion: 'GLP automotor en gasocentros (#11)',
          values: ['DS 019-97-EM', 'Gasocentro GLP automotor', '**300 UIT** fija'],
        },
        {
          criterion: 'Comercializadoras de GLP (#12)',
          values: ['DS 01-94-EM', 'Plantas/redes vs. locales de venta', '**300–2,500 UIT** (plantas/redes) / **200–500 UIT** (locales)'],
        },
        {
          criterion: 'Distribución gas natural red ductos (#18)',
          values: ['Ley 26221; DS 42-99-EM y otras', 'Estudio de riesgo aprobado por DGH', 'Bienes Concesión = **100% PML**; RC ≥ **50%** del estudio'],
          highlightDiff: true,
        },
      ],
      sourceRef: 'Guía Pág. 4–5 · PPT Lám. 10–12',
    },
  ],

  /* =======================================================================
   * ## 5. CASOS TRAMPA (10 casos literales)
   * ===================================================================== */
  trapCases: [
    {
      id: 'c4-trap-01',
      courseId: 'c4',
      number: 1,
      title: 'Actividades obligadas a SCTR Pensiones: 200 vs. 270',
      situation:
        'En el examen preguntan cuántas actividades están obligadas a contratar el SCTR Pensiones y desde cuándo rige el incremento.',
      commonError: 'Responder "200 actividades" (cifra anterior) o confundirla con los 29 seguros obligatorios.',
      correctAnswer:
        'Son **270 actividades** obligadas desde el **3 de julio de 2022** (se incrementó de 200 a 270).',
      sourceRef: 'Guía Pág. 2 · PPT Lám. 9',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c4-trap-02',
      courseId: 'c4',
      number: 2,
      title: 'Ventas de SCTR Pensiones por la ONP vs. primas del sector (US$ 251M)',
      situation:
        'Se consulta si las ventas de SCTR Pensiones realizadas por la ONP se suman a los US$ 251 millones de primas del sector asegurador en 2025.',
      commonError:
        'Asumir que todo el SCTR vendido en el país (privado + ONP) está incluido en los US$ 251 millones.',
      correctAnswer:
        '**No.** Es posible adquirir SCTR Pensiones mediante el Estado a través de la **ONP**, pero **sus ventas no se incluyen en los ingresos del sector**.',
      sourceRef: 'Guía Pág. 1',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-trap-03',
      courseId: 'c4',
      number: 3,
      title: 'Vida Ley 2020 vs. 2021: cobertura progresiva de muerte natural',
      situation:
        'Un trabajador con 6 meses de antigüedad fallece por muerte natural en el año 2020 (antes del 01.01.2021) vs. en el año 2021. ¿Tenía cobertura de muerte natural en Vida Ley?',
      commonError:
        'Creer que desde el 12.02.2020 ya existía cobertura por muerte natural para todos los trabajadores sin excepción.',
      correctAnswer:
        'Hasta el **31.12.2020**, la cobertura progresiva solo cubría fallecimiento o invalidez total y permanente por **accidente** (salvo para trabajadores que cumplieran **4 años de servicios** antes del 01.01.2021). Recién a partir del **01.01.2021** la cobertura es total e incluye **muerte natural (16 sueldos)** para todos.',
      sourceRef: 'Guía Pág. 2',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c4-trap-04',
      courseId: 'c4',
      number: 4,
      title: 'Incapacidad temporal en SOED (#15) vs. SOAT (#28)',
      situation:
        'Preguntan por el tope de cobertura de incapacidad temporal en el SOED (#15) frente al SOAT (#28).',
      commonError:
        'Pensar que ambos seguros tienen exactamente los mismos topes en todas las coberturas (1 UIT para incapacidad temporal).',
      correctAnswer:
        'Según la redacción literal de la fuente, en el **SOED** la incapacidad temporal está agrupada junto a muerte e invalidez permanente con tope de **4 UIT** (US$ 6,482), mientras que en el **SOAT** la incapacidad figura junto a gastos de sepelio con **1 UIT** (S/ 5,500 / US$ 1,621).',
      sourceRef: 'Guía Pág. 5 y 7 · PPT Lám. 11 y 14',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-trap-05',
      courseId: 'c4',
      number: 5,
      title: 'Estiba y desestiba en puerto de Ilo vs. puerto menor',
      situation:
        'Una empresa de estiba y desestiba opera en el puerto de Ilo y otra en un puerto menor no listado. ¿Cuál es la suma asegurada de muerte o invalidez permanente y el subsidio diario por incapacidad temporal?',
      commonError: 'Aplicar US$ 10,000 solo al Callao o aplicar US$ 5,000 a todos los puertos de provincia.',
      correctAnswer:
        '**Ilo** pertenece al grupo de los **7 puertos principales** (Callao, Paita, Chimbote, Salaverry, Pisco, Ilo y Matarani): **US$ 10,000** y **US$ 10 diarios** (máx. 120 días). Para los **demás puertos**: **US$ 5,000** y **US$ 8 diarios** (máx. 120 días).',
      sourceRef: 'Guía Pág. 3',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-trap-06',
      courseId: 'c4',
      number: 6,
      title: 'RC Profesional del corredor con ingresos de S/ 40,000 (piso S/ 15,000)',
      situation:
        'Un corredor de seguros tuvo ingresos operativos anuales de S/ 40,000 en el periodo anterior. ¿Puede contratar su póliza de RC profesional por el 30% exacto (S/ 12,000)?',
      commonError: 'Calcular solo el 30% (S/ 12,000) olvidando el piso mínimo legal.',
      correctAnswer:
        '**No.** Aunque la regla general es el **30%** de ingresos operativos anuales del periodo anterior, existe un **mínimo obligatorio de S/ 15,000** (US$ 4,420) y un máximo de **S/ 40 millones** (US$ 11.79 millones).',
      sourceRef: 'Guía Pág. 5',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-trap-07',
      courseId: 'c4',
      number: 7,
      title: 'Beneficiario y tope del Seguro de Crédito a la Exportación Pyme (#27)',
      situation:
        'En el seguro de crédito a la exportación para Pymes (#27), ¿quién es el asegurado/cubierto y hasta qué porcentaje se cubre el crédito?',
      commonError: 'Responder que cubre directamente a la Pyme exportadora por el 100% de la factura impaga.',
      correctAnswer:
        'Cubre a los **bancos** hasta el **50%** del valor de los créditos de **preembarque y postembarque** que otorgan a las Pymes exportadoras.',
      sourceRef: 'Guía Pág. 6 · PPT Lám. 13',
      tags: ['Cifras/UIT', 'Conceptos'],
    },
    {
      id: 'c4-trap-08',
      courseId: 'c4',
      number: 8,
      title: 'Unidad monetaria y criterio de RC en exceso en Aviación Civil (#20)',
      situation:
        'En el seguro de aviación civil (#20), ¿en qué moneda o unidad se expresan las sumas aseguradas y qué factor determina el mínimo de RC en exceso?',
      commonError: 'Expresar los límites en UIT o en dólares americanos.',
      correctAnswer:
        'Se expresan en **DEG (Derechos Especiales de Giro)**: hasta **45,000 DEG** en accidentes personales (tripulación y pasajeros) y la RC en exceso depende del **peso máximo de despegue de la aeronave** (ej. >30,001 kg = mínimo **900,000 DEG**).',
      sourceRef: 'Guía Pág. 5–6 · PPT Lám. 12',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-trap-09',
      courseId: 'c4',
      number: 9,
      title: 'Único seguro del Top 5 2025 cuyos siniestros superaron a sus primas',
      situation:
        '¿Cuál es el único seguro del Top 5 de obligatorios en 2025 cuyos siniestros superaron a sus primas?',
      commonError: 'Responder SOAT por la alta accidentabilidad vial.',
      correctAnswer:
        'El **Seguro del Sistema Privado de Pensiones (Previsionales)** registró **US$ 838 millones en primas** frente a **US$ 872 millones en siniestros** en 2025.',
      sourceRef: 'Guía Pág. 1 · PPT Lám. 20',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-trap-10',
      courseId: 'c4',
      number: 10,
      title: 'Quién paga el FOLA (#05) y condición para cubrir sepelio',
      situation: '¿Quién paga el seguro FOLA (#05) y cuál es la condición para que cubra gastos de sepelio?',
      commonError:
        'Decir que se descuenta de la subvención del practicante o que cubre cualquier fallecimiento sin condición.',
      correctAnswer:
        'Debe ser **asumido por el empleador**, y los gastos de sepelio se cubren **siempre y cuando el fallecimiento haya sido a consecuencia de una enfermedad o accidente cubierto en la póliza**.',
      sourceRef: 'Guía Pág. 3 · PPT Lám. 9',
      tags: ['Normativa', 'Conceptos'],
    },
  ],

  /* =======================================================================
   * ## 6. BANCO DE FLASHCARDS (20 tarjetas literales)
   * ===================================================================== */
  flashcards: [
    {
      id: 'c4-fc-01',
      courseId: 'c4',
      number: 1,
      question: '¿Cómo define la normativa peruana a los seguros obligatorios y qué norma contiene esa definición?',
      answer:
        'Son aquellos cuya contratación y condiciones de cobertura son exigidas por norma legal expresa. Está en el numeral 31 del artículo 2 del Reglamento de Gestión de Conducta de Mercado, aprobado por Resolución SBS N° 4143-2019 y sus modificatorias.',
      sourceRef: 'Guía Pág. 1 · PPT Lám. 5 y 22',
      tags: ['Normativa'],
    },
    {
      id: 'c4-fc-02',
      courseId: 'c4',
      number: 2,
      question: '¿Cuáles son los 3 motivos por los que los seguros obligatorios son importantes para el mercado y la economía?',
      answer: '1) Aumentan la demanda de seguros, 2) Alivian los gastos del Estado, y 3) Protegen a los asegurados.',
      sourceRef: 'Guía Pág. 1 · PPT Lám. 6, 15 y 16',
      tags: ['Conceptos'],
    },
    {
      id: 'c4-fc-03',
      courseId: 'c4',
      number: 3,
      question: '¿Cuántos seguros obligatorios existen en el Perú y cómo se distribuyen en los 3 grupos del curso?',
      answer:
        'Existen **29 seguros obligatorios** en 3 grupos: Grupo A Laborales (**5**), Grupo B Por sector económico (**22**: B.1 Servicio, comercio o manufactura = 12; B.2 Transporte = 5; B.3 Otros sectores = 5) y Grupo C Varios (**2**).',
      sourceRef: 'Guía Pág. 1–7 · PPT Lám. 8 y 22',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-fc-04',
      courseId: 'c4',
      number: 4,
      question: '¿Cuánto representaron en 2025 los 5 principales seguros obligatorios en primas, porcentaje del sector y siniestros totales?',
      answer:
        'Representaron el **19.9%** de los ingresos totales del sector con **US$ 1,411 millones** en primas y **US$ 1,239 millones** en siniestros.',
      sourceRef: 'Guía Pág. 1 · PPT Lám. 19, 20 y 22',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-fc-05',
      courseId: 'c4',
      number: 5,
      question: 'Ordena del 1.° al 5.° los principales seguros obligatorios de 2025 con sus primas (US$ M) y aseguradora líder.',
      answer:
        '1) Sistema Privado de Pensiones: US$ 838 M (Vivir Seguros); 2) SCTR Pensiones: US$ 251 M (La Positiva Vida); 3) SOAT: US$ 163 M (La Positiva); 4) Vida Ley Trabajadores: US$ 123 M (Mapfre); 5) Aviación: US$ 35 M (Rimac).',
      sourceRef: 'Guía Pág. 1 · PPT Lám. 19',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-fc-06',
      courseId: 'c4',
      number: 6,
      question: '¿Cada cuánto tiempo se licita el seguro del Sistema Privado de Pensiones y cuántos tramos como máximo puede ganar una compañía?',
      answer: 'Se licita **cada 2 años** y se asignan como **máximo 2 tramos por compañía**.',
      sourceRef: 'Guía Pág. 1',
      tags: ['Plazos', 'Cifras/UIT'],
    },
    {
      id: 'c4-fc-07',
      courseId: 'c4',
      number: 7,
      question: '¿Cuál es el nivel de incumplimiento del SOAT en el Perú según APESEG (El Comercio, dic. 2025)?',
      answer: '**3 de cada 10 autos** y **7 de cada 10 motos** circulan sin SOAT.',
      sourceRef: 'Guía Pág. 1 · PPT Lám. 21 y 22',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-fc-08',
      courseId: 'c4',
      number: 8,
      question: '¿Cuáles son las coberturas y montos exactos del Seguro Vida Ley Trabajadores?',
      answer:
        'Muerte natural: **16 sueldos**; Muerte accidental: **32 sueldos**; Invalidez total o permanente por accidente: **32 sueldos**.',
      sourceRef: 'Guía Pág. 2',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-fc-09',
      courseId: 'c4',
      number: 9,
      question: '¿Desde qué fecha es obligatorio contratar Vida Ley desde el primer día de labores y desde cuándo rige la cobertura total (incluyendo muerte natural)?',
      answer:
        'Es obligatorio contratarlo para todo trabajador desde el **12 de febrero de 2020** (reglamento DS N° 009-2020-TR vigente el 11.02.2020, en desarrollo del DU N° 044-2019), y la cobertura es total desde el **1 de enero de 2021**.',
      sourceRef: 'Guía Pág. 2',
      tags: ['Plazos', 'Normativa'],
    },
    {
      id: 'c4-fc-10',
      courseId: 'c4',
      number: 10,
      question: '¿Qué topes de subvenciones mensuales establece la Ley N° 28518 para el seguro FOLA y cuáles son sus 6 coberturas?',
      answer:
        'Cubre hasta **14 subvenciones mensuales** por enfermedades y **30** por accidentes. Sus 6 coberturas son: emergencias accidentales ambulatorias, atenciones ambulatorias, atenciones hospitalarias, oncología, sepelio y atenciones oftalmológicas.',
      sourceRef: 'Guía Pág. 3 · PPT Lám. 9',
      tags: ['Cifras/UIT', 'Conceptos'],
    },
    {
      id: 'c4-fc-11',
      courseId: 'c4',
      number: 11,
      question: '¿Cuáles son los 7 puertos donde el seguro de estiba y desestiba exige US$ 10,000 por muerte/invalidez permanente y US$ 10/día (máx. 120 días)?',
      answer:
        '**Callao, Paita, Chimbote, Salaverry, Pisco, Ilo y Matarani**. En los demás puertos exige **US$ 5,000** y **US$ 8/día** (máx. 120 días).',
      sourceRef: 'Guía Pág. 3 · PPT Lám. 9',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-fc-12',
      courseId: 'c4',
      number: 12,
      question: '¿Qué sumas aseguradas exige el seguro de RC para almacenamiento de hidrocarburos (Ley 26221 y DS N° 052-93-EM)?',
      answer:
        '**2,000 UIT** (US$ 3.24 millones) en zonas rurales y **5,000 UIT** (US$ 8.1 millones) en áreas urbanas o suburbanas.',
      sourceRef: 'Guía Pág. 4 · PPT Lám. 10',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-fc-13',
      courseId: 'c4',
      number: 13,
      question: '¿Cuáles son los rangos de suma asegurada de RC y daños al medio ambiente para comercializadores de combustibles líquidos (#08)?',
      answer:
        'Plantas de abastecimiento y terminales: de **1,500 UIT** (US$ 2.43 M) a **10,000 UIT** (US$ 16.21 M). Plantas de abastecimiento en aeropuertos: de **50 UIT** (US$ 81,025) a **250 UIT** (US$ 405,027).',
      sourceRef: 'Guía Pág. 4 · PPT Lám. 10',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-fc-14',
      courseId: 'c4',
      number: 14,
      question: '¿Cuál es la suma asegurada de RC para venta al público de GNV, consumidores directos de GNV y gasocentros de GLP automotor?',
      answer:
        'Venta al público GNV: **25 a 150 UIT**; Consumidores directos GNV: **100 UIT**; Gasocentros GLP automotor: **300 UIT**.',
      sourceRef: 'Guía Pág. 4 · PPT Lám. 10',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-fc-15',
      courseId: 'c4',
      number: 15,
      question: '¿Cómo se calcula la suma asegurada de RC profesional para corredores de seguros y cuál es el mínimo para corredores de reaseguros?',
      answer:
        'Corredores de seguros: **30%** de ingresos operativos anuales del periodo anterior, con mínimo de **S/ 15,000** (US$ 4,420) y máximo de **S/ 40 millones** (US$ 11.79 millones). Corredores de reaseguros: suma asegurada mínima de **US$ 5 millones**.',
      sourceRef: 'Guía Pág. 5 · PPT Lám. 11',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-fc-16',
      courseId: 'c4',
      number: 16,
      question: 'En la distribución de gas natural por red de ductos (#18), ¿cómo se determinan las sumas aseguradas de daños materiales y de RC frente a terceros?',
      answer:
        'Daños materiales a bienes de la Concesión = **pérdida máxima probable** según estudio de riesgo aprobado por la **DGH**; RC frente a terceros = no menor al **50%** del monto calculado en dicho estudio.',
      sourceRef: 'Guía Pág. 5 · PPT Lám. 12',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c4-fc-17',
      courseId: 'c4',
      number: 17,
      question: '¿Qué 5 monedas conforman la cesta de los Derechos Especiales de Giro (DEG) y qué topes en DEG exige el seguro de aviación civil?',
      answer:
        '**Dólar americano, euro, renminbi chino, yen japonés y libra esterlina**. Aviación civil: hasta **45,000 DEG** en accidentes personales (tripulación y pasajeros) y RC en exceso según peso máximo de despegue (ej. >30,001 kg = mínimo **900,000 DEG**).',
      sourceRef: 'Guía Pág. 5–7 · PPT Lám. 12',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-fc-18',
      courseId: 'c4',
      number: 18,
      question: '¿Cuáles son las 4 coberturas y montos exactos del seguro de accidentes personales para transporte fluvial (#21)?',
      answer:
        'Muerte accidental o invalidez permanente: **US$ 5,000**; Incapacidad temporal: **US$ 10/día**; Gastos de atención médica, hospitalaria y quirúrgica: **US$ 2,000**; Gastos de sepelio: **US$ 1,000**.',
      sourceRef: 'Guía Pág. 6 · PPT Lám. 12',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-fc-19',
      courseId: 'c4',
      number: 19,
      question: '¿Cuáles son las coberturas y montos del SOAT expresados en UIT y en soles para el año 2026 (UIT = S/ 5,500)?',
      answer:
        'Gastos médicos: **5 UIT** (S/ 27,500 / US$ 8,103); Muerte o invalidez permanente: **4 UIT** (S/ 22,000 / US$ 6,482); Incapacidad o gastos de sepelio: **1 UIT** (S/ 5,500 / US$ 1,621).',
      sourceRef: 'Guía Pág. 7 · PPT Lám. 14',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-fc-20',
      courseId: 'c4',
      number: 20,
      question: 'Según el gráfico de MAPFRE Economics (2024), ¿cuál es la penetración del seguro (primas/PIB) del Perú frente al promedio de América Latina?',
      answer:
        'Perú registra **2,0% total** (1,7% penetración ajustada + 0,4% adicional por primas ligadas a la seguridad social), por debajo del promedio de América Latina de **3,2%** (2,7% ajustada + 0,5% seguridad social).',
      sourceRef: 'PPT Lám. 18',
      tags: ['Cifras/UIT'],
    },
  ],

  /* =======================================================================
   * BANCO DE 20 PREGUNTAS OPCIÓN MÚLTIPLE (A/B/C/D · 0 Sí/No · 0 V/F)
   * ===================================================================== */
  mcqQuestions: [
    {
      id: 'c4-q-01',
      courseId: 'c4',
      moduleId: 'c4-m1',
      stem: '¿Qué norma define a los seguros obligatorios como "aquellos cuya contratación y condiciones de cobertura son exigidas por norma legal expresa" y cómo se distribuyen los 29 seguros obligatorios en el Perú?',
      options: [
        { key: 'A', text: 'Ley N° 29946 Art. 2; Grupo A (5), Grupo B (20) y Grupo C (4)' },
        { key: 'B', text: 'Res. SBS N° 4143-2019 (Art. 2, num. 31); Grupo A Laborales (5), Grupo B Sector Económico (22: B.1=12, B.2=5, B.3=5) y Grupo C Varios (2)' },
        { key: 'C', text: 'Res. SBS N° 2829-2016 (Art. 3); Grupo A (6), Grupo B (21) y Grupo C (2)' },
        { key: 'D', text: 'Ley N° 27181 (Art. 1); Grupo A (4), Grupo B (22) y Grupo C (3)' },
      ],
      correctKey: 'B',
      explanation:
        'La definición está en **Res. SBS N° 4143-2019, Art. 2, num. 31**, y los **29 seguros** se agrupan en A (5), B (22 = 12+5+5) y C (2).',
      distractorNotes: {
        A: 'Altera norma y distribución (20+4 en vez de 22+2).',
        B: 'Correcto: Guía Pág. 1–7 y PPT Láms. 5, 8 y 22.',
        C: 'Res. SBS 2829-2016 es el Reglamento de Microseguros (Curso 3).',
        D: 'Ley 27181 es la Ley de Transporte (SOAT).',
      },
      sourceRef: 'Guía Pág. 1–7 · PPT Lám. 5, 8',
      tags: ['Normativa', 'Cifras/UIT'],
    },
    {
      id: 'c4-q-02',
      courseId: 'c4',
      moduleId: 'c4-m1',
      stem: '¿Cuáles son los parámetros monetarios de referencia 2026 consignados en el Curso 4 y qué 5 monedas conforman la cesta de los Derechos Especiales de Giro (DEG)?',
      options: [
        { key: 'A', text: 'UIT S/ 5,150 / TC 3.70; cesta DEG: dólar, euro, sol, yen y libra' },
        { key: 'B', text: 'UIT S/ 5,500 (US$ 1,620.51; TC 3.394 al 08/04/2026), IGV 18%; cesta DEG: dólar americano, euro, renminbi chino, yen japonés y libra esterlina' },
        { key: 'C', text: 'UIT S/ 5,500 (US$ 1,620.51; TC 3.394), IGV 16%; cesta DEG: dólar, euro, franco suizo, yen y libra' },
        { key: 'D', text: 'UIT S/ 5,350 (US$ 1,500), IGV 18%; cesta DEG: dólar, euro, peso, yen y renminbi' },
      ],
      correctKey: 'B',
      explanation:
        'Parámetros 2026: **UIT = S/ 5,500 / US$ 1,620.51** (TC **3.394**), **IGV = 18%** y **DEG** = cesta de **dólar americano, euro, renminbi chino, yen japonés y libra esterlina**.',
      distractorNotes: {
        A: 'Usa UIT/TC incorrectos e incluye sol peruano en lugar de renminbi chino.',
        B: 'Correcto: Guía Pág. 5, 7 y PPT Láms. 10–14.',
        C: 'IGV es 18% (no 16%) y la cesta DEG incluye renminbi chino, no franco suizo.',
        D: 'Altera UIT 2026 e incluye peso en vez de libra esterlina.',
      },
      sourceRef: 'Guía Pág. 5, 7 · PPT Lám. 10, 14',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-q-03',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'En relación con el SCTR Pensiones (#01), ¿cuántas actividades de riesgo están obligadas desde el 3 de julio de 2022 y cómo se registran las ventas de la ONP en las primas del sector (US$ 251M)?',
      options: [
        { key: 'A', text: '200 actividades obligadas; las ventas de la ONP se suman a los US$ 251 millones' },
        { key: 'B', text: '270 actividades obligadas (subió de 200 a 270); las ventas de la ONP no se incluyen en los US$ 251 millones del sector' },
        { key: 'C', text: '270 actividades obligadas; solo lo comercializan 8 aseguradoras privadas y la ONP no puede venderlo' },
        { key: 'D', text: '150 actividades obligadas; líder Mapfre con US$ 123 millones' },
      ],
      correctKey: 'B',
      explanation:
        'Desde el **03.07.2022** subió de **200 a 270 actividades**; es vendido por **6 aseguradoras privadas** (líder La Positiva Vida; US$ 251M primas) y vía **ONP**, pero **las ventas de ONP no entran en los ingresos del sector**.',
      distractorNotes: {
        A: '200 era la cifra anterior al 03.07.2022 y ONP queda fuera de los US$ 251M.',
        B: 'Correcto: Guía Pág. 1–2 y Casos Trampa #1 y #2.',
        C: 'Son 6 aseguradoras privadas (8 corresponde a SOAT y Vida Ley) y el Estado sí lo vende vía ONP.',
        D: '150 UIT es microempresa y US$ 123M / Mapfre corresponde a Vida Ley.',
      },
      sourceRef: 'Guía Pág. 1–2 · PPT Lám. 9, 19',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c4-q-04',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'Respecto a Vida Ley Trabajadores (#02), ¿qué sumas en sueldos corresponden a muerte natural, muerte accidental e invalidez total/permanente por accidente, y desde cuándo rige la cobertura total para todos?',
      options: [
        { key: 'A', text: '14 / 30 / 30 sueldos; cobertura total desde el 12.02.2020' },
        { key: 'B', text: '16 sueldos (muerte natural), 32 sueldos (muerte accidental) y 32 sueldos (invalidez total/permanente por accidente); obligatorio desde 12.02.2020 y cobertura total desde 01.01.2021' },
        { key: 'C', text: '16 sueldos (accidental) y 32 sueldos (natural); cobertura total desde el 03.07.2022' },
        { key: 'D', text: '5 UIT / 4 UIT / 1 UIT; obligatorio solo tras 4 años de servicios' },
      ],
      correctKey: 'B',
      explanation:
        'Vida Ley: **16 sueldos** muerte natural, **32 sueldos** muerte accidental y **32 sueldos** invalidez total/permanente por accidente. Obligatorio desde el 1.° día a partir del **12.02.2020** (DS 009-2020-TR vigente 11.02.2020) y cobertura total desde **01.01.2021**.',
      distractorNotes: {
        A: '14 y 30 corresponden a subvenciones mensuales del FOLA (#05), no a Vida Ley.',
        B: 'Correcto: Guía Pág. 2 y Caso Trampa #3.',
        C: 'Invierte 16 y 32 sueldos, y 03.07.2022 es la fecha de ampliación del SCTR.',
        D: '5/4/1 UIT corresponden a SOAT y los 4 años eran el régimen previo / excepción de transición.',
      },
      sourceRef: 'Guía Pág. 2 · PPT Lám. 9',
      tags: ['Cifras/UIT', 'Plazos'],
    },
    {
      id: 'c4-q-05',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'En el Seguro del Sistema Privado de Pensiones (#03), ¿cada cuánto tiempo se licita, cuántos tramos máximo gana una compañía y cuál fue su desempeño 2025?',
      options: [
        { key: 'A', text: 'Licita cada año, máx. 4 tramos; US$ 251M primas y US$ 174M siniestros' },
        { key: 'B', text: 'Licita cada 2 años, máx. 2 tramos por compañía; 1.° lugar con US$ 838M primas y US$ 872M siniestros (líder Vivir Seguros)' },
        { key: 'C', text: 'Licita cada 3 años, sin límite de tramos; US$ 838M primas y US$ 51M siniestros (líder Rimac)' },
        { key: 'D', text: 'Licita cada 2 años, máx. 2 tramos; 3.° lugar con US$ 163M primas y US$ 110M siniestros' },
      ],
      correctKey: 'B',
      explanation:
        'El Seguro del SPP se licita **cada 2 años**, **máximo 2 tramos por compañía**, liderado por **Vivir Seguros**, ocupando el **1.° lugar** con **US$ 838M** en primas y **US$ 872M** en siniestros.',
      distractorNotes: {
        A: 'US$ 251M / US$ 174M corresponden a SCTR Pensiones (#01).',
        B: 'Correcto: Guía Pág. 1–3 y PPT Láms. 19–20.',
        C: 'US$ 51M son siniestros de Vida Ley y Rimac lidera Aviación.',
        D: 'US$ 163M / US$ 110M corresponden al SOAT (#28).',
      },
      sourceRef: 'Guía Pág. 1–3 · PPT Lám. 19–20',
      tags: ['Plazos', 'Cifras/UIT'],
    },
    {
      id: 'c4-q-06',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'En el seguro de estiba y desestiba (#04), ¿cuál grupo de 7 puertos principales exige US$ 10,000 por muerte/invalidez permanente y US$ 10 diarios (máx. 120 días)?',
      options: [
        { key: 'A', text: 'Solo Callao y Paita; en los demás puertos exige US$ 5,000 y US$ 8/día' },
        { key: 'B', text: 'Callao, Paita, Chimbote, Salaverry, Pisco, Ilo y Matarani; en los demás puertos exige US$ 5,000 y US$ 8/día (máx. 120 días)' },
        { key: 'C', text: 'Callao, Paita, Iquitos, Pucallpa, Pisco, Ilo y Matarani; sin tope de días' },
        { key: 'D', text: 'Callao, Paita, Chimbote, Salaverry, Pisco, Ilo y Matarani; en los demás puertos exige US$ 2,000 médicos y US$ 1,000 sepelio' },
      ],
      correctKey: 'B',
      explanation:
        'Los **7 puertos principales** son **Callao, Paita, Chimbote, Salaverry, Pisco, Ilo y Matarani** (US$ 10,000 y US$ 10/día máx. 120 días); demás puertos: **US$ 5,000 y US$ 8/día** (máx. 120 días).',
      distractorNotes: {
        A: 'Omite Chimbote, Salaverry, Pisco, Ilo y Matarani.',
        B: 'Correcto: Guía Pág. 3 y Caso Trampa #5.',
        C: 'Iquitos y Pucallpa son puertos fluviales (transporte fluvial #21), no la lista de #04.',
        D: 'US$ 2,000 gastos médicos y US$ 1,000 sepelio pertenecen a Transporte Fluvial (#21).',
      },
      sourceRef: 'Guía Pág. 3 · PPT Lám. 9',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-q-07',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'Según la Ley N° 28518 (FOLA — #05), ¿quién asume el pago, cuáles son los topes de subvenciones mensuales y qué condición rige para la cobertura de sepelio?',
      options: [
        { key: 'A', text: 'Lo paga el practicante; 16 subvenciones enfermedad y 32 accidente; sepelio incondicional' },
        { key: 'B', text: 'Lo asume el empleador; hasta 14 subvenciones por enfermedades y 30 por accidentes; sepelio solo si el fallecimiento deriva de enfermedad o accidente cubierto' },
        { key: 'C', text: 'Lo pagan 50/50 empleador y practicante; 5 UIT enfermedades y 4 UIT accidentes; incluye solo hospitalización' },
        { key: 'D', text: 'Lo asume el empleador; hasta 14 subvenciones por accidentes y 30 por enfermedades; excluye oncología' },
      ],
      correctKey: 'B',
      explanation:
        'FOLA (#05): asumido por el **empleador**, topes **14 subvenciones** (enfermedades) y **30 subvenciones** (accidentes), 6 coberturas (incluye oncología, oftalmología y sepelio **si deriva de enfermedad o accidente cubierto**).',
      distractorNotes: {
        A: '16 y 32 son sueldos de Vida Ley (#02) y el pago es del empleador.',
        B: 'Correcto: Guía Pág. 3 y Caso Trampa #10.',
        C: '5 y 4 UIT son del SOAT/SOED y FOLA lo paga íntegramente el empleador.',
        D: 'Invierte 14 y 30 y omite que oncología sí es una de las 6 coberturas.',
      },
      sourceRef: 'Ley N° 28518 · Guía Pág. 3',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c4-q-08',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: '¿Qué diferencia exactamente los topes de cobertura del SOAT (#28) frente al SOED (#15) según la redacción literal de la fuente?',
      options: [
        { key: 'A', text: 'SOAT cubre 5 UIT gastos médicos y SOED cubre 4 UIT gastos médicos' },
        { key: 'B', text: 'Ambos cubren 5 UIT gastos médicos, 4 UIT muerte/inv. perm. y 1 UIT sepelio; pero Incapacidad Temporal es 1 UIT en SOAT vs. agrupada en 4 UIT en SOED' },
        { key: 'C', text: 'SOED cubre 10 UIT en muerte y SOAT cubre 4 UIT' },
        { key: 'D', text: 'SOAT cubre 1 UIT sepelio y SOED no incluye sepelio' },
      ],
      correctKey: 'B',
      explanation:
        'Ambos comparten 5 UIT (médicos), 4 UIT (muerte/inv. perm.) y 1 UIT (sepelio), pero en **SOAT** la incapacidad temporal figura con **1 UIT** y en **SOED** está agrupada con muerte/inv. perm. en **4 UIT**.',
      distractorNotes: {
        A: 'Ambos tienen 5 UIT (US$ 8,103) para gastos médicos.',
        B: 'Correcto: Tabla 4.1 y Caso Trampa #4.',
        C: 'Ninguno fija 10 UIT en muerte.',
        D: 'SOED sí cubre 1 UIT (US$ 1,621) de gastos de sepelio.',
      },
      sourceRef: 'Guía Pág. 5, 7 · PPT Lám. 11, 14',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-q-09',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'En los seguros de hidrocarburos (B.1), ¿qué sumas en UIT exige el almacenamiento de hidrocarburos (#06) y los comercializadores de combustibles líquidos (#08)?',
      options: [
        { key: 'A', text: '#06: 2,000 UIT rural / 5,000 UIT urbana-suburbana; #08: 1,500–10,000 UIT plantas/terminales y 50–250 UIT aeropuertos' },
        { key: 'B', text: '#06: 300 UIT fija; #08: 25–150 UIT plantas y 100 UIT aeropuertos' },
        { key: 'C', text: '#06: 200–500 UIT rural / 300–2,500 UIT urbana; #08: 5,000 UIT fija' },
        { key: 'D', text: '#06: 50–250 UIT rural / 1,500 UIT urbana; #08: 2,000–5,000 UIT' },
      ],
      correctKey: 'A',
      explanation:
        '#06 Almacenamiento hidrocarburos (DS 052-93-EM): **2,000 UIT** rural / **5,000 UIT** urbana-suburbana. #08 Combustibles líquidos (DS 030-98-EM): **1,500–10,000 UIT** plantas/terminales y **50–250 UIT** aeropuertos.',
      distractorNotes: {
        A: 'Correcto: Guía Pág. 4 y Tabla 4.5.',
        B: '300 UIT es gasocentros GLP (#11); 25–150 y 100 UIT son de GNV (#09).',
        C: '200–500 y 300–2,500 UIT corresponden a comercializadoras de GLP (#12).',
        D: 'Mezcla los rangos de #06 y #08.',
      },
      sourceRef: 'Guía Pág. 4 · PPT Lám. 10',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-q-10',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'En los seguros de gas (#09, #11 y #12), ¿qué combinación de sumas aseguradas en UIT es 100% exacta?',
      options: [
        { key: 'A', text: 'GNV venta público 100 UIT; GNV consumidor directo 25–150 UIT; GLP gasocentro 200 UIT' },
        { key: 'B', text: 'GNV venta público 25–150 UIT; GNV consumidor directo 100 UIT; GLP gasocentro 300 UIT; GLP comercializadoras 300–2,500 UIT (plantas/redes) y 200–500 UIT (locales)' },
        { key: 'C', text: 'GNV venta público 50–250 UIT; GLP gasocentro 500 UIT; GLP locales 100 UIT' },
        { key: 'D', text: 'GNV venta público 2,000 UIT; GLP gasocentro 5,000 UIT; GLP locales 300 UIT' },
      ],
      correctKey: 'B',
      explanation:
        '#09 GNV: **25–150 UIT** (venta público) y **100 UIT** (consumidor directo); #11 Gasocentros GLP: **300 UIT**; #12 Comercializadoras GLP: **300–2,500 UIT** (plantas/redes) y **200–500 UIT** (locales de venta).',
      distractorNotes: {
        A: 'Invierte venta al público (25–150) con consumidor directo (100) y cambia gasocentros (300 UIT).',
        B: 'Correcto: Guía Pág. 4 y Tabla 4.5.',
        C: '50–250 UIT corresponde a plantas de combustibles en aeropuertos (#08).',
        D: '2,000 y 5,000 UIT corresponden a almacenamiento de hidrocarburos (#06).',
      },
      sourceRef: 'Guía Pág. 4 · PPT Lám. 10–11',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-q-11',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'En el seguro #16 (RC Profesional), ¿cuál es el monto mínimo para Corredores de Reaseguros frente a la fórmula de Corredores de Seguros?',
      options: [
        { key: 'A', text: 'Corredores de Reaseguros: 30% ingresos (mín. S/ 15,000); Corredores de Seguros: mín. US$ 5 millones' },
        { key: 'B', text: 'Corredores de Seguros: 30% ingresos operativos anuales previos (mín. S/ 15,000 / máx. S/ 40 millones); Corredores de Reaseguros: mín. US$ 5 millones' },
        { key: 'C', text: 'Ambos tienen mínimo fijo de 5 UIT (S/ 27,500)' },
        { key: 'D', text: 'Corredores de Reaseguros: mín. S/ 5 millones; Corredores de Seguros: 50% de ingresos operativos' },
      ],
      correctKey: 'B',
      explanation:
        'Corredores de seguros: **30% ingresos operativos previos** (piso **S/ 15,000** / tope **S/ 40 millones**). Corredores de reaseguros: suma asegurada mínima fija de **US$ 5 millones**.',
      distractorNotes: {
        A: 'Invierte ambos tipos de corredores.',
        B: 'Correcto: Tabla 4.4 y Guía Pág. 5.',
        C: '5 UIT (S/ 27,500) es el capital social mínimo de corredoras PJ (Cursos 2 y 3), no la RC.',
        D: 'El mínimo de reaseguros está en dólares (US$ 5 millones) y el porcentaje de seguros es 30%, no 50%.',
      },
      sourceRef: 'Guía Pág. 5 · PPT Lám. 11',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-q-12',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'En la distribución de gas natural por red de ductos (#18), ¿cómo se determinan las sumas aseguradas de Daños Materiales a la Concesión y de RC frente a terceros?',
      options: [
        { key: 'A', text: 'Daños materiales: 5,000 UIT; RC terceros: 2,000 UIT' },
        { key: 'B', text: 'Daños materiales: igual a la pérdida máxima probable (estudio aprobado por la DGH); RC terceros: no menor al 50% de dicho estudio' },
        { key: 'C', text: 'Daños materiales: 50% del valor de la concesión; RC terceros: 100% de la pérdida máxima probable' },
        { key: 'D', text: 'Daños materiales: 45,000 DEG; RC terceros: 900,000 DEG' },
      ],
      correctKey: 'B',
      explanation:
        '#18 (DS 42-99-EM y otras): daños materiales = **pérdida máxima probable (PML)** según estudio aprobado por la **DGH**; RC terceros ≥ **50%** de dicho estudio.',
      distractorNotes: {
        A: '2,000 y 5,000 UIT corresponden a almacenamiento de hidrocarburos (#06).',
        B: 'Correcto: Guía Pág. 5 y PPT Lám. 12.',
        C: 'Invierte 100% PML y 50%.',
        D: '45,000 DEG y 900,000 DEG pertenecen al seguro de Aviación Civil (#20).',
      },
      sourceRef: 'Guía Pág. 5 · PPT Lám. 12',
      tags: ['Cifras/UIT', 'Normativa'],
    },
    {
      id: 'c4-q-13',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'En el seguro de Aviación Civil (#20 — Ley N° 27261 y DS N° 050-2001-MTC Art. 267°), ¿cuáles son los límites en DEG y quién lidera sus primas en 2025?',
      options: [
        { key: 'A', text: 'Accidentes personales hasta 45,000 DEG; RC en exceso según peso máx. de despegue (>30,001 kg = mín. 900,000 DEG); 5.° lugar con US$ 35M, líder Rimac (4 cias.)' },
        { key: 'B', text: 'Accidentes personales hasta 45,000 UIT; RC en exceso 900,000 UIT; 4.° lugar con US$ 123M, líder Mapfre' },
        { key: 'C', text: 'Accidentes personales US$ 45,000; RC en exceso US$ 900,000; líder La Positiva' },
        { key: 'D', text: 'Accidentes personales hasta 900,000 DEG; RC en exceso 45,000 DEG; 8 aseguradoras' },
      ],
      correctKey: 'A',
      explanation:
        'Aviación Civil (#20): **45,000 DEG** en accidentes personales; RC en exceso según peso máx. de despegue (ej. >30,001 kg = mín. **900,000 DEG**); 5.° puesto 2025 (**US$ 35M** primas, 4 cias., líder **Rimac**).',
      distractorNotes: {
        A: 'Correcto: Guía Pág. 1, 5–6 y PPT Láms. 12, 19.',
        B: 'La unidad es DEG (no UIT) y US$ 123M / Mapfre es Vida Ley.',
        C: 'Se expresa en DEG (no USD) y La Positiva lidera SOAT.',
        D: 'Invierte 45,000 DEG con 900,000 DEG y son 4 aseguradoras, no 8.',
      },
      sourceRef: 'Guía Pág. 1, 5–6 · PPT Lám. 12, 19',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-q-14',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: '¿Cuáles son las 4 coberturas y montos exactos del seguro de accidentes personales para transporte fluvial (#21)?',
      options: [
        { key: 'A', text: 'Muerte/Inv. perm. US$ 10,000; Incap. temp. US$ 10/día (máx. 120d); Médicos US$ 5,000; Sepelio US$ 1,000' },
        { key: 'B', text: 'Muerte accidental/Inv. perm. US$ 5,000; Incap. temp. US$ 10/día; Gastos médicos/hosp./quirúrg. US$ 2,000; Sepelio US$ 1,000' },
        { key: 'C', text: 'Muerte 4 UIT; Médicos 5 UIT; Incapacidad 1 UIT; Sepelio 1 UIT' },
        { key: 'D', text: 'Muerte US$ 5,000; Incap. temp. US$ 8/día; Médicos US$ 1,000; Sepelio US$ 2,000' },
      ],
      correctKey: 'B',
      explanation:
        'Transporte fluvial (#21, para pasajeros y tripulantes): Muerte accidental/Inv. perm. **US$ 5,000**; Incap. temp. **US$ 10/día**; Gastos médicos/hosp./quirúrg. **US$ 2,000**; Sepelio **US$ 1,000**.',
      distractorNotes: {
        A: 'US$ 10,000 y máx. 120d corresponden a Estiba y Desestiba en 7 puertos (#04).',
        B: 'Correcto: Guía Pág. 6 y Tabla 4.3.',
        C: '5/4/1 UIT corresponden al SOAT (#28).',
        D: 'US$ 8/día es de Estiba en puertos menores e invierte médicos (US$ 2,000) con sepelio (US$ 1,000).',
      },
      sourceRef: 'Guía Pág. 6 · PPT Lám. 12',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-q-15',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: '¿Qué base legal regula el seguro de RC del transportador por carretera en viaje internacional (#19) y cuántos servicios portuarios/bahía comprende la RM N° 259-2003-MTC (#22)?',
      options: [
        { key: 'A', text: 'Ley N° 27181 (#19); 5 servicios portuarios (#22)' },
        { key: 'B', text: 'Decisión 290 del Acuerdo de Cartagena y Res. SBS N° 637-91 (#19, daños a la carga); 7 servicios acuáticos/portuarios (#22)' },
        { key: 'C', text: 'Ley N° 27261 (#19); 6 servicios portuarios (#22)' },
        { key: 'D', text: 'DS N° 010-99-MTC (#19); 7 puertos principales (#22)' },
      ],
      correctKey: 'B',
      explanation:
        '#19 se rige por la **Decisión 290 del Acuerdo de Cartagena** y **Res. SBS N° 637-91** (RC daños a la carga), y #22 (RM N° 259-2003-MTC) comprende **7 servicios** (remolcaje, avituallamiento, transporte personas, combustible, practicaje PJ, dragado y recojo de residuos).',
      distractorNotes: {
        A: 'Ley 27181 es SOAT y #22 lista 7 servicios, no 5.',
        B: 'Correcto: Guía Pág. 5–6 y PPT Lám. 12.',
        C: 'Ley 27261 es Aviación Civil (#20).',
        D: 'DS 010-99-MTC y los 7 puertos principales corresponden a Estiba y Desestiba (#04).',
      },
      sourceRef: 'Guía Pág. 5–6 · PPT Lám. 12',
      tags: ['Normativa'],
    },
    {
      id: 'c4-q-16',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'En el Seguro de Crédito a la Exportación para Pymes (#27 — Ley N° 28368, DU N° 050-2002, DS N° 266-2016-EF), ¿a quién protege y hasta qué porcentaje?',
      options: [
        { key: 'A', text: 'Cubre directamente a las Pymes exportadoras hasta el 100% de sus facturas' },
        { key: 'B', text: 'Cubre a los bancos hasta el 50% del valor de los créditos de preembarque y postembarque otorgados a Pymes exportadoras' },
        { key: 'C', text: 'Cubre a las aseguradoras hasta el 30% de la cartera exportadora' },
        { key: 'D', text: 'Cubre únicamente créditos postembarque hasta 150 UIT' },
      ],
      correctKey: 'B',
      explanation:
        '#27 cubre a los **bancos** hasta el **50%** del valor de los créditos de **preembarque y postembarque** otorgados a las Pymes exportadoras.',
      distractorNotes: {
        A: 'El cubierto/beneficiario son los bancos financiadores, no la Pyme al 100%.',
        B: 'Correcto: Guía Pág. 6 y Caso Trampa #7.',
        C: '30% es la fórmula de RC profesional de corredores (#16).',
        D: 'Incluye tanto preembarque como postembarque y 150 UIT es el umbral de microempresa.',
      },
      sourceRef: 'Guía Pág. 6 · PPT Lám. 13',
      tags: ['Cifras/UIT', 'Conceptos'],
    },
    {
      id: 'c4-q-17',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: '¿Cuál seguro obligatorio pertenece al Grupo C (Varios) junto con el SOAT (#28) y qué comentario puntual realiza la Guía sobre él?',
      options: [
        { key: 'A', text: 'Seguro Obligatorio para Espectáculos Deportivos (SOED); sin incumplimiento' },
        { key: 'B', text: 'Responsabilidad civil para propietarios de canes potencialmente peligrosos (#29 — Ley N° 27596 y DS N° 006-2002-SA); representa un "reto para el mercado asegurador"' },
        { key: 'C', text: 'Seguro de artículos pirotécnicos (#23); cubierto por 5 UIT' },
        { key: 'D', text: 'Seguro de incendio para almacenes de depósito (#17); liderado por La Positiva' },
      ],
      correctKey: 'B',
      explanation:
        'Grupo C (2 seguros): **#28 SOAT** y **#29 RC propietarios de canes potencialmente peligrosos** (Ley N° 27596 y DS N° 006-2002-SA), destacado en la Guía como un *"reto para el mercado asegurador"*.',
      distractorNotes: {
        A: 'SOED (#15) pertenece al Subgrupo B.1.',
        B: 'Correcto: Guía Pág. 7 y PPT Lám. 14.',
        C: 'Pirotécnicos (#23) pertenece al Subgrupo B.3.',
        D: 'Almacenes de depósito (#17) pertenece al Subgrupo B.1.',
      },
      sourceRef: 'Guía Pág. 7 · PPT Lám. 8, 14',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c4-q-18',
      courseId: 'c4',
      moduleId: 'c4-m3',
      stem: 'Al cierre 2025, ¿qué participación representaron los 5 principales seguros obligatorios sobre los ingresos del sector y cuál fue su total de primas y siniestros?',
      options: [
        { key: 'A', text: '0.71% del sector; US$ 170M primas y US$ 28M siniestros' },
        { key: 'B', text: '19.9% de los ingresos totales del sector; US$ 1,411 millones en primas y US$ 1,239 millones en siniestros' },
        { key: 'C', text: '39.4% del sector; US$ 1,239 millones en primas y US$ 1,411 millones en siniestros' },
        { key: 'D', text: '2.0% del PIB; US$ 838 millones en primas totales' },
      ],
      correctKey: 'B',
      explanation:
        'El Top 5 de seguros obligatorios 2025 representó el **19.9%** de los ingresos totales del sector, con **US$ 1,411 millones** en primas y **US$ 1,239 millones** en siniestros.',
      distractorNotes: {
        A: '0.71%, S/ 170M y S/ 28M corresponden al mercado de Microseguros (Curso 3).',
        B: 'Correcto: Guía Pág. 1 y PPT Láms. 19–20.',
        C: '39.4% es la siniestralidad directa 2025 (Curso 1) e invierte primas y siniestros.',
        D: 'US$ 838M corresponde únicamente al SPP (#1), no al Top 5 completo.',
      },
      sourceRef: 'Guía Pág. 1 · PPT Lám. 19–20',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-q-19',
      courseId: 'c4',
      moduleId: 'c4-m3',
      stem: 'Según el reporte de APESEG (El Comercio, dic. 2025) citado en la fuente, ¿cuál es la brecha de incumplimiento del SOAT en autos y motos?',
      options: [
        { key: 'A', text: '1 de cada 10 autos y 3 de cada 10 motos circulan sin SOAT' },
        { key: 'B', text: '3 de cada 10 autos y 7 de cada 10 motos circulan sin SOAT' },
        { key: 'C', text: '7 de cada 10 autos y 3 de cada 10 motos circulan sin SOAT' },
        { key: 'D', text: '5 de cada 10 autos y 5 de cada 10 motos circulan sin SOAT' },
      ],
      correctKey: 'B',
      explanation:
        'Según APESEG (dic. 2025), **3 de cada 10 autos** y **7 de cada 10 motos** circulan sin SOAT pese a más de 20 años de vigencia.',
      distractorNotes: {
        A: 'Subestima gravemente la evasión reportada.',
        B: 'Correcto: Guía Pág. 1 y PPT Lám. 21.',
        C: 'Invierte la evasión de autos (3/10) con la de motos (7/10).',
        D: 'No corresponde a las cifras de la fuente.',
      },
      sourceRef: 'Guía Pág. 1 · PPT Lám. 21–22',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-q-20',
      courseId: 'c4',
      moduleId: 'c4-m3',
      stem: 'Según el gráfico de MAPFRE Economics (2024, PPT Lám. 18), ¿cómo se compara la penetración total (primas/PIB) del Perú frente al promedio de América Latina?',
      options: [
        { key: 'A', text: 'Perú 3,2% (2,7% + 0,5%) por encima del promedio América Latina de 2,0% (1,7% + 0,4%)' },
        { key: 'B', text: 'Perú 2,0% total (1,7% ajustada + 0,4% seguridad social) por debajo del promedio América Latina de 3,2% (2,7% + 0,5%)' },
        { key: 'C', text: 'Perú 4,6% total (2,8% + 1,8%) igual que Chile y por encima del promedio regional' },
        { key: 'D', text: 'Perú 2,04% total frente a 7,1% de promedio regional' },
      ],
      correctKey: 'B',
      explanation:
        'MAPFRE Economics (2024): **Perú = 2,0%** (`1,7%` ajustada + `0,4%` seguridad social) frente al **Promedio América Latina = 3,2%** (`2,7%` + `0,5%`).',
      distractorNotes: {
        A: 'Invierte Perú (2,0%) con el promedio de América Latina (3,2%).',
        B: 'Correcto: PPT Lám. 18 y Flashcard 20.',
        C: '4,6% (2,8% + 1,8%) corresponde a Chile en el gráfico MAPFRE.',
        D: '2.04% y pico 7.1% pertenecen al benchmarking SBS 2025 del Curso 1 (Lám. 24), no al promedio regional MAPFRE 2024.',
      },
      sourceRef: 'MAPFRE Economics 2024 · PPT Lám. 18',
      tags: ['Cifras/UIT'],
    },
    {
      id: 'c4-q-21',
      courseId: 'c4',
      moduleId: 'c4-m1',
      stem: 'Los seguros obligatorios (numeral 31 del artículo 2 del Reglamento de Gestión de Conducta de Mercado, Res. SBS N° 4143-2019). Marque la respuesta correcta:',
      options: [
        {
          key: 'A',
          text: 'Son aquellos cuya contratación y condiciones de cobertura son exigidas por las entidades bancarias.',
        },
        {
          key: 'B',
          text: 'Son aquellos cuya contratación y condiciones de cobertura son exigidas por las cajas y cooperativas.',
        },
        {
          key: 'C',
          text: 'Son aquellos cuya contratación y condiciones de cobertura son exigidas por la Constitución Política del Perú.',
        },
        {
          key: 'D',
          text: 'Son aquellos cuya contratación y condiciones de cobertura son exigidas por norma legal expresa.',
        },
      ],
      correctKey: 'D',
      explanation:
        'Conforme al **numeral 31 del artículo 2 de la Res. SBS N° 4143-2019**, los seguros obligatorios son aquellos cuya contratación y condiciones de cobertura son exigidas por **norma legal expresa** (no por bancos ni contratos privados).',
      distractorNotes: {
        A: 'Los seguros exigidos por bancos (como Desgravamen o Hipotecario) son contractuales, no seguros obligatorios por ley.',
        B: 'Las cajas y cooperativas no crean seguros obligatorios.',
        C: 'Se exigen por norma legal expresa específica, no directamente por la Constitución.',
        D: 'Correcta: redacción literal del examen ESSEG (P3 · Guía Pág. 1).',
      },
      sourceRef: 'Estilo Examen ESSEG (Murga Tisoc) · Res. SBS 4143-2019 · Guía Pág. 1',
      tags: ['Normativa'],
    },
    {
      id: 'c4-q-22',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'Señale cuál(es) NO es/son Seguro(s) Obligatorio(s) según la lista proporcionada en la Guía del Estudiante:',
      options: [
        { key: 'A', text: 'FOLA.' },
        { key: 'B', text: 'Desgravamen / Hipotecario.' },
        { key: 'C', text: 'TREC.' },
        { key: 'D', text: 'B y C NO son seguros obligatorios.' },
      ],
      correctKey: 'D',
      explanation:
        '**FOLA** (#05) y **SOED** (#15) sí están en la lista de los 29 seguros obligatorios; en cambio **Desgravamen**, **Hipotecario** y **TREC** no son seguros obligatorios por norma legal expresa.',
      distractorNotes: {
        A: 'FOLA (#05, Ley N° 28518) SÍ es obligatorio.',
        B: 'Es verdadera pero incompleta porque TREC tampoco es obligatorio.',
        C: 'Es verdadera pero incompleta porque Desgravamen / Hipotecario tampoco son obligatorios.',
        D: 'Correcta: patrón de exclusión combinada del examen ESSEG (P2 y P10).',
      },
      sourceRef: 'Estilo Examen ESSEG (Murga Tisoc) · Guía Págs. 1–7',
      tags: ['Conceptos', 'Normativa'],
    },
    {
      id: 'c4-q-23',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'El Seguro Complementario de Trabajo de Riesgo (SCTR) se puede contratar de la siguiente manera:',
      options: [
        {
          key: 'A',
          text: 'SCTR Pensiones con una Aseguradora o en la ONPE, mientras que SCTR Salud se puede comprar en una EPS o en el SIS.',
        },
        {
          key: 'B',
          text: 'SCTR Pensiones con una Aseguradora o en la ONP, mientras que SCTR Salud se puede comprar en una EPS o EsSalud.',
        },
        {
          key: 'C',
          text: 'SCTR Pensiones con una Aseguradora o en la ONP, mientras que SCTR Salud se puede comprar en una EPS o Clínica Privada.',
        },
        {
          key: 'D',
          text: 'SCTR Pensiones con una Reaseguradora o en la ONP, mientras que SCTR Salud se puede comprar en una EPS o EsSalud.',
        },
      ],
      correctKey: 'B',
      explanation:
        '**SCTR Pensiones** se contrata con una **Aseguradora** o en la **ONP**, y **SCTR Salud** se contrata en una **EPS** o en **EsSalud**.',
      distractorNotes: {
        A: 'Confunde ONP con ONPE (electoral) y EsSalud con el SIS.',
        B: 'Correcta: combinación exacta verificada en examen ESSEG (P9).',
        C: 'Las clínicas privadas brindan prestaciones médicas, no venden pólizas SCTR Salud.',
        D: 'Las reaseguradoras no comercializan SCTR directamente al empleador.',
      },
      sourceRef: 'Estilo Examen ESSEG (Murga Tisoc) · Examen ESSEG P9 · Guía Pág. 1–2',
      tags: ['Normativa', 'Conceptos'],
    },
    {
      id: 'c4-q-24',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'El Seguro del Sistema Privado de Pensiones o Previsional (#03). Marque la respuesta correcta:',
      options: [
        { key: 'A', text: 'Es un seguro que lo contrata directamente cada afiliado de una AFP.' },
        { key: 'B', text: 'Es un seguro que lo contrata directamente cada AFP sin licitación.' },
        { key: 'C', text: 'Es un seguro que lo contratan las AFP mediante una licitación (cada 2 años, máx. 2 tramos por compañía).' },
        { key: 'D', text: 'Es un seguro de Accidentes Personales voluntario.' },
      ],
      correctKey: 'C',
      explanation:
        'El Seguro Previsional del SPP (#03) es contratado por las **AFP mediante una licitación** realizada cada **2 años**, con un máximo de **2 tramos por compañía**.',
      distractorNotes: {
        A: 'No lo contrata individualmente el afiliado.',
        B: 'No es contratación directa libre por cada AFP; se adjudica por licitación.',
        C: 'Correcta: examen ESSEG P6 + Guía Págs. 2–3.',
        D: 'Cubre pensiones de invalidez, sobrevivencia y sepelio del SPP, no es AP voluntario.',
      },
      sourceRef: 'Estilo Examen ESSEG (Murga Tisoc) · Examen ESSEG P6 · Guía Págs. 2–3',
      tags: ['Normativa', 'Plazos'],
    },
    {
      id: 'c4-q-25',
      courseId: 'c4',
      moduleId: 'c4-m2',
      stem: 'Son seguros obligatorios en materia laboral (Grupo A de la Guía del Estudiante). Marque la respuesta correcta:',
      options: [
        { key: 'A', text: 'SCTR Pensiones y Vida Ley Trabajadores.' },
        { key: 'B', text: 'El FOLA (Seguro de Formación Laboral).' },
        { key: 'C', text: 'El Seguro Previsional del SPP (y Estiba/Desestiba).' },
        { key: 'D', text: 'Todas las anteriores.' },
      ],
      correctKey: 'D',
      explanation:
        'El **Grupo A (Laborales)** comprende los 5 seguros obligatorios laborales: **#01 SCTR Pensiones**, **#02 Vida Ley Trabajadores**, **#03 Seguro Previsional SPP**, **#04 Accidentes personales de estiba y desestiba** y **#05 FOLA**.',
      distractorNotes: {
        A: 'Correcta pero parcial.',
        B: 'Correcta pero parcial.',
        C: 'Correcta pero parcial.',
        D: 'Correcta: patrón "Todas las anteriores" del examen ESSEG (P7 · Guía Págs. 1–3).',
      },
      sourceRef: 'Estilo Examen ESSEG (Murga Tisoc) · Examen ESSEG P7 · Guía Págs. 1–3',
      tags: ['Conceptos', 'Normativa'],
    },
  ],

  /* =======================================================================
   * NOTAS DE FUENTE (4 erratas tipográficas/aritméticas literales detectadas)
   * ===================================================================== */
  errata: [
    {
      id: 'c4-err-01',
      courseId: 'c4',
      kind: 'nota-de-fuente',
      location: '#09 GNV Consumidor Directo (100 UIT)',
      sourceText: 'La fuente imprime literalmente **US$ 162,501**.',
      correction: 'Con `1 UIT = US$ 1,620.51` (TC 3.394), el cálculo exacto `100 × 1,620.51` es **US$ 162,051**.',
      sourceRef: 'Guía Pág. 4 · PPT Lám. 10',
    },
    {
      id: 'c4-err-02',
      courseId: 'c4',
      kind: 'nota-de-fuente',
      location: '#08 Combustibles en Aeropuertos (250 UIT)',
      sourceText: 'La fuente imprime literalmente **US$ 405,027**.',
      correction: 'Con `1 UIT = US$ 1,620.51`, el cálculo exacto `250 × 1,620.51` es **US$ 405,128** (`405,127.50`).',
      sourceRef: 'Guía Pág. 4 · PPT Lám. 10',
    },
    {
      id: 'c4-err-03',
      courseId: 'c4',
      kind: 'nota-de-fuente',
      location: '#02 Vida Ley Trabajadores (Base Legal)',
      sourceText: 'El cuerpo del texto cita **DU N° 044-2019** y el paréntesis final de normas imprime **DU N° 009-2019**.',
      correction: 'Se conservan ambas referencias literales; la norma sustantiva que introdujo la obligatoriedad desde el 1.° día es el **DU N° 044-2019** (reglamentado por DS N° 009-2020-TR).',
      sourceRef: 'Guía Pág. 2',
    },
    {
      id: 'c4-err-04',
      courseId: 'c4',
      kind: 'nota-de-fuente',
      location: '#03 Seguro del Sistema Privado de Pensiones (Base Legal)',
      sourceText: 'La Guía imprime textualmente **DS N° 054-097EF**.',
      correction: 'Se preserva la cita literal de la fuente (errata tipográfica de edición en el documento base).',
      sourceRef: 'Guía Pág. 2',
    },
  ],
};
