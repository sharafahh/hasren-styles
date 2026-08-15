export type Category = 
  | 'All' 
  | 'Anarkalis' 
  | 'Lehengas' 
  | 'Sarees' 
  | 'Dresses' 
  | 'Indo Western' 
  | 'Occasion Wear'
  | 'New Arrivals';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: Category;
  image: string;
  hoverImage?: string;
  additionalImages: string[];
  description: string;
  details: string[];
  fabric: string;
  embroidery: string;
  deliveryTime: string;
  sizes: ('XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Custom Fit')[];
  colors: { name: string; hex: string }[];
  isNew?: boolean;
  isBestseller?: boolean;
  featuredInEdit?: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
  customMeasurements?: {
    bust?: string;
    waist?: string;
    hips?: string;
    length?: string;
    shoulder?: string;
    notes?: string;
  };
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  occasion?: string;
}

export interface CollectionTile {
  id: string;
  title: string;
  category: Category;
  image: string;
  span?: string; // grid span helper
  subtitle?: string;
}

export interface LookbookPost {
  id: string;
  image: string;
  caption: string;
  likes: number;
  productTag?: string;
  productPrice?: string;
}

export interface BespokeInquiry {
  fullName: string;
  email: string;
  phone: string;
  outfitType: string;
  eventDate: string;
  budgetRange: string;
  preferredPalette: string;
  silhouettePreference: string;
  consultationType: 'virtual' | 'atelier' | 'whatsapp';
  notes: string;
}
