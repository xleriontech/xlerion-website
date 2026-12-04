import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { BIO, Bullets, Card, DataTable, DocSection, Kpi, Note, Step, Sub } from './ui';

export function EstatutosCamaraComercio() {
  const { lang } = useLanguage();
  const capital = [
    ['Capital Autorizado', '$1.000.000.000 COP (o $3.000.000.000 COP según tramo)', '10.000.000 (o 3.000.000) acciones', '$100 COP (a $1.000 COP)', 'Tope máximo de emisión aprobado por Asamblea.'],
    ['Capital Suscrito y Pagado', '$500.000.000 COP (50% del autorizado)', '5.000.000 acciones', '$100 COP', 'Acciones emitidas en la constitución a favor de los 4 socios fundadores.'],
    ['Capital en Reserva de Tesorería', '$500.000.000 COP (50% del autorizado)', '5.000.000 acciones', '$100 COP', 'Reserva para rondas de capitalización (Ángel, Founders, LATAM).'],
  ];
  const ciiu = [
    ['CIIU 5511', 'Alojamiento en hoteles', 'Actividad principal'],
    ['CIIU 6201', 'Desarrollo de sistemas informáticos', 'Secundaria'],
    ['CIIU 6312', 'Portales web', 'Secundaria'],
    ['CIIU 6810', 'Actividades inmobiliarias con bienes propios', 'Secundaria'],
  ];
  return (
    <DocSection
      id="estatutos"
      cap="Capítulo 24"
      title="Estatutos, Constitución y Registro en Cámara de Comercio"
      lead="Síntesis ejecutiva y legal para la formalización de BIOHOSTELS® S.A.S. bajo la Ley 1258 de 2008 en Colombia, con guía técnica de radicación y matricularización ante Cámara de Comercio y DIAN."
    >
      <Note title="Fuente:">Resumen Ejecutivo de Estatutos de Constitución y Guía de Registro en Cámara de Comercio: BIOHOSTELS® S.A.S. (documento adjunto integrado). Las cifras pueden coexistir con otros escenarios documentales; consolidar en versión jurídica final antes de radicación.</Note>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Kpi value="S.A.S." label="Naturaleza jurídica" hint="Ley 1258 de 2008" />
        <Kpi value="Bogotá D.C." label="Domicilio principal" hint="Con opción de sucursales/SPV" color={BIO.info} />
        <Kpi value="4" label="Socios fundadores" hint="25% cada uno" color={BIO.accent} />
        <Kpi value="RNT" label="Obligación sectorial" hint="Post-constitución" color={BIO.teal} />
      </div>

      <Sub iconName="doc" title="Articulado fundamental">
        <div className="grid md:grid-cols-3 gap-3">
          <Card tone="teal">
            <h4 className="font-semibold text-white">Art. 1 · Denominación y domicilio</h4>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">BIOHOSTELS® S.A.S., sociedad comercial por acciones simplificada. Domicilio principal en Bogotá D.C. Facultada para establecer sucursales, agencias, nodos operativos, proyectos propios y SPV en Colombia y exterior.</p>
          </Card>
          <Card tone="accent">
            <h4 className="font-semibold text-white">Art. 2 · Objeto social</h4>
            <div className="mt-2"><Bullets items={['Desarrollo y explotación tecnológica: plataformas, IA, RAG, búsqueda semántica, marketplaces, PropTech y reservas.', 'Licenciamiento y certificación: marcas, 22 Sellos BIO, franquicias y auditoría NTC 6503.', 'Desarrollo inmobiliario y operación ecoturística: bioconstrucción, hotelería, participación 25%–100% en proyectos, BioVillages y A&B Km 0.']} /></div>
          </Card>
          <Card>
            <h4 className="font-semibold text-white">Art. 4 · Gobierno y blindaje</h4>
            <div className="mt-2"><Bullets items={['Órganos: Asamblea General de Accionistas y Representante Legal.', 'Mayoría cualificada 75%: venta/gravamen de activos clave, emisión de tesorería, endeudamiento >200 SMMLV, reforma estatutaria/fusión.', 'Derecho de preferencia: oferta prioritaria a socios/sociedad antes de cesión a terceros.']} /></div>
          </Card>
        </div>
      </Sub>

      <Sub iconName="chart" title="Estructura de capital (escenario estatutario)">
        <DataTable head={['Nivel de capital', 'Cuantía (COP)', 'Acciones', 'Valor nominal', 'Propósito']} rows={capital} />
        <div className="mt-4">
          <Note title="Modalidad de pago:">Las acciones suscritas inicialmente pueden cubrirse mediante aportes de industria y trabajo (propiedad intelectual, código, operación, marcas) con plazo de pago diferido hasta 2 años según Art. 9 Ley 1258 de 2008. El excedente sobre valor nominal en rondas futuras ingresa como Prima en Colocación de Acciones.</Note>
        </div>
      </Sub>

      <Sub iconName="check" title="Guía de registro en Cámara de Comercio">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
          <Step n="1" title="Homonimia" meta="RUES" color={BIO.teal} items={['Consultar denominación BIOHOSTELS S.A.S. en Registro Único Empresarial y Social (RUES).', 'Confirmar disponibilidad antes de redactar versión final.']} />
          <Step n="2" title="Documentación matriz" meta="Firmas" color={BIO.info} items={['Documento privado de constitución firmado por 4 socios o apoderado.', 'Cartas de aceptación de Representante Legal principal y suplente + cédulas.']} />
          <Step n="3" title="Formularios oficiales" meta="RUES + DIAN" color={BIO.accent} items={['Formulario RUES (anexos mercantil y tributario).', 'Pre-RUT DIAN con "Trámite ante Cámara de Comercio".']} />
          <Step n="4" title="Liquidación y pago" meta="Registro" color="#f59e0b" items={['Derechos de matrícula mercantil proporcionales al capital suscrito.', 'Impuesto de registro departamental (~0,7% del capital suscrito).']} />
        </div>
        <div className="mt-4">
          <DataTable head={['Código CIIU', 'Descripción', 'Tipo']} rows={ciiu} />
        </div>
      </Sub>

      <Sub iconName="shield" title="Obligaciones post-constitución (turismo y compliance)">
        <div className="grid md:grid-cols-2 gap-3">
          <Card tone="teal">
            <h4 className="font-semibold text-white">Registro Nacional de Turismo (RNT)</h4>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">Según Ley 300 de 1996, Decreto 1836 de 2021 y directrices MinCIT: inscribir la plataforma digital en RNT como plataforma de servicios turísticos e implementar verificación obligatoria del código RNT de anfitriones y hospedajes aliados.</p>
          </Card>
          <Card tone="accent">
            <h4 className="font-semibold text-white">NTC 6503 y 22 Sellos BIO</h4>
            <div className="mt-2"><Bullets items={['Eje Ambiental: cero vertimientos sin tratamiento (PTAR biológica) e inventario auditable de GEI.', 'Eje Sociocultural: protocolo estricto contra ESCNNA (Ley 679 de 2001).', 'Eje Económico: ≥70% personal operativo local y ≥80% proveeduría en circuitos de abasto veredal.']} /></div>
          </Card>
        </div>
      </Sub>
    </DocSection>
  );
}
