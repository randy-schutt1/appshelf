"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const schema = z.object({ name: z.string().max(80).optional() });

export async function updateProfileAction(input: z.infer<typeof schema>) {
  const parsed = schema.parse(input);
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated.");
  const { error } = await supabase
    .from("profiles")
    .update({ name: parsed.name ?? null })
    .eq("id", user.id);
  if (error) throw new Error(error.message);
  revalidatePath("/account");
  revalidatePath("/");
}
