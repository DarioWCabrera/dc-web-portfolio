import { useEffect, useMemo, useState } from 'react'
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
import rodarWeb from './assets/rodar-web.webp'
import rodarCatalogo from './assets/rodar-catalogo.webp'

const CONTACT = {
  whatsapp: `https://wa.me/5492983419423?text=${encodeURIComponent('¡Hola Darío! Visité tu página de DC Web y me gustaría conocer más sobre las soluciones digitales que ofrecés para mi negocio.')}`,
  email: 'mailto:contacto@dcweb-dev.com.ar',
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
  {
    icon: '01',
    title: 'Sitios web profesionales',
    text: 'Páginas claras, modernas y pensadas para transmitir confianza desde el primer contacto.',
  },
  {
    icon: '02',
    title: 'Aplicaciones web',
    text: 'Herramientas con lógica, usuarios, datos y funcionalidades adaptadas a una necesidad real.',
  },
  {
    icon: '03',
    title: 'Diseño responsive',
    text: 'Experiencias que se adaptan correctamente a celulares, tablets y computadoras.',
  },
  {
    icon: '04',
    title: 'WhatsApp y redes',
    text: 'Integración de canales de contacto para que tus clientes puedan comunicarse fácilmente.',
  },
  {
    icon: '05',
    title: 'Dominio y publicación',
    text: 'Configuración del dominio, despliegue del sitio y acompañamiento durante la puesta online.',
  },
  {
    icon: '06',
    title: 'Mantenimiento web',
    text: 'Actualizaciones de contenido, imágenes, enlaces y mejoras según evolucione tu proyecto.',
  },
]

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
    cover: rodarWeb, images: [rodarWeb, rodarCatalogo], video: '/videos/rodar-demo.mp4',
    id: 'rodar', title: 'RODAR', category: 'Solución digital para gomerías', status: 'Demo en desarrollo',
    initials: 'R', accent: '#a3b8d7', tagline: 'Neumáticos y servicios',
    summary: 'Propuesta comercial para presentar neumáticos y servicios de una gomería mediante una experiencia digital adaptable.',
    description: ['RODAR es una demo comercial para gomerías con catálogo multimarca, búsqueda por medida o vehículo, filtros, comparación de productos y carrito. Incluye una propuesta de turnos y un panel demo. Los precios, la financiación y Mercado Pago se presentan con fines demostrativos.'],
    highlights: ['Catálogo multimarca', 'Filtros por vehículo, marca y medida', 'Comparación de neumáticos', 'Carrito de compras', 'Turnos y panel demo'],
    technologies: [],
    demoUrl: 'https://rodar-demo.dariowcabrera.workers.dev/',
  },
]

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

  const featuredProjects = useMemo(() => projects.filter((project) => project.featured), [])

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  useEffect(() => {
    const elements = document.querySelectorAll('.service-card, .project-card, .invitation-demo-card, .section-heading, .institutional-title')
    elements.forEach((element) => element.classList.add('reveal-item'))

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const openProject = (project) => {
    setActiveImage(0)
    setSelectedProject(project)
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
            onClick={() => setMenuOpen((value) => !value)}
          >
            <MenuIcon open={menuOpen} />
          </button>

          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
            <a href="#servicios" onClick={closeMenu}>Servicios</a>
            <a href="#invitaciones" onClick={closeMenu}>Invitaciones digitales</a>
            <a href={PRODUCT_LINKS.fotolive} target="_blank" rel="noreferrer" onClick={closeMenu}>FotoLive</a>
            <a href="#proyectos" onClick={closeMenu}>Proyectos</a>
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
              <span className="eyebrow">Desarrollador Web Full Stack</span>
              <h1>
                Tu idea puede convertirse en <span>una solución digital que trabaje por vos.</span>
              </h1>
              <p>
                Diseño y desarrollo sitios, sistemas y experiencias web para profesionales, emprendimientos y empresas que necesitan mostrar mejor lo que hacen, ordenar procesos y crecer online.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#proyectos">
                  Ver proyectos <ArrowIcon />
                </a>
                <a className="button button-secondary" href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
                  Consultar por WhatsApp
                </a>
              </div>
              <div className="hero-stats" aria-label="Información profesional destacada">
                <div><strong>Proyectos</strong><span>reales y en desarrollo</span></div>
                <div><strong>Full Stack</strong><span>frontend y backend</span></div>
                <div><strong>100%</strong><span>adaptado a celulares</span></div>
              </div>
            </div>

            <div className="hero-visual" aria-label="Presentación visual de DC Web">
              <div className="hero-logo-card">
                <img src={heroPortrait} alt="Darío Cabrera — DC Web, soluciones digitales para tu negocio" />
              </div>
              <div className="floating-card floating-card-top">
                <span className="floating-dot" />
                Diseño responsive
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
              <h2>Una solución digital pensada para cada etapa de tu proyecto.</h2>
              <p>
                Desde una web profesional para comenzar hasta una aplicación con funcionalidades específicas.
              </p>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <span className="service-number">{service.icon}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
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
                    <img src={demo.cover} alt={`Vista previa de la invitación ${demo.title}`} />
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
                <a className="button button-primary" href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
                  Quiero mi invitación
                </a>
                <a className="button invitation-secondary" href={PRODUCT_LINKS.oliviaInvitation} target="_blank" rel="noreferrer">
                  Ver una demo completa <ExternalIcon />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="proyectos">
          <div className="container">
            <div className="section-heading projects-heading">
              <div>
                <span className="eyebrow">Portfolio</span>
                <h2>Proyectos que combinan diseño, lógica y necesidades reales.</h2>
              </div>
              <p>
                Soluciones comerciales, aplicaciones completas, herramientas personales y sitios profesionales desarrollados para necesidades diferentes.
              </p>
            </div>

            <div className="projects-showcase">
              <div className="featured-grid">
                {featuredProjects.map((project) => (
                  <article className="project-card project-card-featured" key={project.id}>
                    <button className="project-image-button" type="button" onClick={() => openProject(project)} aria-label={`Ver detalles de ${project.title}`}>
                      <img src={project.cover} alt={`Vista previa de ${project.title}`} />
                      <span className="image-overlay">Explorar proyecto</span>
                    </button>
                    <div className="project-content">
                      <div className="project-meta">
                        <span>{project.category}</span>
                        <span className="status-badge">{project.status}</span>
                      </div>
                      <h3>{project.title}</h3>
                      <p>{project.summary}</p>
                      <div className="project-tags">
                        {project.technologies.slice(0, 4).map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>
                      <div className="project-actions">
                        <button className="text-button" type="button" onClick={() => openProject(project)}>
                          Conocer el proyecto <ArrowIcon />
                        </button>
                        {project.liveUrl && (
                          <a className="project-live-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                            Ver sitio <ExternalIcon />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="institutional-title">
              <span className="eyebrow">Sitios profesionales y comerciales</span>
              <h3>Proyectos reales, publicados y listos para visitar.</h3>
              <p>Webs desarrolladas para profesionales y empresas, con identidad propia, dominio público y soluciones adaptadas a cada actividad.</p>
            </div>

            <div className="institutional-grid">
              {projects.filter((project) => !project.featured).map((project) => (
                <article className="project-card project-card-compact" key={project.id}>
                  <button className="project-image-button" type="button" onClick={() => openProject(project)} aria-label={`Ver detalles de ${project.title}`}>
                    <img src={project.cover} alt={`Vista previa de ${project.title}`} />
                    <span className="image-overlay">Vista previa</span>
                  </button>
                  <div className="project-content">
                    <span className="status-badge">{project.status}</span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <div className="project-actions compact-project-actions">
                      <button className="text-button" type="button" onClick={() => openProject(project)}>
                        Ver detalles <ArrowIcon />
                      </button>
                      {project.liveUrl && (
                        <a className="project-live-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                          Visitar sitio <ExternalIcon />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="institutional-title development-heading">
              <span className="eyebrow">Laboratorio DC Web</span>
              <h3>Proyectos en desarrollo.</h3>
              <p>Nuevas soluciones que estoy construyendo, explorando y validando. Conocé sus objetivos y las funcionalidades previstas.</p>
            </div>
            <div className="development-grid">
              {developmentProjects.map((project) => (
                <article className="project-card development-card" key={project.id}>
                  <button className="project-image-button development-preview" type="button" onClick={() => openProject(project)} aria-label={`Conocer ${project.title}`}>
                    {project.cover ? <><img src={project.cover} alt={`Vista previa de ${project.title}`} loading="lazy" /><span className="image-overlay">Explorar proyecto</span></> : <DevelopmentCover project={project} />}
                  </button>
                  <div className="project-content">
                    <div className="project-meta"><span>{project.category}</span><span className="status-badge development-status">{project.status}</span></div>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <div className="project-actions">
                      <button className="text-button" type="button" onClick={() => openProject(project)}>Conocer el proyecto <ArrowIcon /></button>
                      {project.liveUrl && <a className="project-live-link" href={project.liveUrl} target="_blank" rel="noreferrer">Visitar web <ExternalIcon /></a>}
                      {project.demoUrl && <a className="project-live-link" href={project.demoUrl} target="_blank" rel="noreferrer">Ver demo <ExternalIcon /></a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="sobre-mi">
          <div className="container about-content-wrap">
            <div className="about-content">
              <span className="eyebrow eyebrow-light">Sobre mí</span>
              <h2>Una nueva etapa construida con esfuerzo.</h2>
              <p>
                Después de años trabajando en otro rubro, decidí apostar por un nuevo camino profesional. Estudié, aprendí, me equivoqué, volví a intentar y hoy soy <strong>Desarrollador Web Full Stack</strong>.
              </p>
              <p>
                Cada proyecto representa mucho más que código: demuestra que nunca es tarde para aprender, reinventarse y construir nuevas oportunidades.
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
              <h2>¿Tenés una idea o necesitás una página para tu actividad?</h2>
              <p>
                Contame qué necesitás. Podemos conversar sobre el alcance, los tiempos y la mejor forma de llevar tu proyecto a internet.
              </p>
            </div>
            <div className="contact-actions">
              <a className="button button-light contact-main" href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
                Escribirme por WhatsApp <ArrowIcon />
              </a>
              <div className="contact-links">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=contacto@dcweb-dev.com.ar&su=Consulta%20DC%20Web"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Correo
                </a>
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
        <span>WA</span>
      </a>

      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedProject(null)
        }}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-project-title">
            <button className="modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Cerrar detalle del proyecto">×</button>
            <div className="modal-gallery">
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
                      aria-label={`Ver captura ${index + 1}`}
                    >
                      <img src={image} alt="" />
                    </button>
                  ))}
                </div>
              )}
              {selectedProject.video && (
                <div className="modal-video-block">
                  <span className="modal-video-label">Presentación del proyecto</span>
                  <video key={selectedProject.video} className="modal-video" controls preload="none" playsInline>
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
              <h3>{selectedProject.initials ? 'Objetivos y funcionalidades previstas' : 'Funcionalidades destacadas'}</h3>
              <ul className="highlight-list">
                {selectedProject.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <div className="project-tags modal-tags">
                {selectedProject.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <div className="modal-actions">
                {selectedProject.demoUrl && <a className="button button-primary modal-cta" href={selectedProject.demoUrl} target="_blank" rel="noreferrer">Abrir demo <ExternalIcon /></a>}
                {selectedProject.liveUrl && (
                  <a className="button button-primary modal-cta" href={selectedProject.liveUrl} target="_blank" rel="noreferrer">
                    Visitar sitio publicado <ExternalIcon />
                  </a>
                )}
                <a className={`button modal-cta ${(selectedProject.liveUrl || selectedProject.demoUrl) ? 'button-outline-dark' : 'button-primary'}`} href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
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