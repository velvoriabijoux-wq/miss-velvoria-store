export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Product = {
  id: string; name_ar: string; name_fr: string; name_en: string; slug: string;
  description_ar: string; description_fr: string; description_en: string;
  price_dzd: number | null; compare_at_price_dzd: number | null; stock_quantity: number;
  is_active: boolean; is_featured: boolean; image_url: string | null; category_label: string | null;
  sort_order: number; created_at: string; updated_at: string;
};
export type Category = { id: string; name_ar: string; name_fr: string; name_en: string; slug: string; sort_order: number; is_active: boolean };
export type BeautyArticle = {
  id: string; slug: string; title_ar: string; title_fr: string; title_en: string;
  excerpt_ar: string; excerpt_fr: string; excerpt_en: string;
  body_ar: string; body_fr: string; body_en: string;
  category: string; cover_image_url: string | null; is_published: boolean; sort_order: number;
  published_at: string | null; created_at: string; updated_at: string;
};
export type Routine = {
  id: string; slug: string; title_ar: string; title_fr: string; title_en: string;
  description_ar: string; description_fr: string; description_en: string;
  duration_days: 7 | 14 | 30; theme: string; is_active: boolean; sort_order: number;
  created_at: string; updated_at: string;
};
export type RoutineStep = {
  id: string; routine_id: string; day_number: number;
  title_ar: string; title_fr: string; title_en: string;
  instruction_ar: string; instruction_fr: string; instruction_en: string;
  sort_order: number; created_at: string;
};
export type DailyPrompt = { id: string; prompt_ar: string; prompt_fr: string; prompt_en: string; prompt_date: string | null; is_active: boolean; created_at: string };
export type EditorialPost = { id: string; title: string; caption: string; media_type: "image" | "video"; storage_path: string; media_url: string; status: "draft" | "scheduled" | "published" | "archived"; publish_at: string | null; published_at: string | null; sort_order: number; created_by: string | null; created_at: string; updated_at: string };
export type AdminProfile = { user_id: string; role: "admin" | "manager"; created_at: string };
export type Challenge = {
  id: string; slug: string; title_ar: string; title_fr: string; title_en: string;
  description_ar: string; description_fr: string; description_en: string;
  duration_days: number; is_published: boolean; starts_at: string | null; ends_at: string | null;
  sort_order: number; created_at: string; updated_at: string;
};

type Table<T> = { Row: T; Insert: Partial<T>; Update: Partial<T>; Relationships: [] };
export type CustomerProfile = { user_id: string; display_name: string; phone: string; created_at: string; updated_at: string };
export type ChallengeParticipation = { id: string; user_id: string; challenge_id: string; started_at: string; completed_at: string | null };
export type LoyaltyLedgerEntry = { id: string; user_id: string; order_id: string; points: number; created_at: string };
export type OrderSummary = { id: string; customer_user_id: string | null; order_number: number; status: string; total_dzd: number; created_at: string };
export type Database = {
  public: {
    Tables: {
      products: Table<Product>;
      categories: Table<Category>;
      beauty_articles: Table<BeautyArticle>;
      editorial_posts: Table<EditorialPost>;
      routines: Table<Routine>;
      routine_steps: Table<RoutineStep>;
      daily_prompts: Table<DailyPrompt>;
      admin_profiles: Table<AdminProfile>;
      customer_profiles: Table<CustomerProfile>;
      challenge_participations: Table<ChallengeParticipation>;
      loyalty_ledger: Table<LoyaltyLedgerEntry>;
      orders: Table<OrderSummary>;
      order_items: Table<{ id: string; order_id: string; product_name_snapshot: string; quantity: number; unit_price_dzd: number; line_total_dzd: number }>;
      challenges: Table<Challenge>;
    };
    Views: Record<string, never>;
    Functions: { get_my_loyalty_points: { Args: Record<string, never>; Returns: number } };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
