/**
 * Perfiles de los fundadores de Xlerion.
 *
 * Fuente de verdad para la sección "Sobre los Fundadores" del sitio.
 * Refleja public/cards/founders-data.js (tarjetas digitales): si cambian
 * nombre, cargo, ubicación o mensaje, se actualizan los dos archivos.
 */

export const FOUNDER_SECTION = {
  es: {
    subtitle: 'Sobre los fundadores',
    title: 'Quiénes están detrás de Xlerion',
    intro:
      'Xlerion está liderada por dos cofundadores en Colombia. Miguel se enfoca en construir la solución técnica (web, apps, IA y 3D). Juliette se enfoca en que el proyecto tenga sentido de negocio, sea viable y pueda crecer. Juntos te acompañan desde la idea hasta la entrega.',
    cta: 'Agendar diagnóstico',
    ctaHint: 'Conversación técnica y de negocio',
  },
  en: {
    subtitle: 'About the founders',
    title: 'The people behind Xlerion',
    intro:
      'Xlerion is led by two co-founders in Colombia. Miguel focuses on building the technical solution (web, apps, AI and 3D). Juliette focuses on business viability and growth. Together they support you from idea to delivery.',
    cta: 'Book a diagnostic',
    ctaHint: 'Technical and business conversation',
  },
};

export const FOUNDERS = [
  {
    id: 'miguel',
    index: '01',
    name: 'Miguel E. Rodriguez Martinez',
    role: {
      es: 'Fundador & Arquitecto técnico',
      en: 'Founder & Technical Architect',
    },
    tagline: {
      es: 'Desarrollo de software, IA y experiencias 3D para resolver problemas reales de negocio.',
      en: 'Software development, AI and 3D experiences to solve real business problems.',
    },
    location: {
      es: 'Bogotá, Colombia',
      en: 'Bogotá, Colombia',
    },
    availability: {
      es: 'Proyectos en Colombia y trabajo remoto',
      en: 'Projects in Colombia and remote work',
    },
    status: {
      es: 'Disponible para proyectos',
      en: 'Available for projects',
    },
    photo: '/images/deeptech/founder.jpg',
    photoAlt: {
      es: 'Retrato de Miguel E. Rodriguez Martinez',
      en: 'Portrait of Miguel E. Rodriguez Martinez',
    },
    photoZoom: 1.5,
    photoOrigin: '58% 22%',
    focusLabel: {
      es: 'En qué aporta',
      en: 'How he helps',
    },
    focus: [
      {
        icon: 'code',
        title: 'Producto web, apps e IA',
        desc: {
          es: 'Diseña y construye sitios, aplicaciones y automatizaciones con IA enfocadas en uso real.',
          en: 'Designs and builds websites, apps, and AI automations focused on real-world use.',
        },
      },
      {
        icon: 'box',
        title: '3D y visualización interactiva',
        desc: {
          es: 'Crea experiencias 3D para mostrar productos, procesos o espacios de forma clara.',
          en: 'Builds 3D experiences to clearly show products, processes, or spaces.',
        },
      },
      {
        icon: 'shield',
        title: 'Entrega ordenada',
        desc: {
          es: 'Trabaja por etapas con alcance definido, revisiones y documentación para mantenimiento.',
          en: 'Works in stages with clear scope, reviews, and documentation for maintainability.',
        },
      },
    ],
    links: [
      {
        icon: 'user',
        label: { es: 'Ver perfil', en: 'View profile' },
        href: '/fundador',
        kind: 'spa',
      },
      {
        icon: 'card',
        label: { es: 'Tarjeta digital', en: 'Digital card' },
        href: '/mike',
        kind: 'static',
      },
      {
        icon: 'linkedin',
        label: { es: 'LinkedIn', en: 'LinkedIn' },
        href: 'https://www.linkedin.com/in/mikerodriguez84',
      },
    ],
  },
  {
    id: 'juliette',
    index: '02',
    name: 'Juliette González Torres',
    role: {
      es: 'Cofundadora & Estrategia de negocio',
      en: 'Co-Founder & Business Strategy',
    },
    tagline: {
      es: 'Estrategia comercial, alianzas y enfoque para que los proyectos sean viables y crezcan.',
      en: 'Business strategy, partnerships and focus to make projects viable and scalable.',
    },
    location: {
      es: 'Chía, Cundinamarca, Colombia',
      en: 'Chía, Cundinamarca, Colombia',
    },
    availability: {
      es: 'Alianzas y estrategia comercial en LATAM',
      en: 'Partnerships and business strategy in LATAM',
    },
    status: {
      es: 'Alianzas abiertas',
      en: 'Open alliances',
    },
    photo: '/images/juliette-vcard.jpg',
    photoAlt: {
      es: 'Retrato de Juliette González Torres',
      en: 'Portrait of Juliette González Torres',
    },
    photoZoom: 1.12,
    photoOrigin: '58% 20%',
    focusLabel: {
      es: 'Aporte al negocio',
      en: 'Business value',
    },
    focus: [
      {
        icon: 'coins',
        title: 'Optimización de costos',
        titleEn: 'Cost optimization',
        desc: {
          es: 'Eficiencia en compras, proveedores y decisiones tecnológicas.',
          en: 'Efficiency in sourcing and technology decisions.',
        },
      },
      {
        icon: 'users',
        title: 'Alianzas estratégicas',
        titleEn: 'Strategic partnerships',
        desc: {
          es: 'Red de aliados y talento para hacer viables los proyectos.',
          en: 'Network of partners and talent to make projects viable.',
        },
      },
      {
        icon: 'rocket',
        title: 'Escalabilidad',
        titleEn: 'Scalability',
        desc: {
          es: 'Llevar un proyecto de la idea a una operación sostenible.',
          en: 'Taking a project from idea to sustainable operation.',
        },
      },
    ],
    links: [
      {
        icon: 'card',
        label: { es: 'Tarjeta digital', en: 'Digital card' },
        href: '/juliette',
        kind: 'static',
      },
      {
        icon: 'calendar',
        label: { es: 'Explorar alianzas', en: 'Explore alliances' },
        href: 'https://calendly.com/juliettexlerion',
      },
      {
        icon: 'linkedin',
        label: { es: 'LinkedIn', en: 'LinkedIn' },
        href: 'https://www.linkedin.com/in/juliette-gt/',
      },
    ],
  },
];
