import { supabase } from "../../lib/supabase";
import type { Category, Product } from "../../types/database";

export async function getActiveProducts(): Promise<Product[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("products")
    .select("id,name_ar,name_fr,name_en,slug,description_ar,description_fr,description_en,price_dzd,compare_at_price_dzd,stock_quantity,is_active,is_featured,image_url,category_label")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Product[];
}

export async function getActiveCategories(): Promise<Category[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("categories")
    .select("id,name_ar,name_fr,name_en,slug,sort_order,is_active")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return (data ?? []) as Category[];
}
