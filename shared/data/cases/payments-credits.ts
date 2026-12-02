// shared/data/cases/payments-credits.ts
// Copy and media for the scene-based case page of /work/payments-credits (ES + EN).
// Source of truth for the facts: the-cy-studio-core/proyectos/the-cy-studio/caso-pagos-y-creditos.md;
// scene layout: Figma XgU8eONh0EgCJmB5i6lZi4, page «Portfolio · Escenas», frames «Scene v2 …».
// Every screen under /images/work/payments-credits/ is a cleaned duplicate: no real names, no employer
// or third-party brand. Keep it that way when adding images.
import type { CaseStudy, SceneImage } from '#shared/types/caseStudy'
import type { LocalizedText } from '#shared/types/content'

const L = (es: string, en: string): LocalizedText => ({ es, en })
const IMG = (name: string) => `/images/work/payments-credits/${name}.webp`

const screen = (name: string, alt: LocalizedText, width = 1920, height = 1080): SceneImage => ({ src: IMG(name), alt, width, height })
const focus = (img: SceneImage, x: number, y: number, zoom: number): SceneImage => ({ ...img, focus: [x, y, zoom] })
const box = (img: SceneImage, w: number, h: number): SceneImage => ({ ...img, box: [w, h] })

export const paymentsCase: CaseStudy = {
  slug: 'payments-credits',
  footnote: L('Pantallas reales con datos anonimizados.', 'Real screens with anonymized data.'),

  hero: {
    tag: L('Caso de estudio · Producto digital', 'Case study · Digital product'),
    title: L('Sistema de pagos y créditos', 'Payments and credit system'),
    line: L(
      'Diseño UX/UI de un sistema que unifica pagos, créditos y ocho operaciones contables sin hojas de cálculo.',
      'UX/UI design of a system that brings payments, credits and eight accounting operations together, without spreadsheets.',
    ),
    // The role shown is the work item's own (`work_items.role`), the same list as /work/payments-credits,
    // so the two pages cannot differ. This line only stands in if the item fails to load.
    role: L('Diseñador UX/UI', 'UX/UI Designer'),
    facts: [
      { label: L('Equipo', 'Team'), value: L('+5 diseñadores · +8 devs', '5+ designers · 8+ developers') },
      { label: L('Periodo', 'Period'), value: L('2024–2026 · lanzado en 2025', '2024–2026 · launched in 2025') },
      { label: L('Plataforma', 'Platform'), value: L('Web, escritorio y móvil', 'Web, desktop and mobile') },
    ],
    // The four results sit in the first screen, next to the facts: a recruiter reads them without scrolling.
    statsNote: L(
      'Plataforma principal desde 2025 para los créditos de una financiera.',
      "The main platform since 2025 for a financial institution's credits.",
    ),
    stats: [
      { value: '+4,000', label: L('negocios afiliados', 'affiliated businesses') },
      { value: L('5–8 días', '5–8 days'), label: L('de aprobación a apertura, según la documentación', 'from approval to opening, per the documentation') },
      { value: '8', label: L('operaciones contables', 'accounting operations') },
      { value: '21', label: L('pasos de recorrido guiado', 'guided tour steps') },
    ],
    // animos.app loop (Grid Dive, approved by Carlos 2026-11-25), 1080p web encode of the master in Drive
    // `Proyectos/the CY studio · Portafolio/animos/caso-pagos-hero/`. `poster` is its frame at 4 s.
    poster: screen('hero-poster', L('Pantallas del sistema en movimiento sobre fondo cobalto', 'System screens in motion on a cobalt background')),
    video: '/videos/work/payments-credits/hero.mp4',
  },

  scenes: [
    {
      kind: 'discovery',
      tag: L('El problema', 'The problem'),
      title: L('Seis hallazgos antes de diseñar', 'Six findings before designing'),
      context: L(
        'La red de negocios afiliados de una financiera procesa pagos de servicios, remesas, servicios municipales, telefonía y ventas por catálogo.',
        "A financial institution's network of affiliated businesses processes utility payments, remittances, municipal services, telecom and catalog sales.",
      ),
      line: L(
        'Sesiones con contabilidad sobre hojas y vouchers reales, y visitas de campo con coordinadores.',
        'Sessions with accounting over real spreadsheets and vouchers, and field visits with coordinators.',
      ),
      findings: [
        L('No había sistema: todo era manual.', 'There was no system: everything was manual.'),
        L('Las gestiones no tenían seguimiento.', 'Requests had no tracking.'),
        L('Abrir un negocio afiliado era lento.', 'Opening an affiliated business was slow.'),
        L('Datos repetidos entre tablas y hojas.', 'Data repeated across tables and sheets.'),
        L('Vouchers con datos viejos o de más.', 'Vouchers with outdated or extra data.'),
        L('Faltaban documentos para trasladar fondos.', 'Documents needed to transfer funds were missing.'),
      ],
    },

    {
      kind: 'process',
      tag: L('Cómo se hizo', 'How it was made'),
      title: L('Ciclos cortos con el área contable', 'Short cycles with the accounting team'),
      stages: [
        { name: L('Empatizar', 'Empathize'), text: L('Hojas y vouchers reales; visitas de campo.', 'Real sheets and vouchers; field visits.') },
        { name: L('Definir', 'Define'), text: L('Roles, módulos y datos críticos.', 'Roles, modules and critical data.') },
        { name: L('Idear', 'Ideate'), text: L('Propuestas comparables en Figma.', 'Comparable proposals in Figma.') },
        { name: L('Prototipar', 'Prototype'), text: L('Varios prototipos hasta el indicado.', 'Several prototypes until the right one.') },
        { name: L('Probar', 'Test'), text: L('Contabilidad, piloto en campo y QA.', 'Accounting, field pilot and QA.') },
      ],
      team: [
        { name: L('Diseño UX/UI · mi rol', 'UX/UI design · my role'), text: L('Tablas e interacciones, vouchers, ayuda, aumento de bolsón, componentes del sistema de diseño y componentes para ambos dashboards.', 'Tables and interactions, vouchers, help, the bolsón increase, design system components and components for both dashboards.'), mine: true },
        { name: L('Área contable', 'Accounting team'), text: L('Datos críticos y validación sobre el prototipo.', 'Critical data and validation on the prototype.'), mine: false },
        { name: L('Jefaturas de UX, CX y UI', 'UX, CX and UI leads'), text: L('Lineamientos, QA interno y aprobación final.', 'Guidelines, internal QA and final approval.'), mine: false },
      ],
      teamNote: L('Equipo: +5 diseñadores y +8 programadores', 'Team: 5+ designers and 8+ developers'),
    },

    // User personas, one per real role. Name, age and photo are an illustrative archetype (photos generated
    // with Gemini, no real person); what each one thinks, needs and lacks comes from the sessions with
    // accounting, the field visits with coordinators and the pilot (case draft in the core). The same
    // four live in FigJam 8lZkm5kloZHBNynyCgPPCU, section «User personas».
    {
      kind: 'users',
      tag: L('User personas', 'User personas'),
      title: L('Cuatro personas, un mismo ecosistema', 'Four personas, one ecosystem'),
      line: L('Una persona por cada rol real del sistema.', 'One persona for each real role in the system.'),
      roles: [
        {
          name: L('Administración', 'Administration'),
          persona: {
            who: L('Ricardo · 44 años', 'Ricardo · 44'),
            photo: screen('persona-ricardo', L('Ricardo revisa gráficas de la red en su laptop', 'Ricardo checks network charts on his laptop'), 1024, 1024),
            context: L('Oficina central, en escritorio y móvil.', 'Head office, on desktop and mobile.'),
            tasks: L('Gestión global, negocio individual, comité, alertas, comisiones y reportería.', 'Global management, single business, committee, alerts, commissions and reporting.'),
            quote: L('Necesito ver cómo va toda la red sin pedirle un reporte a cada área.', 'I need to see how the whole network is doing without asking each team for a report.'),
            goal: L('Ver el estado de cada negocio afiliado y decidir con datos al día.', 'See the status of every affiliated business and decide with up-to-date data.'),
            change: L('Un panel con indicadores y gráficas de toda la red.', 'One panel with indicators and charts for the whole network.'),
          },
          pain: L('Operación manual, sin seguimiento central.', 'Manual operation, no central tracking.'),
          image: focus(screen('admin', L('Panel de administración de la red', 'Network administration dashboard')), 98.6, 0, 1.058),
        },
        {
          name: L('Coordinación', 'Coordination'),
          persona: {
            who: L('Luis · 29 años', 'Luis · 29'),
            photo: screen('persona-luis-camisa', L('Luis, con chumpa azul y camisa blanca, consulta su teléfono en la calle, con su motocicleta detrás', 'Luis, in a navy jacket and white shirt, checks his phone on the street, his motorcycle behind him'), 1024, 1024),
            context: L('En campo, desde el móvil.', 'In the field, on his phone.'),
            tasks: L('Pre-registro, solicitud, seguimiento de cada negocio asignado y aumento de bolsón.', 'Pre-registration, application, follow-up of each assigned business and the bolsón increase.'),
            quote: L('Lleno la solicitud en papel y después tengo que volver al negocio para saber en qué quedó.', 'I fill in the application on paper, then I have to go back to the business to find out where it stands.'),
            goal: L('Registrar solicitudes y dar seguimiento ágil en campo.', 'Log requests and follow up quickly in the field.'),
            change: L('Solicitud y seguimiento desde el móvil; el aumento de bolsón, en un flujo por etapas.', 'Applications and follow-up from the phone; the bolsón increase as a staged flow.'),
          },
          pain: L('Papel y visitas repetidas, sin trazabilidad.', 'Paper and repeat visits, no traceability.'),
          image: focus(screen('bolson-1-solicitud', L('Vista del coordinador sobre un negocio afiliado', "Coordinator's view of an affiliated business"), 3840, 2160), 50, 50, 1.6),
        },
        {
          name: L('Negocio afiliado', 'Affiliated business'),
          persona: {
            who: L('Rosa · 52 años', 'Rosa · 52'),
            photo: screen('persona-rosa', L('Rosa cobra un servicio en la computadora de su mostrador', 'Rosa takes a bill payment on the computer at her counter'), 1024, 1024),
            context: L('Su negocio, casi siempre en una computadora de escritorio. Experiencia técnica variada.', 'Her business, usually on a desktop computer. Varied technical experience.'),
            tasks: L('Cobros en 8 categorías de facturadores, saldo, día de pago, historial, delegados y gestiones.', 'Payments across 8 biller categories, balance, payment day, history, delegates and requests.'),
            quote: L('Ya entregué todo, pero nadie me dice en qué va mi solicitud.', 'I already handed everything in, but nobody tells me where my request stands.'),
            goal: L('Operar cobros de forma simple y saber en qué estado está cada gestión.', 'Run payments simply and know the status of every request.'),
            change: L('Un panel con bolsón y próximo pago, recorrido guiado al primer ingreso y videotutoriales.', 'A panel with bolsón and next payment, a guided tour on the first visit and video tutorials.'),
          },
          pain: L('Apertura lenta y gestiones sin seguimiento.', 'Slow opening and untracked requests.'),
          image: focus(screen('negocio-globo', L('Panel del negocio afiliado', 'Affiliated business panel'), 3840, 2000), 100, 18, 1.6),
        },
        {
          name: L('Contabilidad', 'Accounting'),
          persona: {
            who: L('Andrea · 35 años', 'Andrea · 35'),
            photo: screen('persona-andrea', L('Andrea revisa operaciones en su computadora junto a comprobantes impresos', 'Andrea reviews operations on her computer next to printed receipts'), 1024, 1024),
            context: L('Oficina central, en escritorio.', 'Head office, on desktop.'),
            tasks: L('Resumen general, 8 operaciones, reversas e historial.', 'Overview, 8 operations, reversals and history.'),
            quote: L('Copio los mismos datos en varias hojas y aun así me falta el comprobante.', "I copy the same data into several sheets and I'm still missing the receipt."),
            goal: L('Ver los datos clave de cada operación, validar comprobantes y conciliar sin hojas externas.', 'See the key data of every operation, check receipts and reconcile without outside spreadsheets.'),
            change: L('Una misma tabla para las 8 operaciones, con 3 columnas fijas y fila expandible.', 'One table for all 8 operations, with 3 fixed columns and an expandable row.'),
          },
          pain: L('Hojas con datos repetidos, vouchers viejos y documentos faltantes.', 'Sheets with repeated data, outdated vouchers and missing documents.'),
          image: focus(screen('f2-sobrante', L('Tabla contable de sobrante y faltante', 'Accounting overage and shortage table'), 3892, 2264), 97.5, 0, 1.12),
        },
      ],
      note: L(
        'Personas arquetipo: nombre, edad y foto (generada con IA) son ilustrativos. Lo que piensan, necesitan y les duele sale de las sesiones con contabilidad, las visitas de campo con coordinadores y el piloto con negocios afiliados.',
        'Archetype personas: name, age and photo (AI-generated) are illustrative. What they think, need and struggle with comes from the sessions with accounting, the field visits with coordinators and the pilot with affiliated businesses.',
      ),
    },

    // The FigJam maps (8lZkm5kloZHBNynyCgPPCU): module map by role and the three user flows, exported per
    // language at 1x (module map, bolsón) or 1.2x (the 2012 px flows).
    {
      kind: 'maps',
      tag: L('Mapas', 'Maps'),
      title: L('Arquitectura y flujos de usuario', 'Architecture and user flows'),
      line: L('El mapa de módulos por rol y los tres flujos que ordenaron el diseño.', 'The module map by role and the three flows that shaped the design.'),
      maps: [
        {
          name: L('Mapa de módulos por rol', 'Module map by role'),
          text: L('Un solo sistema con una vista por rol, más el expediente legal de cada negocio.', "One system with a view per role, plus each business's legal file."),
          image: {
            es: screen('mapa-modulos-es', L('Mapa de módulos: negocio afiliado, coordinación, administración, contabilidad y documentación legal', 'Module map: affiliated business, coordination, administration, accounting and legal documents'), 2468, 1936),
            en: screen('mapa-modulos-en', L('Mapa de módulos: negocio afiliado, coordinación, administración, contabilidad y documentación legal', 'Module map: affiliated business, coordination, administration, accounting and legal documents'), 2468, 1936),
          },
        },
        {
          name: L('Flujo de contabilidad', 'Accounting flow'),
          text: L('Registrar, revisar y reversar cualquiera de las ocho operaciones sobre la misma tabla.', 'Record, review and reverse any of the eight operations on the same table.'),
          image: {
            es: screen('mapa-contabilidad-es', L('Flujo de contabilidad: resumen, operación, nueva operación, detalle, reversa e historial', 'Accounting flow: overview, operation, new operation, detail, reversal and history'), 2511, 1180),
            en: screen('mapa-contabilidad-en', L('Flujo de contabilidad: resumen, operación, nueva operación, detalle, reversa e historial', 'Accounting flow: overview, operation, new operation, detail, reversal and history'), 2511, 1180),
          },
        },
        {
          name: L('Aumento de bolsón', 'Bolsón increase'),
          text: L('Coordinador, analista y supervisor en carriles, con el camino alterno, el de error y sus reglas.', 'Coordinator, analyst and supervisor in lanes, with the alternate path, the error path and its rules.'),
          image: {
            es: screen('mapa-bolson-es', L('Flujo de aumento de bolsón en carriles por rol', 'Bolsón increase flow in lanes by role'), 3144, 1656),
            en: screen('mapa-bolson-en', L('Flujo de aumento de bolsón en carriles por rol', 'Bolsón increase flow in lanes by role'), 3144, 1656),
          },
        },
        {
          name: L('Primer ingreso y ayuda', 'First visit and help'),
          text: L('El negocio afiliado recibe el recorrido en globos al entrar y consulta videotutoriales cuando los necesita.', 'The affiliated business gets the tooltip tour on arrival and opens video tutorials when it needs them.'),
          image: {
            es: screen('mapa-ayuda-es', L('Flujo de primer ingreso y ayuda del negocio afiliado', 'First visit and help flow of the affiliated business'), 2511, 1180),
            en: screen('mapa-ayuda-en', L('Flujo de primer ingreso y ayuda del negocio afiliado', 'First visit and help flow of the affiliated business'), 2511, 1180),
          },
        },
      ],
      note: L('Diagramas redibujados en FigJam para este portafolio; reflejan el proyecto real.', 'Diagrams redrawn in FigJam for this portfolio; they reflect the real project.'),
    },

    // Opener of the product part: a dark band with the accounting screen under one line. Not pinned
    // (Carlos, 2026-11-25): the page keeps its pinned scenes for the table and the dashboards.
    {
      kind: 'threshold',
      image: screen('f2-sobrante', L('Tabla contable de sobrante y faltante', 'Accounting overage and shortage table'), 3892, 2264),
      line: L('Contabilidad opera y concilia cada movimiento *sin hojas de cálculo*.', 'Accounting runs and reconciles every transaction *without spreadsheets*.'),
    },

    // The six steps of the accounting flow (overview, operation table, new operation, row detail, reversal,
    // history) grouped in four stops, each one with the design decision behind it.
    {
      kind: 'decisions',
      tag: L('Arquitectura y decisiones', 'Architecture and decisions'),
      title: L('Operar y conciliar: cada paso, una decisión', 'Run and reconcile: each step, one decision'),
      // Step 1 is the table itself: the summary cards, then three fixed columns with the rest sliding behind
      // them through the three real scroll states of the capture.
      table: {
        cards: screen('resumen-tarjetas', L('Resumen general con los totales del periodo', 'Overview with the totals of the period'), 2816, 291),
        fixed: screen('tabla-fija', L('Columnas fijas: usuario, bolsón y negocio afiliado', 'Fixed columns: user, bolsón and affiliated business'), 1383, 424),
        states: [
          screen('tabla-cols-1', L('Al inicio: saldo inicial, operatoria, confronta de bancos y pago manual', 'At the start: opening balance, operations, bank reconciliation and manual payment'), 1390, 424),
          screen('tabla-cols-2', L('A la mitad: recolección, ajustes manuales y sobrante o faltante', 'Midway: collection, manual adjustments and overage or shortage'), 1390, 424),
          screen('tabla-cols-3', L('Al final: reintegro, reversas, negocio en castigo y total', 'At the end: refunds, reversals, penalized business and total'), 1390, 424),
        ],
        // Without the pinned scene (phone, reduced motion) the same three states, stacked in one capture.
        still: screen('decision-01-columnas', L('La tabla al inicio, a mitad y al final del desplazamiento, con tres columnas fijas', 'The table at the start, middle and end of the scroll, with three fixed columns'), 2816, 1745),
      },
      steps: [
        { name: L('Resumen general', 'Overview'), decision: L('Tres columnas fijas', 'Three fixed columns'), text: L('Usuario, bolsón y negocio afiliado quedan a la vista mientras la tabla se desplaza.', 'User, bolsón and affiliated business stay in view while the table scrolls.'), instead: L('una sola columna con los tres datos, que quedaba saturada.', 'one column holding all three, which got crowded.'), images: [] as SceneImage[] },
        { name: L('Tabla y detalle', 'Table and detail'), decision: L('El detalle, en la fila', 'Detail in the row'), text: L('La fila se expande con hora, monto, usuario operativo, observación y voucher.', 'The row expands with time, amount, operator, note and voucher.'), instead: L('una columna más para el detalle, que ensanchaba la tabla.', 'one more column for the detail, which widened the table.'), images: [box(screen('decision-02-fila', L('Fila expandida con el detalle', 'Expanded row with the detail'), 2816, 1152), 100, 100)] },
        { name: L('Nueva operación y reversa', 'New operation and reversal'), decision: L('Capturar sin perder el comprobante', 'Capture without losing the receipt'), text: L('Sobrante y faltante en pestañas, con el comprobante siempre visible.', 'Overage and shortage in tabs, with the receipt always visible.'), instead: L('capturar los datos y consultar el comprobante en pasos separados.', 'capturing the data and checking the receipt in separate steps.'), images: [box(screen('decision-03-comprobante', L('Ventana de sobrante y faltante con el comprobante', 'Overage and shortage dialog with the receipt'), 2816, 2138), 58, 100), box(screen('flujo-5-reversa', L('Ventana para reversar una operación', 'Dialog to reverse an operation'), 1280, 1172), 38, 82)] },
        { name: L('Historial', 'History'), decision: L('El historial, en componentes', 'Componentized history'), text: L('Vistas del historial armadas con componentes para crecer con consistencia.', 'History views built from components to grow consistently.'), instead: L('pantallas armadas a mano para cada operación.', 'screens built by hand for each operation.'), images: [box(screen('decision-04-historial', L('Historial de acciones por usuario y rol', 'Action history by user and role'), 2816, 668), 100, 100)] },
      ],
    },

    // Fifth decision, on its own: it belongs to the affiliated business, not to the accounting flow.
    {
      kind: 'pair',
      tag: L('Ayuda', 'Help'),
      title: L('Recorrido guiado: globos y video', 'Guided tour: tooltips and video'),
      line: L('Globos para el primer ingreso y un modal con video en preguntas frecuentes.', 'Tooltips on first visit and a video modal in the FAQ.'),
      images: [
        focus(screen('negocio-globo', L('Globo del recorrido guiado sobre el panel', 'Guided tour tooltip over the panel'), 3840, 2000), 100, 18, 1.6),
        focus(screen('negocio-modal', L('Modal de ayuda con lista de pasos y video', 'Help modal with a step list and video'), 1920, 1000), 50, 50, 1.2),
      ],
    },

    {
      kind: 'flow',
      tag: L('Aumento de bolsón', 'Bolsón increase'),
      title: L('Aumento de bolsón: el flujo completo', 'Bolsón increase: the full flow'),
      line: L('Tres roles, cuatro etapas y 45 pantallas, con sus caminos alternos y de error.', 'Three roles, four stages and 45 screens, with alternate and error paths.'),
      // Square cards, four in a row: 1.4 holds the 720 px dialog at about 93 % of the card's width.
      stages: [
        { role: L('Coordinador', 'Coordinator'), text: L('Solicita el aumento', 'Requests the increase'), image: focus(screen('bolson-1-solicitud', L('El coordinador solicita el aumento', 'The coordinator requests the increase'), 3840, 2160), 50, 50, 1.4) },
        { role: L('Analista', 'Analyst'), text: L('Genera el pagaré', 'Generates the promissory note'), image: focus(screen('bolson-2-pagare', L('El analista genera el pagaré', 'The analyst generates the promissory note')), 50, 50, 1.4) },
        { role: L('Coordinador', 'Coordinator'), text: L('Carga el pagaré firmado', 'Uploads the signed note'), image: focus(screen('bolson-3-firma', L('El coordinador carga el pagaré firmado', 'The coordinator uploads the signed note')), 50, 50, 1.4) },
        { role: L('Supervisor', 'Supervisor'), text: L('Valida y aprueba', 'Validates and approves'), image: focus(screen('bolson-4-aprobado', L('El supervisor confirma el aumento', 'The supervisor confirms the increase')), 50, 46, 1.4) },
      ],
      paths: [
        { kind: L('Camino alterno', 'Alternate path'), text: L('El analista devuelve el monto con su motivo.', 'The analyst returns the amount with a reason.'), image: screen('bolson-alt-modal', L('Modal: el analista devuelve el monto con su motivo', 'Modal: the analyst returns the amount with a reason'), 720, 709) },
        { kind: L('Camino de error', 'Error path'), text: L('Un monto no permitido no pasa.', 'An amount out of range is blocked.'), image: screen('bolson-neg-modal', L('Modal: aviso de monto no permitido', 'Modal: amount out of range warning'), 720, 409) },
      ],
      rules: [
        L('Una solicitud abierta por negocio', 'One open request per business'),
        L('Toda devolución lleva motivo', 'Every return carries a reason'),
        L('El monto aprobado queda bloqueado', 'The approved amount is locked'),
      ],
      count: L('45 pantallas · 20 principales · 19 alternas · 6 de error', '45 screens · 20 main · 19 alternate · 6 error'),
    },

    {
      kind: 'validation',
      tag: L('Validación', 'Validation'),
      title: L('Contabilidad corrigió sobre el prototipo', 'Accounting corrected on the prototype'),
      line: L('Validado también en piloto y QA.', 'Also validated in a field pilot and QA.'),
      before: L('Fase 1', 'Phase 1'),
      after: L('Fase 2', 'Phase 2'),
      tabs: [
        { name: L('Sobrante y faltante', 'Overage and shortage'), before: focus(screen('f1-sobrante', L('Fase 1: tabla sin columna de estatus', 'Phase 1: table with no status column'), 1920, 1117), 55, 100, 1.35), after: focus(screen('f2-sobrante', L('Fase 2: tabla con columna de estatus al inicio', 'Phase 2: table with a status column first'), 3892, 2264), 55, 100, 1.35) },
        { name: L('Confronta de bancos', 'Bank reconciliation'), before: focus(screen('f1-confronta', L('Fase 1: la columna se llamaba bolsón', 'Phase 1: the column was called bolsón'), 1920, 1117), 55, 31, 1.35), after: focus(screen('f2-confronta', L('Fase 2: la columna pasa a cuenta corriente', 'Phase 2: the column becomes current account'), 1920, 1117), 55, 31, 1.35) },
      ],
    },

    // Design system: four component groups (2816 px captures, shown at most 1408 CSS px wide) and the
    // dashboard components in each panel on a laptop and a phone. The 1125 px mobile captures are 3x of 375
    // and very tall, so they are held on the top of the phone screen.
    {
      kind: 'system',
      tag: L('Sistema de diseño', 'Design system'),
      title: L('Cuatro grupos de componentes del sistema', 'Four component groups in the system'),
      line: L(
        'Tablas, modales, tooltips y tarjetas, más componentes para los paneles de administración y del negocio afiliado.',
        'Tables, modals, tooltips and cards, plus components for the administration and affiliated business panels.',
      ),
      // Each sheet whole inside one 16:10 box: under 1 the sheet shrinks onto a mat of its own colour (`mat`)
      // instead of losing an edge.
      groups: [
        { name: L('Tablas y grids', 'Tables and grids'), text: L('Barra de acciones, celdas, etiquetas de estado, paginación y estado vacío de la tabla de datos.', 'Action bar, cells, status tags, pagination and the empty state of the data table.'), image: focus(screen('ds-tablas', L('Componentes de la tabla de datos: barra de acciones, celdas en dos tamaños, etiquetas de estado, paginación y estado vacío', 'Data table components: action bar, cells in two sizes, status tags, pagination and empty state'), 2816, 1611), 50, 50, 0.94), mat: '#f5f5f5' },
        { name: L('Modales y overlays', 'Modals and overlays'), text: L('Panel de notificaciones por prioridad y modal con listado.', 'Notification panel by priority and a list modal.'), image: focus(screen('ds-modales', L('Panel de notificaciones en dos variantes y modal con listado en dos variantes', 'Notification panel in two variants and list modal in two variants'), 2816, 1413), 50, 50, 0.8), mat: '#fafafc' },
        { name: L('Tooltips y stepper', 'Tooltips and stepper'), text: L('Tooltip en doce posiciones y steppers horizontal y vertical, con sus estados.', 'Tooltip in twelve positions and horizontal and vertical steppers, with their states.'), image: focus(screen('ds-tooltips', L('Tooltip en doce posiciones y steppers horizontal y vertical con sus estados', 'Tooltip in twelve positions and horizontal and vertical steppers with their states'), 2816, 1634), 50, 50, 0.95), mat: '#f5f5f5' },
        { name: L('Tarjetas y KPIs', 'Cards and KPIs'), text: L('Tarjetas de resumen, el componente principal de bolsón, heatmaps, donas y la gráfica de transacciones con scroll horizontal.', 'Summary cards, the main bolsón component, heatmaps, donuts and the transactions chart with horizontal scroll.'), image: focus(screen('ds-tarjetas', L('Tarjetas de resumen en estado normal, hover y deshabilitado, tarjeta de bolsón con anillo, heatmap, dona y gráfica de transacciones', 'Summary cards in default, hover and disabled states, the bolsón card with its ring, heatmap, donut and transactions chart'), 2816, 1760), 50, 50, 1), mat: '#fafafc' },
      ],
      dashboards: {
        title: L('Componentes en ambos dashboards', 'Components across both dashboards'),
        line: L(
          'Componentes construidos para el panel de administración y el panel del negocio afiliado, en móvil y escritorio.',
          'Components built for the administration panel and the affiliated business panel, on mobile and desktop.',
        ),
        // One stage, two states: while the page scrolls, the screens of the active state scroll their own
        // content; at the middle of the hold the stage swaps to the next state. Full-height captures, sizes in px
        // of the capture itself. Desktop: `sidebar` width and `header` height stay fixed while the rest scrolls.
        // Phone: `status` bar height stays fixed; `skip` rows (the browser bar) never show, the app starts there.
        states: [
          {
            label: L('Admin', 'Admin'),
            caption: L('Panel de administración', 'Administration panel'),
            desktop: { ...screen('dash-admin-escritorio', L('Panel de administración en escritorio: indicadores y gráficas de la red', 'Administration panel on desktop: network indicators and charts'), 2880, 3288), sidebar: 420, header: 96 },
            mobile: { ...screen('dash-admin-movil', L('Panel de administración en móvil: indicadores en tiempo real y gráficas de transacciones', 'Administration panel on mobile: real-time indicators and transaction charts'), 1125, 10518), status: 112, skip: 236 },
          },
          {
            label: L('Cliente', 'Client'),
            caption: L('Panel del negocio afiliado', 'Affiliated business panel'),
            desktop: { ...screen('dash-negocio-escritorio', L('Panel del negocio afiliado en escritorio: bolsón, próximo pago y rendimiento', 'Affiliated business panel on desktop: bolsón, next payment and performance'), 2880, 2040), sidebar: 420, header: 96 },
            mobile: { ...screen('dash-negocio-movil', L('Panel del negocio afiliado en móvil: bolsón disponible y días para el próximo pago', 'Affiliated business panel on mobile: available bolsón and days to the next payment'), 1125, 3984), status: 112, skip: 236 },
          },
        ],
      },
    },
  ],

  close: {
    tag: L('Aprendizajes', 'Takeaways'),
    title: L('Cuatro aprendizajes', 'Four takeaways'),
    learnings: [
      L('Depurar los datos con operación antes de diseñar tablas.', 'Clean the data with operations before designing tables.'),
      L('Componentizar las vistas secundarias desde el inicio.', 'Componentize secondary views from the start.'),
      L('Hacer responsive las variables de los componentes: una gráfica con mucha información lleva scroll interno.', 'Make component variables responsive: a chart with a lot of data gets its own inner scroll.'),
      L('Hablar directo con los stakeholders de otros departamentos. Fue el primer proyecto con ese papel, y abrió la puerta a liderar los siguientes.', 'Talk directly with stakeholders from other departments. It was the first project in that role, and it opened the door to leading the next ones.'),
    ],
    next: L('Siguiente caso', 'Next case'),
  },
}
