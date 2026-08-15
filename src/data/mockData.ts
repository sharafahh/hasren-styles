import { Product, Testimonial, CollectionTile, LookbookPost } from '../types';
import brandLogoImg from '../assets/images/hasren_styles_logo_1786793149349.jpg';
import modelHero1 from '../assets/images/hasren_model_hero_1.png';
import modelHero2 from '../assets/images/hasren_model_hero_2.png';

export const BRAND_LOGO = brandLogoImg;

export const HERO_IMAGE = modelHero1;
export const HERO_IMAGE_2 = modelHero2;

export interface HeroSlide {
  id: string;
  image: string;
  tagline: string;
  title: string;
  subtitle: string;
  lookLabel: string;
  paletteName: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'look-1',
    image: modelHero1,
    tagline: 'THE ROYAL HERITAGE COUTURE EDIT',
    title: 'DRESSED TO BE\nREMEMBERED',
    subtitle: 'Hand-embellished imperial aubergine silhouette with artisanal sheer veil draping.',
    lookLabel: 'Look 01 &bull; Royal Draped Veil',
    paletteName: 'Imperial Wine & Zari'
  },
  {
    id: 'look-2',
    image: modelHero2,
    tagline: 'HAUTE ATELIER CAPSULE 2026',
    title: 'TIMELESS\nREGAL OPULENCE',
    subtitle: 'Meticulously crafted micro-sequin linear kali ensemble paired with statement crystal adornment.',
    lookLabel: 'Look 02 &bull; Crystal Cutwork Anarkali',
    paletteName: 'Deep Plum & Resham'
  }
];

export const EMBROIDERY_MACRO_IMAGE = "https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=1200&auto=format&fit=crop";

export const CAMPAIGN_PORTRAIT_IMAGE = modelHero2;

export const COLLECTION_TILES: CollectionTile[] = [
  {
    id: 'anarkalis',
    title: 'Anarkalis & Gowns',
    category: 'Anarkalis',
    image: modelHero1,
    subtitle: 'SHOP THE EDIT',
    span: 'col-span-1 md:col-span-2 row-span-2'
  },
  {
    id: 'lehengas',
    title: 'Lehengas',
    category: 'Lehengas',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1000&auto=format&fit=crop',
    span: 'col-span-1 row-span-1'
  },
  {
    id: 'sarees',
    title: 'Sarees',
    category: 'Sarees',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop',
    span: 'col-span-1 row-span-1'
  },
  {
    id: 'dresses',
    title: 'Dresses',
    category: 'Dresses',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop',
    span: 'col-span-1 row-span-1'
  },
  {
    id: 'indo-western',
    title: 'Indo Western',
    category: 'Indo Western',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
    span: 'col-span-1 row-span-1'
  },
  {
    id: 'occasion-wear',
    title: 'Occasion Wear',
    category: 'Occasion Wear',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop',
    span: 'col-span-1 row-span-1'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'royal-aubergine-zari-ensemble',
    name: 'Imperial Plum Zari & Sequin Kali Gown',
    price: 42500,
    originalPrice: 48000,
    category: 'Anarkalis',
    image: modelHero1,
    hoverImage: modelHero2,
    additionalImages: [
      modelHero1,
      modelHero2,
      'https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'The definitive HASREN royal flagship creation. Rendered in deep imperial aubergine raw silk and delicate net, richly hand-encrusted with linear micro-sequins, antique zardozi work, and paired with a cascading cathedral veil cape.',
    details: [
      'Handcrafted linear kali embroidery with imported glass beads & sequins',
      'Accompanied by sheer imperial veil cape with scalloped borders',
      'Padded couture bodice with sweetheart neckline and invisible back closure',
      'Complimentary bespoke made-to-measure tailoring & styling consultation'
    ],
    fabric: 'Pure Silk Georgette, Fine Tulle & Butter Crepe Lining',
    embroidery: 'Handcut Zardozi, Cutdana & Micro-Sequin Geometry',
    deliveryTime: 'Ships within 5-7 business days. Custom sizing expedited in 48h.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom Fit'],
    colors: [
      { name: 'Imperial Plum', hex: '#3B1A2F' },
      { name: 'Deep Wine', hex: '#4A1525' },
      { name: 'Midnight Onyx', hex: '#1C1B1F' }
    ],
    isNew: true,
    featuredInEdit: true
  },
  {
    id: 'ivory-organza-drape',
    name: 'Ivory Organza Drape',
    price: 24500,
    originalPrice: 28000,
    category: 'Sarees',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'An ethereal pre-draped saree cut in featherweight ivory silk organza, paired with a hand-embellished pearl and crystal bustier. Features fluid structural pleating and a delicate scalloped border.',
    details: [
      'Pre-stitched pleats for effortless drape',
      'Hand-sewn micro-pearl and glass bead embroidery on blouse',
      'Concealed side zip closure with padded cups',
      'Includes satin underskirt with comfortable stretch waistband'
    ],
    fabric: 'Pure Silk Organza & Modal Satin Lining',
    embroidery: 'Mukaish & Fine Pearl Work',
    deliveryTime: 'Ships within 7-10 business days. Made to measure available.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    colors: [
      { name: 'Ivory Pearl', hex: '#F7F5F0' },
      { name: 'Champagne Gold', hex: '#E6D7C3' },
      { name: 'Blush Mist', hex: '#F2DFDB' }
    ],
    isNew: true,
    featuredInEdit: true
  },
  {
    id: 'espresso-zardosi-set',
    name: 'Espresso Zardosi Set',
    price: 32000,
    originalPrice: 36500,
    category: 'Anarkalis',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=800&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'A sovereign silhouette in deep espresso brown chanderi silk. Richly bordered with antique gold zardosi and marodi work, paired with tonal churidar and a sheer organza dupatta with hand-tasseled corners.',
    details: [
      'Floor-sweeping 32-kalidar kalis for dramatic spin volume',
      'Handcrafted antique gold dabka and zardosi work',
      'Full sleeves with hand-embroidered cuff button detailing',
      'Lightweight dupatta with scalloped borders'
    ],
    fabric: 'Handloom Chanderi Silk & Bemberg Cotton Silk',
    embroidery: 'Heritage Zardosi & Resham Threadwork',
    deliveryTime: 'Ships within 10-14 business days.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom Fit'],
    colors: [
      { name: 'Espresso Brown', hex: '#3B2A22' },
      { name: 'Midnight Onyx', hex: '#1C1B1F' },
      { name: 'Deep Ochre', hex: '#634726' }
    ],
    isBestseller: true,
    featuredInEdit: true
  },
  {
    id: 'champagne-co-ord',
    name: 'Champagne Co-ord',
    price: 18900,
    originalPrice: 22000,
    category: 'Indo Western',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Modern minimalist luxury. A fluid asymmetrical one-shoulder drape tunic paired with high-waisted wide-leg palazzo trousers in liquid champagne modal silk.',
    details: [
      'Architectural diagonal drape with subtle shoulder pleating',
      'Tailored wide-leg trousers with front slant pockets',
      'Breathable, lightweight texture ideal for warm-weather galas',
      'Can be styled with statement waist belts or layered jewels'
    ],
    fabric: 'Heavy Silk Georgette & Satin Crepe',
    embroidery: 'Tone-on-tone fine bead accents on collar',
    deliveryTime: 'Ships within 5-7 business days.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    colors: [
      { name: 'Champagne', hex: '#E8DEC8' },
      { name: 'Pale Sage', hex: '#D2D9CE' },
      { name: 'Alabaster', hex: '#F4F1EA' }
    ],
    isNew: true,
    featuredInEdit: true
  },
  {
    id: 'rose-gold-flora-lehenga',
    name: 'Rose Gold Flora Lehenga',
    price: 45000,
    originalPrice: 52000,
    category: 'Lehengas',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=800&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'A grand festive heirloom lehenga featuring intricate botanical vines, shimmering rose gold sequins, cut-dana, and hand-embroidered rose petals across voluminous tulle panels.',
    details: [
      'Over 180 hours of artisanal hand-embroidery',
      'Built-in double can-can layer for regal flare',
      'Deep sweetheart blouse with latkan tie-backs',
      'Includes dual dupattas: sheer bridal veil and shoulder drape'
    ],
    fabric: 'Tulle Net, Raw Silk & Viscose Shantoon',
    embroidery: 'Cut-dana, Rose Gold Sequins & Kashmiri Tilla',
    deliveryTime: 'Custom crafted in 15-20 business days.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    colors: [
      { name: 'Rose Gold', hex: '#D4AF9A' },
      { name: 'Blush Pink', hex: '#F0D3CE' },
      { name: 'Dusty Lilac', hex: '#D6C8D8' }
    ],
    isBestseller: true,
    featuredInEdit: true
  },
  {
    id: 'slate-charcoal-drape-gown',
    name: 'Slate Charcoal Draped Gown',
    price: 28500,
    originalPrice: 34000,
    category: 'Dresses',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Sculptural asymmetric column gown draped in heavyweight slate Italian crepe. Features a dramatic cowl neckline and thigh-high side slit with discreet hand-stitched hem.',
    details: [
      'Internal corset boning for structured contouring',
      'Grecian inspired cascading hip drape',
      'Concealed back zip with hook and eye finish'
    ],
    fabric: 'Italian Crepe & Stretch Silk Silk Lining',
    embroidery: 'Minimalist metallic thread stitching',
    deliveryTime: 'Ships within 7 days.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Slate Charcoal', hex: '#44484E' },
      { name: 'Obsidian Black', hex: '#1E1E20' }
    ]
  },
  {
    id: 'peach-blossom-sharara',
    name: 'Peach Blossom Sharara Set',
    price: 36000,
    category: 'Occasion Wear',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'A celebration of romance. Soft peach tiered sharara pants matched with a hand-embroidered short peplum kurti adorned with silver gota patti and mirrorwork accents.',
    details: [
      'Multi-tiered voluminous sharara with gota border',
      'V-neckline kurti with delicate bell sleeves',
      'Organza dupatta with all-over buti embroidery'
    ],
    fabric: 'Georgette & Silk Chiffon',
    embroidery: 'Gota Patti & Shisha Mirrorwork',
    deliveryTime: 'Ships in 10-12 business days.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom Fit'],
    colors: [
      { name: 'Peach Glow', hex: '#FAD8C7' },
      { name: 'Marigold Yellow', hex: '#F5C672' }
    ],
    isNew: true
  },
  {
    id: 'moonlit-silver-zari-lehenga',
    name: 'Moonlit Silver Zari Lehenga',
    price: 58000,
    category: 'Lehengas',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'An architectural bridal statement crafted in pure raw silk with intricate silver bullion zari and swarovski crystal embellishment.',
    details: [
      'Handcrafted by master karigars in Old Delhi',
      'Includes custom hand-embroidered waistband belt',
      'Dual dupatta styling set included'
    ],
    fabric: 'Pure Raw Silk & Net',
    embroidery: 'Silver Bullion Zari & Swarovski Crystals',
    deliveryTime: 'Bespoke order: 25 business days.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    colors: [
      { name: 'Moonlit Silver', hex: '#DCDFE3' },
      { name: 'Ivory White', hex: '#F6F6F2' }
    ],
    isBestseller: true
  },
  {
    id: 'ivory-cape-pant-suit',
    name: 'Ivory Cape Pant Suit',
    price: 21500,
    category: 'Indo Western',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Sleek power-dressing re-imagined. Tailored ivory cigarette trousers paired with an embroidered bustier and a floor-grazing sheer silk organza cape.',
    details: [
      'Detachable organza cape with pearl collar fastening',
      'High-rise slim fit tailored pants',
      'Structured bustier with boning'
    ],
    fabric: 'Matte Crepe & Pure Silk Organza',
    embroidery: 'Pearl & Silver Micro-beading',
    deliveryTime: 'Ships within 7 business days.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Fit'],
    colors: [
      { name: 'Pristine Ivory', hex: '#FAF9F6' },
      { name: 'Midnight Navy', hex: '#1B2430' }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: 'The craftsmanship is unparalleled. My custom lehenga felt incredibly lightweight yet looked so opulent. The entire styling process was seamless and highly personalized.',
    author: 'PRIYA S.',
    occasion: 'Destination Wedding, Udaipur'
  },
  {
    id: '2',
    quote: 'Finding pieces that blend traditional embroidery with modern silhouettes is difficult, but Hasren Styles does it flawlessly. Truly a premium experience.',
    author: 'ANYA M.',
    occasion: 'Gala & Sangeet Evening'
  },
  {
    id: '3',
    quote: 'I wore a Hasren anarkali for a reception and received endless compliments. The fit was perfect, and the rose-gold detailing caught the light beautifully.',
    author: 'MEERA T.',
    occasion: 'Cocktail Reception, Mumbai'
  }
];

export const LOOKBOOK_POSTS: LookbookPost[] = [
  {
    id: 'ig-1',
    image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=600&auto=format&fit=crop',
    caption: 'In the atelier: Over 120 hours of delicate Zardosi hand-embroidery taking shape on our Rose Gold Flora lehenga.',
    likes: 1420,
    productTag: 'Rose Gold Flora Lehenga',
    productPrice: '₹ 45,000'
  },
  {
    id: 'ig-2',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop',
    caption: 'Backstage at the Rajasthan couture showcase in our twirl-ready Espresso Anarkali silhouette.',
    likes: 2890,
    productTag: 'Espresso Zardosi Set',
    productPrice: '₹ 32,000'
  },
  {
    id: 'ig-3',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop',
    caption: 'The finishing touch: Raw gold handcrafted polki ear clips and champagne minaudière pairings.',
    likes: 980
  },
  {
    id: 'ig-4',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop',
    caption: 'Fluid tailoring for modern celebrations. Champagne Co-ord moving through the golden afternoon light.',
    likes: 3120,
    productTag: 'Champagne Co-ord',
    productPrice: '₹ 18,900'
  },
  {
    id: 'ig-5',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop',
    caption: 'Subtle couture details: Scalloped organza necklines and hand-set pearl buttons.',
    likes: 1840
  },
  {
    id: 'ig-6',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop',
    caption: 'An intimate candlelit courtyard dinner setting celebrating the launch of our Festive Edit.',
    likes: 2450
  }
];
