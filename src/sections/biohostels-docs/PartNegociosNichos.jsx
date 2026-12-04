import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { BIO, Bar, Bullets, Card, Chip, DataTable, DocSection, Kpi, Note, Step, Sub } from './ui';
import { XIBadge } from './icons';

export function NegociosNichos() {
  const { lang } = useLanguage();
  const overview = [
    ['1', 'Certificación, auditoría y consultoría ESG/BIO', 'Fácil', '0–6 meses', 'Estandariza la calidad y credibilidad del ecosistema.'],
    ['2', 'Experiencias turísticas, rutas y operación de destinos', 'Fácil–Medio', '0–9 meses', 'Genera oferta turística y demanda inicial.'],
    ['3', 'E-commerce / Biotienda Km 0', 'Medio', '3–12 meses', 'Monetiza productos locales y economía circular.'],
    ['4', 'Marketplace local / El Flecho', 'Medio', '3–12 meses', 'Conecta proveedores locales con huéspedes y comunidad.'],
    ['5', 'Ecoturismo / Hospedaje regenerativo', 'Medio', '6–18 meses', 'Núcleo operativo del modelo Biohostels.'],
    ['6', 'Gamificación, educación ambiental y ciencia ciudadana (BioQuest)', 'Medio–Alto', '6–18 meses', 'Aumenta engagement, aprendizaje e impacto ambiental.'],
    ['7', 'Inversión inmobiliaria / PropTech', 'Alto', '6–24 meses', 'Estructura la propiedad, capital y escalamiento de activos.'],
    ['8', 'IoT y gestión inteligente de recursos', 'Alto', '9–24 meses', 'Convierte la operación en medible, eficiente y verificable.'],
    ['9', 'Fintech / Token economy (BioCoin)', 'Muy alto', '12–36 meses', 'Capa de pagos, incentivos y gobernanza del ecosistema.'],
    ['10', 'Blockchain / transparencia y gobernanza', 'Muy alto', '12–36 meses', 'Capa de confianza, trazabilidad y auditoría pública.'],
  ];

  const niches = [
    {
      n: '01', level: 'Fácil', horizon: '0–6 meses', color: '#38e08d',
      title: 'Certificación, auditoría y consultoría ESG/BIO',
      why: 'Parte de conocimiento, estándares, procesos y auditoría; no requiere construir primero toda la infraestructura tecnológica ni el activo físico completo.',
      includes: ['22 Sellos BIO bajo NTC 6503 (ejes ambiental, económico y sociocultural)', 'Auditoría de campo por bio-auditores/documentalistas', 'Checklist de cumplimiento para alojamientos, proveedores y experiencias', 'Consultoría para que aliados lleguen al estándar BIO'],
      assets: ['22 Sellos BIO definidos en Plan Maestro 5W (Cap. 19)', 'Red Gold 64 como embajadores iniciales', 'Libro Maestro como base de información (Cap. 04)'],
      revenue: ['Cuota de certificación/auditoría', 'Suscripción anual de cumplimiento', 'Consultoría de implementación ESG/BIO', 'Sello “Flecho/BIO Verificado”'],
      mvp: ['Convertir los 22 Sellos BIO en checklist auditable', 'Definir niveles: Básico / Gold / Emerald BIO', 'Piloto con 5–10 alojamientos o proveedores', 'Emitir reporte de cumplimiento y plan de mejora'],
      kpis: 'Nº certificados · % cumplimiento por eje · tiempo de certificación · renovación anual',
      risk: 'Credibilidad del auditor, estandarización en campo y evitar greenwashing.',
    },
    {
      n: '02', level: 'Fácil–Medio', horizon: '0–9 meses', color: '#7dd3fc',
      title: 'Experiencias turísticas, rutas y operación de destinos',
      why: 'Puede iniciar con alianzas locales, curaduría y ventas manuales antes de automatizar la plataforma.',
      includes: ['4 macro-rutas integradas (Boyacá, Caribe BIO, Zona Cafetera, Sabana a la Selva)', 'Experiencias locales con guías certificados', 'Conexión con santuarios, restaurantes, artesanos y transporte', 'Paquetes por estancia, fin de semana o ruta larga'],
      assets: ['4 macro-rutas definidas en Plan Maestro 5W (Cap. 18)', 'Mapeo territorial: santuarios, experiencias, gastronomía', 'Libro Maestro y El Flecho como capas de soporte (Cap. 04, 11)'],
      revenue: ['Comisión por experiencia (Take Rate 10% guías/servicios)', 'Paquetes turísticos', 'Fee por curaduría/operación de ruta', 'Convenios B2B con operadores'],
      mvp: ['Seleccionar 1 ruta piloto (Zona Cafetera o Boyacá)', 'Validar 10 experiencias y 10 proveedores', 'Vender por WhatsApp/web simple', 'Medir satisfacción, margen y repetición'],
      kpis: 'Experiencias vendidas · margen por ruta · NPS viajero · proveedores activos',
      risk: 'Calidad/seguridad de operadores, logística intermunicipal y estacionalidad.',
    },
    {
      n: '03', level: 'Medio', horizon: '3–12 meses', color: '#60a5fa',
      title: 'E-commerce / Biotienda Km 0',
      why: 'Requiere catálogo, inventario, logística, pagos y acuerdos con productores, pero puede empezar con catálogo limitado y operación semi-manual.',
      includes: ['Catálogo de doble flujo (320 registros objetivo)', '160 productos locales agroecológicos + 160 eco-merchandising', 'Split checkout: entrega en check-in o despacho postal', 'Integración con experiencia del huésped'],
      assets: ['Biotienda Km 0 definida en Plan Maestro 5W (Cap. 19)', 'Lógica de carrito bifurcado', 'Relación con productores locales y economía circular'],
      revenue: ['Margen por producto', 'Comisión por marketplace', 'Kits para huéspedes/inversionistas', 'Merchandising de marca'],
      mvp: ['Lanzar catálogo piloto de 20–30 productos', 'Empezar con entrega en check-in', 'Validar medios de pago fiat', 'Medir rotación, margen y quiebres'],
      kpis: 'Ticket promedio · margen bruto · productos vendidos por huésped · entregas exitosas',
      risk: 'Inventario/logística rural, control de calidad y costos de envío.',
    },
    {
      n: '04', level: 'Medio', horizon: '3–12 meses', color: '#818cf8',
      title: 'Marketplace local / El Flecho',
      why: 'La lógica de negocio es clara, pero necesita masa crítica de oferta y demanda, confianza, reputación y operación local.',
      includes: ['Categorías: alimentación, oficios, artesanías, experiencias, transporte, salud/bienestar', 'Registro y validación por vereda/municipio', 'Reputación y reseñas', 'Comisión 5–8% y pagos BioCoin o fiat'],
      assets: ['Diseño de El Flecho en Cap. 11', 'Modelo de comisiones y proveedor “Flecho Verificado”', 'Relación con Libro Maestro y rutas'],
      revenue: ['Comisión por transacción', 'Suscripción premium para proveedor', 'Destacados/promoción local', 'Paquetes de servicio para huéspedes'],
      mvp: ['1 vereda/pueblo piloto', '20 proveedores validados manualmente', 'Operar inicialmente por WhatsApp + web simple', 'Luego integrar pagos y reputación'],
      kpis: 'Proveedores activos · transacciones mensuales · comisión neta · recompra',
      risk: 'Problema huevo-gallina, calidad del servicio local y gestión de disputas.',
    },
    {
      n: '05', level: 'Medio', horizon: '6–18 meses', color: '#a78bfa',
      title: 'Ecoturismo / Hospedaje regenerativo',
      why: 'Es el núcleo del negocio, pero requiere activo físico, operación, licencias, personal, mantenimiento y experiencia del huésped.',
      includes: ['Biohostel casa principal + 2 Microhostales', 'Autosuficiencia energética, hídrica y alimentaria', 'Operación hotelera y reservas', 'Experiencia regenerativa: 1 reserva = 1 árbol'],
      assets: ['Arquitectura física definida (Cap. 05)', 'Demo Terravista en web', 'Modelo de ingresos por alquiler', 'Nodos emblemáticos: Nocaima, Candelaria, Santa Marta (Cap. 18)'],
      revenue: ['Reservas/noches', 'Estancias largas', 'Paquetes de experiencias', 'Eventos/retiros/coworking'],
      mvp: ['1 Biohostel piloto operativo', '2 Microhostales con ocupación medida', 'Reservas manuales o motor simple', 'Validar costos operativos y satisfacción'],
      kpis: 'Ocupación · ADR/RevPAR · costo operativo por unidad · NPS/reseñas',
      risk: 'CAPEX alto, permisos/RNT/POT/UAF, mantenimiento remoto y ocupación real.',
    },
    {
      n: '06', level: 'Medio–Alto', horizon: '6–18 meses', color: '#f472b6',
      title: 'Gamificación, educación ambiental y ciencia ciudadana (BioQuest)',
      why: 'Puede comenzar con una versión simple, pero la versión completa requiere app, contenido, IA, geolocalización y recompensas.',
      includes: ['BioQuest: descubrimiento de especies, BioDex, misiones, rareza, rankings', 'Recompensas en BIO', 'NFTs de especies legendarias', 'Ciencia ciudadana y datos abiertos'],
      assets: ['Diseño completo de BioQuest (Cap. 14)', 'Catálogo objetivo 1.280 especies', 'Mecánicas de recompensa y roadmap', 'Integración conceptual con IoT biodiversidad e IA'],
      revenue: ['Aumento de retención y ocupación', 'Membresías/pases premium', 'Patrocinios de conservación', 'Activación de NFTs/coleccionables (si aplica)'],
      mvp: ['BioDex web/app simple sin IA compleja', '50 especies piloto en 1 Biohostel', 'Misiones manuales/semiautomáticas', 'Recompensas internas o puntos piloto'],
      kpis: 'Usuarios activos · misiones completadas · especies registradas · retención huéspedes',
      risk: 'Contenido de calidad, validación de especies y gamificación superficial.',
    },
    {
      n: '07', level: 'Alto', horizon: '6–24 meses', color: '#fb923c',
      title: 'Inversión inmobiliaria / PropTech',
      why: 'Involucra estructuración legal, financiera, fiduciaria, tributaria y promesas de retorno que deben manejarse con rigor.',
      includes: ['Propiedad fraccionada', 'Fideicomiso inmobiliario', 'Gobernanza SAS', 'Rondas Founders Club / crowdfunding autorizado', 'Distribución de retornos según estructura'],
      assets: ['Modelo fraccionada vs fideicomiso (Cap. 09)', 'Simulador ilustrativo en web', 'Cap table y gobernanza (Cap. 22)', 'Roadmap de valorización (Cap. 20)'],
      revenue: ['Venta de participación/fracciones', 'Fee de estructuración/administración', 'Plusvalía y renta', 'Vehículos de inversión por fases'],
      mvp: ['Validación legal completa (UAF/POT, vehículo, RNT, fiscal)', 'Estructura fiduciaria/SAS clara', 'Piloto con 1 activo y pocos inversionistas', 'Data room y tablero de inversionista'],
      kpis: 'Capital levantado · costo legal/estructuración · ocupación/ingreso · retorno real vs proyectado',
      risk: 'Riesgo regulatorio alto, captación no autorizada si se estructura mal, liquidez limitada y confianza.',
    },
    {
      n: '08', level: 'Alto', horizon: '9–24 meses', color: '#f59e0b',
      title: 'IoT y gestión inteligente de recursos',
      why: 'Requiere hardware en campo, conectividad, instalación, mantenimiento, backend, seguridad y operación continua.',
      includes: ['Sensores energía, agua, residuos, clima, CO₂', 'Cámaras HD, iluminación Zigbee', 'Edge computing, API, PostgreSQL, reglas IoT', 'Alertas, reportes, vista privada/pública'],
      assets: ['Arquitectura IoT definida (Cap. 06)', 'Dashboard demo en web (Cap. 07)', 'Modelo de datos Terravista simulado', 'KPIs de eficiencia y sostenibilidad'],
      revenue: ['Ahorro operativo', 'Servicio premium para propietarios', 'Data/insights para gestión', 'Posible SaaS para otros eco-alojamientos'],
      mvp: ['1 Biohostel piloto', 'Medición básica: energía, agua, ocupación, alertas', 'Dashboard real con datos vivos', 'Mantenimiento preventivo y soporte local'],
      kpis: 'Uptime sensores · ahorro energético/hídrico · alertas resueltas · precisión de datos',
      risk: 'Conectividad rural, hardware en ambientes hostiles, costo de mantenimiento y ciberseguridad.',
    },
    {
      n: '09', level: 'Muy alto', horizon: '12–36 meses', color: '#ef4444',
      title: 'Fintech / Token economy (BioCoin)',
      why: 'Mezcla pagos, incentivos, regulación, experiencia de usuario, liquidez, soporte y riesgo reputacional.',
      includes: ['BioCoin (ERC-20, Polygon)', 'Pagos en reservas, servicios, El Flecho', 'Cashback, recompensas, descuentos', 'Staking / airdrops / wallet'],
      assets: ['Tokenomics definida (Cap. 12)', 'Smart contract base de referencia', 'Casos de uso en Biohostels, Microhostales, El Flecho, BioQuest', 'Roadmap de adopción (Cap. 15, 20)'],
      revenue: ['Fee por transacción/servicio (según diseño legal)', 'Incentivo de retención', 'Economía interna del ecosistema', 'Gobernanza/utilidad'],
      mvp: ['Empezar como puntos de lealtad internos (off-chain o testnet)', 'Sin promesa de rentabilidad', 'Casos de uso cerrados: descuentos, recompensas, pagos internos', 'Auditoría legal y técnica antes de token público'],
      kpis: 'Usuarios con wallet · transacciones internas · % pagos internos con BIO/puntos · costo emisión/recompensa',
      risk: 'Regulación cripto/financiera, liquidez, utilidad real, custodia/wallet UX y seguridad de contratos.',
    },
    {
      n: '10', level: 'Muy alto', horizon: '12–36 meses', color: '#dc2626',
      title: 'Blockchain / transparencia y gobernanza',
      why: 'Requiere madurez legal, técnica, de datos y de procesos; la trazabilidad solo sirve si la información de origen es confiable.',
      includes: ['Registro en blockchain', 'Smart contracts para distribución/quema/gobernanza', 'DAO (1 BIO = 1 voto)', 'Evidencia pública y auditable'],
      assets: ['Diseño de transparencia blockchain (Cap. 08)', 'Ejemplos de transacciones demo', 'Contrato BioCoin base (Cap. 12)', 'Gobernanza DAO y KPIs'],
      revenue: ['Confianza para inversionistas/comunidad', 'Diferenciador de marca', 'Infraestructura de gobernanza', 'Posible servicio de trazabilidad para otros proyectos'],
      mvp: ['No iniciar por token público', 'Registrar eventos auditables off-chain con hash público', 'Solo llevar on-chain eventos críticos y verificados', 'Auditoría externa antes de automatizar fondos'],
      kpis: 'Eventos críticos auditados · % transacciones verificables · incidentes de seguridad · participación DAO',
      risk: '“Basura entra, basura sale”, costo de auditoría, complejidad legal y riesgo de seguridad.',
    },
  ];

  return (
    <DocSection
      id="negocios-nichos"
      cap="Capítulo 23"
      title="Negocios y Nichos del Ecosistema"
      lead="Organización estratégica de los negocios y nichos de Biohostels, ordenados de fácil a difícil. Esta sección integra y da coherencia a los componentes ya definidos en la documentación: hospedaje, experiencias, El Flecho, Biotienda, BioQuest, inversión, IoT, BioCoin y blockchain."
    >
      <Note title="Criterio de dificultad:">Se evalúa por capital requerido, complejidad técnica, complejidad legal/regulatoria, dependencia operativa, tiempo a MVP y riesgo de ejecución. “Fácil” significa menor barrera relativa para iniciar y validar.</Note>

      <Sub iconName="chart" title="Vista general (fácil → difícil)">
        <DataTable
          head={['#', 'Nicho / Negocio', 'Nivel', 'Horizonte', 'Rol en el ecosistema']}
          rows={overview}
        />
      </Sub>

      <Sub iconName="map" title="Mapa de dependencias">
        <Card>
          <div className="text-sm text-gray-300 leading-relaxed space-y-2">
            <p><strong className="text-white">Certificación BIO</strong> habilita confianza para experiencias, marketplace y hospedaje.</p>
            <p><strong className="text-white">Experiencias / Rutas</strong> alimentan demanda temprana y validan proveedores locales.</p>
            <p><strong className="text-white">El Flecho</strong> y <strong className="text-white">Biotienda Km 0</strong> monetizan la economía local alrededor del huésped.</p>
            <p><strong className="text-white">Hospedaje regenerativo</strong> es el núcleo físico; sobre él se activan IoT, BioQuest, inversión y capas digitales.</p>
            <p><strong className="text-white">BioCoin</strong> y <strong className="text-white">Blockchain</strong> son capas avanzadas: se implementan después de validar operación, legalidad y datos confiables.</p>
          </div>
        </Card>
      </Sub>

      <Sub iconName="box" title="Detalle por nicho">
        <div className="space-y-4">
          {niches.map((niche) => (
            <Card key={niche.n} className="overflow-hidden">
              <div className="flex flex-wrap items-start gap-3 mb-4">
                <span className="w-10 h-10 rounded-lg grid place-items-center font-mono font-bold text-sm shrink-0" style={{ background: niche.color + '22', color: niche.color, border: `1px solid ${niche.color}55` }}>{niche.n}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-semibold text-white text-lg">{niche.title}</h4>
                    <Chip color={niche.color}>{niche.level}</Chip>
                    <span className="text-xs font-mono text-gray-500">{niche.horizon}</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-2 leading-relaxed">{niche.why}</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-3">
                <div className="rounded-lg border border-white/[0.06] bg-void/20 p-3">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#00e9fa] mb-2">Incluye</div>
                  <ul className="list-none p-0 m-0 space-y-1.5">{niche.includes.map((i) => <li key={i} className="text-xs text-gray-300 leading-relaxed">• {i}</li>)}</ul>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-void/20 p-3">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#00C9A7] mb-2">Activos actuales</div>
                  <ul className="list-none p-0 m-0 space-y-1.5">{niche.assets.map((i) => <li key={i} className="text-xs text-gray-300 leading-relaxed">• {i}</li>)}</ul>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-void/20 p-3">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#D4A373] mb-2">Monetización</div>
                  <ul className="list-none p-0 m-0 space-y-1.5">{niche.revenue.map((i) => <li key={i} className="text-xs text-gray-300 leading-relaxed">• {i}</li>)}</ul>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-void/20 p-3">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#f59e0b] mb-2">MVP sugerido</div>
                  <ul className="list-none p-0 m-0 space-y-1.5">{niche.mvp.map((i) => <li key={i} className="text-xs text-gray-300 leading-relaxed">• {i}</li>)}</ul>
                </div>
              </div>
              <div className="mt-3 grid md:grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3"><span className="font-mono text-gray-500">KPIs: </span><span className="text-gray-300">{niche.kpis}</span></div>
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3"><span className="font-mono text-gray-500">Riesgo: </span><span className="text-gray-300">{niche.risk}</span></div>
              </div>
            </Card>
          ))}
        </div>
      </Sub>

      <Sub iconName="rocket" title="Ruta recomendada de ejecución">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
          <Step n="A" title="Validar y generar confianza" meta="0–6 meses" color="#38e08d" items={['• Certificación BIO (checklist y piloto)', '• Experiencias/rutas piloto con aliados locales', '• Contenido, marca y operación manual']} />
          <Step n="B" title="Monetizar la operación local" meta="3–12 meses" color="#60a5fa" items={['• Biotienda Km 0 piloto', '• El Flecho en modo manual/WhatsApp + web', '• Primer Biohostel piloto con reservas simples']} />
          <Step n="C" title="Hacer medible y escalable" meta="6–18 meses" color="#f59e0b" items={['• BioQuest MVP', '• IoT básico con datos reales', '• Dashboard operativo para 1 piloto']} />
          <Step n="D" title="Escalar capital y confianza avanzada" meta="12–36 meses" color="#ef4444" items={['• Inversión inmobiliaria con estructura legal validada', '• BioCoin como utilidad interna/puntos', '• Blockchain para eventos críticos auditables']} />
        </div>
        <div className="mt-4">
          <Note title="Regla de coherencia:">No ejecutar los 10 nichos al mismo tiempo. Validar primero la operación real (hospedaje + experiencias + proveedores), estandarizar calidad (Sellos BIO), digitalizar lo que ya funciona (IoT, dashboard, marketplace) y luego escalar capas avanzadas (inversión, token, blockchain) con tracción, legalidad y datos reales.</Note>
        </div>
      </Sub>
    </DocSection>
  );
}