import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: app } = await supabase
    .from("apps")
    .select(
      "name,description,icon_url,app_url,pwa_theme_color,pwa_background_color,pwa_display",
    )
    .eq("slug", slug)
    .maybeSingle();

  if (!app) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const icons = app.icon_url
    ? [
        { src: app.icon_url, sizes: "512x512", type: "image/png", purpose: "any" },
        { src: app.icon_url, sizes: "512x512", type: "image/png", purpose: "maskable" },
      ]
    : [];

  return NextResponse.json(
    {
      name: app.name,
      short_name: app.name.slice(0, 12),
      description: app.description ?? undefined,
      start_url: app.app_url ?? "/",
      scope: app.app_url ?? "/",
      display: app.pwa_display || "standalone",
      theme_color: app.pwa_theme_color || "#0a0a0a",
      background_color: app.pwa_background_color || "#ffffff",
      icons,
    },
    { headers: { "Cache-Control": "public, max-age=60, s-maxage=300" } },
  );
}
