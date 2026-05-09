import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AccountForm } from "./account-form";

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("name,email,avatar_url")
    .eq("id", user.id)
    .single();

  return (
    <div className="mx-auto max-w-xl px-4 py-6 sm:py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4"
      >
        <ChevronLeft className="size-4" /> Back
      </Link>
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Account</h1>
      <div className="mt-6 rounded-2xl border bg-card p-4 sm:p-6">
        <AccountForm
          email={profile?.email ?? user.email ?? ""}
          initialName={profile?.name ?? ""}
        />
      </div>
    </div>
  );
}
