import { createClient } from "https://esm.sh/@supabase/supabase-js@2.90.0";
export const SUPABASE_URL = "https://ygokaaeqehbxjwxwrbpm.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_vv3OaU2GczcDzMWaCSEbnw_rdpvJQJ_";
export const db = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});
