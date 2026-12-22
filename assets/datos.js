/* Único archivo de contenido. Cada texto es [español, inglés].
   Para agregar un proyecto, copia un bloque de "proyectos" y cambia sus datos: aparece solo en buscador, filtros y ficha. */
window.DATOS = {
  contacto: { wa: '525579198319', tel: '+52 55-7919-8319', mail: 'fernando.gomez2201@gmail.com', li: 'https://www.linkedin.com/in/fer-gomez' },
  rol: ['Director / Gerente Senior de TI LATAM', 'LATAM IT Director / Senior IT Manager'],
  resumen: [
    'Más de 20 años de trayectoria, 16 en dirección y gerencia de TI en multinacionales de México, Perú y Colombia, con reporte a corporativos en Francia, España y Reino Unido.',
    'More than 20 years of experience, 16 of them leading IT at multinationals in Mexico, Peru and Colombia, reporting to headquarters in France, Spain and the United Kingdom.'],
  areas: { erp: ['ERP', 'ERP'], ciber: ['Ciberseguridad', 'Cybersecurity'], ia: ['IA', 'AI'], ope: ['Operación', 'Operations'] },

  /* antes y despues: valores para dibujar las barras (0 a 100) */
  resultados: [
    { area: 'erp', n: ['3 min', '3 min'], t: ['para emitir una factura', 'to issue an invoice'], a: ['48 horas', '48 hours'], d: ['3 min', '3 min'], pa: 100, pd: 0.4, c: ['Facturación electrónica en 3 países: SAT, SUNAT y DIAN', 'E-invoicing in 3 countries: SAT, SUNAT and DIAN'] },
    { area: 'ia', n: ['−70%', '−70%'], t: ['en preparar reportes financieros', 'in financial report preparation'], a: ['Base', 'Baseline'], d: ['30%', '30%'], pa: 100, pd: 30, c: ['Consultas a NetSuite en lenguaje natural con Claude (MCP)', 'Plain-language NetSuite queries with Claude (MCP)'], p: 'netsuite-mcp' },
    { area: 'erp', n: ['90%', '90%'], t: ['de adopción de módulos clave del ERP', 'adoption of key ERP modules'], a: ['25%', '25%'], d: ['90%', '90%'], pa: 25, pd: 90, c: ['Un solo modelo de gobierno para 3 países', 'One governance model across 3 countries'] },
    { area: 'erp', n: ['−60%', '−60%'], t: ['en tiempos de proceso', 'in process times'], a: ['Base', 'Baseline'], d: ['40%', '40%'], pa: 100, pd: 40, c: ['Dynamics 365 para 300 usuarios, con 99.7% de disponibilidad', 'Dynamics 365 for 300 users, with 99.7% availability'], p: 'erp-app' },
    { area: 'erp', n: ['−50%', '−50%'], t: ['en incidentes', 'in incidents'], a: ['Base', 'Baseline'], d: ['50%', '50%'], pa: 100, pd: 50, c: ['Un ERP en lugar de hojas de cálculo y sistemas aislados', 'One ERP instead of spreadsheets and disconnected systems'], p: 'erp-app' },
    { area: 'ciber', n: ['90%', '90%'], t: ['de 75 controles ISO 27001 desplegados', 'of 75 ISO 27001 controls deployed'], a: ['Total', 'Total'], d: ['90%', '90%'], pa: 100, pd: 90, c: ['Desplegados sin interrumpir la operación', 'Deployed without disrupting operations'] },
    { area: 'ciber', n: ['99%', '99%'], t: ['de los procesos sin observaciones', 'of processes with no findings'], a: ['Total', 'Total'], d: ['99%', '99%'], pa: 100, pd: 99, c: ['Auditoría interna y diagnóstico de brechas de cierre', 'Internal audit and closing gap assessment'] },
    { area: 'ope', n: ['94%', '94%'], t: ['de satisfacción de usuarios', 'user satisfaction'], a: ['60%', '60%'], d: ['94%', '94%'], pa: 60, pd: 94, c: ['Service desk con KPIs y niveles de servicio ITIL', 'Service desk with ITIL KPIs and service levels'] },
    { area: 'ope', n: ['12', '12'], t: ['campus con el mismo modelo operativo', 'campuses on one operating model'], a: ['3', '3'], d: ['12', '12'], pa: 25, pd: 100, c: ['Crecimiento en 5 años con un modelo replicable', 'Five years of growth on a replicable model'] },
    { area: 'ope', n: ['90%', '90%'], t: ['de funciones de LMS y CRM en uso', 'of LMS and CRM features in use'], a: ['20%', '20%'], d: ['90%', '90%'], pa: 20, pd: 90, c: ['Reconfiguración, capacitación y plan de adopción', 'Reconfiguration, training and an adoption plan'] }
  ],

  preguntas: [
    [['¿Cuánto tarda una factura?', 'How long does an invoice take?'], '3 min', ['Tomaba 48 horas. La emisión quedó automatizada en 3 países.', 'It used to take 48 hours. Issuing is now automated in 3 countries.']],
    [['¿Cuándo sale el reporte?', 'When is the report ready?'], '−70%', ['del tiempo de preparación, con consultas al ERP en lenguaje natural.', 'preparation time, with plain-language queries to the ERP.']],
    [['¿Y si se cae el ERP?', 'What if the ERP goes down?'], '99.7%', ['de disponibilidad del ERP, y un DRP con RTO y RPO definidos.', 'ERP availability, plus a DRP with defined RTO and RPO.']],
    [['¿Pasamos la auditoría?', 'Will we pass the audit?'], '99%', ['de los procesos sin observaciones en la auditoría interna ISO 27001.', 'of processes with no findings in the internal ISO 27001 audit.']],
    [['¿La gente usa el sistema?', 'Do people use the system?'], '90%', ['de adopción de los módulos clave del ERP. Empezó en 25%.', 'adoption of key ERP modules. It started at 25%.']],
    [['¿Podemos gastar menos?', 'Can we spend less?'], '−6%', ['de OPEX de TI, con 100% de los SLA cumplidos.', 'IT OPEX, with 100% of SLAs met.']],
    [['¿Y si nos fusionamos?', 'What if we merge?'], ['9 unidades', '9 units'], ['de negocio integradas tras una fusión, con 100% de continuidad operativa.', 'integrated after a merger, with 100% operational continuity.']]
  ],

  etapas: [
    { y: '2009', ini: 2009.6, fin: 2020.6, f: ['Agosto 2009 a agosto 2020', 'August 2009 to August 2020'], r: ['Subdirector de TI', 'IT Sub-Director'], s: ['Red educativa internacional · México, con reporte a Reino Unido', 'International school network · Mexico, reporting to the UK'],
      n: '94%', nl: ['de satisfacción de usuarios, desde 60%', 'user satisfaction, up from 60%'],
      l: [['Escalé la infraestructura de 3 a 12 campus en 5 años con un modelo operativo replicable.', 'Scaled infrastructure from 3 to 12 campuses in 5 years with a replicable operating model.'],
          ['Implementé el ERP corporativo, el CRM y el LMS para más de 900 usuarios.', 'Implemented the corporate ERP, CRM and LMS for 900+ users.'],
          ['Optimicé 12% un presupuesto de TI de hasta $2 MM MXN.', 'Optimized an IT budget of up to $2M MXN by 12%.']] },
    { y: '2020', ini: 2020.85, fin: 2025.6, f: ['Noviembre 2020 a agosto 2025', 'November 2020 to August 2025'], r: ['Gerente de TI LATAM', 'IT Manager LATAM'], s: ['Multinacional de agua y gestión ambiental · México y Colombia, con reporte a Francia y España', 'Water and environmental services multinational · Mexico and Colombia, reporting to France and Spain'],
      n: '99.7%', nl: ['de disponibilidad del ERP para 300 usuarios', 'ERP availability for 300 users'],
      l: [['Lideré la integración tecnológica de una fusión: 9 unidades de negocio con 100% de continuidad operativa.', 'Led the technology integration of a merger: 9 business units with 100% operational continuity.'],
          ['Implementé Dynamics 365 en 18 meses: −60% en tiempos de proceso y −50% en incidentes.', 'Implemented Dynamics 365 in 18 months: −60% process times and −50% incidents.'],
          ['Administré $22 MM MXN de CAPEX y reduje 6% un OPEX de $5 MM MXN anuales.', 'Managed $22M MXN in CAPEX and cut a $5M MXN annual OPEX by 6%.']] },
    { y: '2025', ini: 2025.6, fin: 2026.33, f: ['Agosto 2025 a abril 2026', 'August 2025 to April 2026'], r: ['LATAM IT Manager', 'LATAM IT Manager'], s: ['Grupo regional con 3 unidades de negocio · México, Perú y Colombia', 'Regional group with 3 business units · Mexico, Peru and Colombia'],
      n: '−70%', nl: ['en preparar reportes financieros', 'in financial report preparation'],
      l: [['Conecté NetSuite con Claude (MCP), con reconocimiento global de innovación.', 'Connected NetSuite to Claude (MCP), earning global innovation recognition.'],
          ['Bajé la emisión de facturas de 48 horas a 3 minutos en 3 países.', 'Cut invoice issuance from 48 hours to 3 minutes in 3 countries.'],
          ['Implanté el SGSI ISO 27001:2022 en 4 meses.', 'Implemented the ISO 27001:2022 ISMS in 4 months.']] },
    { y: '2026', ini: 2026.33, fin: 2027, f: ['Mayo 2026 a la fecha', 'May 2026 to present'], r: ['Director / Gerente Senior de TI LATAM', 'LATAM IT Director / Senior IT Manager'], s: ['Consultoría independiente para firmas legales y organizaciones gremiales · México', 'Independent consulting for law firms and trade associations · Mexico'],
      n: '90%', nl: ['de 75 controles ISO 27001 desplegados', 'of 75 ISO 27001 controls deployed'],
      l: [['Puse en marcha la gestión documental de una firma legal: 35 usuarios en 5 meses.', 'Launched document management at a law firm: 35 users in 5 months.'],
          ['Cerré la auditoría interna con 99% de los procesos sin observaciones.', 'Closed the internal audit with no findings in 99% of processes.'],
          ['Llevé el uso de LMS y CRM de 20% a 90% de sus funciones en una organización gremial.', 'Raised LMS and CRM usage from 20% to 90% of features at a trade association.']] }
  ],

  temas: [
    { id: 'gob', n: ['Gobierno y portafolio', 'Governance and portfolio'], q: '', e: [
      [['Estrategia y gobierno de TI', 'IT strategy and governance'], ['ITIL, TOGAF y reporte a Consejo', 'ITIL, TOGAF and Board reporting']],
      [['Presupuesto y proveedores', 'Budget and vendors'], ['CAPEX, OPEX y 100% de SLA cumplidos', 'CAPEX, OPEX and 100% of SLAs met']],
      [['PMO y portafolio', 'PMO and portfolio'], ['Gestión predictiva y ágil', 'Predictive and agile delivery']],
      [['Gestión del cambio', 'Change management'], ['Adopción de 25% a 90%', 'Adoption from 25% to 90%']]] },
    { id: 'erp', n: ['ERP y transformación', 'ERP and transformation'], q: 'ERP', e: [
      [['ERP e integraciones', 'ERP and integrations'], ['NetSuite, Dynamics, SAP y JD Edwards', 'NetSuite, Dynamics, SAP and JD Edwards']],
      [['Transformación digital', 'Digital transformation'], ['Movilidad y autogestión de clientes', 'Mobility and customer self-service']],
      [['Integración en fusiones', 'Merger integration'], ['IT/OT de 9 unidades', 'IT/OT across 9 units']]] },
    { id: 'seg', n: ['Seguridad y continuidad', 'Security and continuity'], q: 'ISO', e: [
      [['Ciberseguridad y riesgos', 'Cybersecurity and risk'], ['ISO 27001:2022, MFA, PAM y EDR', 'ISO 27001:2022, MFA, PAM and EDR']],
      [['Continuidad de negocio', 'Business continuity'], ['DRP con RTO y RPO definidos', 'DRP with defined RTO and RPO']]] },
    { id: 'inf', n: ['Infraestructura e IA', 'Infrastructure and AI'], q: 'IA', qe: 'AI', e: [
      [['IA aplicada', 'Applied AI'], ['MCP, Claude y reportes automáticos', 'MCP, Claude and automated reports']],
      [['Nube híbrida', 'Hybrid cloud'], ['AWS, Azure y Google Cloud', 'AWS, Azure and Google Cloud']],
      [['Infraestructura y service desk', 'Infrastructure and service desk'], ['Satisfacción de 60% a 94%', 'Satisfaction from 60% to 94%']]] }
  ],

  filtros: {
    tec: [['Tecnología', 'Technology'], { netsuite: 'NetSuite', dynamics: 'Dynamics 365', claude: 'Claude (MCP)', movil: ['App móvil', 'Mobile app'], nube: ['Nube', 'Cloud'] }],
    sec: [['Sector', 'Sector'], { multi: ['Multinacional', 'Multinational'], agua: ['Agua y medio ambiente', 'Water and environment'], legal: ['Legal', 'Legal'] }],
    res: [['Resultado', 'Outcome'], { tiempo: ['Ahorro de tiempo', 'Time saved'], disp: ['Disponibilidad', 'Availability'], cumpl: ['Cumplimiento', 'Compliance'] }]
  },

  proyectos: [
    { id: 'netsuite-mcp', color: 'coral', tec: ['netsuite', 'claude'], sec: ['multi'], res: ['tiempo'],
      t: ['Conector NetSuite y Claude (MCP)', 'NetSuite and Claude connector (MCP)'], c: ['IA aplicada a finanzas', 'Applied AI for finance'], est: ['Implementado', 'Implemented'],
      n: '−70%', nl: ['de tiempo por reporte financiero', 'time per financial report'], rec: ['Reconocimiento global de innovación', 'Global innovation recognition'],
      reto: ['Finanzas, Operaciones y Dirección dependían de exportar datos y armar cada reporte a mano en hojas de cálculo.', 'Finance, Operations and Leadership relied on exporting data and building every report by hand in spreadsheets.'],
      sol: ['Un conector para preguntar al ERP en lenguaje natural, con los mismos permisos del rol de cada usuario. NetSuite calcula; la IA pregunta y explica.', 'A connector to ask the ERP in plain language, with the same permissions as each user’s role. NetSuite calculates; the AI asks and explains.'],
      k: [['3.0 → 0.9 h', ['por reporte, modelo del caso', 'per report, case model']], ['3', ['países: México, Perú y Colombia', 'countries: Mexico, Peru and Colombia']], ['ROI 153%', ['a 3 años, proyección del caso', 'over 3 years, case projection']]],
      url: 'netsuite-claude-mcp' },
    { id: 'erp-app', color: 'lima', tec: ['dynamics', 'movil', 'nube'], sec: ['agua'], res: ['tiempo', 'disp'],
      t: ['ERP Dynamics y app móvil', 'Dynamics ERP and mobile app'], c: ['Transformación digital', 'Digital transformation'], est: ['Implementado', 'Implemented'],
      n: '−60%', nl: ['en tiempos de proceso', 'in process times'],
      reto: ['Procesos manuales, hojas de cálculo y sistemas aislados para dar servicio en campo.', 'Manual processes, spreadsheets and disconnected systems behind field services.'],
      sol: ['Dynamics 365 como sistema único y una app móvil conectada: trazabilidad de servicios, documentación regulatoria y portal de clientes.', 'Dynamics 365 as the single system plus a connected mobile app: service traceability, regulatory documents and a customer portal.'],
      k: [['99.7%', ['de disponibilidad del ERP', 'ERP availability']], ['300', ['usuarios en 18 meses', 'users in 18 months']], ['$22 MM', ['MXN: 19 del ERP y 3 de la app', 'MXN: 19 for the ERP, 3 for the app']]],
      url: 'erp-dynamics-app' },
    { id: 'drp', color: 'cielo', tec: ['netsuite', 'nube'], sec: ['multi'], res: ['disp', 'cumpl'],
      t: ['DRP con RTO y RPO', 'DRP with RTO and RPO'], c: ['Continuidad de negocio, ISO 22301', 'Business continuity, ISO 22301'], est: ['Diseño del plan', 'Plan design'],
      n: '72 h', nl: ['de operación autónoma por unidad', 'of autonomous operation per unit'],
      reto: ['Si el ERP en la nube deja de responder, 9 unidades de negocio se quedan sin vender, recibir ni facturar.', 'If the cloud ERP stops responding, 9 business units can no longer sell, receive or invoice.'],
      sol: ['Un modo degradado local para cada unidad, colas que no pierden transacciones y una copia propia de los datos.', 'A local degraded mode for each unit, queues that never lose a transaction and an independent copy of the data.'],
      k: [['99.7%', ['disponibilidad de negocio, meta', 'business availability, target']], ['RTO ≤ 1 h', ['para lo que controla la empresa', 'for what the company controls']], ['RPO 0', ['en las integraciones', 'across integrations']]],
      url: 'drp-rto-rpo' },
    { id: 'documental', color: 'salvia', tec: ['nube'], sec: ['legal'], res: ['tiempo', 'cumpl'],
      t: ['Gestión documental', 'Document management'], c: ['Digitalización, base para ISO 27001', 'Digitalization, foundation for ISO 27001'], est: ['Implementado', 'Implemented'],
      n: ['5 meses', '5 months'], nl: ['para centralizar los documentos de una firma legal', 'to centralize a law firm’s documents'],
      reto: ['Expedientes dispersos en correo, discos y papel, sin control de quién los consulta.', 'Case files scattered across email, drives and paper, with no control over who opens them.'],
      sol: ['Un repositorio único con acceso por rol, clasificación de la información y retención documental.', 'A single repository with role-based access, information classification and document retention.'],
      k: [['35', ['usuarios en la plataforma', 'users on the platform']], ['−70%', ['en búsqueda, estimado', 'search time, estimated']], ['ISO 27001', ['como marco de cumplimiento', 'as the compliance framework']]],
      url: 'gestion-documental' }
  ],

  formacion: [
    [['Maestría en Seguridad en Tecnologías de la Información', 'Master’s in Information Security'], '2014–2016'],
    [['Licenciatura en Informática Administrativa', 'Bachelor’s in Administrative Informatics'], '2003–2005'],
    [['Fundamentals of Predictive Project Management', 'Fundamentals of Predictive Project Management'], '2026'],
    [['Fundamentals of Agile Project Management', 'Fundamentals of Agile Project Management'], '2026'],
    [['AWS Cloud Practitioner Essentials', 'AWS Cloud Practitioner Essentials'], '2026'],
    [['Introduction to Agentic AI on AWS', 'Introduction to Agentic AI on AWS'], '2026'],
    [['Español nativo, inglés conversacional y de negocios certificado', 'Native Spanish, certified conversational and business English'], '']
  ],

  faq: [
    [['¿Qué puestos te interesan?', 'What roles are you looking for?'], ['Director de TI o Gerente Senior de TI en empresas medianas y multinacionales con operación en México y LATAM.', 'IT Director or Senior IT Manager at mid-size and multinational companies operating in Mexico and LATAM.']],
    [['¿Dónde estás y en qué países has trabajado?', 'Where are you based, and which countries have you covered?'], ['Vivo en Ciudad de México. He dirigido TI en México, Perú y Colombia, con reporte a Francia, España y Reino Unido.', 'I live in Mexico City. I have led IT in Mexico, Peru and Colombia, reporting to France, Spain and the United Kingdom.']],
    [['¿Qué tamaño de equipo y presupuesto has manejado?', 'What team and budget sizes have you managed?'], ['Equipos de hasta 15 personas, $22 MM MXN de CAPEX en proyectos, $5 MM MXN de OPEX anual y operaciones de hasta 900 usuarios.', 'Teams of up to 15 people, $22M MXN in project CAPEX, $5M MXN in annual OPEX and operations of up to 900 users.']],
    [['¿Con qué ERP tienes experiencia?', 'Which ERPs have you worked with?'], ['NetSuite, Dynamics, SAP y JD Edwards. Implementé Dynamics 365 para 300 usuarios y estandaricé NetSuite en 3 países.', 'NetSuite, Dynamics, SAP and JD Edwards. I implemented Dynamics 365 for 300 users and standardized NetSuite in 3 countries.']],
    [['¿Qué has hecho con ISO 27001?', 'What have you done with ISO 27001?'], ['Implanté un SGSI ISO 27001:2022 en 4 meses y desplegué 90% de 75 controles sin detener la operación.', 'I implemented an ISO 27001:2022 ISMS in 4 months and deployed 90% of 75 controls without stopping operations.']]
  ]
};
