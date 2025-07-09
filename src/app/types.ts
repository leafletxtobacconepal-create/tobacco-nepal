export interface Category {
  _id: string;
  categoryName: string;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  flavorProfile: string;
  tobaccoContent: number;
  packType: string;
  stock: number;
  isFeatured: boolean;
  category: string;
  brand: string;
  images?: string[];
}

export interface CategoryWithProducts  {
  _id: string
  categoryName: string
  products: string[]
}
