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
  isFeatured: boolean;
  category: string;
  brand: string;
  images?: { publicId: string; url: string; _id: string }[];
  createdAt?: string;

}

export interface CategoryWithProducts  {
  _id: string
  categoryName: string
  products: string[]
}
