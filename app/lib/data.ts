
export const IMG_BLUR =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc4JyBoZWlnaHQ9JzYnPjxyZWN0IHdpZHRoPScxMDAlJyBoZWlnaHQ9JzEwMCUnIGZpbGw9JyMxNjEzMTEnLz48L3N2Zz4=";

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMAGES = {
  hero: unsplash("photo-1603064752734-4c48eff53d05", 2000),
  og: unsplash("photo-1603064752734-4c48eff53d05", 1200),
  historia: unsplash("photo-1596662951482-0c4ba74a6df6", 1400),
  menuFeatured: unsplash("photo-1610440042657-612c34d95e9f", 1200),
  doble: unsplash("photo-1572802419224-296b0aeee0d9", 1000),
  smash: unsplash("photo-1598182198871-d3f4ab4fd181", 1000),
  clasica: unsplash("photo-1520072959219-c595dc870360", 1000),
  bacon: unsplash("photo-1551615593-ef5fe247e8f7", 1000),
  cheddar: unsplash("photo-1603064752734-4c48eff53d05", 1000),
  blue: unsplash("photo-1610440042657-612c34d95e9f", 1000),
} as const;

export const RESTAURANT = {
  name: "Bruta",
  tagline: "Hamburguesería",
  neighborhood: "Barrio Las Brasas",
  established: "2019",
  description:
    "Hamburguesas a la parrilla, papas de verdad y cerveza bien fría en Barrio Las Brasas.",
} as const;

export const CONTACT = {
  address: "Av. del Humo 2480, Barrio Las Brasas, Buenos Aires",
  phone: "+54 11 5550-2240",
  email: "hola@brutaburger.com.ar",
  whatsapp: "https://wa.me/5491155502240",
  instagram: "https://instagram.com/bruta.burger",
  maps: "https://maps.google.com/?q=Av+del+Humo+2480+Barrio+Las+Brasas",
} as const;

export const MENU_ITEMS = [
  {
    id: "bruta",
    tag: "La de la casa",
    name: "La Bruta",
    description: "Doble medallón de 160 g, cheddar fundido, panceta y salsa Bruta en pan de papa.",
    price: "$12.900",
    featured: true,
    image: IMAGES.doble,
  },
  {
    id: "smash",
    tag: "Smash",
    name: "Smash Clásica",
    description: "Dos medallones finos prensados, doble cheddar, cebolla y pickles. Pura.",
    price: "$9.800",
    featured: false,
    image: IMAGES.smash,
  },
  {
    id: "bacon",
    tag: "Con panceta",
    name: "Bacon BBQ",
    description: "180 g, panceta ahumada, cebolla crispy, cheddar y salsa barbacoa.",
    price: "$11.400",
    featured: true,
    image: IMAGES.bacon,
  },
  {
    id: "cheddar",
    tag: "Doble",
    name: "Doble Cheddar",
    description: "Dos medallones de 160 g y triple cheddar fundido. Sin vueltas.",
    price: "$13.200",
    featured: false,
    image: IMAGES.cheddar,
  },
  {
    id: "blue",
    tag: "Queso azul",
    name: "Blue Bruta",
    description: "180 g, queso azul, cebolla caramelizada y rúcula. Intensa.",
    price: "$12.100",
    featured: false,
    image: IMAGES.blue,
  },
  {
    id: "picante",
    tag: "Picante",
    name: "La Picante",
    description: "Doble medallón, cheddar, jalapeños, cebolla morada y chipotle ahumado.",
    price: "$12.400",
    featured: false,
    image: IMAGES.clasica,
  },
] as const;

export const HORARIOS = [
  { dia: "Lunes — Jueves", horario: "19:00 – 00:00",                     open: true },
  { dia: "Viernes",        horario: "19:00 – 01:30",                     open: true },
  { dia: "Sábado",         horario: "12:00 – 15:30  ·  19:00 – 01:30",   open: true },
  { dia: "Domingo",        horario: "12:00 – 16:00  ·  19:00 – 00:00",   open: true },
] as const;

export const FEATURES = [
  "Medallones de bife picado fresco, a la parrilla",
  "Pan de papa horneado todos los días",
  "Cerveza artesanal tirada, bien fría",
  "Opciones veggie y sin TACC",
] as const;


export interface Dish {
  name: string;
  description: string;
  price: string;
  coccion?: string;
  featured?: boolean;
  image?: string;
}

export interface MenuSubcategory {
  id: string;
  label: string;
  items: Dish[];
}

export interface MenuCategory {
  id: string;
  label: string;
  blurb?: string;
  items?: Dish[];
  subcategories?: MenuSubcategory[];
}

export const FULL_MENU: MenuCategory[] = [
  {
    id: "entradas",
    label: "Para Picar",
    blurb: "Para arrancar la mesa y compartir.",
    items: [
      {
        name: "Papas Bruta",
        description: "Papas rústicas con cheddar fundido, panceta crocante y verdeo.",
        price: "$7.200",
        featured: true,
      },
      {
        name: "Aros de cebolla",
        description: "Rebozados crocantes, fritos al momento, con salsa barbacoa de la casa.",
        price: "$5.400",
      },
      {
        name: "Dedos de muzzarella",
        description: "Bastones de muzza empanados, dorados y elásticos, con salsa de tomate especiado.",
        price: "$5.900",
      },
      {
        name: "Nuggets caseros",
        description: "De pollo entero rebozado a mano. Seis unidades con alioli de la casa.",
        price: "$6.400",
      },
      {
        name: "Bastones de batata",
        description: "Crocantes por fuera, dulces por dentro, con mayonesa de chipotle.",
        price: "$5.100",
      },
      {
        name: "Tabla Bruta",
        description: "Papas, aros, nuggets y dedos de muzza para cuatro. La previa perfecta.",
        price: "$13.800",
      },
    ],
  },
  {
    id: "hamburguesas",
    label: "Hamburguesas",
    blurb: "Bife picado fresco a la parrilla y pan de papa horneado en casa. El corazón de Bruta.",
    items: [
      {
        name: "La Bruta",
        description: "Doble medallón de 160 g, cheddar fundido, panceta crocante y salsa Bruta en pan de papa.",
        price: "$12.900",
        coccion: "Doble medallón",
        featured: true,
        image: IMAGES.doble,
      },
      {
        name: "Smash Clásica",
        description: "Dos medallones finos prensados, doble cheddar, cebolla y pickles. Simple y perfecta.",
        price: "$9.800",
        coccion: "Smash doble",
        featured: true,
        image: IMAGES.smash,
      },
      {
        name: "Cheeseburger",
        description: "Medallón de 180 g, cheddar, lechuga, tomate y la clásica salsa de la casa.",
        price: "$8.900",
        coccion: "Simple",
        image: IMAGES.clasica,
      },
      {
        name: "Bacon BBQ",
        description: "Medallón de 180 g, panceta ahumada, cebolla crispy, cheddar y salsa barbacoa.",
        price: "$11.400",
        coccion: "Simple",
        featured: true,
        image: IMAGES.bacon,
      },
      {
        name: "Doble Cheddar",
        description: "Dos medallones de 160 g y triple cheddar fundido. Para los que van en serio.",
        price: "$13.200",
        coccion: "Doble medallón",
        image: IMAGES.cheddar,
      },
      {
        name: "Blue Bruta",
        description: "Medallón de 180 g, queso azul, cebolla caramelizada y rúcula. Intensa y distinta.",
        price: "$12.100",
        coccion: "Simple",
        image: IMAGES.blue,
      },
      {
        name: "Pollo crispy",
        description: "Suprema de pollo rebozada y crocante, coleslaw, pickles y alioli de la casa.",
        price: "$10.600",
        coccion: "Pollo entero",
      },
      {
        name: "La Picante",
        description: "Doble medallón, cheddar, jalapeños, cebolla morada y salsa de chipotle ahumado.",
        price: "$12.400",
        coccion: "Doble medallón",
      },
    ],
  },
  {
    id: "veggies",
    label: "Veggies",
    blurb: "Sin carne, sin perder identidad. Tan brutas como las demás.",
    items: [
      {
        name: "Veggie Portobello",
        description: "Portobello grillado entero, cheddar vegano, rúcula y alioli ahumado en pan de papa.",
        price: "$10.400",
        featured: true,
      },
      {
        name: "Garbanzo & Remolacha",
        description: "Medallón casero de garbanzo y remolacha, palta, tomate y mayonesa vegana.",
        price: "$10.100",
      },
      {
        name: "Falafel Burger",
        description: "Falafel crocante, hummus, pepino encurtido y salsa de yogur y menta.",
        price: "$9.700",
      },
      {
        name: "Crispy Veggie",
        description: "Medallón de coliflor rebozado, coleslaw y salsa barbacoa. Crujiente de verdad.",
        price: "$9.900",
      },
    ],
  },
  {
    id: "sides",
    label: "Papas & Guarniciones",
    blurb: "Para acompañar. Hechas como corresponde.",
    items: [
      { name: "Papas fritas", description: "Cortadas a bastón, doradas y bien crocantes.", price: "$4.600" },
      { name: "Papas con cheddar y verdeo", description: "Bañadas en cheddar fundido y verdeo fresco.", price: "$6.400" },
      { name: "Papas Bruta", description: "Cheddar, panceta crocante y verdeo. La versión completa.", price: "$7.200" },
      { name: "Batatas fritas", description: "Crocantes y dulces, con mayonesa de chipotle.", price: "$5.100" },
      { name: "Aros de cebolla", description: "Rebozados crocantes con salsa barbacoa.", price: "$5.400" },
      { name: "Coleslaw", description: "Ensalada de repollo y zanahoria con aderezo cremoso.", price: "$3.900" },
    ],
  },
  {
    id: "postres",
    label: "Postres",
    blurb: "El cierre dulce que toda hamburguesa merece.",
    items: [
      {
        name: "Milkshake de Oreo",
        description: "Batido espeso de crema americana con galletas Oreo y crema batida.",
        price: "$5.600",
        featured: true,
      },
      { name: "Brownie con helado", description: "Brownie tibio de chocolate con bocha de crema americana.", price: "$5.900" },
      { name: "Cookie skillet", description: "Galleta gigante recién horneada con dulce de leche y helado.", price: "$6.200" },
      { name: "Flan con dulce de leche", description: "El clásico, con crema batida a mano.", price: "$4.800" },
      { name: "Cheesecake de frutos rojos", description: "Cremoso, con coulis de frutos rojos de estación.", price: "$5.700" },
    ],
  },
  {
    id: "bebidas",
    label: "Bebidas",
    blurb: "Barra, birra fría y batidos. Algo para cada hamburguesa.",
    subcategories: [
      {
        id: "cervezas",
        label: "Cervezas Artesanales",
        items: [
          { name: "Golden Ale — Las Brasas", description: "Rubia suave y refrescante. La de toda la casa.", price: "$5.200" },
          { name: "IPA — Doble Lúpulo", description: "Amarga y aromática, con cítricos y resina.", price: "$5.900" },
          { name: "Roja Irish — Brasa", description: "Maltosa y tostada, con notas de caramelo.", price: "$5.700" },
          { name: "Stout — Humo Negro", description: "Intensa, con café y chocolate. Cuerpo robusto.", price: "$6.100" },
          { name: "Honey — Colmena", description: "Con miel, dulzor delicado y final seco.", price: "$5.800" },
        ],
      },
      {
        id: "milkshakes",
        label: "Milkshakes",
        items: [
          { name: "Oreo", description: "Crema americana con galletas Oreo y crema batida.", price: "$5.600", featured: true },
          { name: "Dulce de leche", description: "El más pedido, con dulce de leche repostero.", price: "$5.400" },
          { name: "Frutilla", description: "Frutillas frescas y helado de crema.", price: "$5.400" },
          { name: "Chocolate", description: "Chocolate intenso con chips y crema batida.", price: "$5.600" },
        ],
      },
      {
        id: "tragos",
        label: "Tragos de la casa",
        items: [
          { name: "Fernet con cola", description: "El de siempre, bien servido y bien frío.", price: "$6.800" },
          { name: "Gin tonic", description: "Gin artesanal, tónica premium y un toque de pomelo.", price: "$8.200" },
          { name: "Michelada", description: "Cerveza, lima, salsas y borde de sal. Picante y refrescante.", price: "$7.400" },
          { name: "Limonada con gin", description: "Limonada de jengibre y menta con un toque de gin.", price: "$7.600" },
        ],
      },
      {
        id: "sinalcohol",
        label: "Sin alcohol",
        items: [
          { name: "Limonada de jengibre y menta", description: "Casera, refrescante y con un toque picante.", price: "$4.200" },
          { name: "Exprimido de naranja", description: "Recién exprimido al momento del pedido.", price: "$3.900" },
          { name: "Gaseosas línea Coca-Cola", description: "Línea completa, regular y light.", price: "$3.400" },
          { name: "Agua con o sin gas", description: "Bien fría, en botella de vidrio.", price: "$2.800" },
        ],
      },
    ],
  },
];
