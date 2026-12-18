import type { SiteContent } from './site-content';

export const SITE_CONTENT_ES: SiteContent = {
  header: {
    navLabel: 'Secciones',
    nav: [
      { id: 'work', label: 'Trabajo' },
      { id: 'experience', label: 'Experiencia' },
      { id: 'skills', label: 'Tecnologías' },
      { id: 'contact', label: 'Contacto' },
    ],
    switchLanguage: 'English',
    darkMode: 'Modo oscuro',
    lightMode: 'Modo claro',
  },
  hero: {
    title: 'Desarrollador Shopify y WordPress en Cancún',
    intro:
      'Soy Roberto Vallejo, ingeniero en software. Construyo, optimizo y mantengo tiendas y sitios en producción para clientes en México y Estados Unidos.',
    evidence:
      'Trato directo con cada cliente: levanto requerimientos, prototipo en Figma, desarrollo, publico y doy soporte.',
    contact: 'Escríbeme',
    cv: 'Descargar CV',
    mainImageAlt: "Inicio de la tienda en línea de Dady'O Mezcal",
    phoneImageAlt: 'Galería de obras de Marian Castro Garza en un teléfono',
  },
  work: {
    title: 'Trabajo con clientes',
    cases: [
      {
        id: 'marian',
        name: 'Marian Castro Garza',
        kind: 'Tema de WordPress desde cero',
        period: 'desde marzo de 2026',
        problem:
          'Una artista visual necesitaba un sitio donde su obra fuera lo principal y que pudiera administrar ella misma. Más tarde, Google solo había indexado 13 páginas: el scroll infinito dejaba 74 de 118 fichas sin un enlace rastreable.',
        results: [
          { label: 'Páginas indexadas en Google, en una semana', value: 'de 13 a 64' },
          { label: 'Obras con impresiones en búsquedas', value: 'de 3 a 47' },
        ],
        work: [
          'Definí el alcance y validé la dirección visual con prototipos en Figma.',
          'Programé un tema bilingüe con catálogo propio, filtros, fichas de obra y consulta por WhatsApp.',
          'Encontré la causa del problema de indexación en Search Console y la corregí con paginación rastreable.',
          'Integré su Instagram mediante OAuth, con el token cifrado.',
          'Preparé un panel para ordenar las exposiciones arrastrando y soltando.',
        ],
        stack: 'WordPress, PHP, Tailwind CSS, JavaScript, Polylang, API de Instagram, Yoast, Search Console y GA4.',
        url: 'https://mariancastrogarza.com/',
        urlLabel: 'Visitar mariancastrogarza.com',
        images: [
          {
            src: '/assets/projects/marian-castro-garza/inicio.webp',
            width: 1440,
            height: 900,
            alt: 'Inicio del sitio de Marian Castro Garza, con la artista sentada frente a sus pinturas',
          },
          {
            src: '/assets/projects/marian-castro-garza/galeria.webp',
            width: 1440,
            height: 900,
            alt: 'Galería de obra original, con buscador, filtros y orden por año',
          },
        ],
      },
      {
        id: 'dadyo',
        name: "Dady'O Mezcal",
        kind: 'Dos tiendas Shopify',
        period: 'desde marzo de 2026',
        problem:
          'La marca vende mezcal en México y en Estados Unidos. Otra agencia había dejado el tema sin terminar, con errores y lento. Lo completé, rediseñé las partes clave y separé la venta por país.',
        results: [
          { label: 'PageSpeed en escritorio', value: 'de ~40 a 98' },
          { label: 'Accesibilidad y SEO en PageSpeed', value: '100 y 100' },
          { label: 'Mercados', value: 'México y EE. UU.' },
        ],
        work: [
          'Rehíce el encabezado, con selector de idioma, y la página de producto para escritorio y móvil.',
          'Creé secciones en Liquid que la clienta edita sin código: recetas destacadas y videos con texto y botón.',
          'Reescribí la carga de CSS, fuentes y recursos del tema heredado.',
          'Migré tema, productos, metafields y páginas a una segunda tienda para México, y configuré en Cloudflare la redirección por país.',
          'Mantengo ambas tiendas sincronizadas y atiendo las incidencias en producción.',
        ],
        stack: 'Shopify Online Store 2.0, Liquid, JavaScript, CSS, Shopify CLI, metafields y Cloudflare.',
        url: 'https://dadyomezcal.mx/',
        urlLabel: 'Visitar dadyomezcal.mx',
        images: [
          {
            src: '/assets/projects/dadyo-mezcal/inicio.webp',
            width: 1440,
            height: 717,
            alt: "Inicio de Dady'O Mezcal con el encabezado rediseñado y el selector de idioma",
          },
        ],
      },
      {
        id: 'wattko',
        name: 'Wattko',
        kind: 'Rediseño de tienda Shopify',
        period: 'desde septiembre de 2025',
        problem:
          'Esta tienda de iluminación LED tenía una identidad inconsistente y era difícil de navegar en el teléfono, de donde llegaba la mayoría de sus visitas. La rediseñé de principio a fin en mi estadía profesional. Después el dueño me contrató para el mantenimiento y me recomendó con otros negocios.',
        results: [
          { label: 'Rendimiento en Lighthouse', value: 'de 80 a 91' },
          { label: 'Buenas prácticas en Lighthouse', value: 'de 59 a 78' },
        ],
        work: [
          'Levanté requerimientos con el dueño y definí una nueva paleta y tipografía.',
          'Prototipé en Figma, con unas diez rondas de retroalimentación.',
          'Desarrollé el encabezado, el menú móvil y un carrusel en Liquid que el cliente edita desde Shopify.',
          'Agregué un botón que genera la ficha técnica en PDF desde la página de producto.',
          'Unifiqué la presentación de más de 500 productos sin editarlos a mano.',
        ],
        stack: 'Shopify, Liquid, Shopify CLI, JavaScript, CSS, Figma y Lighthouse.',
        url: 'https://www.wattko.com/',
        urlLabel: 'Visitar wattko.com (hoy usa un tema más reciente)',
        images: [
          {
            src: '/assets/projects/wattko/inicio.webp',
            width: 1440,
            height: 504,
            alt: 'Rediseño de Wattko, con buscador visible, selector de idioma y divisa, y carrusel',
          },
        ],
      },
      {
        id: 'cbtis',
        name: 'CBTis 272',
        kind: 'Sitio institucional con panel',
        period: 'noviembre de 2025 a mayo de 2026',
        problem:
          'El sitio de este bachillerato tenía todo el contenido fijo en el código. Hice el desarrollo completo del nuevo, con un panel para que el personal publique eventos por su cuenta.',
        results: [
          { label: 'Estado', value: 'En producción' },
          { label: 'Eventos', value: 'Los administra la escuela' },
        ],
        work: [
          'Desarrollé la API REST, el panel protegido por roles y la subida de imágenes.',
          'Rehíce la interfaz con Tailwind a partir de un prototipo de Figma.',
          'Publiqué el backend en Railway, con MongoDB Atlas y dominio propio.',
          'Antes construí un sistema de inscripción con matrícula automática, comprobantes en PDF y carga desde Excel. La escuela decidió no usarlo.',
        ],
        stack: 'Node.js, Express, MongoDB, JWT, Tailwind CSS, JavaScript y Railway.',
        url: 'https://www.cbtis272.mx/',
        urlLabel: 'Visitar cbtis272.mx',
        images: [
          {
            src: '/assets/projects/cbtis272/inicio.webp',
            width: 1440,
            height: 720,
            alt: 'Inicio del sitio del CBTis 272, con la sección de instalaciones',
          },
        ],
      },
    ],
    otherTitle: 'Proyectos personales y de la universidad',
    personalCases: [
      {
        id: 'pos',
        name: 'POS Abarrotes',
        kind: 'Punto de venta de escritorio',
        period: 'desde diciembre de 2026',
        problem:
          'Mi familia atiende una tienda de abarrotes, papelería e impresiones. Necesitaba un programa que funcionara sin internet y fuera fácil de usar para personas mayores. Los puntos de venta libres que revisé eran pesados o no cubrían las impresiones que llegan por WhatsApp.',
        results: [
          { label: 'Estado', value: 'Versión 1.0 publicada, por instalarse en la tienda' },
          { label: 'Pruebas automatizadas', value: '123' },
          { label: 'Cobro con tarjeta', value: 'Probado con un pago real' },
        ],
        work: [
          'Definí requerimientos, alcance y decisiones técnicas. Dirigí la programación con un asistente de IA (Claude Code), revisé cada entrega y la probé en Windows y Mac.',
          'Cada venta se guarda en una sola transacción, y la que está en curso se recupera si se va la luz.',
          'Cubre ventas con código de barras, inventario, corte de caja, reportes en Excel y respaldos automáticos.',
          'Cobra con tarjeta en una terminal Mercado Pago Point.',
          'Reúne los archivos que llegan por WhatsApp para acomodarlos e imprimirlos, y también escanea.',
          'El escáner fallaba después de la primera hoja. Con los registros encontramos la causa y quedó corregido.',
        ],
        stack: 'Tauri 2, Rust, Svelte 5, TypeScript, SQLite, API de Mercado Pago y GitHub Actions.',
        url: 'https://github.com/KaiserAckerman/pos-abarrotes',
        urlLabel: 'Código de POS Abarrotes',
        images: [
          {
            src: '/assets/projects/pos-abarrotes/vender.webp',
            width: 1280,
            height: 880,
            alt: 'Pantalla de venta con productos de prueba, el total en grande y los botones Efectivo y Tarjeta',
          },
          {
            src: '/assets/projects/pos-abarrotes/impresiones.webp',
            width: 1280,
            height: 880,
            alt: 'Pantalla para acomodar varias fotos por hoja antes de imprimir, con imágenes de prueba',
          },
        ],
      },
    ],
    others: [
      {
        name: 'NodeKit',
        meta: 'Proyecto personal, 2026',
        description:
          'Tienda Shopify ficticia donde pruebo funciones antes de llevarlas a tiendas de clientes. Usa metaobjects para la compatibilidad entre productos y dispositivos, scripts de Node.js sobre la Admin API y revisiones automáticas con GitHub Actions.',
        url: 'https://github.com/KaiserAckerman/nodekit',
        urlLabel: 'Código de NodeKit',
      },
      {
        name: 'InnoVenta',
        meta: 'Universidad, 2025. Líder técnico de un equipo de 4',
        description:
          'Extendimos un sistema para restaurantes en React, Express y MySQL. Me encargué del acceso con JWT y roles, la validación con Joi y el registro con transacciones.',
        url: 'https://github.com/RECSTEINS/InnoVenta',
        urlLabel: 'Código de InnoVenta',
      },
      {
        name: 'Gaceta Electrónica UPQROO',
        meta: 'Universidad, 2025. Frontend en un equipo de unas 20 personas',
        description:
          'Desarrollé la vista de artículo y la guía para autores con Next.js y TypeScript. La plataforma salió a producción; después la universidad la reemplazó.',
        url: 'https://github.com/EliSalas1/GacetaElectronicaUPQROO',
        urlLabel: 'Código de la Gaceta',
      },
      {
        name: 'Moodle UPQROO',
        meta: 'Universidad, 2025. Equipo de 2',
        description:
          'Personalizamos la plataforma de cursos de la universidad e integramos el inicio de sesión con Google, limitado a cuentas institucionales. Sigue en uso.',
        url: 'https://moodle.upqroo.edu.mx',
        urlLabel: 'Visitar el Moodle',
      },
    ],
  },
  experience: {
    title: 'Experiencia y formación',
    entries: [
      {
        period: 'sep 2025 a la fecha',
        title: 'Desarrollador web freelance',
        description:
          "Clientes: Dady'O Mezcal, Marian Castro Garza, Wattko y CBTis 272. También di mantenimiento a KunkoMX (WooCommerce) y Villa Bianca (WordPress con Elementor).",
      },
      {
        period: 'sep a dic 2025',
        title: 'Estadía profesional en Wattko',
        description:
          '600 horas como único desarrollador del rediseño de la tienda, en seis sprints con revisión del dueño al cierre de cada uno.',
      },
      {
        period: 'ene 2025',
        title: 'Prácticas en Drajen Technologies',
        description: 'Capacitación en ASP.NET Core MVC, Entity Framework Core, SQL Server y Angular.',
      },
      {
        period: 'sep 2022 a dic 2025',
        title: 'Ingeniería en Software, Universidad Politécnica de Quintana Roo',
        description: 'Estudios concluidos, con el 100% de los créditos.',
      },
    ],
  },
  skills: {
    title: 'Tecnologías',
    productionTitle: 'Con clientes, en producción',
    production: [
      { area: 'Shopify', items: 'Liquid, Online Store 2.0, Shopify CLI, secciones a medida, metafields' },
      { area: 'WordPress', items: 'Temas desde cero, PHP, Polylang, mantenimiento de Elementor y WooCommerce' },
      { area: 'Frontend', items: 'JavaScript, HTML, CSS, Tailwind CSS, Figma' },
      { area: 'Backend', items: 'Node.js, Express, MongoDB, API REST, JWT, OAuth 2.0' },
      { area: 'SEO y velocidad', items: 'Search Console, GA4, Yoast, PageSpeed, Lighthouse' },
      { area: 'Publicación', items: 'Git, GitHub, Cloudflare, Railway, MongoDB Atlas' },
    ],
    learning: [
      {
        title: 'En proyectos personales y académicos',
        items: 'Rust, Tauri, Svelte, SQLite, React, Next.js, TypeScript, MySQL, API de Mercado Pago, Admin API de Shopify con GraphQL, metaobjects, GitHub Actions.',
      },
      {
        title: 'En cursos',
        items:
          'Angular (curso en progreso; este sitio está hecho con Angular), C# y .NET, Entity Framework Core, SQL Server, y Cisco CCNA: Introduction to Networks (2024).',
      },
      { title: 'Idiomas', items: 'Español nativo. Inglés intermedio, con lectura técnica fluida.' },
    ],
  },
  contact: {
    title: 'Contacto',
    intro:
      'Busco trabajo remoto, o presencial e híbrido en Cancún y Playa del Carmen. También tomo proyectos freelance de Shopify y WordPress.',
    name: 'Nombre',
    email: 'Correo',
    message: 'Mensaje',
    honeypot: 'No llenes este campo:',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    sent: 'Mensaje enviado. Te responderé por correo.',
    invalid: 'Escribe tu nombre, un correo válido y un mensaje.',
    failed: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente por correo.',
  },
  footer: { builtWith: 'Hecho con Angular y Tailwind CSS' },
};
