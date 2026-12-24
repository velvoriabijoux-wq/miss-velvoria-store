import { supabase } from "../../lib/supabase";
import type { BeautyArticle, Challenge, DailyPrompt, Routine, RoutineStep } from "../../types/database";

export async function getPublishedBeautyArticles(): Promise<BeautyArticle[]> {
  const { data, error } = await supabase.from("beauty_articles")
    .select("*").eq("is_published", true).order("sort_order", { ascending: true })
    .order("published_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as BeautyArticle[];
}

export async function getActiveRoutines(): Promise<Routine[]> {
  const { data, error } = await supabase.from("routines")
    .select("*").eq("is_active", true).order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Routine[];
}

export async function getRoutineSteps(routineId: string): Promise<RoutineStep[]> {
  const { data, error } = await supabase.from("routine_steps")
    .select("*").eq("routine_id", routineId).order("day_number").order("sort_order");
  if (error) throw error;
  return (data ?? []) as RoutineStep[];
}

export async function getTodayPrompt(): Promise<DailyPrompt | null> {
  const now = new Date();\n  const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
  const { data, error } = await supabase.from("daily_prompts")
    .select("*").eq("is_active", true)
    .or(`prompt_date.is.null,prompt_date.eq.${today}`)
    .order("prompt_date", { ascending: false, nullsFirst: false }).limit(1).maybeSingle();
  if (error) throw error;
  return data as DailyPrompt | null;
}


export async function getPublishedChallenges(): Promise<Challenge[]> {
  const now = new Date().toISOString();
  const { data, error } = await supabase.from("challenges")
    .select("*").eq("is_published", true)
    .or(`starts_at.is.null,starts_at.lte.${now}`)
    .or(`ends_at.is.null,ends_at.gte.${now}`)
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Challenge[];
}
