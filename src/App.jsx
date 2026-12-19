import { useEffect, useRef, useState } from 'react'
import './App.css'

import logo from './assets/logo-dc-web.png'
import heroPortrait from './assets/hero-retrato-dc-web.webp'
import portrait from './assets/dario-retrato.webp'

import turnofacilServicios from './assets/turnofacil-servicios.webp'
import turnofacilFecha from './assets/turnofacil-fecha.webp'
import tramaNidoTienda from './assets/trama-nido-tienda.webp'
import tramaNidoAdmin from './assets/trama-nido-admin.webp'

import canchaClub from './assets/canchasya-club.webp'
import canchaReserva from './assets/canchasya-reserva.webp'
import canchaConfirmacion from './assets/canchasya-confirmacion.png'

import ctrlMenu from './assets/ctrlcash-menu.webp'
import ctrlDashboard from './assets/ctrlcash-dashboard.webp'
import ctrlMovimientos from './assets/ctrlcash-movimientos.webp'
import ctrlObjetivos from './assets/ctrlcash-objetivos.webp'
import ctrlGastos from './assets/ctrlcash-gastos.webp'

import burningPortada from './assets/burning-portada.webp'
import burningDashboard from './assets/burning-dashboard.webp'
import burningRutinas from './assets/burning-rutinas.webp'
import burningRapido from './assets/burning-rapido.webp'
import burningCronometro from './assets/burning-cronometro.webp'

import rominaWeb from './assets/romina-web.webp'
import marielaWeb from './assets/mariela-web.webp'
import jonathanWeb from './assets/jonathan-web.webp'

import fotoLiveHero from './assets/fotolive-hero.png'
import fotoLiveDemo from './assets/fotolive-demo.png'
import fotoLivePanel from './assets/fotolive-panel.png'
import fotoLiveConfig from './assets/fotolive-config.png'
import fotoLiveInvitados from './assets/fotolive-invitados.png'

import dritoReportes from './assets/drito-reportes.png'
import dritoCaja from './assets/drito-caja.png'
import dritoCuentas from './assets/drito-cuentas-corrientes.png'
import dritoRobot from './assets/drito-robot.webp'
import dritoMarca from './assets/drito-marca.webp'

import invitationOlivia from './assets/invitation-olivia.jpg'
import invitationClari from './assets/invitation-clari.jpg'
import invitationWedding from './assets/invitation-wedding.png'
import capacitaCover from './assets/capacita-t-cover.png'

import famiaFamilia from './assets/famia-familia.webp'
import famiaLogo from './assets/famia-logo.webp'
import famiaCalendario from './assets/famia-calendario.webp'
import rantimWeb from './assets/rantim-web.webp'
import rantimLogo from './assets/rantim-logo.webp'
import rantimBanner from './assets/rantim-banner.webp'
import styWeb from './assets/sty-web.webp'
import stySolar from './assets/sty-solar.webp'
import styServicios from './assets/sty-servicios.webp'
import styCotizacion from './assets/sty-cotizacion.webp'
import rodarInicio from './assets/rodar-cinematic-inicio.webp'
import rodarAutos from './assets/rodar-cinematic-autos.webp'
import rodarCamionetas from './assets/rodar-cinematic-camionetas.webp'
import rodarCamiones from './assets/rodar-cinematic-camiones.webp'
import rodarAgro from './assets/rodar-cinematic-agro.webp'
import rodarProfesional from './assets/rodar-cinematic-profesional.webp'
import rodarVideoPoster from './assets/rodar-cinematic-video-poster.webp'

const EMAIL = 'contacto@dcweb-dev.com.ar'
const whatsappFor = (message) => `https://wa.me/5492983419423?text=${encodeURIComponent(message)}`
const track = (event, params = {}) => {
  if (typeof window.gtag === 'function') window.gtag('event', event, params)
}

const CONTACT = {
  whatsapp: `https://wa.me/5492983419423?text=${encodeURIComponent('¡Hola Darío! Visité tu página de DC Web y me gustaría conocer más sobre las soluciones digitales que ofrecés para mi negocio.')}`,
  email: `mailto:${EMAIL}?subject=Consulta%20DC%20Web`,
  gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=Consulta%20DC%20Web`,
  linkedin: 'https://www.linkedin.com/in/dario-cabrera3105',
  github: 'https://github.com/DarioWCabrera',
  instagram: 'https://www.instagram.com/dariocabrera.dev',
}

const PRODUCT_LINKS = {
  oliviaInvitation: 'https://olivia-xv-demo.pages.dev/',
  clariInvitation: 'https://clari-xv-demo.pages.dev/',
  weddingInvitation: 'https://casamiento-demo.pages.dev/',
  fotolive: 'https://fotolive.com.ar/',
  drito: 'https://drito.com.ar/',
  damecancha: 'https://damecancha.com.ar/',
  capacita: 'https://capacita-t.dcweb-dev.com.ar/',
}

const invitationFeatures = [
  ['✨', 'Diseño personalizado'],
  ['🎵', 'Música'],
  ['⏳', 'Cuenta regresiva'],
  ['📍', 'Ubicación'],
  ['💌', 'Confirmación de asistencia'],
  ['🍽️', 'Menú especial'],
  ['🎶', 'Playlist colaborativa'],
  ['📊', 'Panel de invitados'],
]

const invitationDemos = [
  {
    id: 'olivia',
    label: 'XV · Midnight',
    title: 'Olivia',
    description: 'Una propuesta elegante en azul noche, con una estética moderna y sofisticada.',
    cover: invitationOlivia,
    url: PRODUCT_LINKS.oliviaInvitation,
    theme: 'midnight',
  },
  {
    id: 'clari',
    label: 'XV · Bloom',
    title: 'Clari',
    description: 'Una invitación suave y luminosa en tonos pastel, pensada para una celebración delicada.',
    cover: invitationClari,
    url: PRODUCT_LINKS.clariInvitation,
    theme: 'bloom',
  },
  {
    id: 'wedding',
    label: 'Casamiento · Sage',
    title: 'Mora & Benja',
    description: 'Una experiencia romántica en tonos salvia, marfil y rosa empolvado para celebrar el gran día.',
    cover: invitationWedding,
    url: PRODUCT_LINKS.weddingInvitation,
    theme: 'sage',
  },
]

const services = [
  { icon: 'web', title: 'Desarrollo web profesional', text: 'Sitios institucionales, landing pages y páginas comerciales que muestran tu actividad y facilitan el contacto.' },
  { icon: 'dashboard', title: 'Sistemas de gestión', text: 'Centralizá ventas, stock, clientes, cotizaciones y otras tareas de administración en una misma plataforma.' },
  { icon: 'automation', title: 'Automatización de procesos', text: 'Agendas, reservas, recordatorios y flujos de trabajo para reducir tareas repetitivas y ahorrar tiempo.' },
  { icon: 'ai', title: 'Inteligencia artificial aplicada', text: 'Asistentes inteligentes, interpretación de mensajes y audios e integraciones adaptadas a tu negocio.' },
  { icon: 'shop', title: 'Tiendas online y catálogos', text: 'Mostrá tus productos, recibí pedidos y administrá el contenido de tu tienda desde un panel privado.' },
  { icon: 'app', title: 'Aplicaciones a medida', text: 'Plataformas con usuarios, datos y funcionalidades específicas para resolver necesidades reales.' },
]

const industries = [
  ['Barberías y estética', 'Turnos online y agendas automáticas', 'automation'],
  ['Comercios', 'Ventas, caja, stock y clientes', 'dashboard'],
  ['Transporte y logística', 'Control de viajes, flotas y documentación', 'truck'],
  ['Profesionales independientes', 'Web profesional y canales de contacto', 'web'],
  ['Gomerías y talleres', 'Catálogos, cotizaciones y turnos', 'app'],
  ['Clubes deportivos', 'Reservas y administración', 'automation'],
  ['Empresas', 'Automatización de tareas y asistentes con IA', 'ai'],
  ['Emprendimientos', 'Tiendas online y catálogos autoadministrables', 'shop'],
]

const workSteps = [
  ['Conversamos', 'Conozco tu actividad, tus objetivos y los problemas que querés resolver.'],
  ['Definimos la solución', 'Acordamos funcionalidades, alcance, presupuesto y plazos.'],
  ['Desarrollo y pruebas', 'Construyo la solución y revisamos juntos su funcionamiento.'],
  ['Publicación y acompañamiento', 'Ponemos el proyecto en marcha y acordamos el soporte que necesitás.'],
]

function ServiceIcon({ type }) {
  const paths = {
    web: 'M3 5h18v14H3z M3 9h18 M6 7h.01 M9 7h.01',
    dashboard: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    automation: 'M5 4h5v5H5z M14 15h5v5h-5z M7.5 9v8H14 M12 6h7v6 M16 9l3 3 3-3',
    ai: 'M12 3v4 M12 17v4 M3 12h4 M17 12h4 M5 5l3 3 M16 16l3 3 M19 5l-3 3 M8 16l-3 3 M12 8l1.3 2.7L16 12l-2.7 1.3L12 16l-1.3-2.7L8 12l2.7-1.3z',
    shop: 'M3 4h2l2 11h12l2-8H6 M9 20h.01 M18 20h.01',
    app: 'M7 3h10v18H7z M10 6h4 M11 18h2',
    truck: 'M3 5h12v12H3z M15 10h4l3 4v3h-7 M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[type]} /></svg>
}

const projects = [
  {
    id: 'drito',
    title: 'Drito',
    category: 'Sistema web de gestión comercial',
    status: 'Producto Full Stack',
    featured: true,
    cover: dritoReportes,
    images: [dritoReportes, dritoCaja, dritoCuentas, dritoRobot, dritoMarca],
    liveUrl: PRODUCT_LINKS.drito,
    video: '/videos/drito-demo.mp4',
    summary:
      'Sistema de gestión para centralizar ventas, caja, stock, clientes, proveedores, cuentas corrientes y análisis financiero desde un solo lugar.',
    description: [
      'Drito es un sistema web de gestión desarrollado para comercios y pequeñas empresas que necesitan ordenar su operación diaria dentro de una única plataforma.',
      'La solución integra clientes, productos, proveedores, compras, caja, gastos, reportes, stock, cotizaciones, ventas y cuentas corrientes, con usuarios y permisos para acompañar distintos roles dentro del negocio.',
      'Además de registrar la actividad, Drito transforma los movimientos del comercio en información útil mediante reportes financieros, seguimiento de ingresos y egresos y control de saldos. La arquitectura está pensada para crecer y sumar nuevas funcionalidades e integraciones.',
    ],
    highlights: [
      'Clientes, productos y proveedores',
      'Compras, ventas y cotizaciones',
      'Stock y movimientos',
      'Caja, gastos y cuentas corrientes',
      'Reportes y análisis financiero',
      'Usuarios, roles y permisos',
      'Arquitectura preparada para integraciones',
    ],
    technologies: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Supabase', 'Full Stack'],
  },
  {
    id: 'fotolive',
    title: 'FotoLive',
    category: 'Plataforma interactiva para eventos',
    status: 'Demo funcional',
    featured: true,
    cover: fotoLiveHero,
    images: [fotoLiveHero, fotoLiveDemo, fotoLivePanel, fotoLiveConfig, fotoLiveInvitados],
    liveUrl: PRODUCT_LINKS.fotolive,
    summary:
      'Experiencia para eventos que permite a los invitados compartir fotos desde su celular y proyectarlas en vivo con moderación asistida por IA.',
    description: [
      'FotoLive transforma las fotografías de los invitados en una experiencia participativa durante el evento. Desde un QR pueden ingresar con su celular, tomar una foto o elegirla desde la galería y enviarla junto con un nombre o mensaje, sin descargar aplicaciones.',
      'Del lado profesional, el DJ u organizador cuenta con un panel para controlar la recepción de fotografías, revisar el contenido, administrar el evento y abrir la pantalla de proyección en tiempo real.',
      'Uno de los puntos centrales del proyecto es la moderación asistida por IA: el sistema puede ayudar a identificar fotografías seguras para agilizar su aprobación, mientras que el contenido dudoso queda disponible para revisión humana. De esta manera se automatiza parte del flujo sin perder el control del evento.',
    ],
    highlights: [
      'Participación mediante QR, sin descargar apps',
      'Carga de fotos y mensajes desde el celular',
      'Proyección de fotografías en tiempo real',
      'Panel profesional para DJ u organizador',
      'Moderación manual y asistida por IA',
      'Revisión humana del contenido dudoso',
      'Personalización visual de cada evento',
    ],
    technologies: ['React', 'JavaScript', 'IA aplicada', 'Diseño responsive', 'Experiencia en tiempo real'],
  },
  {
    id: 'capacita-t',
    title: 'Capacita-T',
    category: 'Plataforma de capacitación empresarial',
    status: 'Demo funcional',
    featured: true,
    cover: capacitaCover,
    images: [capacitaCover],
    liveUrl: PRODUCT_LINKS.capacita,
    video: '/videos/capacita-t-reel.mp4',
    summary:
      'Plataforma para crear capacitaciones, asignarlas a empleados, evaluar conocimientos y consultar resultados desde un único panel.',
    description: [
      'Capacita-T simplifica la capacitación interna de equipos mediante una experiencia online clara para empleados y administradores.',
      'El administrador puede crear una capacitación, incorporar material en video, definir una evaluación, establecer el período disponible y asignarla a empleados específicos.',
      'Cada participación queda registrada y el panel central permite consultar pendientes, resultados, promedios y respuestas individuales para realizar el seguimiento.',
    ],
    highlights: [
      'Creación y asignación de capacitaciones',
      'Contenido en video y evaluaciones',
      'Períodos de disponibilidad',
      'Seguimiento por empleado',
      'Resultados y respuestas individuales',
      'Panel administrador centralizado',
    ],
    technologies: ['React', 'JavaScript', 'Vite', 'Diseño responsive', 'UX empresarial'],
  },
  {
    id: 'damecancha',
    title: 'DameCancha',
    category: 'Plataforma Full Stack colaborativa',
    status: 'Proyecto académico en equipo',
    featured: true,
    cover: canchaReserva,
    images: [canchaReserva, canchaConfirmacion, canchaClub],
    liveUrl: PRODUCT_LINKS.damecancha,
    summary:
      'Plataforma de reservas deportivas que conecta usuarios y clubes, centralizando turnos, pagos, ubicaciones y administración.',
    description: [
      'DameCancha es una plataforma multideporte desarrollada de manera colaborativa para simplificar la reserva de turnos deportivos y la gestión cotidiana de los clubes.',
      'El usuario selecciona un deporte y la plataforma filtra los clubes que ofrecen esa disciplina. Luego puede elegir cancha, fecha y horario, confirmar el turno y optar por pagar mediante Mercado Pago o directamente en el club. La reserva también incluye un mapa con la ubicación para facilitar la llegada.',
      'Desde el panel del propietario, el club puede concentrar reservas e ingresos diarios y mensuales en un solo lugar, administrar canchas, precios y disponibilidad, y gestionar torneos, entre otras funcionalidades.',
    ],
    highlights: [
      'Filtros por deporte y clubes compatibles',
      'Reserva por cancha, fecha y horario',
      'Pago online o presencial',
      'Mapa con ubicación del club',
      'Panel de gestión para propietarios',
      'Administración de canchas, ingresos y torneos',
    ],
    technologies: ['React', 'NestJS', 'TypeScript', 'Base de datos', 'Git y GitHub'],
  },
  {
    id: 'trama-nido',
    title: 'Trama Nido',
    category: 'Tienda online autoadministrable',
    status: 'Sitio publicado',
    featured: true,
    cover: tramaNidoTienda,
    images: [tramaNidoTienda, tramaNidoAdmin],
    liveUrl: 'https://trama-nido.netlify.app/',
    summary:
      'Tienda digital para una marca de prendas artesanales, con carrito de compras y panel privado de administración.',
    description: [
      'Trama Nido es una tienda online desarrollada para presentar y comercializar prendas tejidas artesanalmente mediante una identidad visual cálida y personalizada.',
      'La experiencia organiza productos de entrega inmediata y trabajos a pedido, incorpora carrito de compras, contacto por WhatsApp y una navegación responsive pensada para celulares y computadoras.',
      'Además, cuenta con un acceso privado conectado con Supabase para que la propietaria pueda administrar el contenido de la tienda sin tener que modificar directamente el código del sitio.',
    ],
    highlights: [
      'Catálogo de productos',
      'Carrito de compras',
      'Entrega inmediata y trabajos a pedido',
      'Panel privado de administración',
      'Autenticación con Supabase',
      'Contacto directo por WhatsApp',
    ],
    technologies: ['React', 'Supabase', 'JavaScript', 'CSS', 'E-commerce'],
  },
  {
    id: 'turnofacil',
    title: 'TurnoFácil',
    category: 'Sistema de turnos para comercios',
    status: 'Demo comercial en local',
    featured: true,
    cover: turnofacilServicios,
    images: [turnofacilServicios, turnofacilFecha],
    summary:
      'Turnero online adaptable a barberías, peluquerías, centros de estética y otros negocios que trabajan con reservas.',
    description: [
      'TurnoFácil es una demostración comercial creada para mostrar cómo un negocio puede reemplazar los mensajes de ida y vuelta por un proceso de reserva simple y ordenado.',
      'El cliente puede elegir un servicio, seleccionar al profesional, consultar fechas y horarios disponibles y completar sus datos para confirmar el turno desde el celular o la computadora.',
      'La propuesta incluye un panel para el comercio y está preparada para evolucionar hacia una conexión con respuestas automáticas de WhatsApp y una base de datos en Supabase. El diseño puede personalizarse para diferentes marcas y rubros.',
    ],
    highlights: [
      'Selección de servicio y profesional',
      'Calendario y horarios disponibles',
      'Bloqueo de turnos ocupados',
      'Panel de gestión para el comercio',
      'Diseño adaptable a cada rubro',
      'Preparado para WhatsApp y Supabase',
    ],
    technologies: ['React', 'JavaScript', 'CSS', 'Diseño responsive', 'Supabase'],
  },
  {
    id: 'ctrlcash',
    title: 'Ctrl Cash',
    category: 'Aplicación de finanzas familiares',
    status: 'Proyecto personal',
    featured: true,
    cover: ctrlDashboard,
    images: [ctrlDashboard, ctrlMovimientos, ctrlObjetivos, ctrlGastos, ctrlMenu],
    summary:
      'Aplicación para registrar ingresos, gastos, objetivos y pagos recurrentes de manera compartida con el grupo familiar.',
    description: [
      'Ctrl Cash nació como una herramienta para organizar la economía familiar desde una interfaz simple y accesible.',
      'Permite registrar ingresos y egresos, visualizar resúmenes mensuales, controlar gastos fijos y crear objetivos de ahorro. Su propuesta central es que la información pueda compartirse con el grupo familiar para ordenar las decisiones económicas desde un mismo lugar.',
    ],
    highlights: [
      'Registro de ingresos y egresos',
      'Resumen mensual de finanzas',
      'Gastos fijos y movimientos',
      'Objetivos de ahorro',
      'Organización familiar compartida',
      'Diseño optimizado para celulares',
    ],
    technologies: ['React', 'JavaScript', 'CSS', 'Diseño responsive', 'Gestión de estado'],
  },
  {
    id: 'burning-fat',
    title: 'Burning Fat',
    category: 'Aplicación de entrenamiento',
    status: 'Proyecto personal',
    featured: true,
    cover: burningDashboard,
    images: [burningPortada, burningDashboard, burningRutinas, burningRapido, burningCronometro],
    summary:
      'Aplicación mobile-first para realizar rutinas rápidas, crear entrenamientos personalizados y seguir la evolución del usuario.',
    description: [
      'Burning Fat fue creada para resolver una necesidad personal: entrenar de manera rápida y organizada sin depender de varias herramientas diferentes.',
      'La aplicación incluye rutinas listas para comenzar y permite cargar circuitos personalizados, definir rondas y ejercicios, editar o duplicar entrenamientos y consultar el historial de actividad.',
      'Durante cada sesión incorpora un cronómetro visual para los ejercicios por tiempo, muestra las rondas y anticipa el siguiente movimiento. Además, analiza la actividad registrada y devuelve mensajes relacionados con la constancia y las mejoras detectadas.',
    ],
    highlights: [
      'Rutinas rápidas prediseñadas',
      'Creación de circuitos personalizados',
      'Control de rondas y ejercicios',
      'Cronómetro integrado',
      'Historial de sesiones y minutos activos',
      'Feedback de constancia y evolución',
    ],
    technologies: ['React', 'JavaScript', 'CSS', 'Mobile-first', 'Persistencia de datos'],
  },
  {
    id: 'romina',
    title: 'Romina Ávila',
    category: 'Sitio web profesional para counselor',
    status: 'Sitio publicado',
    cover: rominaWeb,
    images: [rominaWeb],
    liveUrl: 'https://romina-avila-counselor.com.ar/',
    summary:
      'Sitio cálido y profesional para presentar su propuesta de acompañamiento y facilitar el contacto.',
    description: [
      'Sitio web desarrollado para comunicar con claridad la propuesta profesional de una counselor, explicar cómo son los encuentros y acercar sus medios de contacto.',
      'El proyecto prioriza una navegación simple, una estética cercana y una experiencia responsive. El sitio fue finalizado, publicado y entregado con dominio propio.',
    ],
    highlights: ['Diseño personalizado', 'Contenido organizado', 'Responsive', 'Contacto por WhatsApp', 'Dominio propio'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
  },
  {
    id: 'mariela',
    title: 'Mariela Boglione',
    category: 'Sitio web profesional para counselor',
    status: 'Sitio publicado',
    cover: marielaWeb,
    images: [marielaWeb],
    liveUrl: 'https://counselor-mariela-boglione.com.ar/',
    summary:
      'Presencia digital con una estética suave, identidad propia y accesos directos a los medios de contacto.',
    description: [
      'Proyecto desarrollado para presentar el enfoque, los servicios y la identidad profesional de una counselor mediante una experiencia visual clara y accesible.',
      'La web está adaptada a distintos dispositivos y fue finalizada, publicada y entregada con su dominio propio.',
    ],
    highlights: ['Identidad visual', 'Diseño responsive', 'WhatsApp y correo', 'Navegación clara', 'Dominio propio'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
  },
  {
    id: 'jonathan',
    title: 'Jonathan Garcetti',
    category: 'Sitio web profesional para counselor',
    status: 'Sitio publicado',
    cover: jonathanWeb,
    images: [jonathanWeb],
    liveUrl: 'https://counselor-jonathan-garcetti.com.ar/',
    summary:
      'Sitio con identidad personalizada para comunicar procesos, servicios y modalidad de acompañamiento.',
    description: [
      'Sitio web diseñado para presentar la mirada profesional, los procesos y la modalidad de trabajo de un counselor con una estética diferenciada.',
      'La estructura organiza una gran cantidad de información sin perder claridad. El proyecto fue finalizado, publicado y entregado con dominio propio.',
    ],
    highlights: ['Diseño editorial', 'Identidad personalizada', 'Estructura completa', 'Responsive', 'Dominio propio'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
  },
  {
    id: 'tecnoforza-web',
    title: 'TecnoForza',
    category: 'Sitio web institucional industrial',
    status: 'Sitio publicado',
    cover: 'https://tecnoforza.com.ar/assets/img/obra-industrial-01.webp',
    images: ['https://tecnoforza.com.ar/assets/img/obra-industrial-01.webp'],
    liveUrl: 'https://tecnoforza.com.ar/',
    summary:
      'Web institucional para presentar servicios eléctricos y electromecánicos, experiencia en campo y canales de contacto comercial.',
    description: [
      'Sitio institucional desarrollado para TecnoForza con foco en comunicar sus servicios industriales, capacidad técnica y experiencia de trabajo.',
      'La propuesta organiza servicios, proyectos, información corporativa y contacto dentro de una experiencia responsive, profesional y orientada a empresas.',
    ],
    highlights: ['Web institucional', 'Servicios industriales', 'Diseño responsive', 'Contacto comercial', 'Dominio propio'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
  },
  {
    id: 'tsi-tecnoforza',
    title: 'TSI TecnoForza',
    category: 'Catálogo digital de seguridad industrial',
    status: 'Catálogo publicado',
    cover: 'https://tsi-tecnoforza.netlify.app/assets/hero/proteccion-integral.webp',
    images: ['https://tsi-tecnoforza.netlify.app/assets/hero/proteccion-integral.webp'],
    liveUrl: 'https://tsi-tecnoforza.netlify.app/',
    summary:
      'Catálogo web para explorar productos de seguridad industrial, armar una cotización y enviarla de forma simple por WhatsApp.',
    description: [
      'Catálogo digital desarrollado para TSI TecnoForza Seguridad Industrial con categorías, productos, filtros y una experiencia pensada para clientes particulares y empresas.',
      'Los usuarios pueden reunir productos, ajustar cantidades y generar una solicitud de cotización agrupada, simplificando el contacto comercial desde la propia web.',
    ],
    highlights: ['Catálogo de productos', 'Filtros y búsqueda', 'Lista de cotización', 'Integración con WhatsApp', 'Diseño responsive'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Catálogo web'],
  },

]

const developmentProjects = [
  {
    cover: famiaFamilia, images: [famiaFamilia, famiaCalendario, famiaLogo],
    id: 'famia', title: 'FamIA', category: 'Asistente familiar con IA', status: 'En desarrollo',
    initials: 'F', accent: '#8dbfe8', tagline: 'Tu familia, organizada',
    summary: 'Asistente familiar por WhatsApp para transformar mensajes y audios en tareas, eventos y recordatorios compartidos.',
    description: ['FamIA busca simplificar la organización familiar mediante un calendario compartido y un asistente conectado a WhatsApp.', 'El proyecto está en fase de desarrollo y pruebas de integración. La experiencia prevista incluye interpretar mensajes y audios, asignar responsables y enviar recordatorios.'],
    highlights: ['Calendario familiar compartido', 'Interpretación de mensajes y audios', 'Asignación de responsables', 'Recordatorios por WhatsApp'],
    technologies: ['React', 'NestJS', 'TypeScript', 'PostgreSQL'],
  },
  {
    cover: rantimWeb, images: [rantimWeb, rantimBanner, rantimLogo], liveUrl: 'https://www.rantim.com.ar/',
    id: 'rantim', title: 'RanTim', category: 'Entrenamiento deportivo', status: 'En desarrollo',
    initials: 'R', accent: '#55b7ff', tagline: 'Entrenadores y atletas, conectados',
    summary: 'Plataforma para planificar entrenamientos, registrar actividades y seguir la evolución de cada atleta.',
    description: ['RanTim está pensado para conectar a entrenadores y atletas mediante rutinas personalizadas y un calendario flexible.', 'La integración bidireccional con Garmin forma parte del objetivo del proyecto y aún requiere validación.'],
    highlights: ['Planificación de rutinas', 'Calendario flexible', 'Seguimiento de actividades', 'Integración Garmin prevista'],
    technologies: ['React', 'NestJS', 'PostgreSQL'],
  },
  {
    cover: styWeb, images: [styWeb, stySolar, styServicios, styCotizacion], liveUrl: 'https://sty-web.pages.dev/',
    id: 'energia-solar', title: 'STY — Perforaciones y Energía', category: 'Herramienta comercial', status: 'En desarrollo',
    initials: 'S', accent: '#ffcb75', tagline: 'Cotizaciones más simples',
    summary: 'Plataforma de cotización online para energía solar, perforaciones, agua y electricidad, con estimaciones orientativas según el proyecto.',
    description: ['STY reúne un simulador solar y un cotizador de servicios técnicos. El visitante selecciona el tipo de proyecto o uno o varios trabajos, completa sus datos y obtiene una estimación orientativa. La empresa revisa la solicitud y confirma el presupuesto definitivo.'],
    highlights: ['Simulador de energía solar', 'Cotizador de servicios múltiples', 'Estimaciones automáticas orientativas', 'Solicitudes de presupuesto centralizadas'],
    technologies: [],
  },
  {
    cover: rodarInicio, images: [rodarInicio, rodarAutos, rodarCamionetas, rodarCamiones, rodarAgro, rodarProfesional], video: '/videos/rodar-cinematic-reel.mp4', videoPoster: rodarVideoPoster,
    id: 'rodar', title: 'RODAR', category: 'Solución digital para gomerías', status: 'Demo disponible',
    initials: 'R', accent: '#a3b8d7', tagline: 'Neumáticos y servicios',
    summary: 'Tienda demo de neumáticos con diseño cinematográfico, navegación interactiva y soluciones para autos, camionetas, transporte y agro.',
    description: ['RODAR presenta una experiencia comercial de nueva generación para gomerías y negocios de neumáticos. Su identidad visual cinematográfica combina escenas de producto, imágenes de gran impacto y transiciones vinculadas al desplazamiento, con recorridos diferenciados para autos, camionetas, camiones y maquinaria agrícola.', 'La demo integra catálogo multimarca, búsqueda por medida o vehículo, filtros, comparación de neumáticos, carrito, turnos y cotizaciones para flotas y empresas. Todas las operaciones son simuladas: no se realizan cobros, envíos ni reservas reales.'],
    highlights: ['Diseño cinematográfico y transiciones al hacer scroll', 'Experiencia por tipo de vehículo: autos, camionetas, camiones y agro', 'Catálogo multimarca y búsqueda por medida', 'Comparación de neumáticos y carrito demo', 'Turnos y panel de administración demo', 'Solicitudes de cotización para flotas y empresas'],
    technologies: [],
    demoUrl: 'https://rodar-demo.dariowcabrera.workers.dev/',
  },
]

const allProjects = [...projects, ...developmentProjects]
const spotlightIds = ['drito', 'fotolive', 'famia', 'rantim']
const projectFilters = [
  ['destacados', 'Destacados', spotlightIds],
  ['todos', 'Todos', allProjects.map((project) => project.id)],
  ['sistemas', 'Sistemas y automatización', ['drito', 'capacita-t', 'turnofacil', 'damecancha', 'energia-solar', 'famia']],
  ['web', 'Sitios web', ['romina', 'mariela', 'jonathan', 'tecnoforza-web', 'tsi-tecnoforza', 'rodar', 'energia-solar']],
  ['apps', 'Aplicaciones', ['drito', 'capacita-t', 'damecancha', 'ctrlcash', 'burning-fat', 'rantim', 'famia', 'fotolive', 'turnofacil']],
  ['ia', 'Inteligencia artificial', ['famia', 'fotolive']],
  ['tiendas', 'Tiendas y catálogos', ['trama-nido', 'tsi-tecnoforza', 'rodar']],
  ['desarrollo', 'En desarrollo', developmentProjects.map((project) => project.id)],
]

function ProjectCard({ project, onOpen, spotlight }) {
  return (
    <article className={`project-card project-card-compact ${spotlight ? 'spotlight-card' : ''} ${project.id === 'drito' && spotlight ? 'spotlight-main' : ''}`}>
      <button className="project-image-button" type="button" onClick={() => onOpen(project)} aria-label={`Ver detalles de ${project.title}`}>
        {project.cover ? <img src={project.cover} alt={`Vista previa de ${project.title}`} loading="lazy" decoding="async" /> : <DevelopmentCover project={project} />}
        <span className="image-overlay">Explorar proyecto</span>
      </button>
      <div className="project-content">
        <div className="project-meta">
          <span>{project.category}</span>
          <span className={`status-badge ${project.initials ? 'development-status' : ''}`}>{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        {project.technologies.length > 0 && <div className="project-tags">
          {project.technologies.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}
        </div>}
        <div className="project-actions compact-project-actions">
          <button className="text-button" type="button" onClick={() => onOpen(project)}>Ver detalles <ArrowIcon /></button>
          {project.liveUrl && <a className="project-live-link" data-project={project.id} href={project.liveUrl} target="_blank" rel="noreferrer">Ver sitio <ExternalIcon /></a>}
          {project.demoUrl && <a className="project-live-link" data-project={project.id} href={project.demoUrl} target="_blank" rel="noreferrer">Ver demo <ExternalIcon /></a>}
        </div>
      </div>
    </article>
  )
}

function DevelopmentCover({ project }) {
  return (
    <div className="development-cover" style={{ '--project-accent': project.accent }}>
      <span className="development-cover-label">DC Web / Proyecto en desarrollo</span>
      <span className="development-mark" aria-hidden="true">{project.initials}</span>
      <strong>{project.title}</strong>
      <span className="development-tagline">{project.tagline}</span>
    </div>
  )
}

const technologies = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'TypeScript',
  'React',
  'Vite',
  'Node.js',
  'NestJS',
  'MySQL',
  'PostgreSQL',
  'Supabase',
  'Git',
  'GitHub',
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 5h5v5M19 5l-9 9M19 13v6H5V5h6" />
    </svg>
  )
}

function MenuIcon({ open }) {
  return (
    <span className={`menu-icon ${open ? 'is-open' : ''}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeImage, setActiveImage] = useState(0)

  const [filter, setFilter] = useState('destacados')
  const [copyStatus, setCopyStatus] = useState('')
  const modalRef = useRef(null)
  const returnFocus = useRef(null)
  const copyTimer = useRef(null)
  const filterIds = projectFilters.find(([id]) => id === filter)[2]
  const visibleProjects = filterIds.map((id) => allProjects.find((project) => project.id === id))

  useEffect(() => {
    if (!selectedProject) return
    document.body.style.overflow = 'hidden'
    const modal = modalRef.current
    modal?.querySelector('.modal-close')?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null)
      if (event.key === 'Tab' && modal) {
        const items = [...modal.querySelectorAll('button:not([disabled]), a[href], video[controls], [tabindex="0"]')]
        const first = items[0], last = items[items.length - 1]
        if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
          event.preventDefault(); last?.focus()
        } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
          event.preventDefault(); first?.focus()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
      returnFocus.current?.focus()
    }
  }, [selectedProject])

  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a[href]')
      if (!link) return
      const href = link.getAttribute('href') || ''
      if (href.startsWith('https://wa.me/')) {
        track('contact_click', { method: 'whatsapp', project_id: link.dataset.project || 'general', source_section: link.closest('section')?.id || 'navigation' })
      } else if (href.startsWith('mailto:') || href.startsWith('https://mail.google.com/')) {
        track('contact_click', { method: 'email' })
      } else if (link.dataset.project) {
        track('project_visit', { project_id: link.dataset.project })
      }
    }
    document.addEventListener('click', onClick)
    return () => { document.removeEventListener('click', onClick); clearTimeout(copyTimer.current) }
  }, [])

  const openProject = (project) => {
    returnFocus.current = document.activeElement
    setActiveImage(0)
    setSelectedProject(project)
    track('project_open', { project_id: project.id })
  }

  const chooseFilter = (id) => {
    setFilter(id)
    track('portfolio_filter', { category: id })
  }

  const copyEmail = async () => {
    clearTimeout(copyTimer.current)
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopyStatus('Correo copiado')
      track('contact_click', { method: 'copy_email' })
    } catch {
      setCopyStatus('Seleccioná y copiá la dirección de correo.')
    }
    copyTimer.current = setTimeout(() => setCopyStatus(''), 4000)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#inicio" onClick={closeMenu} aria-label="DC Web, ir al inicio">
            <img src={logo} alt="Logo de DC Web" />
            <span>
              <strong>DC Web</strong>
              <small>Dario Cabrera</small>
            </span>
          </a>

          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <MenuIcon open={menuOpen} />
          </button>

          <nav id="main-navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
            <a href="#servicios" onClick={closeMenu}>Servicios</a>
            <a href="#soluciones" onClick={closeMenu}>Soluciones</a>
            <a href="#proyectos" onClick={closeMenu}>Proyectos</a>
            <a href="#invitaciones" onClick={closeMenu}>Invitaciones</a>
            <a href={PRODUCT_LINKS.fotolive} target="_blank" rel="noreferrer" onClick={closeMenu}>FotoLive</a>
            <a href="#sobre-mi" onClick={closeMenu}>Sobre mí</a>
            <a href="#contacto" onClick={closeMenu}>Contacto</a>
            <a className="nav-cta" href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
              Consultar
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Desarrollo web · Automatización · Inteligencia artificial</span>
              <h1>
                Tecnología que <span>trabaja para vos.</span>
              </h1>
              <p>
                Desarrollo sitios web, sistemas de gestión y herramientas inteligentes para que profesionales y empresas ahorren tiempo, automaticen tareas y hagan crecer su negocio.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
                  Hablemos de tu proyecto <ArrowIcon />
                </a>
                <a className="button button-secondary" href="#proyectos">
                  Ver mis trabajos
                </a>
              </div>
              <div className="hero-stats" aria-label="Información profesional destacada">
                <div><strong>Proyectos</strong><span>reales y en desarrollo</span></div>
                <div><strong>Full Stack</strong><span>frontend y backend</span></div>
                <div><strong>IA aplicada</strong><span>automatización e integraciones</span></div>
              </div>
            </div>

            <div className="hero-visual" aria-label="Presentación visual de DC Web">
              <div className="hero-logo-card">
                <img src={heroPortrait} alt="Darío Cabrera — DC Web, soluciones digitales para tu negocio" />
              </div>
              <div className="floating-card floating-card-top">
                <span className="floating-dot" />
                Inteligencia artificial
              </div>
              <div className="floating-card floating-card-bottom">
                <span className="code-mark">&lt;/&gt;</span>
                Desarrollo a medida
              </div>
            </div>
          </div>
        </section>

        <section className="section services-section" id="servicios">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Servicios</span>
              <h2>Soluciones digitales para hacer crecer tu negocio.</h2>
              <p>
                Desde tu primera página web hasta un sistema de gestión o una automatización a medida.
              </p>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <span className="service-number"><ServiceIcon type={service.icon} /></span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
            <p className="service-support">También te acompaño con diseño adaptable a celulares, publicación, dominio, integraciones y mantenimiento según el alcance acordado.</p>
          </div>
        </section>

        <section className="section industry-section" id="soluciones">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Soluciones por rubro</span>
              <h2>¿Qué podemos solucionar en tu negocio?</h2>
              <p>Elegí tu actividad y conversemos sobre cómo la tecnología puede ayudarte.</p>
            </div>
            <div className="industry-grid">
              {industries.map(([name, solution, icon]) => (
                <a className="industry-card" key={name} href={whatsappFor(`¡Hola Darío! Tengo una actividad de ${name.toLowerCase()} y me interesa conocer soluciones digitales para mi negocio.`)} target="_blank" rel="noreferrer">
                  <span className="industry-icon"><ServiceIcon type={icon} /></span>
                  <span><strong>{name}</strong><small>{solution}</small></span>
                  <ArrowIcon />
                </a>
              ))}
            </div>
            <div className="industry-note">¿Tu rubro no está en la lista? <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer">Contame qué necesitás <ArrowIcon /></a></div>
          </div>
        </section>

        <section className="section projects-section" id="proyectos">
          <div className="container">
            <div className="section-heading projects-heading">
              <div><span className="eyebrow">Portfolio</span><h2>De las ideas al software real.</h2></div>
              <p>Sistemas, aplicaciones e iniciativas en desarrollo. Explorá los proyectos, sus funcionalidades y las soluciones que pueden inspirar el tuyo.</p>
            </div>
            <div className="portfolio-filters" role="group" aria-label="Filtrar proyectos">
              {projectFilters.map(([id, label]) => (
                <button key={id} type="button" className={`portfolio-filter ${filter === id ? 'is-active' : ''}`} aria-pressed={filter === id} onClick={() => chooseFilter(id)}>{label}</button>
              ))}
            </div>
            <p className="portfolio-count" aria-live="polite">{visibleProjects.length} {visibleProjects.length === 1 ? 'proyecto' : 'proyectos'} · {filter === 'destacados' ? 'Selección destacada' : projectFilters.find(([id]) => id === filter)[1]}</p>
            <div className="projects-showcase">
              <div className={`portfolio-grid ${filter === 'destacados' ? 'portfolio-spotlight' : ''}`}>
                {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} onOpen={openProject} spotlight={filter === 'destacados'} />)}
              </div>
              {filter === 'destacados' && <div className="portfolio-more"><button className="button button-primary" type="button" onClick={() => chooseFilter('todos')}>Ver los {allProjects.length} proyectos <ArrowIcon /></button></div>}
            </div>
          </div>
        </section>

        <section className="section invitations-section" id="invitaciones">
          <div className="container">
            <div className="invitation-section-heading">
              <span className="eyebrow">Invitaciones digitales</span>
              <h2>Una invitación que no termina en una imagen.</h2>
              <p>
                Creamos experiencias web personalizadas para XV, casamientos, cumpleaños y eventos. Cada invitación puede combinar diseño, música, cuenta regresiva, ubicación, confirmaciones y mucho más.
              </p>
            </div>

            <div className="invitation-demo-grid">
              {invitationDemos.map((demo) => (
                <article className={`invitation-demo-card invitation-demo-${demo.theme}`} key={demo.id}>
                  <a
                    className="invitation-demo-image"
                    href={demo.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Ver demo de ${demo.title}`}
                  >
                    <img src={demo.cover} alt={`Vista previa de la invitación ${demo.title}`} loading="lazy" decoding="async" />
                    <span className="invitation-demo-overlay">
                      <small>{demo.label}</small>
                      <strong>{demo.title}</strong>
                    </span>
                  </a>

                  <div className="invitation-demo-content">
                    <span className="invitation-demo-type">{demo.label}</span>
                    <h3>{demo.title}</h3>
                    <p>{demo.description}</p>
                    <a className="invitation-demo-link" href={demo.url} target="_blank" rel="noreferrer">
                      Ver demo <ExternalIcon />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="invitation-bottom-panel">
              <div>
                <span className="eyebrow">Todo en un mismo enlace</span>
                <h3>Personalizamos la experiencia para que represente tu evento.</h3>
              </div>

              <div className="invitation-features">
                {invitationFeatures.map(([icon, feature]) => (
                  <div className="invitation-feature" key={feature}>
                    <span aria-hidden="true">{icon}</span>
                    <strong>{feature}</strong>
                  </div>
                ))}
              </div>

              <div className="invitation-actions">
                <a className="button button-primary" href={whatsappFor("¡Hola Darío! Me gustaría consultar por una invitación digital para mi evento.")} target="_blank" rel="noreferrer">
                  Quiero mi invitación
                </a>
                <a className="button invitation-secondary" href={PRODUCT_LINKS.oliviaInvitation} target="_blank" rel="noreferrer">
                  Ver una demo completa <ExternalIcon />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section method-section" id="metodologia">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Cómo trabajo</span>
              <h2>De tu idea a una solución real.</h2>
              <p>Un proceso claro, con comunicación durante cada etapa.</p>
            </div>
            <ol className="method-grid">
              {workSteps.map(([title, description], index) => (
                <li key={title}><span className="method-step">{index + 1}</span><h3>{title}</h3><p>{description}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="about-section" id="sobre-mi">
          <div className="container about-content-wrap">
            <div className="about-content">
              <span className="eyebrow eyebrow-light">Sobre mí</span>
              <h2>Una nueva etapa construida con esfuerzo.</h2>
              <p>
                Después de años trabajando en el transporte, decidí apostar por un nuevo camino profesional. Estudié, aprendí, me equivoqué, volví a intentar y hoy soy <strong>Desarrollador Web Full Stack</strong>.
              </p>
              <p>
                Mi experiencia en otro rubro me enseñó a mirar los problemas desde la realidad de quienes trabajan todos los días. Hoy combino esa experiencia con el desarrollo de software para construir herramientas útiles y seguir creciendo profesionalmente.
              </p>
              <blockquote>
                “Transformar una idea en una solución real es lo que más me apasiona del desarrollo web.”
              </blockquote>
              <div className="about-actions">
                <a className="button button-light" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                  Ver LinkedIn <ExternalIcon />
                </a>
                <a className="button button-ghost-light" href={CONTACT.github} target="_blank" rel="noreferrer">
                  Ver GitHub
                </a>
              </div>
            </div>
            <figure className="about-portrait">
              <div className="about-portrait-frame"><img src={portrait} alt="Retrato profesional de Dario Cabrera" loading="lazy" width="1101" height="1376" /></div>
              <figcaption><strong>Dario Cabrera</strong><span>Desarrollador Web Full Stack · DC Web</span></figcaption>
            </figure>
          </div>
        </section>

        <section className="section technologies-section">
          <div className="container technologies-layout">
            <div className="section-heading technology-copy">
              <span className="eyebrow">Tecnologías</span>
              <h2>Herramientas para construir desde la interfaz hasta los datos.</h2>
              <p>
                Trabajo con tecnologías frontend, backend, bases de datos y control de versiones para desarrollar soluciones completas.
              </p>
            </div>
            <div className="technology-cloud" aria-label="Tecnologías utilizadas">
              {technologies.map((technology, index) => (
                <span key={technology} className={index % 4 === 0 ? 'is-accent' : ''}>{technology}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="container contact-card">
            <div>
              <span className="eyebrow eyebrow-light">Contacto</span>
              <h2>¿Qué podemos mejorar en tu negocio?</h2>
              <p>
                Contame qué tareas querés simplificar, qué necesitás desarrollar o qué idea querés hacer realidad. Conversemos sobre la mejor solución para vos.
              </p>
            </div>
            <div className="contact-actions">
              <a className="button button-light contact-main" href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
                Escribirme por WhatsApp <ArrowIcon />
              </a>
              <div className="contact-email">
                <span>{EMAIL}</span>
                <div className="email-actions">
                  <a href={CONTACT.gmail} target="_blank" rel="noopener noreferrer">Abrir Gmail</a>
                  <a href={CONTACT.email}>Otra app de correo</a>
                  <button type="button" onClick={copyEmail}>Copiar</button>
                </div>
                <span className="copy-status" role="status">{copyStatus}</span>
              </div>
              <div className="contact-links">
                <a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a>
                <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a href={CONTACT.github} target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <a className="brand footer-brand" href="#inicio">
            <img src={logo} alt="" />
            <span><strong>DC Web</strong><small>Dario Cabrera</small></span>
          </a>
          <p>© {new Date().getFullYear()} DC Web. Desarrollo web desde Tres Arroyos para cualquier lugar.</p>
        </div>
      </footer>

      <a className="whatsapp-float" href={CONTACT.whatsapp} target="_blank" rel="noreferrer" aria-label="Consultar por WhatsApp">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 11.8a8.6 8.6 0 0 1-12.7 7.6L3 21l1.6-4.7A8.6 8.6 0 1 1 20.5 11.8Z"/><path d="M9 7.7 7.8 8.5c-.7 1.4 1 4 2.6 5.5 1.5 1.4 4.1 2.6 5.4 1.6l.7-1.4-2.7-1.3-1 1c-1.6-.7-2.8-1.9-3.4-3.5l.9-1-1.3-1.7Z"/></svg>
      </a>

      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedProject(null)
        }}>
          <section ref={modalRef} className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-project-title">
            <button className="modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Cerrar detalle del proyecto">×</button>
            <div className={`modal-gallery ${selectedProject.id === 'rodar' ? 'modal-gallery-rodar' : ''}`}>
              <div className="modal-main-image">
                {selectedProject.images?.length ? <img src={selectedProject.images[activeImage]} alt={`Captura ${activeImage + 1} de ${selectedProject.title}`} /> : <DevelopmentCover project={selectedProject} />}
              </div>
              {selectedProject.images?.length > 1 && (
                <div className="modal-thumbnails">
                  {selectedProject.images.map((image, index) => (
                    <button
                      type="button"
                      key={`${selectedProject.id}-${index}`}
                      className={activeImage === index ? 'is-active' : ''}
                      onClick={() => setActiveImage(index)}
                      aria-label={`Ver captura ${index + 1}`} aria-pressed={activeImage === index}
                    >
                      <img src={image} alt="" />
                    </button>
                  ))}
                </div>
              )}
              {selectedProject.video && (
                <div className="modal-video-block">
                  <span className="modal-video-label">Presentación del proyecto</span>
                  <video key={selectedProject.video} className="modal-video" controls preload="none" poster={selectedProject.videoPoster || selectedProject.cover} playsInline>
                    <source src={selectedProject.video} type="video/mp4" />
                    Tu navegador no puede reproducir este video.
                  </video>
                </div>
              )}
            </div>
            <div className="modal-content">
              <div className="project-meta">
                <span>{selectedProject.category}</span>
                <span className="status-badge">{selectedProject.status}</span>
              </div>
              <h2 id="modal-project-title">{selectedProject.title}</h2>
              {selectedProject.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <h3>{selectedProject.initials && selectedProject.id !== 'rodar' ? 'Objetivos y funcionalidades previstas' : 'Funcionalidades destacadas'}</h3>
              <ul className="highlight-list">
                {selectedProject.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <div className="project-tags modal-tags">
                {selectedProject.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <div className="modal-actions">
                {selectedProject.demoUrl && <a className="button button-primary modal-cta" data-project={selectedProject.id} href={selectedProject.demoUrl} target="_blank" rel="noreferrer">Abrir demo <ExternalIcon /></a>}
                {selectedProject.liveUrl && (
                  <a className="button button-primary modal-cta" data-project={selectedProject.id} href={selectedProject.liveUrl} target="_blank" rel="noreferrer">
                    Visitar sitio <ExternalIcon />
                  </a>
                )}
                <a className={`button modal-cta ${(selectedProject.liveUrl || selectedProject.demoUrl) ? 'button-outline-dark' : 'button-primary'}`} data-project={selectedProject.id} href={whatsappFor(`¡Hola Darío! Vi el proyecto ${selectedProject.title} en DC Web y me interesa una solución similar para mi negocio.`)} target="_blank" rel="noreferrer">
                  Consultar por uno similar <ArrowIcon />
                </a>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default App