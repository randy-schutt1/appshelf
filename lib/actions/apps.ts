"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/db/queries";

const createSchema = z.object({
  name: z.string().min(1).max(80),
  app_url: z.string().url().max(500),
  description: z.string().max(280).optional().nullable(),
  category: z.string().max(40).optional().nullable(),
  privacy_status: z.enum(["private", "unlisted"]).default("unlisted"),
  icon_url: z.string().url().optional().nullable(),
  pwa_theme_color: z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#0a0a0a"),
  pwa_background_color: z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#ffffff"),
});

export type CreateAppInput = z.infer<typeof createSchema>;

export async function createAppAction(input: CreateAppInput) {
  const parsed = createSchema.parse(input);
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated.");

  const baseSlug = slugify(parsed.name);
  let slug = baseSlug;
  for (let i = 2; i < 50; i++) {
    const { data: clash } = await supabase
      .from("apps")
      .select("id")
      .eq("user_id", user.id)
      .eq("slug", slug)
      .maybeSingle();
    if (!clash) break;
    slug = `${baseSlug}-${i}`;
  }

  const { data, error } = await supabase
    .from("apps")
    .insert({
      user_id: user.id,
      name: parsed.name,
      slug,
      description: parsed.description ?? null,
      category: parsed.category ?? null,
      app_url: parsed.app_url,
      icon_url: parsed.icon_url ?? null,
      privacy_status: parsed.privacy_status,
      pwa_theme_color: parsed.pwa_theme_color,
      pwa_background_color: parsed.pwa_background_color,
    })
    .select("slug")
    .single();

  if (error) throw new Error(error.message);
  revalidatePath("/");
  redirect(`/apps/${data.slug}`);
}

const updateSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(80).optional(),
  description: z.string().max(280).nullable().optional(),
  app_url: z.string().url().max(500).optional(),
  category: z.string().max(40).nullable().optional(),
  privacy_status: z.enum(["private", "unlisted"]).optional(),
  icon_url: z.string().url().nullable().optional(),
  pwa_theme_color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  pwa_background_color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  pwa_display: z.enum(["standalone", "fullscreen", "minimal-ui", "browser"]).optional(),
});

export async function updateAppAction(input: z.infer<typeof updateSchema>) {
  const parsed = updateSchema.parse(input);
  const { id, ...patch } = parsed;
  const supabase = await createClient();
  const { error, data } = await supabase
    .from("apps")
    .update(patch)
    .eq("id", id)
    .select("slug")
    .single();
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath(`/apps/${data.slug}`);
}

export async function archiveAppAction(id: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("apps")
    .update({ archived_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
}

export async function unarchiveAppAction(id: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("apps")
    .update({ archived_at: null })
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
}

export async function deleteAppAction(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("apps").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  redirect("/");
}
