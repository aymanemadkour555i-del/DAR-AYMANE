export type MenuCategory =
  | 'Entrées marocaines'
  | 'Tajines'
  | 'Couscous'
  | 'Pastillas'
  | 'Grillades'
  | 'Cuisine orientale'
  | 'Desserts marocains'
  | 'Boissons et thés';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Entrées marocaines',
  'Tajines',
  'Couscous',
  'Pastillas',
  'Grillades',
  'Cuisine orientale',
  'Desserts marocains',
  'Boissons et thés',
];

export interface DishItem {
  id: string;
  name: string;
  category: MenuCategory;
  priceMad: number;
  description: string;
  image: string;
  originNote: string;
  preparation: string;
  pairing: string;
  dietary?: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_palais_marocain_1795718091689.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_savoir_faire_marocain_1795718092072.jpg';

export const MENU_DISHES: DishItem[] = [
  {
    id: 'kemmia-royale',
    name: 'Assiette Kemmia Royale',
    category: 'Entrées marocaines',
    priceMad: 145,
    description:
      "Assortiment raffiné de zaalouk d'aubergines fumées au feu de bois, taktouka aux poivrons confits, olives marinées au citron et briouates dorées aux herbes fines.",
    image: '/src/assets/images/plat_entree_kemmia_1795718092781.jpg',
    originNote: 'Tradition de Fès & Marrakech',
    preparation:
      "Chaque salade est mijotée lentement à l'huile d'olive première pression de l'Atlas, relevée de cumin torréfié et servie avec notre pain khobz tiède.",
    pairing: 'Thé Royal à la Menthe Nana',
    dietary: 'Option végétarienne disponible',
  },
  {
    id: 'harira-fassie',
    name: 'Harira Fassi aux Dattes Medjool',
    category: 'Entrées marocaines',
    priceMad: 110,
    description:
      'Velouté traditionnel aux pois chiches fondants, lentilles vertes, tomates mûries au soleil, coriandre fraîche et safran de Taliouine, servi avec dattes Medjool et chebakia.',
    image: '/src/assets/images/plat_entree_harira_1795718093317.jpg',
    originNote: 'Recette ancestrale de Fès',
    preparation:
      'Liée délicatement au levain maison (tedouira) et parfumée au smen affiné pendant de longs mois selon les secrets de nos Dadas.',
    pairing: 'Citron frais & Dattes du Tafilalet',
  },
  {
    id: 'tajine-agneau-pruneaux',
    name: "Tajine d'Agneau aux Pruneaux & Amandes",
    category: 'Tajines',
    priceMad: 265,
    description:
      "Souris d'agneau confite huit heures dans la terre cuite, nappée d'une réduction au safran, pruneaux caramélisés au miel de fleur d'oranger, amandes grillées et sésame doré.",
    image: '/src/assets/images/plat_tajine_agneau_1795718093866.jpg',
    originNote: 'Moyen Atlas & Taliouine',
    preparation:
      'Cuisson lente à l’étouffée sur brasero de bois d’olivier permettant aux sucs de l’agneau et aux épices douces de se fondre en une sauce soyeuse.',
    pairing: 'Infusion chaude verveine et fleur d’oranger',
  },
  {
    id: 'tajine-poulet-citron',
    name: 'Tajine de Poulet Fermier au Citron Confit',
    category: 'Tajines',
    priceMad: 220,
    description:
      'Suprêmes de volaille fermière mijotés au curcuma et gingembre frais, citrons beldi confits de Marrakech, olives vertes cassées et coriandre ciselée.',
    image: '/src/assets/images/plat_tajine_poulet_1795718094229.jpg',
    originNote: 'Terroir de Marrakech',
    preparation:
      'Nos citrons beldi sont confits maison en jarres de grès avec du gros sel marin durant quatre mois pour révéler une fraîcheur florale incomparable.',
    pairing: 'Thé vert Gunpowder à la menthe fraîche',
  },
  {
    id: 'couscous-royal-tfaya',
    name: 'Couscous Royal aux Sept Légumes & Tfaya',
    category: 'Couscous',
    priceMad: 255,
    description:
      'Semoule fine roulée à la main et cuite trois fois à la vapeur, agneau fondant, sept légumes du marché, pois chiches et oignons caramélisés aux raisins secs et cannelle.',
    image: '/src/assets/images/plat_couscous_royal_1795718095286.jpg',
    originNote: 'Grand classique impérial',
    preparation:
      'Arrosé d’un bouillon clair parfumé au ras el hanout à vingt-sept épices, servi avec son bol de bouillon fumant et harissa artisanale.',
    pairing: 'Lben frais ou thé à la menthe',
  },
  {
    id: 'pastilla-fassie',
    name: 'Pastilla Fassi Dorée aux Amandes',
    category: 'Pastillas',
    priceMad: 235,
    description:
      'Feuilletage aérien de feuilles de warqa croustillantes garni de volaille effilochée au safran, œufs brouillés aux herbes et pralin d’amandes torréfiées, voilé de sucre glace et cannelle.',
    image: '/src/assets/images/plat_pastilla_fassie_1795718095461.jpg',
    originNote: 'Haute gastronomie de Fès',
    preparation:
      'Montée à la minute et dorée au beurre clarifié puis saupoudrée d’un treillis de cannelle de Ceylan et d’éclats d’amandes grillées.',
    pairing: 'Thé Royal à la Menthe Nana',
  },
  {
    id: 'grillades-royales',
    name: 'Méchoui & Brochettes Royales au Charbon',
    category: 'Grillades',
    priceMad: 280,
    description:
      'Côtelettes d’agneau marinées au romarin et cumin, brochettes de kefta aux épices douces, shish taouk au yaourt citronné, riz safrané aux pignons et tomates rôties sur plateau en laiton.',
    image: '/src/assets/images/plat_grillades_royales_1795718095677.jpg',
    originNote: 'Grillades marocaines & orientales',
    preparation:
      'Saisies sur braises de charbon blanc pour préserver le moelleux des viandes tout en développant des notes fumées délicates.',
    pairing: 'Sauce tahini citronnée & pain chaud',
  },
  {
    id: 'grand-mezze-oriental',
    name: 'Grand Mezze du Levant & Kibbeh',
    category: 'Cuisine orientale',
    priceMad: 195,
    description:
      "Voyage entre Beyrouth et Damas : houmous soyeux aux pignons, moutabbal fumé à la grenade, kibbeh croustillants à l'agneau, labneh au zaatar, taboulé persillé et pains pita grillés.",
    image: '/src/assets/images/plat_cuisine_orientale_1795718096317.jpg',
    originNote: 'Héritage levantin',
    preparation:
      "Préparé chaque matin avec du sésame torréfié moulu sur pierre, du sumac rouge sauvage et de la mélasse de grenade artisanale.",
    pairing: 'Infusion glacée à la rose et menthe',
  },
  {
    id: 'trilogie-patisseries',
    name: 'Trilogie de Pâtisseries Royales au Miel',
    category: 'Desserts marocains',
    priceMad: 125,
    description:
      'Plateau doré de cornes de gazelle fondantes à la pâte d’amande et fleur d’oranger, baklavas feuilletés aux pistaches d’Alep et chebakia luisantes au miel pur et sésame.',
    image: '/src/assets/images/plat_desserts_marocains_1795718096813.jpg',
    originNote: 'Confiserie fine du Palais',
    preparation:
      'Façonnées à la main par nos maîtres pâtissiers avec du miel de thym de l’Atlas et de l’eau de fleur d’oranger distillée en alambic de cuivre.',
    pairing: 'Thé Royal à la Menthe Nana',
    dietary: 'Végétarien · Contient des fruits à coque',
  },
  {
    id: 'the-royal-menthe',
    name: 'Thé Royal à la Menthe Nana',
    category: 'Boissons et thés',
    priceMad: 75,
    description:
      'Thé vert impérial infusé selon le cérémonial marocain avec bouquets de menthe Nana fraîche, servi en théière d’argent ciselée et accompagné d’amandes grillées.',
    image: '/src/assets/images/plat_the_menthe_1795718097886.jpg',
    originNote: 'Cérémonial d’hospitalité',
    preparation:
      'Versé avec grâce depuis la hauteur pour couronner chaque verre d’une mousse fine et libérer les arômes végétaux de la menthe.',
    pairing: 'Idéal en ouverture ou avec les pâtisseries',
    dietary: 'Sans alcool · Végan',
  },
];
