import { supabase } from "../../lib/supabase";
import { cachedRequest } from "../../lib/offline-cache";
import type { BeautyArticle, Challenge, DailyPrompt, Routine, RoutineStep } from "../../types/database";

export async function getPublishedBeautyArticles(): Promise<BeautyArticle[]> {
  return cachedRequest("beauty-articles", async () => {
    const { data, error } = await supabase.from("beauty_articles").select("*")
      .eq("is_published", true).order("sort_order", { ascending: true }).order("published_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as BeautyArticle[];
  }, []);
}

export async function getActiveRoutines(): Promise<Routine[]> {
  return cachedRequest("active-routines", async () => {
    const { data, error } = await supabase.from("routines").select("*")
      .eq("is_active", true).order("sort_order", { ascending: true });
    if (error) throw error;
    return (data ?? []) as Routine[];
  }, []);
}

export async function getRoutineSteps(routineId: string): Promise<RoutineStep[]> {
  return cachedRequest("routine-steps:" + routineId, async () => {
    const { data, error } = await supabase.from("routine_steps").select("*")
      .eq("routine_id", routineId).order("day_number").order("sort_order");
    if (error) throw error;
    return (data ?? []) as RoutineStep[];
  }, []);
}

export async function getTodayPrompt(): Promise<DailyPrompt | null> {
  const now = new Date();
  const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
  return cachedRequest("daily-prompt:" + today, async () => {
    const { data, error } = await supabase.from("daily_prompts").select("*")
      .eq("is_active", true).or(`prompt_date.is.null,prompt_date.eq.${today}`)
      .order("prompt_date", { ascending: false, nullsFirst: false }).limit(1).maybeSingle();
    if (error) throw error;
    return data as DailyPrompt | null;
  }, null);
}

export async function getPublishedChallenges(): Promise<Challenge[]> {
  const now = new Date().toISOString();
  return cachedRequest("published-challenges", async () => {
    const { data, error } = await supabase.from("challenges").select("*")
      .eq("is_published", true).or(`starts_at.is.null,starts_at.lte.${now}`)
      .or(`ends_at.is.null,ends_at.gte.${now}`).order("sort_order", { ascending: true });
    if (error) throw error;
    return (data ?? []) as Challenge[];
  }, []);
}
