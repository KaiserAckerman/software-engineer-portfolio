import type { SiteContent } from './site-content';

export const SITE_CONTENT_EN: SiteContent = {
  header: {
    navLabel: 'Sections',
    nav: [
      { id: 'work', label: 'Work' },
      { id: 'experience', label: 'Experience' },
      { id: 'skills', label: 'Skills' },
      { id: 'contact', label: 'Contact' },
    ],
    switchLanguage: 'Español',
    darkMode: 'Dark mode',
    lightMode: 'Light mode',
  },
  hero: {
    title: 'Shopify and WordPress developer in Cancún',
    intro:
      "I'm Roberto Vallejo, a software engineer. I build, speed up and maintain live stores and websites for clients in Mexico and the United States.",
    evidence:
      'I work directly with each client: gathering requirements, prototyping in Figma, building, launching and supporting the site.',
    contact: 'Get in touch',
    cv: 'Download CV (Spanish)',
    mainImageAlt: "Home page of the Dady'O Mezcal online store",
    phoneImageAlt: "Marian Castro Garza's artwork gallery on a phone",
  },
  work: {
    title: 'Client work',
    cases: [
      {
        id: 'marian',
        name: 'Marian Castro Garza',
        kind: 'WordPress theme from scratch',
        period: 'since March 2026',
        problem:
          'A visual artist needed a site that put her work first and that she could manage herself. Later, Google had indexed only 13 pages: infinite scroll left 74 of 118 artwork pages without a crawlable link.',
        results: [
          { label: 'Pages indexed by Google, in one week', value: 'from 13 to 64' },
          { label: 'Artworks with search impressions', value: 'from 3 to 47' },
        ],
        work: [
          'Set the scope and validated the visual direction with Figma prototypes.',
          'Coded a bilingual theme with its own catalog, filters, artwork pages and WhatsApp inquiries.',
          'Found the cause of the indexing problem in Search Console and fixed it with crawlable pagination.',
          'Connected her Instagram through OAuth, with the token encrypted.',
          'Built an admin panel to order exhibitions by drag and drop.',
        ],
        stack: 'WordPress, PHP, Tailwind CSS, JavaScript, Polylang, Instagram API, Yoast, Search Console and GA4.',
        url: 'https://mariancastrogarza.com/',
        urlLabel: 'Visit mariancastrogarza.com',
        images: [
          {
            src: '/assets/projects/marian-castro-garza/inicio.webp',
            width: 1440,
            height: 900,
            alt: "Marian Castro Garza's home page, with the artist sitting in front of her paintings",
          },
          {
            src: '/assets/projects/marian-castro-garza/galeria.webp',
            width: 1440,
            height: 900,
            alt: 'Original artwork gallery, with search, filters and sorting by year',
          },
        ],
      },
      {
        id: 'dadyo',
        name: "Dady'O Mezcal",
        kind: 'Two Shopify stores',
        period: 'since March 2026',
        problem:
          'The brand sells mezcal in Mexico and the United States. Another agency had left the theme unfinished, buggy and slow. I completed it, redesigned the key parts and split sales by country.',
        results: [
          { label: 'PageSpeed on desktop', value: 'from ~40 to 98' },
          { label: 'PageSpeed accessibility and SEO', value: '100 and 100' },
          { label: 'Markets', value: 'Mexico and the US' },
        ],
        work: [
          'Rebuilt the header, with a language selector, and the product page for desktop and mobile.',
          'Created Liquid sections the client edits without code: featured recipes, and videos with text and a button.',
          'Rewrote how the inherited theme loads its CSS, fonts and assets.',
          'Migrated the theme, products, metafields and pages to a second store for Mexico, and set up country redirects in Cloudflare.',
          'Keep both stores in sync and handle production issues.',
        ],
        stack: 'Shopify Online Store 2.0, Liquid, JavaScript, CSS, Shopify CLI, metafields and Cloudflare.',
        url: 'https://dadyomezcal.mx/',
        urlLabel: 'Visit dadyomezcal.mx',
        images: [
          {
            src: '/assets/projects/dadyo-mezcal/inicio.webp',
            width: 1440,
            height: 717,
            alt: "Dady'O Mezcal home page with the redesigned header and language selector",
          },
        ],
      },
      {
        id: 'wattko',
        name: 'Wattko',
        kind: 'Shopify store redesign',
        period: 'since September 2025',
        problem:
          'This LED lighting store had an inconsistent identity and was hard to navigate on phones, where most of its visits came from. I redesigned it end to end during my university internship. The owner later hired me for maintenance and recommended me to other businesses.',
        results: [
          { label: 'Lighthouse performance', value: 'from 80 to 91' },
          { label: 'Lighthouse best practices', value: 'from 59 to 78' },
        ],
        work: [
          'Gathered requirements with the owner and defined a new palette and typography.',
          'Prototyped in Figma, through about ten rounds of feedback.',
          'Built the header, the mobile menu and a Liquid carousel the client edits from Shopify.',
          'Added a button that generates a PDF spec sheet from the product page.',
          'Unified how more than 500 products are presented without editing them by hand.',
        ],
        stack: 'Shopify, Liquid, Shopify CLI, JavaScript, CSS, Figma and Lighthouse.',
        url: 'https://www.wattko.com/',
        urlLabel: 'Visit wattko.com (now on a newer theme)',
        images: [
          {
            src: '/assets/projects/wattko/inicio.webp',
            width: 1440,
            height: 504,
            alt: 'Wattko redesign, with a visible search bar, language and currency selectors, and a carousel',
          },
        ],
      },
      {
        id: 'cbtis',
        name: 'CBTis 272',
        kind: 'School website with admin panel',
        period: 'November 2025 to May 2026',
        problem:
          "This high school's website had all its content hard-coded. I did all the development of the new one, with a panel so staff can publish events on their own.",
        results: [
          { label: 'Status', value: 'Live' },
          { label: 'Events', value: 'Managed by the school' },
        ],
        work: [
          'Developed the REST API, the role-protected panel and image uploads.',
          'Rebuilt the interface with Tailwind, starting from a Figma prototype.',
          'Deployed the backend on Railway, with MongoDB Atlas and a custom domain.',
          'Earlier, I built an enrollment system with automatic student IDs, PDF receipts and Excel import. The school decided not to use it.',
        ],
        stack: 'Node.js, Express, MongoDB, JWT, Tailwind CSS, JavaScript and Railway.',
        url: 'https://www.cbtis272.mx/',
        urlLabel: 'Visit cbtis272.mx',
        images: [
          {
            src: '/assets/projects/cbtis272/inicio.webp',
            width: 1440,
            height: 720,
            alt: 'CBTis 272 home page, showing the campus section',
          },
        ],
      },
    ],
    otherTitle: 'Personal and university projects',
    personalCases: [
      {
        id: 'pos',
        name: 'POS Abarrotes',
        kind: 'Desktop point of sale',
        period: 'since December 2026',
        problem:
          'My family runs a small grocery, stationery and printing shop. It needed a program that worked offline and was easy for older people to use. The open source options I reviewed were heavy or did not cover the print jobs that arrive through WhatsApp.',
        results: [
          { label: 'Status', value: 'Version 1.0 released, not yet installed in the shop' },
          { label: 'Automated tests', value: '123' },
          { label: 'Card payments', value: 'Tested with one real payment' },
        ],
        work: [
          'Defined the requirements, scope and technical decisions. Directed the coding with an AI assistant (Claude Code), reviewed each delivery and tested it on Windows and Mac.',
          'Each sale is saved in a single transaction, and a sale in progress is recovered after a power cut.',
          'It covers barcode sales, inventory, daily cash close, Excel reports and automatic backups.',
          'It takes card payments on a Mercado Pago Point terminal.',
          'It gathers the files that arrive through WhatsApp to lay them out and print them, and it also scans.',
          'The scanner failed after the first page. The logs led us to the cause, and it is now fixed.',
        ],
        stack: 'Tauri 2, Rust, Svelte 5, TypeScript, SQLite, Mercado Pago API and GitHub Actions.',
        url: 'https://github.com/KaiserAckerman/pos-abarrotes',
        urlLabel: 'POS Abarrotes code',
        images: [
          {
            src: '/assets/projects/pos-abarrotes/vender.webp',
            width: 1280,
            height: 880,
            alt: 'Sales screen with test products, a large total and the cash and card buttons, in Spanish',
          },
          {
            src: '/assets/projects/pos-abarrotes/impresiones.webp',
            width: 1280,
            height: 880,
            alt: 'Screen for arranging several photos per sheet before printing, with test images',
          },
        ],
      },
    ],
    others: [
      {
        name: 'NodeKit',
        meta: 'Personal project, 2026',
        description:
          'A fictional Shopify store where I test features before taking them to client stores. It uses metaobjects for product and device compatibility, Node.js scripts on the Admin API and automated checks with GitHub Actions.',
        url: 'https://github.com/KaiserAckerman/nodekit',
        urlLabel: 'NodeKit code',
      },
      {
        name: 'InnoVenta',
        meta: 'University, 2025. Technical lead of a team of 4',
        description:
          'We extended a restaurant system in React, Express and MySQL. I handled access with JWT and roles, validation with Joi and transactional sign-up.',
        url: 'https://github.com/RECSTEINS/InnoVenta',
        urlLabel: 'InnoVenta code',
      },
      {
        name: 'Gaceta Electrónica UPQROO',
        meta: 'University, 2025. Frontend in a team of about 20',
        description:
          'I developed the article view and the author guide with Next.js and TypeScript. The platform went live; the university later replaced it.',
        url: 'https://github.com/EliSalas1/GacetaElectronicaUPQROO',
        urlLabel: 'Gaceta code',
      },
      {
        name: 'Moodle UPQROO',
        meta: 'University, 2025. Team of 2',
        description:
          "We customized the university's course platform and added Google sign-in, limited to institutional accounts. It is still in use.",
        url: 'https://moodle.upqroo.edu.mx',
        urlLabel: 'Visit the Moodle site',
      },
    ],
  },
  experience: {
    title: 'Experience and education',
    entries: [
      {
        period: 'Sep 2025 to present',
        title: 'Freelance web developer',
        description:
          "Clients: Dady'O Mezcal, Marian Castro Garza, Wattko and CBTis 272. I also maintained KunkoMX (WooCommerce) and Villa Bianca (WordPress with Elementor).",
      },
      {
        period: 'Sep to Dec 2025',
        title: 'Internship at Wattko',
        description:
          '600 hours as the only developer on the store redesign, in six sprints, each closed with a review by the owner.',
      },
      {
        period: 'Jan 2025',
        title: 'Internship at Drajen Technologies',
        description: 'Training in ASP.NET Core MVC, Entity Framework Core, SQL Server and Angular.',
      },
      {
        period: 'Sep 2022 to Dec 2025',
        title: 'Software Engineering, Universidad Politécnica de Quintana Roo',
        description: 'Coursework completed, with 100% of credits.',
      },
    ],
  },
  skills: {
    title: 'Skills',
    productionTitle: 'With clients, in production',
    production: [
      { area: 'Shopify', items: 'Liquid, Online Store 2.0, Shopify CLI, custom sections, metafields' },
      { area: 'WordPress', items: 'Themes from scratch, PHP, Polylang, Elementor and WooCommerce maintenance' },
      { area: 'Frontend', items: 'JavaScript, HTML, CSS, Tailwind CSS, Figma' },
      { area: 'Backend', items: 'Node.js, Express, MongoDB, REST APIs, JWT, OAuth 2.0' },
      { area: 'SEO and speed', items: 'Search Console, GA4, Yoast, PageSpeed, Lighthouse' },
      { area: 'Deployment', items: 'Git, GitHub, Cloudflare, Railway, MongoDB Atlas' },
    ],
    learning: [
      {
        title: 'In personal and academic projects',
        items: 'Rust, Tauri, Svelte, SQLite, React, Next.js, TypeScript, MySQL, Mercado Pago API, Shopify Admin API with GraphQL, metaobjects, GitHub Actions.',
      },
      {
        title: 'In courses',
        items:
          'Angular (course in progress; this site is built with Angular), C# and .NET, Entity Framework Core, SQL Server, and Cisco CCNA: Introduction to Networks (2024).',
      },
      { title: 'Languages', items: 'Native Spanish. Intermediate English, with fluent technical reading.' },
    ],
  },
  contact: {
    title: 'Contact',
    intro:
      "I'm looking for remote work, or on-site and hybrid roles in Cancún and Playa del Carmen. I also take on freelance Shopify and WordPress projects.",
    name: 'Name',
    email: 'Email',
    message: 'Message',
    honeypot: 'Leave this field empty:',
    send: 'Send message',
    sending: 'Sending…',
    sent: "Message sent. I'll reply by email.",
    invalid: 'Enter your name, a valid email and a message.',
    failed: 'The message could not be sent. Try again or email me directly.',
  },
  footer: { builtWith: 'Built with Angular and Tailwind CSS' },
};
