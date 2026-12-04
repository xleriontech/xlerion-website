import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { BIO, Bar, Bullets, Card, Chip, DataTable, DocSection, Field, Kpi, Note, Step, Sub } from './ui';
import { XI, XIBadge } from './icons';

export function PlanMaestroWhy() {
  const { lang } = useLanguage();
  const fallas = [
    ['Comisiones extractivas', 'Plataformas como Airbnb y Booking capturan entre el 15% y el 25% de comisión bruta sobre cada reserva, drenando el flujo de caja de los alojamientos rurales y urbanos independientes.'],
    ['Ausencia de verificación ecológica', 'Las OTAs tradicionales carecen de auditorías ambientales en campo. Etiquetan propiedades como "ecológicas" mediante simple autodeclaración, promoviendo el greenwashing sin comprobar estándares reales.'],
    ['Desconexión veredal y comunitaria', 'El hospedaje se comercializa de forma aislada, omitiendo la integración con restaurantes locales, baquianos o guías certificados y asociaciones campesinas de la zona.'],
    ['Fricción monetaria rural', 'Los sistemas tradicionales demoran días o semanas en dispersar los fondos a los anfitriones, exigiendo bancarización formal en zonas donde predomina la economía popular.'],
  ];
  const solucion = [
    ['Desintermediación financiera justa', 'Esquema Triple Tier (Free 15%, Gold 8%, y Emerald 0% de comisión por reserva) con dispersión inmediata de fondos.'],
    ['Garantía ambiental rígida', 'Certificación de 22 Sellos BIO bajo la norma colombiana NTC 6503, auditados por biólogos y documentalistas de campo.'],
    ['Economía circular Km 0', 'Integración directa de la Biotienda Km 0, conectando productores agroecológicos con el viajero en el check-in.'],
  ];
  return (
    <DocSection id="pm-why" cap="Capítulo 16" title="Plan Maestro 5W · WHY (Por Qué)" lead="Propósito, diagnóstico y tesis de valor de BIOHOSTELS® S.A.S., según el Plan Maestro y Estructura 5W.">
      <Note title="Fuente:">BIOHOSTELS® S.A.S. - Plan Maestro y Estructura 5W (Documento Oficial de Planificación y Valoración Accionarial). Metodología Why, Who, Where, What, When &amp; How.</Note>
      <Note title="Ajuste según Realidad Proyecto Biohostels.pdf (anexo):">El plan maestro conserva la visión; el diagnóstico CFA anexo ajusta ejecución: valuación realista $1,5M–$3M USD pre-money, ronda semilla $150k–$300k por 10%–15%, $0 caja actual, 80% plataforma Xlerion, terreno $120M COP ilíquido. Priorizar formalización, JV glamping para flujo de caja, B2B SaaS/Red Gold 10 y cumplimiento regulatorio (evitar captación no autorizada).</Note>
      <Sub iconName="alert" title="Fallas críticas del modelo tradicional de intermediación">
        <div className="grid md:grid-cols-2 gap-3">
          {fallas.map(([t, d]) => (
            <Card key={t} tone="accent"><h4 className="font-semibold text-white">{t}</h4><p className="mt-2 text-sm text-gray-400 leading-relaxed">{d}</p></Card>
          ))}
        </div>
      </Sub>
      <Sub iconName="leaf" title="La solución BIOHOSTELS®: ecoturismo tecnológico y regenerativo">
        <p className="text-sm text-gray-300 leading-relaxed mb-4">BIOHOSTELS® nace para transformar el turismo en Colombia en un motor de desarrollo sostenible, conservación de la biodiversidad y comercio justo en los 32 departamentos del país.</p>
        <div className="grid md:grid-cols-3 gap-3">
          {solucion.map(([t, d]) => (
            <Card key={t} tone="teal"><h4 className="font-semibold text-white">{t}</h4><p className="mt-2 text-sm text-gray-400 leading-relaxed">{d}</p></Card>
          ))}
        </div>
      </Sub>
    </DocSection>
  );
}

export function PlanMaestroWho() {
  const { lang } = useLanguage();
  const capTable = [
    ['Nazareth Luna', 'Idea, conceptualización, Master Plan y desarrollo de negocio', '$830.000.000', '25,0%'],
    ['XLERION (Miguel Rodríguez & Juliette González Torres)', 'Arquitectura de software, backend/frontend, RAG, ingeniería limpia y estrategia de negocio', '$830.000.000', '25,0%'],
    ['Rodrigo Peláez (Rod Pel)', 'Aporte activo inmobiliario (Predio Tropical Biohostel Nocaima)', '$840.000.000', '25,0%'],
    ['Ángel Inversor', 'Inyección de capital líquido en efectivo ($225M predio + $400M trabajo)', '$625.000.000', '25,0%'],
  ];
  const equipo = [
    ['Nazareth Luna', 'Dirección Operativa y Master Plan', 'Líder conceptual y gestora de la tracción en campo a través del laboratorio vivo Tropical Biohostel Nocaima.'],
    ['XLERION / Miguel Rodríguez & Juliette González Torres', 'Dirección de Tecnología, Ingeniería y Estrategia', 'Infraestructura de datos relacional RAG (Libro Maestro), backend transaccional Wava/Bre-B, ingeniería limpia de la plataforma y estrategia de negocio.'],
    ['Rodrigo Peláez', 'Dirección de Expansión Inmobiliaria', 'Especialista en estructuración de activos turísticos sostenibles y desarrollo del predio fundador en Cundinamarca.'],
    ['Ángel Inversionista', 'Socio Semilla', 'Aporta los $625M COP líquidos para la adquisición del 50% del predio Nocaima ($225M) y los $400M COP necesarios para la ejecución del plan a 9 meses.'],
  ];
  const aliados = [
    ['Red Gold 64 (Hoteles Faro)', '64 alojamientos agroecológicos seleccionados (2 por departamento) como embajadores iniciales con 6 meses del Plan Emerald gratis.'],
    ['Founders Club', 'Comunidad exclusiva de 2.500 viajeros-inversionistas que adquieren paquetes promocionales con acciones y beneficios vitalicios.'],
    ['Bio-Auditores Oficiales', '2 a 3 biólogos o documentalistas seleccionados por concurso para validar los 22 Sellos BIO en campo.'],
    ['Red de Proveedores y Sponsors', '320 guías SENA/RNT, 320 comedores de origen y marcas corporativas ESG (Terpel, Avianca, Ecopetrol, Merrell, Totto).'],
  ];
  return (
    <DocSection id="pm-who" cap="Capítulo 17" title="Plan Maestro 5W · WHO (Quiénes)" lead="Cap Table, equipo fundador y red de aliados de BIOHOSTELS® S.A.S.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Kpi value="$2.500M" label="Capital social inicial" hint="COP" />
        <Kpi value="2.500.000" label="Acciones ordinarias" hint="Valor nominal $1.000 COP" />
        <Kpi value="25%" label="Participación por socio" hint="4 socios fundadores" color={BIO.accent} />
        <Kpi value="$625M" label="Aporte Ángel" hint="COP líquido" color={BIO.accent} />
      </div>
      <Sub iconName="chart" title="Cap Table inicial (Fase 0 - Capitalización Semilla)">
        <DataTable head={['Socio fundador', 'Aporte valorizado / naturaleza', 'Valor (COP)', '%']} rows={capTable} />
      </Sub>
      <Sub iconName="users" title="Perfiles del equipo directivo">
        <div className="grid md:grid-cols-2 gap-3">
          {equipo.map(([n, rol, d]) => (
            <Card key={n}><div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00C9A7]">{rol}</div><h4 className="font-semibold text-white mt-1">{n}</h4><p className="mt-2 text-sm text-gray-400 leading-relaxed">{d}</p></Card>
          ))}
        </div>
      </Sub>
      <Sub iconName="globe" title="Comunidad de aliados y audiencias clave">
        <div className="grid md:grid-cols-2 gap-3">
          {aliados.map(([t, d]) => (
            <Card key={t} tone="dark"><h4 className="font-semibold text-white">{t}</h4><p className="mt-2 text-sm text-gray-400 leading-relaxed">{d}</p></Card>
          ))}
        </div>
      </Sub>
    </DocSection>
  );
}

export function PlanMaestroWhere() {
  const { lang } = useLanguage();
  const mapeo = [
    ['1.024 Biohostels Rurales', '32 hospedajes veredales de mínimo impacto por departamento.'],
    ['320 Hostales Urbanos Cool', '10 hospedajes de diseño y cultura sostenible por capital departamental.'],
    ['320 Casas Vacacionales Independientes', 'Propiedades rurales exclusivas con estándares BIO.'],
    ['320 Santuarios Naturales', 'Áreas protegidas y parques naturales con guías y protocolos de visita.'],
  ];
  const nodos = [
    ['Tropical Biohostel (Nocaima, Cundinamarca)', 'Predio laboratorio de $840M COP donde se prueban los 22 Sellos BIO, la Biotienda Km 0 y los flujos de check-in.'],
    ['Casa de La Candelaria (Bogotá)', 'Inmueble insignia presupuestado en $2.400M COP. Funcionará como sede central, centro de reservas y primer Biohostel propio facturando.'],
    ['Primer Predio Biovillage', 'Proyecto inmobiliario ecológico listo para la venta de lotes regenerativos, cuyos retornos financiarán secuencialmente 4 desarrollos adicionales.'],
    ['Nodo Santa Marta & Expansión LATAM', 'Segundo Biohostel propio proyectado para 2028 como puerta de entrada a la expansión regional en Perú, Costa Rica y México.'],
  ];
  const rutas = [
    ['Ruta Ancestral de Boyacá (7 Días)', 'Conecta la Villa Autosostenible Boyacá, cabalgatas por caminos reales en Samacá y frailejones en alta montaña.'],
    ['Inmersión Caribe BIO (15 Días)', 'Tayrona y Santa Marta; yoga frente al mar, kayak de manglar en Palomino, rumba sana y conservación con Fundación Omacha.'],
    ['Semana BIO Zona Cafetera (3 Días Express)', 'Finca Agroturística en Quindío, Palmas de Cera en Cocora, barismo Km 0 y gobernanza hídrica con WWF.'],
    ['Gran Travesía Sabana a la Selva (3 Meses)', 'Circuito itinerante por 12 hostales y 20 restaurantes sostenibles con visa de 90 días y voluntariado ambiental con la FCDS.'],
  ];
  return (
    <DocSection id="pm-where" cap="Capítulo 18" title="Plan Maestro 5W · WHERE (Dónde)" lead="Cobertura territorial y nodos físicos de BIOHOSTELS® en Colombia.">
      <Sub iconName="map" title="Mapeo nacional indexado">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {mapeo.map(([t, d]) => (
            <Card key={t}><h4 className="font-semibold text-white">{t}</h4><p className="mt-2 text-sm text-gray-400 leading-relaxed">{d}</p></Card>
          ))}
        </div>
      </Sub>
      <Sub iconName="building" title="Nodos emblemáticos del ecosistema">
        <div className="grid md:grid-cols-2 gap-3">
          {nodos.map(([t, d]) => (
            <Card key={t} tone="teal"><h4 className="font-semibold text-white">{t}</h4><p className="mt-2 text-sm text-gray-400 leading-relaxed">{d}</p></Card>
          ))}
        </div>
      </Sub>
      <Sub iconName="map" title="Las 4 macro-rutas de aventura integradas">
        <div className="grid md:grid-cols-2 gap-3">
          {rutas.map(([t, d]) => (
            <Card key={t} tone="accent"><h4 className="font-semibold text-white">{t}</h4><p className="mt-2 text-sm text-gray-400 leading-relaxed">{d}</p></Card>
          ))}
        </div>
      </Sub>
    </DocSection>
  );
}

export function PlanMaestroWhat() {
  const { lang } = useLanguage();
  const ejes = [
    ['Eje Ambiental', 'Soberanía fotovoltaica aislada, captura hídrica por gravedad, plantas PTAR microbiológicas (cero vertimiento crudo), política 5Rs y protección de polinizadores nativos.'],
    ['Eje Económico', 'Mínimo 80% de proveeduría de dotación veredal y 70% de contratación de personal local.'],
    ['Eje Sociocultural', 'Protocolos de prevención ESCNNA (Ley 679 de 2001), preservación del patrimonio inmaterial y respeto lingüístico.'],
  ];
  const bloques = [
    ['Alojamientos', 'Inventario y atributos de hospedajes BIO.'],
    ['Experiencias', 'Actividades, guías y rutas certificadas.'],
    ['Gastronomía', 'Comedores de origen y oferta local.'],
    ['Biodiversidad', '2.240 especies del IAvH y contenido ecológico.'],
    ['Red Logística/Salud', 'Soporte operativo, acceso y seguridad.'],
    ['E-Commerce', 'Biotienda Km 0 y catálogo de productos.'],
    ['Marketing', 'Contenido, campañas y adquisición.'],
    ['Gobernanza', 'Estándares, auditoría, cumplimiento y operación.'],
  ];
  return (
    <DocSection id="pm-what" cap="Capítulo 19" title="Plan Maestro 5W · WHAT (Qué)" lead="Producto tecnológico, estándares y servicios del ecosistema BIOHOSTELS®.">
      <Sub iconName="tool" title="Plataforma de cohabitación tecnológica">
        <Card>
          <p className="text-sm text-gray-300 leading-relaxed">El software permite a los hoteles operar sin abandonar sus canales de venta tradicionales gracias a la sincronización bidireccional de inventarios mediante iCal y conectores API con channel managers (Octorate, Mirai Go). El motor procesa reservas de alojamientos, experiencias y restaurantes en una sola transacción.</p>
        </Card>
      </Sub>
      <Sub iconName="shield" title="Los 22 Sellos BIO (Norma NTC 6503)">
        <p className="text-sm text-gray-400 mb-4">Matriz rígida de certificación auditada por la ingeniería de Miguel Rodríguez y el equipo Xlerion (Juliette González Torres, estrategia) bajo la Norma Técnica Colombiana NTC 6503.</p>
        <div className="grid md:grid-cols-3 gap-3">
          {ejes.map(([t, d]) => (
            <Card key={t}><h4 className="font-semibold text-white">{t}</h4><p className="mt-2 text-sm text-gray-400 leading-relaxed">{d}</p></Card>
          ))}
        </div>
      </Sub>
      <Sub iconName="box" title="Biotienda Km 0 y comercio circular">
        <div className="grid md:grid-cols-2 gap-3">
          <Card tone="teal">
            <h4 className="font-semibold text-white">Catálogo de doble flujo (320 registros)</h4>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">160 productos locales agroecológicos (café de sombrío, miel melipona, biocosmética) para entrega en check-in, y 160 artículos corporativos de eco-merchandising (camisetas algodón orgánico GOTS, hoodies RPET, cantimploras de acero).</p>
          </Card>
          <Card tone="accent">
            <h4 className="font-semibold text-white">Carrito bifurcado</h4>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">Algoritmo de split checkout que separa la entrega física en recepción del despacho postal residencial.</p>
          </Card>
        </div>
      </Sub>
      <Sub iconName="doc" title="Libro Maestro de 8 Bloques (Arquitectura RAG)">
        <Card>
          <p className="text-sm text-gray-300 leading-relaxed mb-4">Base de datos relacional JSON parametrizada con más de 10.000 registros indexados por departamento.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {bloques.map(([t, d]) => (
              <div key={t} className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-3">
                <div className="text-sm font-semibold text-white">{t}</div>
                <div className="text-xs text-gray-500 mt-1">{d}</div>
              </div>
            ))}
          </div>
        </Card>
      </Sub>
    </DocSection>
  );
}

export function PlanMaestroWhen() {
  const { lang } = useLanguage();
  const fases = [
    ['Fase 0 (Meses 1-9)', 'Lanzamiento Piloto Gold 64, App y Montaje Candelaria', 'Inyección Ángel: $625M COP ($400M ejec. 9 meses)', '$2.500M COP ($0,60 USD/acción)'],
    ['Fase 1 (Meses 9-12)', 'Compra Casa Candelaria ($2.400M COP) y 1er Biovillage', 'Venta 1% (25.000 acc. a 2.500 socios / $750k USD)', '$24.000.000 USD ($9.60 USD/acción)'],
    ['Fase 2 (Año 2028)', 'Apertura Biohostel Santa Marta y Expansión LATAM', 'Venta 2º 1% (25.000 acc. desde $200 USD/socio)', '$50.000.000+ USD'],
  ];
  const lotes = [
    ['Lote 1 (Primeros 500 socios)', '$200 USD', '$100 USD equity + $100 USD club'],
    ['Lote 2 (Socios 501 a 1.000)', '$250 USD', 'Paquete 10 acciones + Suscripción Lifetime + Kit Biotienda ($40 USD valor)'],
    ['Lote 3 (Socios 1.001 a 1.500)', '$300 USD', 'Paquete 10 acciones + Suscripción Lifetime + Kit Biotienda ($40 USD valor)'],
    ['Lote 4 (Socios 1.501 a 2.000)', '$350 USD', 'Paquete 10 acciones + Suscripción Lifetime + Kit Biotienda ($40 USD valor)'],
    ['Lote 5 (Socios 2.001 a 2.500)', '$400 USD', 'Paquete 10 acciones + Suscripción Lifetime + Kit Biotienda ($40 USD valor)'],
  ];
  return (
    <DocSection id="pm-when" cap="Capítulo 20" title="Plan Maestro 5W · WHEN (Cuándo)" lead="Hoja de ruta, fases y cronograma de revalorización de BIOHOSTELS®.">
      <Sub iconName="map" title="Fases estratégicas">
        <DataTable head={['Fase / Periodo', 'Hito principal', 'Acciones / Fondeo', 'Valoración S.A.S.']} rows={fases} />
      </Sub>
      <Sub iconName="chart" title="Escalonamiento por lotes de crowdfunding (Fase 1)">
        <Card className="mb-4">
          <p className="text-sm text-gray-300 leading-relaxed">Para recaudar <strong className="text-white">$750.000 USD</strong> vendiendo únicamente el <strong className="text-white">1% del capital social</strong> (25.000 acciones a 2.500 inversionistas), se establece una estructura de 5 lotes promocionales de 500 accionistas con paquetes de 10 acciones + Suscripción Lifetime + Kit Biotienda ($40 USD valor).</p>
        </Card>
        <DataTable head={['Lote', 'Precio por paquete', 'Composición / nota']} rows={lotes} />
      </Sub>
    </DocSection>
  );
}

export function PlanMaestroHow() {
  const { lang } = useLanguage();
  const presupuesto = [
    ['Compensación exclusividad XLERION ($50M) y Rod Pel ($50M) por 9 meses de lanzamiento', '$100.000.000', '25,0%'],
    ['Desarrollo e ingeniería de la 1ª unidad del proyecto Biovillage', '$50.000.000', '12,5%'],
    ['Negociación de arriendo con opción de compra (6 a 9 meses) Casa La Candelaria', '$50.000.000', '12,5%'],
    ['Adecuaciones, dotación y montaje operativo Casa La Candelaria', '$50.000.000', '12,5%'],
    ['Pago anticipado de servicios públicos durante 6 meses en La Candelaria', '$50.000.000', '12,5%'],
    ['Fondo de nómina de personal para La Candelaria y oficina central (6 meses)', '$50.000.000', '12,5%'],
    ['Capital de trabajo inicial para insumos de bar, café, restaurante y Biotienda', '$25.000.000', '6,25%'],
    ['Campaña de publicidad masiva y lanzamiento oficial de la plataforma', '$25.000.000', '6,25%'],
    ['Colchón financiero intocable para contingencias e imprevistos', '$50.000.000', '12,5%'],
  ];
  const equilibrio = [
    ['Arriendo y/o amortización de inmuebles', '$10.000.000 COP'],
    ['Servicios públicos, conectividad y servidores', '$10.000.000 COP'],
    ['Gastos operativos, insumos de consumo y publicidad', '$10.000.000 COP'],
    ['Honorarios directivos (CEO y Vicepresidente)', '$10.000.000 COP'],
    ['Nómina operativa de La Candelaria y Central de Reservas', '$10.000.000 COP (Recepción $1,7M, Aseo $3,0M, 2 Toderos/Baristas $1,7M c/u, y Cocina $3,0M COP)'],
  ];
  return (
    <DocSection id="pm-how" cap="Capítulo 21" title="Plan Maestro 5W · HOW & HOW MUCH (Cómo y Cuánto)" lead="Modelo financiero, comercialización, dispersión fintech y presupuesto de ejecución.">
      <Sub iconName="money" title="Estructura de comercialización Triple Tier y Take Rate">
        <div className="grid md:grid-cols-3 gap-3 mb-4">
          <Card><div className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">Plan Free</div><div className="text-xl font-bold text-white mt-1">$0 COP/mes</div><p className="text-sm text-gray-400 mt-2">15% de comisión por reserva de alojamiento.</p></Card>
          <Card tone="teal"><div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00C9A7]">Plan Gold</div><div className="text-xl font-bold text-white mt-1">$40.000 COP/mes</div><p className="text-sm text-gray-400 mt-2">o $365.000 COP/año · 8% de comisión por reserva.</p></Card>
          <Card tone="accent"><div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4A373]">Plan Emerald</div><div className="text-xl font-bold text-white mt-1">$365 USD/año</div><p className="text-sm text-gray-400 mt-2">0% de comisión por reserva (100% de margen para el hotel).</p></Card>
        </div>
        <Note><strong>Experiencias y Guías:</strong> 10% de comisión fija (Take Rate) sobre servicios gastronómicos y guiados.</Note>
      </Sub>
      <Sub iconName="chain" title="Dispersión Fintech en tiempo real (Wava + Bre-B)">
        <Card>
          <p className="text-sm text-gray-300 leading-relaxed">Mediante la integración de la pasarela Wava y el sistema de transferencias inmediatas Bre-B del Banco de la República, los Smart Contracts dividen el pago en el checkout: transfieren el 90-100% al proveedor local en milisegundos y retienen la comisión de la S.A.S.</p>
        </Card>
      </Sub>
      <Sub iconName="chart" title="Presupuesto de ejecución del capital semilla del Ángel ($400.000.000 COP)">
        <DataTable head={['Partida presupuestal / destino de los fondos', 'Monto (COP)', '% del fondo']} rows={presupuesto} />
      </Sub>
      <Sub iconName="money" title="Punto de equilibrio operativo mensual ($50.000.000 COP/mes)">
        <Card className="mb-4">
          <p className="text-sm text-gray-300 leading-relaxed">La operación del nodo Candelaria y la plataforma central alcanza su punto de equilibrio financiero con $50M COP mensuales.</p>
        </Card>
        <DataTable head={['Concepto', 'Valor / detalle']} rows={equilibrio} />
      </Sub>
    </DocSection>
  );
}

export function EstructuraSocietariaGobernanza() {
  const { lang } = useLanguage();
  const capTable = [
    ['Nazareth Luna', '25,0%', '750.000', 'Idea original, conceptualización, modelo de negocio, Master Plan y dirección del piloto operativo en Tropical Biohostel (Nocaima).'],
    ['Miguel Rodríguez & Juliette González Torres / XLERION', '25,0%', '750.000', 'Diseño, arquitectura de datos del Libro Maestro (8 bloques y >10.000 registros), software, integración fintech (Wava + Bre-B), Smart Contracts y estrategia de negocio.'],
    ['Rodrigo Peláez / PRAKTIKAL', '25,0%', '750.000', 'Fracción del predio en Nocaima junto con la gestión comercial y estructuración de alianzas de expansión.'],
    ['Ángel Inversionista', '25,0%', '750.000', 'Capital líquido fresco en efectivo ($225M–$250M COP para consolidar el 100% de la propiedad del predio en Nocaima y $400M–$500M COP en capital de trabajo a 9 meses).'],
  ];
  const rondas = [
    ['Fase 0 / 1A', 'Ángel Semilla', 'Entrada del primer Ángel con el 25% por inyección de capital operativo.', 'Consolidación capital semilla'],
    ['Fase 1B', 'Founders Club / Candelaria', 'Venta fraccionada de bloques menores (1%–5% del capital) entre 2.500 a 3.000 viajeros-inversionistas (paquetes $200 USD = acciones + membresía vitalicia) para financiar la compra de la sede física en La Candelaria.', 'Valuación $10M–$37,5M USD'],
    ['Fase 2 LATAM & Fase 3 Global', '2028–2031', 'Apertura de bloques internacionales ($2,50 a $5,00 USD por acción) proyectando una valoración superior a $100M USD, conservando los fundadores más del 50% de las acciones matrices.', 'Valuación > $100M USD'],
  ];
  return (
    <DocSection id="gobernanza" cap="Capítulo 22" title="Estructura Societaria y Gobernanza" lead="Configuración societaria de BIOHOSTELS® S.A.S. bajo el régimen de Sociedad por Acciones Simplificada (Ley 1258 de 2008, Colombia), diseñada para proteger el control de los fundadores mientras se escala el valor de la empresa.">
      <Note title="Fuente:">Documento de estructura societaria y gobernanza de BIOHOSTELS® S.A.S. aportado al proyecto (interpretado y representado en esta sección).</Note>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Kpi value="3.000.000" label="Acciones de salida" hint="ordinarias / capital inicial" />
        <Kpi value="25%" label="Por socio fundador" hint="750.000 acciones c/u" color={BIO.accent} />
        <Kpi value="75%" label="Mayoría cualificada" hint="decisiones de alto impacto" color={BIO.info} />
        <Kpi value=">50%" label="Control fundadores" hint="preservado en rondas" color={BIO.teal} />
      </div>

      <Sub iconName="chart" title="1. Cap Table inicial y distribución accionarial (4 socios al 25% c/u)">
        <Card className="mb-4">
          <p className="text-sm text-gray-300 leading-relaxed">La compañía se constituye sobre una valoración inicial respaldada en activos intangibles (tecnología, bases de datos, marca) y bienes raíces. <strong className="text-white">Capital de salida:</strong> 3.000.000 de acciones ordinarias (o 2.500.000 / 10.000.000 autorizadas según la reserva de tesorería estatutaria).</p>
        </Card>
        <DataTable head={['Socio', '%', 'Acciones', 'Aporte / rol']} rows={capTable} />
      </Sub>

      <Sub iconName="doc" title="2. Aportes de industria y mecanismos de constitución">
        <div className="grid md:grid-cols-2 gap-3">
          <Card tone="teal">
            <h4 className="font-semibold text-white">Pago diferido</h4>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">Al constituir la S.A.S. ante la Cámara de Comercio, las acciones de los 3 socios fundadores iniciales se emiten mediante <strong className="text-gray-200">aportes de industria y trabajo</strong> (propiedad intelectual, código, operación y marcas) con plazo de pago diferido a dos años según la norma legal colombiana.</p>
          </Card>
          <Card tone="accent">
            <h4 className="font-semibold text-white">Prima en colocación de acciones</h4>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">Para efectos contables y fiscales, las acciones mantienen un valor nominal base (ej. $100 COP a $1.000 COP), mientras que el excedente ingresa como <strong className="text-gray-200">Prima en Colocación</strong>, protegiendo la liquidez directa de la S.A.S.</p>
          </Card>
        </div>
      </Sub>

      <Sub iconName="shield" title="3. Cláusulas de gobierno corporativo y blindaje">
        <div className="grid md:grid-cols-3 gap-3">
          <Card>
            <h4 className="font-semibold text-white">Mayoría cualificada (75%)</h4>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">Decisiones de alto impacto —venta de activos inmobiliarios clave, emisión de acciones de reserva de la tesorería o endeudamiento superior a 200 SMMLV— requieren el voto favorable de al menos 3 de los 4 socios fundadores.</p>
          </Card>
          <Card>
            <h4 className="font-semibold text-white">Derecho de preferencia</h4>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">Ningún accionista puede ceder o vender sus acciones a terceros sin ofrecerlas prioritariamente a los demás socios y a la sociedad.</p>
          </Card>
          <Card>
            <h4 className="font-semibold text-white">Preservación del control</h4>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">Los fundadores mantienen el control mayoritario (&gt;50%–75%) a lo largo de las rondas de capitalización pública (Founders Club y ronda de La Candelaria), canalizadas a través de vehículos autorizados de Equity Crowdfunding (a2censo / BVC) o emisiones específicas de la reserva de tesorería.</p>
          </Card>
        </div>
      </Sub>

      <Sub iconName="rocket" title="4. Rondas de capitalización y escalafón de valor">
        <DataTable head={['Fase', 'Ronda / hito', 'Detalle', 'Valoración / objetivo']} rows={rondas} />
        <div className="mt-4">
          <Note title="Nota de interpretación:">Este resumen integra el contenido aportado por el usuario. Algunas cifras (ej. 3.000.000 vs 2.500.000 acciones, rangos de aporte Ángel) pueden coexistir como escenarios/etapas de estructuración; antes de uso legal o de inversión deben consolidarse en los estatutos y documentos societarios definitivos.</Note>
        </div>
      </Sub>
    </DocSection>
  );
}