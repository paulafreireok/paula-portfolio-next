export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  role: string;
  scope: string[];
  palette: string;
  status: string;
  cover?: string;
  sections: { eyebrow: string; title: string; body: string }[];
};

export const projects: Project[] = [
  {
    slug: "desafiate-desafianos",
    title: "DesafiaTE · DesafiaNOS",
    subtitle: "Employer brand campaign for Pasantías 2026",
    category: "Employer Branding · Campaign System",
    description: "Adaptación regional de una identidad visual creada para Argentina, respetando la marca empleadora de Bolivia, Paraguay y Uruguay.",
    role: "Graphic Designer Senior",
    scope: ["Visual adaptation", "Country-specific identity", "Campaign assets", "Digital & social", "Motion guidelines"],
    palette: "International Klein Blue, rojo, dorado, amarillo y negro según país.",
    status: "Case completo en revisión final.",
    sections: [
      { eyebrow: "Challenge", title: "DesafiaTE\nDesafiaNOS", body: "El desafío fue mantener una campaña paraguas con fuerza visual, sin perder la identidad de marca empleadora de cada país." },
      { eyebrow: "Approach", title: "Country tabs, one system", body: "La solución se ordenó por país para evitar mezclar materiales y permitir una lectura más clara del sistema visual." }
    ]
  },
  {
    slug: "desiderata",
    title: "Desiderata",
    subtitle: "Fashion brand, campaigns & retail experiences",
    category: "Fashion · Art Direction · 360° Campaigns",
    description: "Un universo visual trabajado desde campañas, retail, digital, OOH, packaging, editorial y experiencias de marca.",
    role: "Graphic Designer Senior",
    scope: ["Creative direction", "Campaign design", "Retail experience", "Digital & social", "OOH", "Editorial", "Packaging"],
    palette: "Blancos, negro, celeste Desiderata, rojo, naranja, azules y paletas de campaña.",
    status: "Biblioteca visual en curaduría.",
    sections: [
      { eyebrow: "Overview", title: "A brand told through universes", body: "El caso se organiza por universos visuales: campañas, retail, digital, vía pública, editorial y experiencias." },
      { eyebrow: "Selected universes", title: "Campaigns, retail, digital & OOH", body: "La curaduría prioriza piezas con mayor calidad, mejor ejecución y mejor capacidad de contar el alcance 360° del trabajo." }
    ]
  },
  {
    slug: "ucollective",
    title: "UCollective",
    subtitle: "Art direction & campaign launch",
    category: "Fashion · Art Direction · Launch Campaign",
    description: "Campaña de lanzamiento con estética editorial, piezas digitales, contenido social y presencia en calle.",
    role: "Graphic Designer Senior",
    scope: ["Art direction", "Campaign launch", "Social assets", "Street marketing", "Visual identity"],
    palette: "Neutros, blanco, negro, amarillo ácido y fotografía editorial.",
    status: "Pendiente de armado visual final.",
    sections: [
      { eyebrow: "Concept", title: "The New Era", body: "Una campaña de lanzamiento construida desde una estética limpia, editorial y urbana." },
      { eyebrow: "Visibility", title: "From digital feed to street posters", body: "El sistema se expandió en redes, piezas editoriales y presencia física en vía pública." }
    ]
  },
  {
    slug: "presente",
    title: "Presente",
    subtitle: "Designing a 360° digital gifting experience",
    category: "UX/UI · Product Design",
    description: "Una plataforma digital de regalos pensada para resolver la planificación, elección, compra y entrega de presentes.",
    role: "UX/UI Designer",
    scope: ["Research", "User personas", "User flows", "Wireframes", "UI Kit", "Prototype", "Testing"],
    palette: "Sistema digital limpio, emocional y orientado a servicio.",
    status: "Pendiente de transformación del PDF a case editorial.",
    sections: [
      { eyebrow: "Product strategy", title: "Less stress, more presence", body: "La app no solo vende regalos: diseña una experiencia de tranquilidad para personas que quieren estar presentes." },
      { eyebrow: "UX Process", title: "From research to prototype", body: "El caso se va a contar como un proceso completo de Product Design, no como una entrega académica." }
    ]
  },
  {
    slug: "cultura-bu-andina",
    title: "Cultura BU Andina Identity",
    subtitle: "Internal cultural identity system",
    category: "Comms System · Internal Identity",
    description: "Sistema visual para ordenar y potenciar comunicaciones internas vinculadas a cultura en BU Andina.",
    role: "Graphic Designer Senior",
    scope: ["Identity system", "Templates", "Internal comms", "Decks", "Campaign assets"],
    palette: "Sistema corporativo con acentos culturales.",
    status: "Pendiente de material final.",
    sections: [
      { eyebrow: "System", title: "Culture as a communication platform", body: "Un sistema para dar consistencia a iniciativas internas sin perder cercanía ni claridad." }
    ]
  },
  {
    slug: "sin-filtrar",
    title: "Sin Filtrar",
    subtitle: "Internal podcast brand & content ecosystem",
    category: "Internal Brand · Content Ecosystem",
    description: "Identidad y ecosistema de contenidos para un podcast interno de cultura y liderazgo.",
    role: "Graphic Designer Senior",
    scope: ["Naming", "Brand identity", "Podcast assets", "Launch campaign", "Motion", "Digital comms"],
    palette: "Neón, dark set, contraste y lenguaje audiovisual.",
    status: "Lo dejamos para el final por archivos pendientes.",
    sections: [
      { eyebrow: "Brand", title: "A podcast identity with attitude", body: "El caso va a mostrar cómo una iniciativa interna se convierte en un producto de contenido con identidad propia." }
    ]
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
