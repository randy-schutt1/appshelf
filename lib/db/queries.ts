import { createClient } from "@/lib/supabase/server";
import type { App } from "@/lib/types";

export async function getCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function getApps(opts?: { archived?: boolean }) {
  const supabase = await createClient();
  let query = supabase
    .from("apps")
    .select("*")
    .order("updated_at", { ascending: false });

  if (opts?.archived) {
    query = query.not("archived_at", "is", null);
  } else {
    query = query.is("archived_at", null);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as App[];
}

export async function getAppBySlug(slug: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("apps")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return data as App | null;
}

export function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "app";
}
