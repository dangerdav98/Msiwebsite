// Client work shown in "Our Work" on the home page.
//  show:  false hides a client without deleting it.
//  image: put a screenshot in /public/work/ and set e.g. "/work/marcuseli.jpg".
//  quote: ONLY real quotes a client gave you. Leave "" to hide.
export type Work = {
  name: string;
  url: string;
  show: boolean;
  image: string;
  tags: { en: string[]; es: string[] };
  blurb: { en: string; es: string };
  quote: { en: string; es: string; by: string };
};

export const work: Work[] = [
  {
    name: "Marcuseli Countertops",
    url: "https://marcuselitops.com/",
    show: true,
    image: "",
    tags: { en: ["Website build", "Google / SEO"], es: ["Sitio web", "Google / SEO"] },
    blurb: {
      en: "A refined, high-end site for a custom fabricator: book-matched slabs, white-glove install, gallery, and a clear consultation path.",
      es: "Un sitio elegante para un fabricante de alta gama: losas book-match, instalación de primera, galería y una ruta clara para agendar consulta.",
    },
    quote: { en: "", es: "", by: "" },
  },
  {
    name: "Oasis Granite",
    url: "https://oasisgranitellc.com/",
    show: true,
    image: "",
    tags: { en: ["Website build", "Visualizer", "Estimate form"], es: ["Sitio web", "Visualizador", "Formulario de cotización"] },
    blurb: {
      en: "Built to win estimate requests: digital-templating story, project gallery, interactive visualizers, and a plans-submission flow.",
      es: "Hecho para generar cotizaciones: plantillas digitales, galería de proyectos, visualizadores interactivos y envío de planos.",
    },
    quote: { en: "", es: "", by: "" },
  },
  {
    // Confirm this client is OK with being shown; otherwise set show: false.
    name: "Shining Granite",
    url: "https://shininggranite.com/",
    show: true,
    image: "",
    tags: { en: ["Website build", "Bilingual contact"], es: ["Sitio web", "Contacto bilingüe"] },
    blurb: {
      en: "Luxury countertops and flooring in Salt Lake City, with separate English and Spanish phone lines so every customer is welcome.",
      es: "Encimeras y pisos de lujo en Salt Lake City, con líneas de teléfono separadas en inglés y español para atender a todos.",
    },
    quote: { en: "", es: "", by: "" },
  },
];
