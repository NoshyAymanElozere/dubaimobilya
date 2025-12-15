export interface Product {
  id: string;
  name: string;
  nameAr: string;
  nameTr: string;
  description: string;
  descriptionAr: string;
  descriptionTr: string;
  price: number;
  category: CategoryType;
  images: string[];
  specifications: {
    dimensions: string;
    material: string;
    color: string;
    [key: string]: string;
  };
  inStock: boolean;
}

export type CategoryType =
  | "tv-units"
  | "corner-units"
  | "book-sets"
  | "dining-rooms"
  | "bedrooms"
  | "wedding-packages";

export interface Category {
  id: CategoryType;
  name: string;
  nameKey: string;
  image: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
