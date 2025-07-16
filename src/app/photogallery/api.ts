


export interface Category {
  _id: string;
  categoryName: string;
  createdAt: string;
  updatedAt: string;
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

