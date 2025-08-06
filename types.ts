export interface Category {
  _id: string
  categoryName: string
    
}
export interface Brand {
  _id: string;
  title: string;
  brandImage: {
    public_id: string;
    secure_url: string;
  };
  description: string;
  createdAt: string;
  updatedAt: string;
}


export interface VideoItem {
  _id: string;
  video: {
    publicId: string;
    secureUrl: string;
  };
  title: string;
  description: string;
  isFeatured: boolean;
page?: string;
  createdAt?: string;
}
export interface Product {
  _id: string
  name: string
  description: string
  flavorProfile: string
  tobaccoContent: number
  packType: string
  isFeatured: boolean
  category: string
  brand: string
  images?: { publicId: string; url: string; _id: string }[]
  createdAt?: string
}
export interface HeroSection {

  title: string
  subtitle: string
  imageUrl?: string | null
  image?: { secureUrl?: string }
}
export interface CategoryWithProducts {
  _id: string
  categoryName: string
  products: string[]
}
export interface GlobalReach {
  _id: string
  countriesServed: number
  continents: number
  yearsOfExport: number
  globalPartnerships: number
}

export interface ImageUploadResponse {
  publicId: string
  secureUrl: string
}
export interface ImageItem {
  _id: string
  image: {
    publicId: string
    secureUrl: string
  }
  caption: string
  isFeatured: boolean
  category: string 
  createdAt: string
  updatedAt: string
}
export interface ImageInfo {
  publicId: string;
  secureUrl: string;
}
export interface GalleryImage {
  _id: string;
  image: ImageInfo;
  caption: string;
  isFeatured: boolean;
  category: string; 
  createdAt: string;
  updatedAt: string;
}

export interface Blog {
  _id: string;
  title: string;
  subtitle: string;
  content: string;
  coverImage: {
    publicId: string;
    secure_url: string;
  };
  images?: Array<{
    publicId: string;
    secure_url: string;
    _id: string;
  }>;
  createdAt: string;
  updatedAt: string;
}


export interface BlogPost {
  _id: string;
  title: string;
  subtitle: string;
  content: string;
  coverImage: { secure_url: string };
  images: { secure_url: string }[];
  createdAt: string;
  updatedAt: string;
}

export interface Article {
  id: string;
  image: string;
  title: string;
  description: string;
  author: string;
  date: string;
}

export interface Pagination {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  startIndex: number;
  endIndex: number;
}