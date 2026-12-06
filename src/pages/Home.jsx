import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Boxes, Rocket, Cpu, Sparkles, Globe, Bot, Cuboid, Search, Play, Lock, ArrowRight } from 'lucide-react';
import Layout from '../components/Layout';
import { useAnalytics } from '../hooks/useAnalytics';
import { useLanguage } from '../context/LanguageContext';

const whyXlerion = [
    {
        icon: Rocket,
        title: 'Entrega rápida y sin enredos',
        text: 'Te decimos qué vamos a hacer, cuánto tarda y cuánto cuesta. Sin vueltas técnicas innecesarias.',
    },
    {
        icon: Cpu,
        title: 'Tecnología útil (no humo)',
        text: 'Usamos web moderna, IA y 3D cuando realmente aportan valor a tu negocio.',
    },
    {
        icon: Sparkles,
        title: 'Hecho para empresas en Colombia',
        text: 'Estamos en Bogotá y entendemos la realidad de operar y vender en Colombia.',
    },
];

const serviceCards = [
    {
        icon: Globe,
        title: 'Páginas web que venden',
        description: 'Sitios claros para que la gente entienda tu negocio, confíe y te contacte.',
        link: '/servicios',
    },
    {
        icon: Boxes,
        title: 'Aplicaciones y sistemas a medida',
        description: 'Plataformas para ordenar tu operación: paneles, cotizadores, portales y más.',
        link: '/servicios',
    },
    {
        icon: Bot,
        title: 'Automatización e IA',
        description: 'Asistentes y flujos que reducen tareas manuales y responden con base en tu información.',
        link: '/servicios',
    },
    {
        icon: Cuboid,
        title: '3D y visualización interactiva',
        description: 'Muestras productos, espacios o datos en 3D para explicar mejor y vender mejor.',
        link: '/servicios',
    },
];

const projects = [
    {
        name: 'Redemthor',
        stack: 'Web corporativa',
        problem: 'Hicimos una presencia web clara para mostrar su propuesta y generar confianza.',
        link: '/redemthor',
    },
    {
        name: 'Turismo Incluyente',
        stack: 'Aplicación web (React)',
        problem: 'Convertimos interés en solicitudes con una experiencia fácil de entender y usar.',
        link: '/servicios/turismo-incluyente',
    },
    {
        name: 'Portafolio 3D',
        stack: 'Experiencia 3D en web',
        problem: 'Mostramos capacidades técnicas en una demo visual que un cliente puede entender en segundos.',
        link: '/portfolio/renders-3d',
    },
];

function ShowcaseSection({
    id,
    index,
    label,
    title,
    description,
    rightTitle,
    rightText,
    ctaTo,
    ctaText,
    children,
    withParallax = false,
    showTopBar = false,
}) {
    const frameClass = 'max-w-7xl mx-auto border border-[#00e9fa]/35 bg-void/40 backdrop-blur-[1px] rounded-sm overflow-hidden';
    const cardClass = 'border border-[#00e9fa]/30 bg-void/45 rounded-sm p-5 hover:border-[#00e9fa]/65 transition-colors';

    return (
        <section id={id} className="relative py-16 px-6 border-t border-[#00e9fa]/20 overflow-hidden">
            {withParallax && (
                <>
                    <div
                        className="absolute inset-0 z-0"
                        style={{
                            backgroundImage: "url('/images/soluciones-parallax.jpg')",
                            backgroundAttachment: 'fixed',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                            backgroundSize: 'cover',
                            transform: 'scale(1.06)',
                        }}
                    />
                    <div className="absolute inset-0 z-[1] bg-void/40" />
                </>
            )}

            <div className={`relative z-10 ${frameClass}`}>
                <div className="grid lg:grid-cols-[1fr_280px] min-h-[62vh]">
                    <div className="p-8 md:p-10">
                        {showTopBar && (
                            <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#00e9fa]/20 pb-4">
                                <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
                                    <a href="#home" className="text-[#00e9fa]">Inicio</a>
                                    <a href="#soluciones" className="hover:text-[#00e9fa] transition-colors">Servicios</a>
                                    <a href="#impacto" className="hover:text-[#00e9fa] transition-colors">Proyectos</a>
                                    <a href="#liderazgo" className="hover:text-[#00e9fa] transition-colors">Equipo</a>
                                    <a href="#contacto" className="hover:text-[#00e9fa] transition-colors">Contacto</a>
                                </nav>
                                <div className="hidden md:flex items-center gap-2 border border-[#00e9fa]/30 px-3 py-2 min-w-52 text-sm text-white/70 rounded-sm">
                                    <Search size={14} className="text-[#00e9fa]" />
                                    <span>Buscar...</span>
                                </div>
                            </div>
                        )}

                        <p className="text-[#00e9fa] uppercase tracking-[0.24em] text-xs mb-4">// {label}</p>
                        <h2 className="text-4xl md:text-6xl font-semibold max-w-4xl leading-tight">{title}</h2>
                        <p className="text-gray-200 text-lg mt-6 max-w-3xl">{description}</p>

                        {children ? (
                            <div className="mt-8">{children}</div>
                        ) : (
                            <div className="mt-8 flex flex-wrap gap-4">
                                <Link to={ctaTo} className="rounded-lg bg-[#00e9fa] text-black font-medium px-6 py-3 hover:opacity-90 transition-opacity">
                                    {ctaText}
                                </Link>
                            </div>
                        )}

                        {id === 'identidad' && (
                            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4">
                                <button className={`${cardClass} relative text-left`}>
                                    <img src="/images/soluciones-parallax.jpg" alt="Preview proyecto" className="h-20 w-full object-cover opacity-85" />
                                    <span className="absolute inset-0 flex items-center justify-center">
                                        <span className="rounded-full border border-[#00e9fa] p-2 bg-void/70">
                                            <Play size={14} className="text-[#00e9fa]" />
                                        </span>
                                    </span>
                                </button>
                                <div className={cardClass}>
                                    <img src="/LogoX.svg" alt="Marca Xlerion" className="h-20 w-full object-contain opacity-90" />
                                </div>
                                <div className={`${cardClass} hidden sm:block`}>
                                    <img src="/images/soluciones-parallax.jpg" alt="Vista previa" className="h-20 w-full object-cover opacity-75" />
                                </div>
                            </div>
                        )}
                    </div>

                    <aside className="border-l border-[#00e9fa]/20 bg-void/55 p-8 flex flex-col justify-between">
                        <div>
                            <p className="text-5xl text-[#00e9fa] font-light">{String(index).padStart(2, '0')}</p>
                            <h3 className="text-2xl font-semibold mt-6 leading-tight">{rightTitle}</h3>
                            <p className="text-white/75 mt-4 leading-relaxed">{rightText}</p>
                        </div>
                        <Link
                            to={ctaTo}
                            className="inline-flex items-center justify-center rounded-sm border border-[#00e9fa]/60 text-[#00e9fa] px-4 py-3 hover:bg-[#00e9fa] hover:text-black transition-colors"
                        >
                            {ctaText} →
                        </Link>
                    </aside>
                </div>
            </div>
        </section>
    );
}

export default function Home() {
  const { lang } = useLanguage();
    useAnalytics('Home Comercial', 'page');

    const tileClass = 'border border-[#00e9fa]/30 bg-void/45 rounded-sm p-5 hover:border-[#00e9fa]/65 transition-colors';
    const [bioKey, setBioKey] = useState('');
    const [bioUnlocked, setBioUnlocked] = useState(false);
    const [bioError, setBioError] = useState('');
    const unlockBiohostels = (e) => {
        e.preventDefault();
        if (bioKey.trim() === '81720164') {
            setBioUnlocked(true);
            setBioError('');
        } else {
            setBioError('Clave incorrecta.');
        }
    };

    return (
        <Layout>
            <div className="bg-void text-white">
                <ShowcaseSection
                    id="home"
                    index={1}
                    label="Bogotá, Colombia · Software · IA · 3D"
                    title="Tecnología que tu empresa sí entiende: web, apps e IA para vender más y operar mejor."
                    description="En Xlerion (Bogotá, Colombia) diseñamos y construimos sitios web, aplicaciones a medida, automatizaciones con IA y visualización 3D. Hablamos claro, cotizamos rápido y entregamos un producto que funciona."
                    rightTitle="¿Qué hacemos?"
                    rightText="Ayudamos a empresas en Colombia a convertir ideas y procesos en productos digitales claros: páginas que venden, sistemas que ordenan la operación y herramientas con IA que ahorran tiempo."
                    ctaTo="/contacto"
                    ctaText="Agendar diagnóstico"
                    withParallax
                    showTopBar
                >
                    <div className="flex flex-wrap gap-4">
                        <Link to="/contacto" className="rounded-lg bg-[#00e9fa] text-black font-medium px-6 py-3 hover:opacity-90 transition-opacity">
                            Agendar diagnóstico gratuito
                        </Link>
                        <a href="https://wa.me/573222550163?text=Hola%20Xlerion%2C%20quiero%20hablar%20sobre%20un%20proyecto" target="_blank" rel="noreferrer noopener" className="rounded-lg border border-[#00e9fa] text-[#00e9fa] px-6 py-3 hover:bg-[#00e9fa] hover:text-black transition-colors">
                            Hablar por WhatsApp
                        </a>
                        <Link to="/portfolio" className="rounded-lg border border-white/20 text-white/85 px-6 py-3 hover:border-[#00e9fa]/60 hover:text-[#00e9fa] transition-colors">
                            Ver proyectos reales
                        </Link>
                    </div>
                    <div className="mt-8 grid sm:grid-cols-3 gap-3 text-sm">
                        <div className="border border-white/10 rounded-sm px-4 py-3 bg-void/35">
                            <p className="text-[#00e9fa] font-semibold mb-1">Dónde estamos</p>
                            <p className="text-white/75">Bogotá, Colombia. Atención en todo el país y remoto.</p>
                        </div>
                        <div className="border border-white/10 rounded-sm px-4 py-3 bg-void/35">
                            <p className="text-[#00e9fa] font-semibold mb-1">Qué resolvemos</p>
                            <p className="text-white/75">Webs que convierten, sistemas internos, IA aplicada y 3D interactivo.</p>
                        </div>
                        <div className="border border-white/10 rounded-sm px-4 py-3 bg-void/35">
                            <p className="text-[#00e9fa] font-semibold mb-1">Cómo empezamos</p>
                            <p className="text-white/75">Una llamada de 20 minutos para entender tu caso y proponerte el siguiente paso.</p>
                        </div>
                    </div>
                </ShowcaseSection>

                <ShowcaseSection
                    id="por-que"
                    index={2}
                    label="Por qué trabajar con nosotros"
                    title="Claro para ti. Sólido por dentro."
                    description="No necesitas entender de tecnología para tomar una buena decisión. Te explicamos las opciones en lenguaje simple y construimos con buen nivel técnico."
                    rightTitle="Lo que nos diferencia"
                    rightText="Cercanía, claridad y ejecución real desde Bogotá para negocios en Colombia."
                    ctaTo="/servicios"
                    ctaText="Ver servicios"
                >
                    <div className="grid md:grid-cols-3 gap-5">
                        {whyXlerion.map(item => {
                            const Icon = item.icon;
                            return (
                                <article key={item.title} className={tileClass}>
                                    <Icon className="text-[#00e9fa] mb-3" size={22} />
                                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                                    <p className="text-gray-300">{item.text}</p>
                                </article>
                            );
                        })}
                    </div>
                </ShowcaseSection>

                <ShowcaseSection
                    id="soluciones"
                    index={3}
                    label="Servicios"
                    title="Qué podemos construir para tu negocio"
                    description="Elige lo que necesitas hoy. Podemos empezar pequeño y escalar después."
                    rightTitle="Servicios claros"
                    rightText="Web, sistemas, IA y 3D explicados en términos de resultado."
                    ctaTo="/servicios"
                    ctaText="Ver todos los servicios"
                >
                    <div className="grid md:grid-cols-2 gap-5">
                        {serviceCards.map(item => {
                            const Icon = item.icon;
                            return (
                                <article key={item.title} className={tileClass}>
                                    <Icon className="text-[#00e9fa] mb-3" size={22} />
                                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                                    <p className="text-gray-300 mb-4">{item.description}</p>
                                    <Link
                                        to={item.link}
                                        className="inline-flex items-center rounded-sm border border-[#00e9fa]/60 text-[#00e9fa] px-4 py-2 hover:bg-[#00e9fa] hover:text-black transition-colors"
                                    >
                                        Ver más
                                    </Link>
                                </article>
                            );
                        })}
                    </div>
                </ShowcaseSection>

                <ShowcaseSection
                    id="impacto"
                    index={4}
                    label="Proyectos reales"
                    title="Trabajo real, no solo promesas"
                    description="Algunos proyectos y demos que muestran cómo se ve nuestro trabajo en la práctica."
                    rightTitle="Ejemplos"
                    rightText="Casos web, producto y visualización 3D."
                    ctaTo="/portfolio"
                    ctaText="Ver portafolio"
                >
                    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
                        {projects.map(project => (
                            <article key={project.name} className={tileClass}>
                                <h3 className="text-xl font-semibold">{project.name}</h3>
                                <p className="text-[#00e9fa] text-sm mt-2">{project.stack}</p>
                                <p className="text-gray-300 mt-3 mb-4">{project.problem}</p>
                                <Link
                                    to={project.link}
                                    className="inline-flex items-center rounded-sm border border-[#00e9fa]/60 text-[#00e9fa] px-4 py-2 hover:bg-[#00e9fa] hover:text-black transition-colors"
                                >
                                    Ver proyecto
                                </Link>
                            </article>
                        ))}
                        <article className={tileClass}>
                            <div className="flex items-center gap-2 mb-2">
                                <Lock size={16} className="text-[#00C9A7]" />
                                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00C9A7]">Acceso restringido</span>
                            </div>
                            <h3 className="text-xl font-semibold">Biohostels — Terravista</h3>
                            <p className="text-[#00e9fa] text-sm mt-2">Documentación de proyecto (privado)</p>
                            <p className="text-gray-300 mt-3 mb-4">Documentación interna del proyecto: modelo de negocio, operación, finanzas y material de trabajo.</p>
                            {!bioUnlocked ? (
                                <form onSubmit={unlockBiohostels} className="space-y-2">
                                    <label htmlFor="biohome-key" className="block text-[11px] font-mono uppercase tracking-wider text-gray-500">Clave de acceso</label>
                                    <div className="flex gap-2">
                                        <input
                                            id="biohome-key"
                                            type="password"
                                            value={bioKey}
                                            onChange={(e) => setBioKey(e.target.value)}
                                            className="min-w-0 flex-1 rounded-sm border border-white/15 bg-void/40 px-3 py-2 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-[#00e9fa]/60"
                                            placeholder={lang === 'en' ? 'Enter password' : 'Ingresar clave'}
                                            autoComplete="off"
                                        />
                                        <button type="submit" className="shrink-0 rounded-sm border border-[#00C9A7]/60 text-[#00C9A7] px-3 py-2 text-sm hover:bg-[#00C9A7] hover:text-black transition-colors">Entrar</button>
                                    </div>
                                    {bioError && <p className="text-xs text-red-400">{bioError}</p>}
                                </form>
                            ) : (
                                <Link
                                    to="/proyectos/biohostels"
                                    className="inline-flex items-center gap-2 rounded-sm border border-[#00C9A7]/60 text-[#00C9A7] px-4 py-2 hover:bg-[#00C9A7] hover:text-black transition-colors"
                                >
                                    Abrir documentación <ArrowRight size={14} />
                                </Link>
                            )}
                        </article>
                    </div>
                </ShowcaseSection>

                <ShowcaseSection
                    id="arquitectura"
                    index={5}
                    label="Cómo trabajamos"
                    title="Un proceso simple, con entregas claras"
                    description="No te dejamos con un enredo técnico. Trabajamos por etapas: entender, proponer, construir y entregar."
                    rightTitle="Proceso"
                    rightText="Alcance claro, avances visibles y entrega lista para usar."
                    ctaTo="/contacto"
                    ctaText="Quiero una propuesta"
                >
                    <div className="grid md:grid-cols-3 gap-5">
                        {[
                            { n: '1', t: 'Diagnóstico', d: 'Escuchamos tu necesidad y te decimos la opción más práctica (sin sobrecostos innecesarios).' },
                            { n: '2', t: 'Propuesta clara', d: 'Recibes alcance, tiempos y precio antes de empezar.' },
                            { n: '3', t: 'Construcción y entrega', d: 'Desarrollamos, revisamos contigo y entregamos funcionando, con soporte.' },
                        ].map(step => (
                            <article key={step.n} className={tileClass}>
                                <p className="text-[#00e9fa] font-mono text-sm mb-2">Paso {step.n}</p>
                                <h3 className="text-xl font-semibold mb-2">{step.t}</h3>
                                <p className="text-gray-300">{step.d}</p>
                            </article>
                        ))}
                    </div>
                </ShowcaseSection>

                <ShowcaseSection
                    id="documentacion"
                    index={6}
                    label="Qué recibes"
                    title="Entregas que tu equipo puede usar"
                    description="El objetivo no es solo “hacer la web”, sino dejarte una herramienta útil."
                    rightTitle="Entrega completa"
                    rightText="Producto funcionando + acceso + guía básica."
                    ctaTo="/servicios"
                    ctaText="Ver servicios"
                >
                    <div className="grid md:grid-cols-3 gap-5">
                        {[
                            { t: 'Producto funcionando', d: 'Web, app o automatización lista para usar en el mundo real.' },
                            { t: 'Accesos y propiedad', d: 'Tu proyecto y tus accesos quedan en tus manos.' },
                            { t: 'Soporte y guía', d: 'Te explicamos cómo usarlo y te acompañamos después de la entrega.' },
                        ].map(item => (
                            <article key={item.t} className={tileClass}>
                                <h3 className="text-xl font-semibold mb-2">{item.t}</h3>
                                <p className="text-gray-300">{item.d}</p>
                            </article>
                        ))}
                    </div>
                </ShowcaseSection>

                <ShowcaseSection
                    id="confianza"
                    index={7}
                    label="Confianza"
                    title="Una empresa real, en Colombia"
                    description="Xlerion es un estudio de tecnología en Bogotá, Colombia. Trabajamos con empresas que necesitan soluciones claras, no discursos complicados."
                    rightTitle="Datos rápidos"
                    rightText="Bogotá, Colombia · Español / Inglés · Atención remota en todo el país."
                    ctaTo="/contacto"
                    ctaText="Contactar"
                >
                    <div className="grid md:grid-cols-3 gap-5">
                        {[
                            { t: 'Ubicación', d: 'Bogotá, Colombia. Trabajamos con clientes en todo el país.' },
                            { t: 'Equipo', d: 'Liderado por Miguel Rodríguez (arquitectura técnica) y Juliette González (estrategia y negocio).' },
                            { t: 'Contacto directo', d: 'WhatsApp y correo. Respondemos con una propuesta clara, no con tecnicismos.' },
                        ].map(item => (
                            <article key={item.t} className={tileClass}>
                                <h3 className="text-xl font-semibold mb-2">{item.t}</h3>
                                <p className="text-gray-300">{item.d}</p>
                            </article>
                        ))}
                    </div>
                </ShowcaseSection>

                <ShowcaseSection
                    id="liderazgo"
                    index={8}
                    label="Equipo"
                    title="Quiénes están detrás de Xlerion"
                    description="Un equipo pequeño, técnico y cercano. Combinamos ingeniería, producto y estrategia para que tu proyecto sí llegue a producción."
                    rightTitle="Liderazgo"
                    rightText="Arquitectura técnica + estrategia de negocio."
                    ctaTo="/fundador"
                    ctaText="Conocer al equipo"
                >
                    <div className="grid md:grid-cols-2 gap-5">
                        <article className={tileClass}>
                            <h3 className="text-xl font-semibold mb-1">Miguel Rodríguez Martínez</h3>
                            <p className="text-[#00e9fa] text-sm mb-3">Fundador · Arquitectura técnica</p>
                            <p className="text-gray-300">Ingeniería de software, IA, datos y productos digitales.</p>
                        </article>
                        <article className={tileClass}>
                            <h3 className="text-xl font-semibold mb-1">Juliette González Torres</h3>
                            <p className="text-[#00e9fa] text-sm mb-3">Cofundadora · Estrategia y negocio</p>
                            <p className="text-gray-300">Estrategia comercial, operación y viabilidad para que la tecnología se convierta en resultados reales.</p>
                        </article>
                    </div>
                </ShowcaseSection>

                <ShowcaseSection
                    id="legal"
                    index={9}
                    label="Legal"
                    title="Datos y privacidad claros"
                    description="Tratamos tus datos con cuidado y solo para responderte sobre tu proyecto."
                    rightTitle="Transparencia"
                    rightText="Políticas claras y contacto directo."
                    ctaTo="/legal/privacidad"
                    ctaText="Ver política de datos"
                >
                    <div className="flex flex-wrap gap-4">
                        <Link to="/legal/privacidad" className="inline-flex items-center rounded-sm border border-[#00e9fa]/60 text-[#00e9fa] px-4 py-2 hover:bg-[#00e9fa] hover:text-black transition-colors">
                            Política de tratamiento de datos
                        </Link>
                        <Link to="/legal/terminos" className="inline-flex items-center rounded-sm border border-[#00e9fa]/60 text-[#00e9fa] px-4 py-2 hover:bg-[#00e9fa] hover:text-black transition-colors">
                            Términos de uso
                        </Link>
                    </div>
                </ShowcaseSection>

                <ShowcaseSection
                    id="contacto"
                    index={10}
                    label="Contacto"
                    title="¿Tienes una idea o un problema que resolver?"
                    description="Cuéntanos qué necesitas. Te respondemos en lenguaje claro con una propuesta, tiempos y costo estimado."
                    rightTitle="Siguiente paso"
                    rightText="Diagnóstico inicial sin costo. Respuesta por WhatsApp o correo."
                    ctaTo="/contacto"
                    ctaText="Hablar con Xlerion"
                >
                    <div className="flex flex-wrap gap-4">
                        <Link to="/contacto" className="rounded-lg bg-[#00e9fa] text-black font-medium px-6 py-3 hover:opacity-90 transition-opacity">
                            Agendar diagnóstico gratuito
                        </Link>
                        <a href="https://wa.me/573222550163?text=Hola%20Xlerion%2C%20quiero%20hablar%20sobre%20un%20proyecto" target="_blank" rel="noreferrer noopener" className="rounded-lg border border-[#00e9fa] text-[#00e9fa] px-6 py-3 hover:bg-[#00e9fa] hover:text-black transition-colors">
                            Escribir por WhatsApp
                        </a>
                    </div>
                    <p className="mt-6 text-sm text-white/60">Xlerion · Bogotá, Colombia · contacto@xlerion.com.co · +57 322 255 0163</p>
                </ShowcaseSection>

            </div>
        </Layout>
    );
}
