export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Product = {
  id: string;
  name_ar: string;
  name_fr: string;
  name_en: string;
  slug: string;
  description_ar: string;
  description_fr: string;
  description_en: string;
  price_dzd: number | null;
  compare_at_price_dzd: number | null;
  stock_quantity: number;
  is_active: boolean;
  is_featured: boolean;
  image_url: string | null;
  category_label: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type Category = {
  id: string;
  name_ar: string;
  name_fr: string;
  name_en: string;
  slug: string;
  sort_order: number;
  is_active: boolean;
};

export type Database = {
  public: {
    Tables: {
      products: {
        Row: Product;
        Insert: Partial<Product>;
        Update: Partial<Product>;
        Relationships: [];
      };
      categories: {
        Row: Category;
        Insert: Partial<Category>;
        Update: Partial<Category>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
