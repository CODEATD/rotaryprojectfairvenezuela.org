export interface Translation {
  nav: {
    about: string;
    venue: string;
    hotel: string;
    whatToExpect: string;
    register: string;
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
      hotel: "Official Hotel",
      whatToExpect: "What to Expect",
      register: "Register Now",
      tours: "Pre & Post Tours",
      featuredProject: "Rotary Hospital",
      faq: "FAQ",
      newsletter: "Stay Informed",
    },
    hero: {
      superTitle: "Rotary International Districts 4370 & 4380",
      title: "VENEZUELA 1ST PROJECT FAIR",
      districts: "Districts 4370 and 4380",
      date: "MARCH 4th – 7th, 2027",
      location: "Sunsol Unik Luxury Hotel · Margarita Island, Venezuela",
      tagline: "Where Global Partnerships Begin — Connecting Venezuelan clubs with international Rotarians to co-sponsor Global Grants and high-impact community projects.",
      ctaPrimary: "International Registration",
      ctaSecondary: "Explore Official Hotel",
    },
    metrics: {
      districtsCount: "2 Districts",
      districtsLabel: "4370 & 4380 Co-Hosts",
      launchDate: "Open Now",
      launchLabel: "International Registration",
      fairDates: "March 4–7, 2027",
      fairLabel: "Fair Program (Main Days 5–6)",
      venueType: "Sunsol Unik",
      venueLabel: "Official Venue & Host Hotel",
    },
    venue: {
      badge: "The Host Destination",
      title: "Margarita Island",
      subtitle: "Year-round Caribbean sun and full convention hospitality off Venezuela's northeastern coast.",
      desc1: "Venezuela's premier island destination combines easy air connectivity, safe resort corridors, duty-free shopping, and Caribbean gastronomy.",
      desc2: "",
      highlights: [
        {
          title: "Caribbean Coast",
          desc: "Calm bays and beaches ideal to unwind before and after Fair sessions.",
          icon: "sun",
        },
        {
          title: "Event Logistics",
          desc: "Airport transfers, official host hotel, and coordinated private transport.",
          icon: "shield",
        },
        {
          title: "Dining & Culture",
          desc: "Modern malls, local artisans, and fresh coastal gastronomy.",
          icon: "utensils",
        },
      ],
    },
    whatToExpect: {
      badge: "The Program",
      title: "What to Expect at the Fair",
      subtitle: "Fellowship and action focused on high-impact Global Grant partnerships.",
      cards: [
        {
          title: "Rotarian Fellowship",
          desc: "Connect with clubs across Districts 4370 & 4380 and build lasting friendships.",
          icon: "users",
        },
        {
          title: "Global Grants",
          desc: "Review ready-to-sponsor project folders across Rotary's 7 areas of focus.",
          icon: "award",
        },
        {
          title: "Direct Impact",
          desc: "Meet the local club leaders executing humanitarian work on the ground.",
          icon: "sparkles",
        },
        {
          title: "Seamless Stay",
          desc: "5-star official venue, bilingual support, and coordinated transfers.",
          icon: "hotel",
        },
      ],
    },
    featuredProject: {
      badge: "Host District Initiative",
      title: "Margarita Rotary Medical Center",
      subtitle: "Rotary Club Maneiro • District 4370",
      leadClub: "Rotary Club Maneiro • District 4370",
      desc: "Operated by Rotary Club Maneiro, delivering primary care, pediatrics, specialty clinics, and lab diagnostics to underserved families in Nueva Esparta.",
      stats: [
        { value: "+10,000", label: "Annual Consultations" },
        { value: "15+", label: "Medical Specialties" },
        { value: "100%", label: "Rotary Managed" },
      ],
    },
    tours: {
      badge: "Optional Extensions",
      title: "Pre & Post Fair Travel",
      subtitle: "Guided itineraries organized by licensed operators before and after the Fair.",
      note: "Request Canaima, Los Roques, or Caracas in the Registration Form",
      destinations: [
        {
          id: "canaima",
          name: "Canaima National Park",
          tag: "UNESCO World Heritage",
          desc: "Home to Angel Falls (979m) and ancient tepui formations in southeastern Venezuela.",
          highlights: ["Angel Falls (Salto Ángel)", "Canaima Lagoon Navigation", "Pemón Community Visits"],
          image: "img/item (11).webp",
        },
        {
          id: "los-roques",
          name: "Los Roques Archipelago",
          tag: "National Marine Park",
          desc: "Over 300 protected coral cays with crystal-clear turquoise Caribbean waters.",
          highlights: ["Coral Reef Snorkeling", "Boutique Island Posadas", "Catamaran Excursions"],
          image: "img/item (2).webp",
        },
        {
          id: "caracas",
          name: "Caracas & El Ávila",
          tag: "Capital Gateway",
          desc: "Vibrant mountain capital beneath the 2,765m Waraira Repano ridge.",
          highlights: ["El Ávila Cable Car", "Historic City Center", "Club Fellowship Gatherings"],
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
          answer: "The Fair program runs from March 4th to 7th, 2027 (3 nights, with main Fair Exhibition and Island Tour on March 5–6) at the Sunsol Unik Luxury Hotel in Pampatar, Margarita Island, Venezuela.",
        },
        {
          question: "How do international delegates register and what is included?",
          answer: "International visitor registration is now open! Packages start at USD 712 (Triple), USD 770 (Double), and USD 1,009 (Single) per person — including airport transfers, 3 nights with breakfast at Sunsol Unik Luxury Hotel, 2 dinners, 2 lunches, Project Fair Exhibition access, and a Full-Day Margarita Island tour.",
        },
        {
          question: "What travel, hotel, and safety provisions are in place?",
          answer: "All official accommodations and Fair sessions are hosted at the 5-star Sunsol Unik Luxury Hotel next to Parque Costazul in Pampatar, with coordinated Airport–Hotel–Airport transfers and optional international/domestic flight assistance.",
        },
        {
          question: "How can international clubs co-sponsor Global Grants?",
          answer: "Registered clubs receive project portfolios ahead of the Fair, meet Venezuelan project leaders face-to-face at the Sunsol Unik Convention Hall exhibition booths, and formalize partner agreements for submission to The Rotary Foundation.",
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
      subtitle: "Not ready to register yet? Subscribe to receive project portfolio updates, travel tips, and official announcements for Margarita 2027.",
      countdownNote: "International Registration is now open — Official Venue: Sunsol Unik Luxury Hotel.",
      placeholder: "Enter your email address...",
      button: "Subscribe to Updates",
      submitting: "Subscribing...",
      success: "Thank you for subscribing. You will receive official updates and project highlights from the organizing committee.",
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
      hotel: "Hotel Sede",
      whatToExpect: "Qué Esperar",
      register: "Inscríbete",
      tours: "Tours Pre y Post",
      featuredProject: "Centro Médico",
      faq: "Preguntas Frecuentes",
      newsletter: "Mantente Informado",
    },
    hero: {
      superTitle: "Rotary International Distritos 4370 & 4380",
      title: "1RA FERIA DE PROYECTOS DE VENEZUELA",
      districts: "Distritos 4370 y 4380",
      date: "4 AL 7 DE MARZO DE 2027",
      location: "Sunsol Unik Luxury Hotel · Isla de Margarita, Venezuela",
      tagline: "Donde Comienzan las Alianzas Globales — Encuentro de clubes y líderes rotarios para impulsar Subvenciones Globales y proyectos de alto impacto social en nuestras comunidades.",
      ctaPrimary: "Inscripción Internacional",
      ctaSecondary: "Ver Hotel Sede",
    },
    metrics: {
      districtsCount: "2 Distritos",
      districtsLabel: "4370 y 4380 Coanfitriones",
      launchDate: "Abiertas",
      launchLabel: "Inscripciones Internacionales",
      fairDates: "4 al 7 Mar 2027",
      fairLabel: "Programa Oficial (Feria 5 y 6)",
      venueType: "Sunsol Unik",
      venueLabel: "Hotel Sede Oficial en Pampatar",
    },
    venue: {
      badge: "El Destino Anfitrión",
      title: "Isla de Margarita",
      subtitle: "Sol caribeño todo el año e infraestructura consolidada para eventos internacionales.",
      desc1: "El principal destino insular de Venezuela combina conectividad aérea, zonas hoteleras seguras, comercio libre de impuestos y gastronomía del Caribe.",
      desc2: "",
      highlights: [
        {
          title: "Costas del Caribe",
          desc: "Playas y bahías tranquilas para descansar antes y después de cada jornada.",
          icon: "sun",
        },
        {
          title: "Logística Integral",
          desc: "Traslados desde el aeropuerto, hotel sede oficial y transporte coordinado.",
          icon: "shield",
        },
        {
          title: "Gastronomía y Compras",
          desc: "Centros comerciales modernos, artesanía local y cocina insular.",
          icon: "utensils",
        },
      ],
    },
    whatToExpect: {
      badge: "El Programa",
      title: "Qué Esperar de la Feria",
      subtitle: "Compañerismo y alianzas de servicio para concretar Subvenciones Globales.",
      cards: [
        {
          title: "Compañerismo Rotario",
          desc: "Conecta con clubes de los Distritos 4370 y 4380 y fortalece lazos globales.",
          icon: "users",
        },
        {
          title: "Subvenciones Globales",
          desc: "Evalúa proyectos formulados en las 7 áreas de interés de Rotary.",
          icon: "award",
        },
        {
          title: "Impacto Real",
          desc: "Conoce de primera mano a los clubes que ejecutan las obras en comunidad.",
          icon: "sparkles",
        },
        {
          title: "Estadía Coordinada",
          desc: "Hotel sede 5 estrellas, apoyo bilingüe y traslados oficiales incluidos.",
          icon: "hotel",
        },
      ],
    },
    featuredProject: {
      badge: "Proyecto Destacado",
      title: "Centro Médico Rotario Margarita",
      subtitle: "Rotary Club Maneiro • Distrito 4370",
      leadClub: "Rotary Club Maneiro • Distrito 4370",
      desc: "Administrado por el Rotary Club Maneiro, ofrece consultas generales, pediatría, especialidades y laboratorio clínico a familias de Nueva Esparta.",
      stats: [
        { value: "+10.000", label: "Consultas Anuales" },
        { value: "15+", label: "Especialidades" },
        { value: "100%", label: "Gestión Rotaria" },
      ],
    },
    tours: {
      badge: "Extensiones Opcionales",
      title: "Tours Pre y Post Feria",
      subtitle: "Excursiones guiadas con operadores certificados antes y después del evento.",
      note: "Selecciona Canaima, Los Roques o Caracas en el Formulario de Registro",
      destinations: [
        {
          id: "canaima",
          name: "Parque Nacional Canaima",
          tag: "Patrimonio UNESCO",
          desc: "Hogar del Salto Ángel (979 m) y tepuyes milenarios al sureste de Venezuela.",
          highlights: ["Salto Ángel (Auyán-tepui)", "Laguna de Canaima", "Comunidades Pemón"],
          image: "img/item (11).webp",
        },
        {
          id: "los-roques",
          name: "Archipiélago Los Roques",
          tag: "Parque Nacional Marino",
          desc: "Más de 300 cayos de arena blanca y arrecifes vírgenes en el Caribe.",
          highlights: ["Arrecifes y Esnórquel", "Posadas frente al Mar", "Excursiones en Catamarán"],
          image: "img/item (2).webp",
        },
        {
          id: "caracas",
          name: "Caracas y El Ávila",
          tag: "Capital y Conexión",
          desc: "Capital rodeada por el Waraira Repano, principal nodo aéreo del país.",
          highlights: ["Teleférico al Ávila", "Centro Histórico", "Encuentros Interclubes"],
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
          answer: "El programa oficial se celebrará del 4 al 7 de marzo de 2027 (3 noches de alojamiento, con exhibición y paseo turístico los días 5 y 6) en el Sunsol Unik Luxury Hotel, Pampatar, Isla de Margarita, Venezuela.",
        },
        {
          question: "¿Cómo se registran los visitantes internacionales y qué incluye el paquete?",
          answer: "Las inscripciones internacionales ya están abiertas. Las tarifas por persona son USD 1.009 (Sencilla), USD 770 (Doble) y USD 712 (Triple), e incluyen traslados aeropuerto–hotel–aeropuerto, 3 noches con desayuno en Sunsol Unik Luxury Hotel, 2 cenas, 2 almuerzos, Exhibición de Proyectos y Paseo Turístico Full Day.",
        },
        {
          question: "¿Cómo se coordinará el hospedaje, transporte y la seguridad?",
          answer: "La sede oficial es el Sunsol Unik Luxury Hotel 5 estrellas, ubicado junto al C.C. Parque Costazul en Pampatar. Incluye traslados coordinados desde el aeropuerto y asistencia opcional con vuelos internacionales y nacionales.",
        },
        {
          question: "¿Cómo puede un club internacional participar o financiar un proyecto?",
          answer: "Los clubes registrados recibirán la información de los proyectos evaluados, podrán reunirse presencialmente con sus coordinadores en el Gran Salón del Sunsol Unik y formalizar acuerdos de copatrocinio ante La Fundación Rotaria.",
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
      subtitle: "¿Aún planificando tu viaje? Suscribe tu correo para recibir novedades del catálogo de proyectos, vuelos y comunicados oficiales de Margarita 2027.",
      countdownNote: "Inscripciones Internacionales abiertas · Sede Oficial: Sunsol Unik Luxury Hotel.",
      placeholder: "Ingresa tu correo electrónico...",
      button: "Suscribirme a Novedades",
      submitting: "Suscribiendo...",
      success: "Gracias por suscribirte. Recibirás comunicados oficiales y novedades del comité organizador.",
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
