/**
 * Glosario de términos técnicos usados en el sitio Xlerion.
 * Cada entrada: { term, short (opcional), def, example }
 * - def: explicación clara en español.
 * - example: ejemplo aplicado a la vida real.
 */
export const GLOSSARY = {
  iot: {
    term: 'IoT (Internet of Things)',
    def: 'Red de objetos físicos (sensores, cámaras, medidores) conectados a internet para recopilar y enviar datos automáticamente.',
    example: 'Como un termostato inteligente en casa: mide la temperatura y enciende el aire acondicionado solo cuando hace falta, sin que tú lo toques.',
    term_en: 'IoT (Internet of Things)',
    def_en: 'Network of physical objects (sensors, cameras, meters) connected to the internet to automatically collect and send data.',
    example_en: 'Like a smart thermostat at home: it measures temperature and turns on AC only when needed, without you touching it.' },
  blockchain: {
    term: 'Blockchain',
    def: 'Registro digital compartido e inmutable donde las transacciones quedan guardadas en bloques enlazados; difícil de alterar y verificable por varios participantes.',
    example: 'Como un libro contable público donde cada página sellada no se puede borrar: todos pueden ver que un pago se hizo, pero nadie puede cambiarlo después.',
    term_en: 'Blockchain',
    def_en: 'Shared, immutable digital ledger where transactions are stored in linked blocks; hard to alter and verifiable by multiple participants.',
    example_en: 'Like a public accounting book where each sealed page cannot be erased: everyone can see a payment happened, but nobody can change it later.' },
  'smart-contract': {
    term: 'Smart Contract (Contrato inteligente)',
    def: 'Programa que se ejecuta automáticamente en blockchain cuando se cumplen condiciones predefinidas, sin intermediarios.',
    example: 'Como una máquina expendedora: si pones el dinero correcto y eliges el producto, la máquina entrega automáticamente, sin necesidad de un vendedor.',
  },
  dao: {
    term: 'DAO (Organización Autónoma Descentralizada)',
    def: 'Comunidad u organización que toma decisiones mediante votaciones registradas en blockchain, según reglas definidas en contratos inteligentes.',
    example: 'Como una copropiedad donde cada propietario vota digitalmente y, si se alcanza la mayoría, la decisión se aplica automáticamente sin depender de un solo administrador.',
  },
  erc20: {
    term: 'ERC-20',
    def: 'Estándar técnico para crear tokens fungibles en redes compatibles con Ethereum; define cómo se emiten, transfieren y consultan saldos.',
    example: 'Como un formato estándar de billete de transporte: cualquier máquina o app compatible puede leerlo y aceptarlo porque todos siguen las mismas reglas.',
  },
  polygon: {
    term: 'Polygon',
    def: 'Red blockchain compatible con Ethereum, diseñada para transacciones más rápidas y con menores costos.',
    example: 'Como usar una vía rápida con peajes baratos en vez de la autopista principal congestionada: llegas al mismo destino, pero más rápido y pagando menos.',
  },
  rag: {
    term: 'RAG (Retrieval-Augmented Generation)',
    def: 'Técnica de IA que busca información en documentos/datos propios antes de generar una respuesta, para dar resultados más precisos y contextualizados.',
    example: 'Como un asistente que, antes de responder, revisa el manual de tu empresa y luego te contesta con base en ese manual, no solo de memoria.',
    term_en: 'RAG (Retrieval-Augmented Generation)',
    def_en: 'AI technique that searches your own documents/data before generating an answer, for more accurate and contextual results.',
    example_en: 'Like an assistant who checks your company manual before answering, instead of replying only from memory.' },
  api: {
    term: 'API (Interfaz de Programación de Aplicaciones)',
    def: 'Puente que permite que dos sistemas se comuniquen e intercambien datos de forma estructurada.',
    example: 'Como el mesero en un restaurante: tú pides al mesero (API), él lleva la orden a la cocina (sistema) y te trae la comida (respuesta).',
    term_en: 'API (Application Programming Interface)',
    def_en: 'A bridge that lets two systems communicate and exchange data in a structured way.',
    example_en: 'Like a waiter in a restaurant: you order through the waiter (API), they take it to the kitchen (system), and bring back the response.' },
  saas: {
    term: 'SaaS (Software as a Service)',
    def: 'Software que se usa por internet mediante suscripción, sin instalarlo ni mantener servidores propios.',
    example: 'Como Netflix: no compras DVDs ni montas un servidor de películas; pagas una suscripción y lo usas desde el navegador o app.',
    term_en: 'SaaS (Software as a Service)',
    def_en: 'Software used over the internet through a subscription, without installing it or maintaining your own servers.',
    example_en: 'Like Netflix: you don’t buy DVDs or run a server; you pay a subscription and use it from browser or app.' },
  mvp: {
    term: 'MVP (Producto Mínimo Viable)',
    def: 'Versión inicial de un producto con las funciones esenciales para probarlo con usuarios reales y aprender antes de invertir más.',
    example: 'Como abrir un food truck con 3 platos antes de montar un restaurante completo: validas si a la gente le gusta y qué ajustar.',
    term_en: 'MVP (Minimum Viable Product)',
    def_en: 'An initial version of a product with essential features to test with real users before investing more.',
    example_en: 'Like opening a food truck with 3 dishes before building a full restaurant: you validate what people like.' },
  kpi: {
    term: 'KPI (Indicador Clave de Desempeño)',
    def: 'Métrica que permite medir si un objetivo se está cumpliendo.',
    example: 'Como el velocímetro de un carro: te dice qué tan rápido vas para saber si estás dentro del límite o si debes ajustar.',
    term_en: 'KPI (Key Performance Indicator)',
    def_en: 'A metric used to measure whether an objective is being met.',
    example_en: 'Like a car speedometer: it tells you how fast you’re going so you know if you need to adjust.' },
  nps: {
    term: 'NPS (Net Promoter Score)',
    def: 'Indicador que mide la disposición de los clientes a recomendar un producto o servicio, usualmente en escala de 0 a 10.',
    example: 'Como preguntar “¿Recomendarías este restaurante a un amigo?”: si muchos dicen que sí, sabes que la experiencia fue buena.',
  },
  esg: {
    term: 'ESG (Ambiental, Social y Gobernanza)',
    def: 'Criterios para evaluar cómo una organización gestiona su impacto ambiental, su responsabilidad social y su gobierno corporativo.',
    example: 'Como evaluar un edificio no solo por su precio, sino también por si ahorra energía, trata bien a sus trabajadores y maneja cuentas transparentes.',
    term_en: 'ESG (Environmental, Social, and Governance)',
    def_en: 'Criteria to evaluate how an organization manages environmental impact, social responsibility, and corporate governance.',
    example_en: 'Like evaluating a building not just by price, but also by energy savings, worker treatment, and transparent accounting.' },
  proptech: {
    term: 'PropTech (Tecnología Inmobiliaria)',
    def: 'Uso de tecnología para comprar, vender, administrar o invertir en bienes raíces de forma más eficiente.',
    example: 'Como usar una app para recorrer un apartamento virtualmente, firmar digitalmente y pagar el arriendo sin ir a una oficina.',
  },
  fintech: {
    term: 'Fintech (Tecnología Financiera)',
    def: 'Tecnología aplicada a servicios financieros como pagos, transferencias, préstamos o inversiones.',
    example: 'Como enviar dinero desde el celular en segundos en vez de ir al banco y hacer fila.',
  },
  'bre-b': {
    term: 'Bre-B',
    def: 'Sistema de pagos inmediatos interoperables del Banco de la República en Colombia, que permite transferir dinero entre entidades al instante.',
    example: 'Como enviar un mensaje de WhatsApp: no importa si el otro usa otra operadora, el mensaje llega rápido; Bre-B busca que el dinero pase igual entre bancos.',
  },
  wava: {
    term: 'Wava',
    def: 'Plataforma/pasarela de pagos mencionada en el ecosistema Biohostels para procesar cobros y distribuir transacciones.',
    example: 'Como la caja registradora digital de una tienda: recibe el pago, lo divide y envía cada parte a quien corresponde.',
  },
  pwa: {
    term: 'PWA (Aplicación Web Progresiva)',
    def: 'Sitio web que puede comportarse como una app: instalarse, cargar rápido y funcionar con experiencia similar a una aplicación móvil.',
    example: 'Como una versión de una tienda online que puedes “agregar a la pantalla de inicio” y abrir como si fuera una app, sin ir a la tienda de apps.',
  },
  'edge-computing': {
    term: 'Edge Computing (Computación en el borde)',
    def: 'Procesamiento de datos cerca de donde se generan (sensores/dispositivos), en vez de enviarlo todo a un servidor lejano.',
    example: 'Como una cámara de seguridad que detecta movimiento en el mismo lugar, en vez de enviar todo el video a otra ciudad para que lo analicen.',
  },
  websocket: {
    term: 'WebSocket',
    def: 'Canal de comunicación bidireccional en tiempo real entre navegador y servidor, que mantiene la conexión abierta.',
    example: 'Como una llamada telefónica: ambas partes pueden hablar y escuchar en cualquier momento, a diferencia de enviar cartas (peticiones aisladas).',
  },
  'ci-cd': {
    term: 'CI/CD (Integración y Entrega Continua)',
    def: 'Práctica de automatizar pruebas, integración y despliegue de software para publicar cambios de forma rápida y segura.',
    example: 'Como una línea de producción con control de calidad: cada pieza nueva se revisa automáticamente y, si pasa, sale a la venta sin detener la fábrica.',
  },
  poc: {
    term: 'PoC (Prueba de Concepto)',
    def: 'Ejercicio pequeño y controlado para validar si una idea o tecnología funciona antes de desarrollarla a gran escala.',
    example: 'Como hacer una muestra pequeña de una receta nueva antes de cocinar para 100 personas.',
    term_en: 'PoC (Proof of Concept)',
    def_en: 'A small, controlled exercise to validate whether an idea or technology works before scaling it.',
    example_en: 'Like cooking a small sample of a new recipe before cooking for 100 people.' },
  nda: {
    term: 'NDA (Acuerdo de Confidencialidad)',
    def: 'Contrato donde las partes se comprometen a no divulgar información sensible compartida durante una negociación o proyecto.',
    example: 'Como prometer por escrito que no vas a contar la receta secreta que te compartieron para trabajar juntos.',
    term_en: 'NDA (Non-Disclosure Agreement)',
    def_en: 'A contract where parties commit not to disclose sensitive information shared during a negotiation or project.',
    example_en: 'Like promising in writing that you won’t share the secret recipe someone gave you to work together.' },
  sla: {
    term: 'SLA (Acuerdo de Nivel de Servicio)',
    def: 'Compromiso formal sobre el nivel de servicio esperado, como tiempo de respuesta, disponibilidad o soporte.',
    example: 'Como cuando una empresa de internet promete “si se cae el servicio, lo resolvemos en máximo 4 horas”.',
  },
  roi: {
    term: 'ROI (Retorno de la Inversión)',
    def: 'Medida que compara la ganancia obtenida frente al costo invertido.',
    example: 'Como invertir $100 en ingredientes para vender postres y ganar $150: tu retorno te muestra si valió la pena.',
    term_en: 'ROI (Return on Investment)',
    def_en: 'A measure comparing the gain obtained against the cost invested.',
    example_en: 'Like investing $100 in ingredients to sell desserts for $150: ROI shows whether it was worth it.' },
  nft: {
    term: 'NFT (Token No Fungible)',
    def: 'Activo digital único registrado en blockchain que certifica propiedad o autenticidad de un ítem específico.',
    example: 'Como un certificado numerado de una obra de arte: puede haber copias de la imagen, pero el certificado original es único.',
  },
  token: {
    term: 'Token',
    def: 'Unidad digital que representa valor, acceso, derecho o utilidad dentro de un sistema.',
    example: 'Como las fichas de un parque de diversiones: las usas dentro del parque para subirte a juegos o comprar cosas.',
  },
  tokenomics: {
    term: 'Tokenomics',
    def: 'Diseño económico de un token: emisión, distribución, utilidad, incentivos y reglas que afectan su valor y uso.',
    example: 'Como las reglas de una moneda de un juego de mesa: cuántas fichas hay, cómo se ganan, cómo se gastan y qué pasa si se acumulan.',
  },
  staking: {
    term: 'Staking',
    def: 'Bloquear tokens en un sistema para apoyar su operación o gobernanza, usualmente a cambio de recompensas.',
    example: 'Como dejar dinero en un depósito a plazo: lo bloqueas por un tiempo y recibes un beneficio por hacerlo.',
  },
  airdrop: {
    term: 'Airdrop',
    def: 'Distribución gratuita de tokens a usuarios, normalmente para incentivar adopción o recompensar participación.',
    example: 'Como cuando una tienda regala cupones de bienvenida para que pruebes el producto y vuelvas.',
  },
  wallet: {
    term: 'Wallet (Billetera digital)',
    def: 'Aplicación o dispositivo para guardar, enviar y recibir activos digitales como tokens o criptomonedas.',
    example: 'Como una billetera física, pero digital: en vez de billetes, guarda tus llaves y saldos para pagar o recibir.',
  },
  'split-checkout': {
    term: 'Split Checkout (Pago dividido)',
    def: 'Proceso de pago que reparte automáticamente un mismo cobro entre varios destinatarios según reglas definidas.',
    example: 'Como pagar una cuenta de grupo donde la app divide el total automáticamente: una parte al restaurante, otra al repartidor y otra a la plataforma.',
  },
  capex: {
    term: 'CAPEX (Gasto de Capital)',
    def: 'Inversión inicial en activos o infraestructura de largo plazo, como construcción, equipos o maquinaria.',
    example: 'Como comprar el horno y montar la panadería: es un gasto grande al inicio para poder operar por años.',
  },
  opex: {
    term: 'OPEX (Gasto Operativo)',
    def: 'Costos recurrentes para operar día a día, como nómina, servicios, mantenimiento o insumos.',
    example: 'Como pagar luz, agua, harina y sueldos cada mes para mantener la panadería funcionando.',
  },
  adr: {
    term: 'ADR (Tarifa Promedio Diaria)',
    def: 'Ingreso promedio por habitación vendida en un periodo, usado en hotelería.',
    example: 'Si vendes 10 habitaciones por un total de $1.000.000 en un día, el ADR es $100.000 por habitación.',
  },
  revpar: {
    term: 'RevPAR (Ingreso por Habitación Disponible)',
    def: 'Métrica hotelera que combina ocupación y tarifa promedio para medir rendimiento por habitación disponible.',
    example: 'Como medir cuánto rinde cada mesa de un restaurante, no solo las que se ocuparon, sino todas las que tenías disponibles.',
  },
  rnt: {
    term: 'RNT (Registro Nacional de Turismo)',
    def: 'Registro obligatorio en Colombia para prestadores de servicios turísticos ante el Ministerio de Comercio, Industria y Turismo.',
    example: 'Como la matrícula de un vehículo: si vas a operar legalmente, necesitas estar registrado.',
  },
  ptar: {
    term: 'PTAR (Planta de Tratamiento de Aguas Residuales)',
    def: 'Sistema que limpia aguas usadas antes de devolverlas al ambiente o reutilizarlas.',
    example: 'Como un filtro grande para el agua sucia de la casa: la trata para que no contamine ríos o se pueda reutilizar de forma segura.',
  },
  ntc6503: {
    term: 'NTC 6503',
    def: 'Norma Técnica Colombiana para sistemas de gestión de sostenibilidad en establecimientos de alojamiento y hospedaje.',
    example: 'Como una lista de verificación oficial para hoteles: les indica qué deben cumplir en ambiente, sociedad y economía para ser sostenibles.',
  },
  ciiu: {
    term: 'CIIU (Clasificación Industrial Internacional Uniforme)',
    def: 'Sistema de códigos que clasifica la actividad económica de una empresa.',
    example: 'Como elegir la categoría correcta de un negocio en un formulario: “restaurante”, “hotel” o “software”, para que el Estado sepa a qué te dedicas.',
  },
  'ley-1258': {
    term: 'Ley 1258 de 2008 (S.A.S.)',
    def: 'Ley colombiana que creó la Sociedad por Acciones Simplificada, un tipo de empresa flexible y común para emprendimientos.',
    example: 'Como elegir un tipo de “molde” legal para tu negocio: la S.A.S. es un molde popular porque es flexible para socios y reglas internas.',
  },
  spv: {
    term: 'SPV (Sociedad de Propósito Especial)',
    def: 'Empresa creada para un proyecto específico, separando riesgos y finanzas de otros negocios.',
    example: 'Como abrir una cuenta y empresa aparte solo para construir un edificio, para que si algo sale mal ahí no afecte tus otros proyectos.',
  },
  'due-diligence': {
    term: 'Due Diligence (Diligencia debida)',
    def: 'Proceso de revisión y verificación detallada antes de invertir, comprar o firmar un acuerdo importante.',
    example: 'Como revisar el historial, deudas y estado real de un carro usado antes de comprarlo.',
  },
  llm: {
    term: 'LLM (Modelo de Lenguaje Grande)',
    def: 'Modelo de IA entrenado con grandes cantidades de texto para entender y generar lenguaje natural.',
    example: 'Como un asistente que ha leído muchos libros y documentos y puede redactar, resumir o responder preguntas en lenguaje natural.',
  },
  dashboard: {
    term: 'Dashboard (Tablero de control)',
    def: 'Pantalla visual que resume datos importantes con gráficos, indicadores y alertas para tomar decisiones.',
    example: 'Como el tablero del carro: en un vistazo ves velocidad, gasolina y alertas para saber cómo vas.',
    term_en: 'Dashboard',
    def_en: 'A visual screen summarizing important data with charts, indicators, and alerts for decision-making.',
    example_en: 'Like a car dashboard: at a glance you see speed, fuel, and alerts to know how you’re doing.' },
  onchain: {
    term: 'On-chain (En cadena)',
    def: 'Información o transacción registrada directamente en la blockchain.',
    example: 'Como escribir un acta en un libro oficial: queda registrada en la fuente principal, no solo en una nota aparte.',
  },
  offchain: {
    term: 'Off-chain (Fuera de cadena)',
    def: 'Información o proceso que ocurre fuera de la blockchain, aunque puede relacionarse con ella.',
    example: 'Como llevar una cuenta en una hoja de cálculo y luego solo registrar el total final en el libro oficial.',
  },
  crowdfunding: {
    term: 'Crowdfunding (Financiación colectiva)',
    def: 'Recaudación de dinero de muchas personas, generalmente por internet, para financiar un proyecto.',
    example: 'Como cuando muchos vecinos aportan pequeñas cantidades para construir una cancha en el barrio.',
  },
  webgl: {
    term: 'WebGL',
    def: 'Tecnología web que permite dibujar gráficos 2D y 3D interactivos en el navegador usando la tarjeta gráfica.',
    example: 'Como un motor de videojuegos dentro de una página web: permite ver modelos 3D o visualizaciones que se mueven sin instalar un programa aparte.',
  },
  'three-js': {
    term: 'Three.js',
    def: 'Biblioteca de JavaScript que facilita crear gráficos 3D en el navegador, normalmente sobre WebGL.',
    example: 'Como una caja de herramientas para construir maquetas 3D en una web, en vez de fabricar cada pieza desde cero.',
  },
  react: {
    term: 'React',
    def: 'Biblioteca de JavaScript para construir interfaces de usuario mediante componentes reutilizables.',
    example: 'Como armar una página con bloques de Lego: cada bloque (botón, tarjeta, menú) se reutiliza y se actualiza sin rehacer toda la página.',
  },
  postgresql: {
    term: 'PostgreSQL',
    def: 'Sistema de base de datos relacional de código abierto, usado para guardar y consultar datos estructurados de forma confiable.',
    example: 'Como un archivador muy organizado donde guardas fichas de clientes, reservas y pagos, y puedes buscarlas rápido con reglas claras.',
  },
  json: {
    term: 'JSON',
    def: 'Formato ligero de texto para intercambiar datos entre sistemas, fácil de leer por personas y máquinas.',
    example: 'Como un formulario estandarizado: nombre, fecha y valor siempre en el mismo formato para que cualquier sistema lo entienda.',
  },
  rest: {
    term: 'REST / API REST',
    def: 'Estilo de diseño para APIs web que usa operaciones estándar (como consultar, crear, actualizar) sobre recursos.',
    example: 'Como un menú de restaurante con reglas claras: pides, agregas, cambias o cancelas usando solicitudes bien definidas.',
  },
  tls: {
    term: 'TLS (Seguridad de Transporte)',
    def: 'Protocolo que cifra la comunicación entre navegador y servidor para proteger datos en tránsito.',
    example: 'Como enviar una carta en un sobre sellado en vez de una postal: otros pueden verla pasar, pero no leer su contenido.',
  },
  'aes-256': {
    term: 'AES-256',
    def: 'Algoritmo de cifrado fuerte que protege datos convirtiéndolos en información ilegible sin la clave correcta.',
    example: 'Como una caja fuerte digital: aunque alguien robe la caja, no puede ver lo que hay dentro sin la llave.',
  },
  vpc: {
    term: 'VPC (Red Privada Virtual)',
    def: 'Red privada aislada dentro de la nube donde se controlan accesos y comunicación entre sistemas.',
    example: 'Como un conjunto de oficinas con puertas y tarjetas de acceso dentro de un edificio grande: solo entra quien tiene permiso.',
  },
  docker: {
    term: 'Docker / Contenedor',
    def: 'Tecnología para empaquetar una aplicación con sus dependencias en un contenedor que se ejecuta igual en distintos entornos.',
    example: 'Como un contenedor de mudanza: metes todo lo necesario dentro y funciona igual lo lleves a otra ciudad o a otro camión.',
    term_en: 'Docker / Container',
    def_en: 'Technology to package an app with its dependencies in a container that runs the same across environments.',
    example_en: 'Like a moving container: you pack everything inside and it works the same wherever you take it.' },
  gps: {
    term: 'GPS / Geolocalización',
    def: 'Tecnología para determinar la ubicación de un dispositivo o persona en el mapa.',
    example: 'Como cuando una app de domicilios sabe dónde estás para enviar el pedido a la dirección correcta.',
  },
  qr: {
    term: 'Código QR',
    def: 'Código de barras bidimensional que almacena información (como un enlace) y se lee con la cámara.',
    example: 'Como un acceso rápido: escaneas el código en la mesa del restaurante y se abre el menú sin escribir la dirección web.',
  },
  digitaltwin: {
    term: 'Gemelo Digital',
    def: 'Réplica virtual de un objeto, proceso o lugar real que se actualiza con datos para monitorear, simular o decidir.',
    example: 'Como el panel de un carro que refleja en tiempo real lo que pasa en el motor: no es el motor, pero te permite entenderlo y actuar.',
    term_en: 'Digital Twin',
    def_en: 'A virtual replica of a real object, process, or place updated with data to monitor, simulate, or decide.',
    example_en: 'Like a car dashboard reflecting what happens in the engine in real time: not the engine, but it helps you understand and act.' },
  bim: {
    term: 'BIM (Modelado de Información de Construcción)',
    def: 'Metodología para crear y gestionar modelos digitales de una construcción con información técnica y de ciclo de vida.',
    example: 'Como la maqueta digital de una casa que no solo muestra paredes, sino también tuberías, cables y costos.',
  },
  cad: {
    term: 'CAD (Diseño Asistido por Computador)',
    def: 'Uso de software para diseñar y documentar piezas, planos o productos con precisión.',
    example: 'Como dibujar el plano de una silla en computador con medidas exactas antes de construirla.',
  },
  zigbee: {
    term: 'Zigbee',
    def: 'Protocolo inalámbrico de bajo consumo para conectar dispositivos inteligentes en distancias cortas, como luces y sensores.',
    example: 'Como una red de walkie-talkies de bajo consumo entre bombillos y sensores en casa para que se coordinen sin gastar mucha energía.',
  },
  ota: {
    term: 'OTA (Agencia de Viajes Online)',
    def: 'Plataforma digital que intermedia reservas de viajes y alojamientos, como Booking o Airbnb.',
    example: 'Como un centro comercial de viajes en internet: comparas opciones y reservas, pero la plataforma cobra comisión por intermediar.',
  },
  crm: {
    term: 'CRM (Gestión de Relación con Clientes)',
    def: 'Sistema para administrar información, interacciones y seguimiento de clientes actuales o potenciales.',
    example: 'Como una agenda inteligente donde un vendedor ve quién llamó, qué pidió y cuándo debe hacer seguimiento.',
  },
  'kyc-aml': {
    term: 'KYC / AML',
    def: 'Procesos de “Conoce a tu cliente” y prevención de lavado de activos para verificar identidad y reducir riesgos financieros ilegales.',
    example: 'Como cuando el banco te pide cédula y verifica tu información antes de abrir una cuenta, para evitar fraudes.',
  },
  etl: {
    term: 'ETL (Extraer, Transformar, Cargar)',
    def: 'Proceso para sacar datos de varias fuentes, limpiarlos/transformarlos y cargarlos en un sistema de análisis o base de datos.',
    example: 'Como recoger facturas de distintas carpetas, organizarlas en el mismo formato y guardarlas en un solo archivo maestro.',
  },
  sdk: {
    term: 'SDK (Kit de Desarrollo de Software)',
    def: 'Conjunto de herramientas, librerías y documentación para que desarrolladores creen aplicaciones sobre una plataforma.',
    example: 'Como una caja de piezas oficiales y manual para construir accesorios compatibles con un carro específico.',
  },
  seo: {
    term: 'SEO (Optimización para Buscadores)',
    def: 'Prácticas para mejorar la visibilidad de un sitio web en resultados orgánicos de buscadores como Google.',
    example: 'Como poner un letrero claro y bien ubicado en una tienda para que más personas la encuentren al pasar.',
  },
  uptime: {
    term: 'Uptime (Tiempo en funcionamiento)',
    def: 'Porcentaje de tiempo en que un sistema o servicio está disponible y funcionando correctamente.',
    example: 'Como la electricidad de tu casa: si casi nunca se va la luz, tienes un uptime alto; si se corta seguido, es bajo.',
  },
  telemetria: {
    term: 'Telemetría',
    def: 'Medición y envío automático de datos de un sistema remoto en tiempo real para monitoreo y análisis.',
    example: 'Como el smartwatch que mide tu pulso y lo envía al celular: sin que hagas nada, los datos llegan para que puedas revisarlos.',
    term_en: 'Telemetry',
    def_en: 'Automatic measurement and sending of remote system data in real time for monitoring and analysis.',
    example_en: 'Like a smartwatch measuring your pulse and sending it to your phone without you doing anything.' },
  latencia: {
    term: 'Latencia',
    def: 'Tiempo que tarda un dato en viajar desde su origen hasta su destino; a menor latencia, respuesta más rápida.',
    example: 'Como el retraso en una videollamada: si la latencia es alta, escuchas a la otra persona con varios segundos de demora.',
    term_en: 'Latency',
    def_en: 'Time it takes for data to travel from source to destination; lower latency means faster response.',
    example_en: 'Like delay on a video call: high latency means you hear the other person seconds later.' },
  'on-premise': {
    term: 'On-Premise (En sitio local)',
    def: 'Software o infraestructura instalada y operada en servidores propios de la empresa, en vez de en la nube.',
    example: 'Como tener tu propia planta eléctrica en casa en vez de depender de la red pública: tú la controlas, pero también la mantienes.',
  },
  pipeline: {
    term: 'Pipeline (Tubería de datos/procesos)',
    def: 'Secuencia automatizada de pasos por donde pasan datos o tareas, desde la entrada hasta el resultado final.',
    example: 'Como una línea de ensamble: cada estación hace su parte en orden hasta que el producto sale terminado.',
  },
  cloud: {
    term: 'Cloud (Nube)',
    def: 'Uso de servidores y servicios por internet para almacenar datos, ejecutar aplicaciones y escalar recursos bajo demanda.',
    example: 'Como usar electricidad de la red en vez de tener tu propia planta: pagas lo que usas y puedes aumentar capacidad cuando lo necesitas.',
    term_en: 'Cloud',
    def_en: 'Using internet servers and services to store data, run apps, and scale resources on demand.',
    example_en: 'Like using grid electricity instead of your own generator: you pay for what you use and scale when needed.' },
  aws: {
    term: 'AWS (Amazon Web Services)',
    def: 'Plataforma de servicios en la nube de Amazon que ofrece cómputo, almacenamiento, bases de datos, IA y más.',
    example: 'Como un gran centro comercial de servicios tecnológicos: en vez de construir tu propio data center, alquilas solo lo que necesitas.',
  },
  microservicios: {
    term: 'Microservicios',
    def: 'Arquitectura donde una aplicación se divide en servicios pequeños e independientes que se comunican entre sí.',
    example: 'Como un restaurante donde cocina, caja y domicilios son equipos separados: si uno falla, los otros pueden seguir operando.',
  },
  serverless: {
    term: 'Serverless (Sin servidor gestionado)',
    def: 'Modelo en la nube donde el proveedor ejecuta tu código bajo demanda sin que tú administres servidores.',
    example: 'Como pedir un taxi por app en vez de tener carro propio: solo pagas cuando lo usas y no te preocupas por mantenimiento.',
  },
  vpn: {
    term: 'VPN (Red Privada Virtual)',
    def: 'Conexión cifrada que protege la comunicación y permite acceder de forma segura a una red privada por internet.',
    example: 'Como un túnel privado en una carretera pública: otros ven que viajas, pero no pueden ver qué llevas ni adónde exactamente.',
  },
  ssl: {
    term: 'SSL/TLS (Certificado de seguridad)',
    def: 'Tecnología que cifra la conexión entre un usuario y un sitio web para proteger datos transmitidos.',
    example: 'Como el candado del navegador en una tienda online: indica que tu tarjeta y datos viajan protegidos.',
  },
  oauth: {
    term: 'OAuth',
    def: 'Protocolo que permite autorizar a una app a acceder a ciertos datos tuyos en otro servicio sin compartir tu contraseña.',
    example: 'Como darle a un valet la llave que solo enciende el carro, pero no abre la guantera ni el baúl.',
  },
  'machine-learning': {
    term: 'Machine Learning (Aprendizaje Automático)',
    def: 'Rama de la IA donde los sistemas aprenden patrones a partir de datos para hacer predicciones o tomar decisiones.',
    example: 'Como un correo que aprende qué mensajes marcas como spam y, con el tiempo, los filtra solo.',
  },
  'deep-learning': {
    term: 'Deep Learning (Aprendizaje Profundo)',
    def: 'Tipo de aprendizaje automático que usa redes neuronales con muchas capas para reconocer patrones complejos.',
    example: 'Como enseñar a un sistema a reconocer caras en fotos mostrándole miles de ejemplos hasta que aprende por sí mismo.',
  },
  'big-data': {
    term: 'Big Data (Grandes Volúmenes de Datos)',
    def: 'Conjuntos de datos tan grandes y variados que requieren herramientas especiales para almacenarlos y analizarlos.',
    example: 'Como analizar todas las compras de un supermercado durante años para saber qué productos poner juntos en las góndolas.',
  },
  nlp: {
    term: 'NLP (Procesamiento de Lenguaje Natural)',
    def: 'Área de la IA que permite a las máquinas entender, interpretar y generar lenguaje humano.',
    example: 'Como cuando le dictas un mensaje al celular y él lo convierte en texto, o cuando un chatbot entiende tu pregunta.',
  },
  'computer-vision': {
    term: 'Computer Vision (Visión por Computador)',
    def: 'Área de la IA que permite a las máquinas interpretar imágenes o videos para reconocer objetos, personas o situaciones.',
    example: 'Como la cámara del celular que detecta tu cara para enfocar, o un sistema que identifica productos defectuosos en una fábrica.',
  },
  ciberseguridad: {
    term: 'Ciberseguridad',
    def: 'Conjunto de prácticas y tecnologías para proteger sistemas, redes y datos contra ataques, accesos no autorizados o daños.',
    example: 'Como las cerraduras, alarmas y cámaras de una casa, pero aplicadas a tus sistemas y datos digitales.',
    term_en: 'Cybersecurity',
    def_en: 'Practices and technologies to protect systems, networks, and data against attacks, unauthorized access, or damage.',
    example_en: 'Like locks, alarms, and cameras for a house, but applied to your digital systems and data.' },
  mqtt: {
    term: 'MQTT',
    def: 'Protocolo ligero de mensajería usado para enviar datos entre dispositivos IoT, ideal para redes con poco ancho de banda.',
    example: 'Como un grupo de WhatsApp muy eficiente para sensores: envían mensajes cortos y rápidos sin gastar muchos datos.',
  },
  'opc-ua': {
    term: 'OPC-UA',
    def: 'Estándar de comunicación industrial que permite que máquinas y sistemas de distintos fabricantes intercambien datos de forma segura.',
    example: 'Como un traductor común en una fábrica donde máquinas de marcas diferentes necesitan entenderse entre sí.',
  },
  scada: {
    term: 'SCADA',
    def: 'Sistema de software y hardware para supervisar y controlar procesos industriales en tiempo real desde un centro de control.',
    example: 'Como la sala de control de una planta de agua: desde pantallas se ve el estado de bombas y válvulas y se pueden operar a distancia.',
  },
  plc: {
    term: 'PLC (Controlador Lógico Programable)',
    def: 'Computador industrial robusto que controla máquinas y procesos en fábricas mediante lógica programada.',
    example: 'Como el “cerebro” de una banda transportadora: decide cuándo arrancar, parar o activar un brazo mecánico.',
  },
  erp: {
    term: 'ERP (Planificación de Recursos Empresariales)',
    def: 'Software que integra y gestiona procesos clave de una empresa como finanzas, inventario, compras y recursos humanos.',
    example: 'Como un sistema central donde la empresa ve en un solo lugar ventas, inventario y contabilidad, en vez de usar hojas sueltas.',
  },
  b2b: {
    term: 'B2B (Business to Business)',
    def: 'Modelo de negocio donde una empresa vende productos o servicios a otras empresas, no al consumidor final.',
    example: 'Como una empresa que vende software de nómina a otras compañías, en vez de venderlo directamente a personas.',
  },
  b2c: {
    term: 'B2C (Business to Consumer)',
    def: 'Modelo de negocio donde una empresa vende directamente al consumidor final.',
    example: 'Como una tienda de ropa que le vende directamente a las personas que van a usar la prenda.',
  },
  web3: {
    term: 'Web3',
    def: 'Visión de internet basada en tecnologías descentralizadas como blockchain, donde los usuarios tienen mayor control sobre sus datos y activos digitales.',
    example: 'Como pasar de alquilar todo en plataformas a tener tus propios activos digitales con llaves que tú controlas.',
  },
  defi: {
    term: 'DeFi (Finanzas Descentralizadas)',
    def: 'Servicios financieros construidos sobre blockchain que operan sin intermediarios tradicionales como bancos.',
    example: 'Como prestar o intercambiar dinero mediante reglas automáticas en una plataforma digital, sin que un banco apruebe cada paso.',
  },
  ar: {
    term: 'AR (Realidad Aumentada)',
    def: 'Tecnología que superpone información o elementos digitales sobre el mundo real a través de una pantalla o lentes.',
    example: 'Como cuando usas el filtro del celular que te “pone” unos lentes virtuales en la cara, o ves cómo queda un mueble en tu sala.',
  },
  vr: {
    term: 'VR (Realidad Virtual)',
    def: 'Tecnología que sumerge al usuario en un entorno digital simulado, generalmente mediante visores.',
    example: 'Como ponerte unas gafas y sentir que estás dentro de un recorrido virtual por un edificio que aún no se ha construido.',
  },
  rbac: {
    term: 'RBAC (Control de Acceso por Roles)',
    def: 'Modelo de seguridad donde los permisos se asignan según el rol del usuario (admin, editor, lector, etc.).',
    example: 'Como en un hospital: el médico puede ver historias clínicas, pero el personal de recepción solo ve citas y datos básicos.',
  },
  mfa: {
    term: 'MFA (Autenticación Multifactor)',
    def: 'Método de seguridad que pide más de una prueba para ingresar, como contraseña más un código en el celular.',
    example: 'Como entrar a tu edificio con tarjeta y además un código: si roban una, todavía falta la otra.',
  },
  sso: {
    term: 'SSO (Inicio de Sesión Único)',
    def: 'Sistema que permite acceder a varias aplicaciones con una sola autenticación.',
    example: 'Como una llave maestra del trabajo: con un solo inicio de sesión entras al correo, al chat y al sistema interno.',
  },
  gdpr: {
    term: 'GDPR (Reglamento General de Protección de Datos)',
    def: 'Regulación de la Unión Europea que establece reglas estrictas sobre cómo se recopilan y usan datos personales.',
    example: 'Como reglas claras de privacidad: una empresa no puede usar tus datos como quiera, debe pedir permiso y explicarte para qué.',
  },
  iso27001: {
    term: 'ISO/IEC 27001',
    def: 'Estándar internacional para gestionar la seguridad de la información en una organización.',
    example: 'Como un certificado de buenas prácticas de seguridad: demuestra que la empresa tiene procesos formales para proteger datos.',
  },
  'data-lake': {
    term: 'Data Lake (Lago de Datos)',
    def: 'Repositorio central que almacena grandes volúmenes de datos en su formato original, estructurados o no.',
    example: 'Como una bodega grande donde guardas todo tipo de archivos y materiales sin ordenarlos al detalle, para analizarlos después.',
  },
  backup: {
    term: 'Backup (Copia de Seguridad)',
    def: 'Copia de datos guardada en otro lugar para poder recuperarlos en caso de pérdida, falla o ataque.',
    example: 'Como tener una copia de las fotos del celular en la nube: si pierdes el teléfono, no pierdes los recuerdos.',
  },
  'open-source': {
    term: 'Open Source (Código Abierto)',
    def: 'Software cuyo código es público y puede ser visto, usado o modificado por otros según su licencia.',
    example: 'Como una receta compartida públicamente: cualquiera puede prepararla y proponer mejoras, no es un secreto de un solo chef.',
  },
  'ui-ux': {
    term: 'UI/UX (Interfaz y Experiencia de Usuario)',
    def: 'UI es cómo se ve una interfaz; UX es cómo se siente y qué tan fácil es usarla.',
    example: 'Como un cajero automático: UI son los botones y colores; UX es si puedes sacar dinero rápido sin confundirte.',
  },
};

