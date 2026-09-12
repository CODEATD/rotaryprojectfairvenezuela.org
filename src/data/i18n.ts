export interface Translation {
  nav: {
    about: string;
    venue: string;
    whatToExpect: string;
    tours: string;
    featuredProject: string;
    faq: string;
    newsletter: string;
  };
  hero: {
    superTitle: string;
    title: string;
    districts: string;
    date: string;
    location: string;
    tagline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  metrics: {
    districtsCount: string;
    districtsLabel: string;
    launchDate: string;
    launchLabel: string;
    fairDates: string;
    fairLabel: string;
    venueType: string;
    venueLabel: string;
  };
  venue: {
    badge: string;
    title: string;
    subtitle: string;
    desc1: string;
    desc2: string;
    highlights: Array<{
      title: string;
      desc: string;
      icon: string;
    }>;
  };
  whatToExpect: {
    badge: string;
    title: string;
    subtitle: string;
    cards: Array<{
      title: string;
      desc: string;
      icon: string;
    }>;
  };
  featuredProject: {
    badge: string;
    title: string;
    subtitle: string;
    leadClub: string;
    desc: string;
    stats: Array<{
      value: string;
      label: string;
    }>;
  };
  tours: {
    badge: string;
    title: string;
    subtitle: string;
    note: string;
    destinations: Array<{
      id: string;
      name: string;
      tag: string;
      desc: string;
      highlights: string[];
      image: string;
    }>;
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  newsletter: {
    badge: string;
    title: string;
    subtitle: string;
    countdownNote: string;
    placeholder: string;
    button: string;
    submitting: string;
    success: string;
    error: string;
    privacy: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    districtsTitle: string;
    district4370: string;
    district4380: string;
    copyright: string;
  };
}

export const translations: Record<'en' | 'es', Translation> = {
  en: {
    nav: {
      about: "About the Fair",
      venue: "Margarita Island",
      whatToExpect: "What to Expect",
      tours: "Pre & Post Tours",
      featuredProject: "Rotary Hospital",
      faq: "FAQ",
      newsletter: "Stay Informed",
    },
    hero: {
      superTitle: "Rotary International Districts 4370 & 4380",
      title: "VENEZUELA 1ST PROJECT FAIR",
      districts: "Districts 4370 and 4380",
      date: "MARCH 5th and 6th, 2027",
      location: "Margarita Island, Venezuela",
      tagline: "Where Global Partnerships Begin — Connecting Venezuelan clubs with international Rotarians to co-sponsor Global Grants and high-impact community projects.",
      ctaPrimary: "Join Newsletter List",
      ctaSecondary: "Discover the Venue",
    },
    metrics: {
      districtsCount: "2 Districts",
      districtsLabel: "4370 & 4380 Co-Hosts",
      launchDate: "Nov 15, 2026",
      launchLabel: "Registration & Projects Open",
      fairDates: "March 5-6, 2027",
      fairLabel: "Fair Days in Margarita",
      venueType: "World-Class",
      venueLabel: "Safe & Premium Resort Setting",
    },
    venue: {
      badge: "The Host Destination",
      title: "Margarita Island",
      subtitle: "Located off Venezuela's northeastern Caribbean coast, with year-round sunshine and complete hospitality infrastructure.",
      desc1: "Margarita Island is Venezuela's premier island destination. Positioned in the southern Caribbean, it offers convenient air connectivity, established resort corridors, and a welcoming tradition of hosting international conventions.",
      desc2: "Attendees will enjoy world-class beaches, quality accommodations in secure hotel zones, duty-free shopping, and a diverse culinary scene ranging from fresh coastal seafood to international dining.",
      highlights: [
        {
          title: "Caribbean Coastline",
          desc: "Extensive sandy beaches, coastal sailing, and calm water bays suitable for relaxation before and after working sessions.",
          icon: "sun",
        },
        {
          title: "Dedicated Event Logistics",
          desc: "Coordinated airport transfers, vetted hotel blocks, and private shuttle services between official accommodations and the venue.",
          icon: "shield",
        },
        {
          title: "Commerce & Gastronomy",
          desc: "Modern shopping districts, local artisan centers, and restaurants serving both traditional Venezuelan cuisine and international menus.",
          icon: "utensils",
        },
      ],
    },
    whatToExpect: {
      badge: "The Program",
      title: "What to Expect at the Fair",
      subtitle: "A practical, fellowship-driven forum built to facilitate Global Grant partnerships and direct community engagement.",
      cards: [
        {
          title: "Genuine Rotarian Fellowship",
          desc: "Connect directly with Venezuelan Rotarians, exchange club flags, and build long-term international friendships across both districts.",
          icon: "users",
        },
        {
          title: "Global Grants & District Projects",
          desc: "Evaluate ready-to-sponsor project folders across Rotary's seven areas of focus: healthcare, water, basic education, economic growth, and environment.",
          icon: "award",
        },
        {
          title: "Firsthand Community Impact",
          desc: "Meet the club leaders and project managers who execute humanitarian work on the ground and learn about actual community needs.",
          icon: "sparkles",
        },
        {
          title: "Structured, Safe Accommodations",
          desc: "Delegation support with bilingual liaisons, verified safety protocols, and curated group activities in selected safe zones.",
          icon: "hotel",
        },
      ],
    },
    featuredProject: {
      badge: "Host District Initiative",
      title: "Margarita Rotary Medical Center",
      subtitle: "Operated by Rotary Club Maneiro • District 4370",
      leadClub: "Rotary Club Maneiro • District 4370",
      desc: "An ongoing healthcare facility established and managed by Rotary Club Maneiro. The center provides primary healthcare, pediatric consultations, specialty clinics, and laboratory diagnostic services to families across Nueva Esparta who lack accessible medical care.",
      stats: [
        { value: "+10,000", label: "Consultations Provided Yearly" },
        { value: "15+", label: "Medical Specialties Available" },
        { value: "100%", label: "Direct Rotary Management" },
      ],
    },
    tours: {
      badge: "Optional Delegations",
      title: "Pre & Post Fair Travel",
      subtitle: "Optional guided itineraries organized by licensed tour operators before and after the official Fair program.",
      note: "Full itineraries, group flight arrangements, and booking information will be released on November 15, 2026.",
      destinations: [
        {
          id: "canaima",
          name: "Canaima National Park",
          tag: "UNESCO World Heritage Site",
          desc: "Home to Angel Falls (Salto Ángel), falling 979 meters from the plateau of Auyán-tepui into pristine river valleys in southeastern Venezuela.",
          highlights: ["Angel Falls (Salto Ángel)", "Ancient Tepui Formations", "Canaima Lagoon & River Navigation", "Pemón Community Visits"],
          image: "img/item (11).webp",
        },
        {
          id: "los-roques",
          name: "Los Roques Archipelago",
          tag: "National Marine Park",
          desc: "An offshore coral reef archipelago comprising over 300 islands and cays known for transparent Caribbean waters and marine conservation.",
          highlights: ["Protected Coral Reef Ecosystems", "Snorkeling & Scuba Diving", "Traditional Island Posadas", "Sailboat & Catamaran Excursions"],
          image: "img/item (2).webp",
        },
        {
          id: "caracas",
          name: "Caracas & El Ávila",
          tag: "Capital & District Hub",
          desc: "Venezuela's capital city, situated in a mountain valley beneath the 2,765-meter crest of Waraira Repano National Park.",
          highlights: ["Waraira Repano Cable Car (Teleférico)", "Historic Civic Center", "Club Fellowship Gatherings", "International Flight Gateway"],
          image: "img/item (9).webp",
        },
      ],
    },
    faq: {
      badge: "Delegation Information",
      title: "Frequently Asked Questions",
      subtitle: "Practical details for international clubs and district leaders preparing their visit to Margarita in March 2027.",
      items: [
        {
          question: "What is the 1st Venezuela Project Fair?",
          answer: "It is an international Rotary cooperation fair organized jointly by Districts 4370 and 4380 to present community service projects and Global Grant proposals to international partner clubs seeking to contribute funds and fellowship.",
        },
        {
          question: "When and where is the event being held?",
          answer: "The Fair takes place on March 5th and 6th, 2027, on Margarita Island, Nueva Esparta state, Venezuela.",
        },
        {
          question: "When will registration and project folders be published?",
          answer: "Official delegate registration, hotel packages, and the complete catalog of projects ready for co-sponsorship will open on November 15, 2026.",
        },
        {
          question: "What travel and safety provisions are in place?",
          answer: "The host committee is organizing dedicated airport pickup, designated official hotels in secure tourist corridors, and coordinated transportation for all official events.",
        },
        {
          question: "How can international clubs co-sponsor Global Grants?",
          answer: "Participating clubs can review project proposals in advance starting November 15, 2026, meet the project leaders in person at the Fair booths, and sign partner agreements for submission to The Rotary Foundation.",
        },
        {
          question: "How do pre and post-fair tours work?",
          answer: "Special Rotarian travel extensions to Canaima, Los Roques, and Caracas will be available with verified local operators immediately before and after the Fair dates.",
        },
      ],
    },
    newsletter: {
      badge: "Stay Updated",
      title: "Join the Fair Information List",
      subtitle: "Sign up to receive timely updates on registration packages, hotel bookings, and the release of the project portfolio on November 15, 2026.",
      countdownNote: "Official registration package and project catalog launch: November 15, 2026.",
      placeholder: "Enter your email address...",
      button: "Subscribe to Updates",
      submitting: "Subscribing...",
      success: "Thank you for subscribing. We will send you full registration and project details on November 15, 2026.",
      error: "Please enter a valid email address.",
      privacy: "Your email is stored strictly for official 1st Venezuela Project Fair communications. No spam.",
    },
    footer: {
      tagline: "Rotary is a global network of 1.4 million neighbors, friends, leaders, and problem-solvers who see a world where people unite and take action to create lasting change.",
      quickLinks: "Quick Links",
      districtsTitle: "Co-Hosting Districts",
      district4370: "Rotary District 4370 (Central & Eastern Venezuela)",
      district4380: "Rotary District 4380 (Western Venezuela)",
      copyright: "© 2026-2027 1st Venezuela Project Fair. All rights reserved. Rotary International Districts 4370 & 4380.",
    },
  },
  es: {
    nav: {
      about: "Acerca de la Feria",
      venue: "Isla de Margarita",
      whatToExpect: "Qué Esperar",
      tours: "Tours Pre y Post",
      featuredProject: "Centro Médico",
      faq: "Preguntas Frecuentes",
      newsletter: "Mantente Informado",
    },
    hero: {
      superTitle: "Rotary International Distritos 4370 & 4380",
      title: "1RA FERIA DE PROYECTOS DE VENEZUELA",
      districts: "Distritos 4370 y 4380",
      date: "5 Y 6 DE MARZO DE 2027",
      location: "Isla de Margarita, Venezuela",
      tagline: "Donde Comienzan las Alianzas Globales — Encuentro de clubes y líderes rotarios para impulsar Subvenciones Globales y proyectos de alto impacto social en nuestras comunidades.",
      ctaPrimary: "Unirse al Newsletter",
      ctaSecondary: "Descubrir la Sede",
    },
    metrics: {
      districtsCount: "2 Distritos",
      districtsLabel: "4370 y 4380 Coanfitriones",
      launchDate: "15 Nov 2026",
      launchLabel: "Apertura de Registros y Catálogo",
      fairDates: "5 y 6 Mar 2027",
      fairLabel: "Días de Feria en Margarita",
      venueType: "Primer Nivel",
      venueLabel: "Sede Hotelera y Logística Integral",
    },
    venue: {
      badge: "La Sede Anfitriona",
      title: "Isla de Margarita",
      subtitle: "Ubicada en el Mar Caribe oriental venezolano, con clima cálido todo el año e infraestructura para eventos internacionales.",
      desc1: "La Isla de Margarita es el principal destino insular de Venezuela. Cuenta con conectividad aérea nacional e internacional, amplia capacidad hotelera y una tradición consolidada en la recepción de convenciones y delegaciones.",
      desc2: "Los asistentes contarán con playas accesibles, hospedajes seleccionados en zonas hoteleras seguras, comercio libre de impuestos y una sólida oferta gastronómica que combina cocina regional e internacional.",
      highlights: [
        {
          title: "Costas del Caribe",
          desc: "Bahías y playas de aguas tranquilas que ofrecen un entorno propicio para el descanso y la integración de las delegaciones.",
          icon: "sun",
        },
        {
          title: "Logística y Traslados",
          desc: "Recepción en aeropuerto, hoteles sede coordinados y transporte privado para los traslados del evento oficial.",
          icon: "shield",
        },
        {
          title: "Comercio y Gastronomía",
          desc: "Centros comerciales, artesanía insular y restaurantes de autor en un ambiente seguro y hospitalario.",
          icon: "utensils",
        },
      ],
    },
    whatToExpect: {
      badge: "El Programa",
      title: "Qué Esperar de la Feria",
      subtitle: "Un espacio de trabajo y compañerismo enfocado en concretar alianzas de servicio y financiamiento compartido.",
      cards: [
        {
          title: "Compañerismo Rotario Genuino",
          desc: "Intercambio directo con rotarios de los Distritos 4370 y 4380, intercambio de banderines y fortalecimiento de lazos internacionales.",
          icon: "users",
        },
        {
          title: "Subvenciones Globales y Fondos",
          desc: "Evaluación de carpetas de proyectos formulados bajo los lineamientos de La Fundación Rotaria en sus 7 áreas de interés.",
          icon: "award",
        },
        {
          title: "Contacto Directo en Terreno",
          desc: "Conocimiento detallado de las comunidades beneficiarias a través de los clubes que ejecutan y supervisan las obras.",
          icon: "sparkles",
        },
        {
          title: "Alojamiento y Acompañamiento",
          desc: "Atención personalizada para delegaciones del exterior con apoyo en traslados, hotelería y logística general.",
          icon: "hotel",
        },
      ],
    },
    featuredProject: {
      badge: "Proyecto Destacado",
      title: "Centro Médico Rotario Margarita",
      subtitle: "Operado por el Rotary Club Maneiro • Distrito 4370",
      leadClub: "Rotary Club Maneiro • Distrito 4370",
      desc: "Instalación de salud comunitaria fundada y administrada por el Rotary Club Maneiro. Brinda consultas médicas generales y especializadas, atención pediátrica y servicios de laboratorio clínico a comunidades de escasos recursos en el estado Nueva Esparta.",
      stats: [
        { value: "+10.000", label: "Consultas Médicas al Año" },
        { value: "15+", label: "Especialidades Disponibles" },
        { value: "100%", label: "Gestión Directa de Rotary" },
      ],
    },
    tours: {
      badge: "Actividades Complementarias",
      title: "Tours Pre y Post Feria",
      subtitle: "Excursiones guiadas organizadas por operadores certificados antes y después de los días centrales de la Feria.",
      note: "Los itinerarios detallados, vuelos chárter y tarifas de grupo se publicarán el 15 de noviembre de 2026.",
      destinations: [
        {
          id: "canaima",
          name: "Parque Nacional Canaima",
          tag: "Patrimonio de la Humanidad (UNESCO)",
          desc: "Hogar del Salto Ángel (979 metros de caída ininterrumpida) y de las formaciones de tepuyes sobre la cuenca del río Carrao.",
          highlights: ["Salto Ángel (Auyán-tepui)", "Paseos en curiara por la laguna", "Comunidades indígenas Pemón", "Paisajes milenarios"],
          image: "img/item (11).webp",
        },
        {
          id: "los-roques",
          name: "Archipiélago Los Roques",
          tag: "Parque Nacional Marino",
          desc: "Arrecife coralino protegido a 160 km al norte de la costa central, con más de 300 cayos y playas de arena blanca.",
          highlights: ["Arrecifes vírgenes y esnórquel", "Cayos de arena blanca coralina", "Posadas tradicionales frente al mar", "Navegación en veleros y lanchas"],
          image: "img/item (2).webp",
        },
        {
          id: "caracas",
          name: "Caracas y El Ávila",
          tag: "Capital y Punto de Conexión",
          desc: "Capital del país, ubicada al pie del Parque Nacional Waraira Repano, principal nodo aéreo y punto de reunión rotario.",
          highlights: ["Teleférico al Cerro El Ávila", "Centro histórico y cultural", "Reuniones interclubes", "Conexión con vuelos internacionales"],
          image: "img/item (9).webp",
        },
      ],
    },
    faq: {
      badge: "Información Práctica",
      title: "Preguntas Frecuentes",
      subtitle: "Aspectos clave para clubes y delegaciones internacionales que planifican su asistencia a Margarita 2027.",
      items: [
        {
          question: "¿Qué es la 1ra Feria de Proyectos de Venezuela?",
          answer: "Es un encuentro internacional de cooperación rotaria organizado por los Distritos 4370 y 4380 para conectar proyectos comunitarios venezolanos con clubes del exterior que deseen participar como patrocinadores en Subvenciones Globales.",
        },
        {
          question: "¿Cuándo y dónde se llevará a cabo?",
          answer: "Se realizará los días 5 y 6 de marzo de 2027 en la Isla de Margarita, estado Nueva Esparta, Venezuela.",
        },
        {
          question: "¿Cuándo abren las inscripciones y el catálogo de proyectos?",
          answer: "El paquete completo con registro de delegados, opciones de hospedaje y catálogo de proyectos evaluados se abrirá el 15 de noviembre de 2026.",
        },
        {
          question: "¿Cómo se coordinará el transporte y la seguridad?",
          answer: "El comité anfitrión dispondrá de traslados coordinados desde el aeropuerto, hoteles oficiales en zonas comerciales seguras y transporte privado a los eventos.",
        },
        {
          question: "¿Cómo puede un club internacional participar o financiar un proyecto?",
          answer: "Los clubes interesados podrán revisar las propuestas técnicas a partir del 15 de noviembre de 2026, dialogar con los coordinadores durante la feria y formalizar acuerdos de copatrocinio para someter a La Fundación Rotaria.",
        },
        {
          question: "¿Cómo se reservan los tours a Canaima, Los Roques o Caracas?",
          answer: "Se dispondrá de salidas exclusivas para rotarios coordinadas con operadores turísticos certificados antes y después del evento oficial.",
        },
      ],
    },
    newsletter: {
      badge: "Lista de Notificaciones",
      title: "Mantente Informado",
      subtitle: "Inscribe tu correo electrónico para recibir oportunamente las convocatorias de inscripción, hoteles y la publicación del catálogo de proyectos.",
      countdownNote: "Publicación oficial de registro y catálogo: 15 de noviembre de 2026.",
      placeholder: "Ingresa tu correo electrónico...",
      button: "Suscribirme a Novedades",
      submitting: "Suscribiendo...",
      success: "Gracias por suscribirte. Te enviaremos los detalles completos de inscripción y proyectos el 15 de noviembre de 2026.",
      error: "Por favor introduce una dirección de correo válida.",
      privacy: "Tu correo se utilizará únicamente para comunicaciones oficiales de la 1ra Feria de Proyectos. No compartimos tus datos.",
    },
    footer: {
      tagline: "Rotary es una red mundial de 1,4 millones de vecinos, amigos, líderes y personas dedicadas a solucionar problemas, quienes ven un planeta en que las personas se unen y toman acción para generar un cambio perdurable.",
      quickLinks: "Enlaces Rápidos",
      districtsTitle: "Distritos Anfitriones",
      district4370: "Rotary Distrito 4370 (Centro y Oriente de Venezuela)",
      district4380: "Rotary Distrito 4380 (Occidente de Venezuela)",
      copyright: "© 2026-2027 1ra Feria de Proyectos de Venezuela. Todos los derechos reservados. Rotary International Distritos 4370 & 4380.",
    },
  },
};
