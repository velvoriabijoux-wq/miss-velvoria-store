import { supabase } from "../../lib/supabase";
import { cachedRequest } from "../../lib/offline-cache";
import type { Category, Product } from "../../types/database";

export async function getActiveProducts(): Promise<Product[]> {
  return cachedRequest("active-products", async () => {
    const { data, error } = await supabase.from("products")
      .select("id,name_ar,name_fr,name_en,slug,description_ar,description_fr,description_en,price_dzd,compare_at_price_dzd,stock_quantity,is_active,is_featured,image_url,category_label,sort_order,created_at,updated_at")
      .eq("is_active", true).order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as Product[];
  }, []);
}

export async function getProductById(id: string): Promise<Product | null> {
  return cachedRequest("product:" + id, async () => {
    const { data, error } = await supabase.from("products")
      .select("id,name_ar,name_fr,name_en,slug,description_ar,description_fr,description_en,price_dzd,compare_at_price_dzd,stock_quantity,is_active,is_featured,image_url,category_label,sort_order,created_at,updated_at")
      .eq("id", id).eq("is_active", true).maybeSingle();
    if (error) throw error;
    return data as Product | null;
  }, null);
}

export async function getActiveCategories(): Promise<Category[]> {
  return cachedRequest("active-categories", async () => {
    const { data, error } = await supabase.from("categories")
      .select("id,name_ar,name_fr,name_en,slug,sort_order,is_active")
      .eq("is_active", true).order("sort_order", { ascending: true });
    if (error) throw error;
    return (data ?? []) as Category[];
  }, []);
}
