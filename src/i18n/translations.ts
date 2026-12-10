const es = {
  nav: {
    home: 'Inicio',
    about: 'Sobre mí',
    skills: 'Habilidades',
    projects: 'Proyectos',
    services: 'Servicios',
    contact: 'Contacto',
    menu: 'Abrir menú',
    language: 'Idioma',
  },
  hero: {
    greeting: 'Hola, soy',
    role: 'Full Stack Developer',
    description:
      'Construyo aplicaciones web funcionales, intuitivas y escalables: desde la interfaz hasta la API y la base de datos.',
    viewProjects: 'Ver proyectos',
    contactMe: 'Contáctame',
    downloadCv: 'Descargar CV',
  },
  about: {
    title: 'Sobre mí',
    summary1:
      'Full Stack Developer con 2 años de experiencia construyendo aplicaciones web, desarrollando APIs REST, diseñando y administrando bases de datos relacionales e implementando soluciones de frontend y backend.',
    summary2:
      'He trabajado con React, Angular, NestJS, Node.js, TypeScript, JavaScript, SQL Server y Prisma. Disfruto desarrollar aplicaciones funcionales, intuitivas y escalables, con código limpio y enfocadas en mejorar la experiencia de usuario y los procesos de negocio.',
    summary3:
      'También tengo experiencia integrando servicios externos y explorando capacidades de inteligencia artificial para potenciar la funcionalidad de las aplicaciones.',
    location: 'Mérida, Yucatán, México',
    experienceTitle: 'Experiencia en desarrollo Full Stack',
    experienceIntro:
      'Desarrollo y mantenimiento de aplicaciones web, trabajando tanto en frontend como en backend.',
    responsibilities: [
      'Desarrollo y mantenimiento de APIs REST.',
      'Implementación de lógica de negocio y servicios backend.',
      'Diseño, creación y optimización de bases de datos SQL Server.',
      'Desarrollo de interfaces con Angular y React.',
      'Autenticación y autorización con JWT.',
      'Integración de procedimientos almacenados y vistas de base de datos.',
      'Carga de archivos e integración de servicios externos.',
      'Comunicación en tiempo real con WebSockets.',
      'Depuración, resolución de problemas y mejoras de rendimiento.',
      'Colaboración en sistemas existentes y desarrollo de nuevas funcionalidades.',
    ],
  },
  skills: {
    title: 'Habilidades técnicas',
    categories: {
      frontend: 'Frontend',
      backend: 'Backend',
      databases: 'Bases de datos',
      tools: 'Herramientas y plataformas',
      additional: 'Conocimientos adicionales',
    },
    items: {
      restApis: 'APIs REST',
      jwt: 'Autenticación JWT',
      relationalDesign: 'Diseño de bases de datos relacionales',
      storedProcedures: 'Procedimientos almacenados',
      dbOptimization: 'Optimización de bases de datos',
      aiIntegration: 'Integración de inteligencia artificial',
      apiIntegration: 'Integración de APIs',
      architecture: 'Arquitectura de software',
      responsive: 'Diseño web responsivo',
      oop: 'Programación orientada a objetos',
    },
  },
  projects: {
    title: 'Proyectos destacados',
    technologies: 'Tecnologías',
    functionalities: 'Funcionalidades',
    code: 'Código',
    demo: 'Demo',
    preview: 'Vista previa',
    visibility: {
      public: 'Público',
      private: 'Privado',
    },
    items: {
      recipes: {
        title: 'Plataforma de gestión de recetas',
        description:
          'Aplicación web para gestionar recetas en un entorno intuitivo. Permite crear, organizar y compartir recetas con ingredientes, pasos de preparación, imágenes e información adicional.',
        features: [
          'Creación y gestión de recetas.',
          'Administración de ingredientes y pasos de preparación.',
          'Carga de imágenes y gestión multimedia.',
          'Calificaciones y comentarios.',
          'Recetas públicas y privadas.',
          'Funciones con IA para descubrir y recomendar recetas.',
        ],
      },
      business: {
        title: 'Sistemas de gestión empresarial',
        description:
          'Desarrollo y mantenimiento de aplicaciones empresariales enfocadas en automatizar procesos operativos, administrar información y mejorar flujos de trabajo internos.',
        features: [
          'APIs REST y servicios backend.',
          'Gestión de transacciones y registros operativos.',
          'Inventario y administración de productos.',
          'Procesos de reservaciones y pagos.',
          'Integración de procedimientos almacenados de SQL Server.',
          'Autenticación, autorización y control de acceso.',
          'Validación y gestión de reglas de negocio.',
        ],
      },
      realtime: {
        title: 'Aplicaciones web en tiempo real',
        description:
          'Funcionalidades que permiten a los usuarios interactuar con la información de forma dinámica y recibir actualizaciones en tiempo real.',
        features: [
          'Comunicación en tiempo real con WebSockets.',
          'Funcionalidades basadas en eventos.',
          'Gestión de eventos en el backend.',
          'Integración del frontend con servicios en tiempo real.',
          'Integración de APIs y sincronización de datos.',
        ],
      },
    },
  },
  services: {
    title: 'Servicios',
    items: {
      frontend: {
        title: 'Desarrollo Frontend',
        description: 'Interfaces modernas, accesibles y responsivas con React y Angular.',
      },
      backend: {
        title: 'Desarrollo Backend',
        description: 'Servicios robustos y mantenibles con Node.js y NestJS.',
      },
      api: {
        title: 'Desarrollo de APIs REST',
        description: 'APIs documentadas, seguras y listas para escalar.',
      },
      database: {
        title: 'Diseño de bases de datos',
        description: 'Modelado relacional, consultas y optimización en SQL Server.',
      },
      fullstack: {
        title: 'Desarrollo Web Full Stack',
        description: 'Aplicaciones completas, del diseño de la interfaz al despliegue.',
      },
      integration: {
        title: 'Integración de APIs de terceros',
        description: 'Conexión con servicios externos, pagos, archivos e IA.',
      },
    },
  },
  contact: {
    title: 'Contacto',
    intro: '¿Tienes un proyecto o una oportunidad? Escríbeme.',
    name: 'Nombre',
    email: 'Correo electrónico',
    message: 'Mensaje',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    success: '¡Gracias! Tu mensaje fue enviado.',
    error: 'No se pudo enviar el mensaje. Inténtalo de nuevo.',
    notConfigured: 'El formulario aún no está configurado.',
    invalidEmail: 'Ingresa un correo válido.',
    required: 'Este campo es obligatorio.',
  },
  footer: {
    rights: 'Todos los derechos reservados.',
  },
}

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> }

export type Translations = Widen<typeof es>

const en: Translations = {
  nav: {
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    services: 'Services',
    contact: 'Contact',
    menu: 'Open menu',
    language: 'Language',
  },
  hero: {
    greeting: "Hi, I'm",
    role: 'Full Stack Developer',
    description:
      'I build functional, intuitive and scalable web applications: from the interface to the API and the database.',
    viewProjects: 'View projects',
    contactMe: 'Contact me',
    downloadCv: 'Download CV',
  },
  about: {
    title: 'About me',
    summary1:
      'Full Stack Developer with 2 years of experience building web applications, developing REST APIs, designing and managing relational databases, and implementing frontend and backend solutions.',
    summary2:
      'I have worked with React, Angular, NestJS, Node.js, TypeScript, JavaScript, SQL Server and Prisma. I enjoy developing functional, intuitive and scalable applications, focusing on clean code, problem-solving and solutions that improve user experience and business processes.',
    summary3:
      'I also have experience integrating external services and exploring artificial intelligence capabilities to enhance application functionality.',
    location: 'Mérida, Yucatán, Mexico',
    experienceTitle: 'Full Stack development experience',
    experienceIntro:
      'Developing and maintaining web applications, working on both frontend and backend functionality.',
    responsibilities: [
      'Development and maintenance of REST APIs.',
      'Implementation of business logic and backend services.',
      'Design, creation and optimization of SQL Server databases.',
      'Frontend interfaces with Angular and React.',
      'Authentication and authorization with JWT.',
      'Integration of stored procedures and database views.',
      'File uploads and external service integration.',
      'Real-time communication with WebSockets.',
      'Troubleshooting, debugging and performance improvements.',
      'Collaboration on existing systems and development of new features.',
    ],
  },
  skills: {
    title: 'Technical skills',
    categories: {
      frontend: 'Frontend',
      backend: 'Backend',
      databases: 'Databases',
      tools: 'Tools & platforms',
      additional: 'Additional knowledge',
    },
    items: {
      restApis: 'REST APIs',
      jwt: 'JWT Authentication',
      relationalDesign: 'Relational database design',
      storedProcedures: 'Stored procedures',
      dbOptimization: 'Database optimization',
      aiIntegration: 'Artificial intelligence integration',
      apiIntegration: 'API integration',
      architecture: 'Software architecture',
      responsive: 'Responsive web design',
      oop: 'Object-oriented programming',
    },
  },
  projects: {
    title: 'Featured projects',
    technologies: 'Technologies',
    functionalities: 'Features',
    code: 'Code',
    demo: 'Demo',
    preview: 'Preview',
    visibility: {
      public: 'Public',
      private: 'Private',
    },
    items: {
      recipes: {
        title: 'Recipe management platform',
        description:
          'A web application to manage recipes in an intuitive, user-friendly environment. Users can create, organize and share recipes with ingredients, preparation steps, images and additional information.',
        features: [
          'Recipe creation and management.',
          'Ingredient and preparation step administration.',
          'Image uploads and multimedia management.',
          'Ratings and comments.',
          'Public and private recipes.',
          'AI-powered features for recipe discovery and recommendations.',
        ],
      },
      business: {
        title: 'Business management systems',
        description:
          'Development and maintenance of business applications focused on automating operational processes, managing information and improving internal workflows.',
        features: [
          'REST APIs and backend services.',
          'Management of business transactions and operational records.',
          'Inventory and product management.',
          'Reservation and payment-related processes.',
          'Integration of SQL Server stored procedures.',
          'Authentication, authorization and access control.',
          'Validation and management of business rules.',
        ],
      },
      realtime: {
        title: 'Real-time web applications',
        description:
          'Features that let users interact with information dynamically and receive real-time updates.',
        features: [
          'Real-time communication with WebSockets.',
          'Event-driven application features.',
          'Backend event management.',
          'Frontend integration with real-time services.',
          'API integration and data synchronization.',
        ],
      },
    },
  },
  services: {
    title: 'Services',
    items: {
      frontend: {
        title: 'Frontend Development',
        description: 'Modern, accessible and responsive interfaces with React and Angular.',
      },
      backend: {
        title: 'Backend Development',
        description: 'Robust, maintainable services with Node.js and NestJS.',
      },
      api: {
        title: 'REST API Development',
        description: 'Documented, secure APIs ready to scale.',
      },
      database: {
        title: 'Database Design',
        description: 'Relational modeling, queries and optimization in SQL Server.',
      },
      fullstack: {
        title: 'Full Stack Web Development',
        description: 'Complete applications, from interface design to deployment.',
      },
      integration: {
        title: 'Third-Party API Integration',
        description: 'Connecting external services, payments, files and AI.',
      },
    },
  },
  contact: {
    title: 'Contact',
    intro: 'Have a project or an opportunity? Write to me.',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    success: 'Thank you! Your message was sent.',
    error: 'The message could not be sent. Please try again.',
    notConfigured: 'The form is not configured yet.',
    invalidEmail: 'Enter a valid email.',
    required: 'This field is required.',
  },
  footer: {
    rights: 'All rights reserved.',
  },
}

export const translations = { es, en }
export type Lang = keyof typeof translations
