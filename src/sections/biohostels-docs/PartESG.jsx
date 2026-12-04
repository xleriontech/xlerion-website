import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { BIO, Bullets, Card, DataTable, DocSection, Kpi, Note, Step, Sub } from './ui';

export function ApadrinamientoESG() {
  const { lang } = useLanguage();
  const marcas = [
    ['Terpel', 'Energía & logística', 'Transición energética y neutralidad de carbono; infraestructura eléctrica en corredores rurales.', 'Patrocinio de electrolineras y kits solares en biohostels, presencia en mapas/app.'],
    ['Ecopetrol', 'Energía & fondos ambientales', 'Inversión ambiental obligatoria del 1% para cuencas hídricas y biodiversidad.', 'Financiamiento 100% de PTAR microbiológicas y reforestación nativa.'],
    ['Merrell', 'Calzado técnico outdoor', 'Posicionamiento orgánico en Top 320 de Senderos y cultura Leave No Trace.', 'Co-patrocinio “Reto 365: No Dejes Rastro”, eco-créditos y dotación técnica a guías SENA.'],
    ['Totto', 'Equipamiento de viaje', 'Promoción de líneas sostenibles con hilo RPET de botellas recicladas.', 'Kit oficial de bienvenida BioTraveller Club (mochilas y accesorios orgánicos).'],
    ['Avianca', 'Aerolíneas & conectividad', 'Compensación huella de carbono y fidelización del viajero consciente.', 'Programa “Sabor de mi Tierra”: tiquetes con QR para pre-comprar Biotienda en check-in.'],
    ['Visa / Mastercard', 'Fintech & pagos globales', 'Inclusión financiera rural e iniciativas de restauración (Priceless Planet Coalition).', 'Despliegue de monedero Wava/Bre-B en comercios veredales y co-branding en transacciones.'],
  ];

  return (
    <DocSection
      id="esg-apadrinamiento"
      cap="Capítulo 26"
      title="Apadrinamiento Corporativo ESG y Matriz de Marcas"
      lead="Modelo trilateral de apadrinamiento corporativo ESG para financiar infraestructura limpia en biohostels, alineado con NTC 6503, 22 Sellos BIO y contratos inteligentes. Integra el Marco Estratégico de Nichos de Negocio y Modelo de Apadrinamiento Corporativo ESG en BIOHOSTELS®."
    >
      <Note title="Fuente:">Marco Estratégico de Nichos de Negocio y Modelo de Apadrinamiento Corporativo ESG en BIOHOSTELS® (documento adjunto integrado). Las marcas listadas son matriz estratégica de motivación/activación; no implican convenio firmado salvo contrato formal.</Note>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Kpi value="30–60%" label="Subsidio sponsor" hint="costo total equipos/instalación" />
        <Kpi value="3–5%" label="Cobro marginal" hint="diferido por reserva" color={BIO.info} />
        <Kpi value="22" label="Sellos BIO" hint="NTC 6503" color={BIO.accent} />
        <Kpi value="3" label="Actores contrato" hint="Sponsor · Xlerion · Hotelero" color={BIO.teal} />
      </div>

      <Sub iconName="handshake" title="Mecanismo trilateral de contratación">
        <div className="grid md:grid-cols-3 gap-3">
          <Card tone="teal"><h4 className="font-semibold text-white">1. Empresa patrocinadora (Sponsor ESG)</h4><p className="mt-2 text-sm text-gray-400 leading-relaxed">Aporta recursos financieros de presupuestos de inversión ambiental obligatoria (1% por uso de agua o mitigación de pasivos) o fondos de Responsabilidad Social Empresarial.</p></Card>
          <Card tone="accent"><h4 className="font-semibold text-white">2. Firma de ingeniería (Xlerion)</h4><p className="mt-2 text-sm text-gray-400 leading-relaxed">Elabora diagnóstico técnico de brechas, diseña solución modular, adquiere equipos con los 320 Proveedores Estructurales y ejecuta el montaje en campo.</p></Card>
          <Card><h4 className="font-semibold text-white">3. Hotelero beneficiario</h4><p className="mt-2 text-sm text-gray-400 leading-relaxed">Recibe la infraestructura limpia en su propiedad y certifica las medallas faltantes de sus 22 Sellos BIO. El saldo no subsidiado se financia por cobro marginal automático diferido.</p></Card>
        </div>
        <div className="mt-4">
          <Note title="Smart Contract:">El cobro marginal (ej. 3%–5% adicional por reserva) se descuenta autoejecutablemente por Smart Contract a medida que el hotel recibe huéspedes desde la app de BIOHOSTELS®, evitando desembolso inicial al hotelero.</Note>
        </div>
      </Sub>

      <Sub iconName="shield" title="Matriz de evaluación NTC 6503">
        <div className="grid md:grid-cols-3 gap-3">
          <Card><div className="text-[10px] font-mono text-[#00C9A7] uppercase tracking-wider mb-2">Eje Ambiental</div><Bullets items={['Paneles solares fotovoltaicos off-grid, baterías de litio.', 'PTAR microbiológicas: cero vertimientos sin tratamiento.', 'Captación de agua lluvia por gravedad.', 'Erradicación de especies botánicas invasoras y política 5Rs.']} /></Card>
          <Card><div className="text-[10px] font-mono text-[#60a5fa] uppercase tracking-wider mb-2">Eje Sociocultural</div><Bullets items={['Protocolo estricto contra ESCNNA (Ley 679 de 2001).', 'Conservación del patrimonio inmaterial.', 'Verificación por geolocalización en check-out por BioTraveller Club.']} /></Card>
          <Card><div className="text-[10px] font-mono text-[#D4A373] uppercase tracking-wider mb-2">Eje Económico</div><Bullets items={['≥80% proveeduría de dotación desde abastos veredales locales.', '≥70% personal operativo contratado del departamento.', 'Penalización automática si sellos obligatorios fallan 3 meses consecutivos.']} /></Card>
        </div>
      </Sub>

      <Sub iconName="chart" title="Matriz de marcas aliadas y activación ESG">
        <DataTable head={['Marca', 'Segmento', 'Motivación ESG', 'Mecanismo de activación / Co-branding']} rows={marcas} />
      </Sub>

      <Sub iconName="tool" title="Integración tecnológica y financiera">
        <div className="grid md:grid-cols-2 gap-3">
          <Card>
            <h4 className="font-semibold text-white">Wava + Bre-B + Split Checkout</h4>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">La pasarela descompone la transacción en milisegundos: 100% hotel Emerald, 92% Gold, 90% guía/restaurante, 85% productor Biotienda. Inclusión financiera rural con QR interoperables sin datáfonos ni comisiones bancarias tradicionales.</p>
          </Card>
          <Card>
            <h4 className="font-semibold text-white">iCal/APIs + Smart Contracts</h4>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">Cohabitación tecnológica con Airbnb/Booking/Expedia (iCal/APIs como Octorate/Mirai Go) para evitar overbooking. Smart Contracts para liquidación, gobernanza accionarial, fideicomisos y auditoría de Sellos BIO con penalizaciones automáticas.</p>
          </Card>
        </div>
      </Sub>
    </DocSection>
  );
}
