import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ExternalLink, Smartphone } from "lucide-react";
import { getAppBySlug } from "@/lib/db/queries";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { AppIcon } from "@/components/app-icon";
import { OverviewTab } from "./overview-tab";
import { PWATab } from "./pwa-tab";
import { SettingsTab } from "./settings-tab";
import { OpenInstallButton } from "./open-install-button";

export default async function AppDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = await getAppBySlug(slug);
  if (!app) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4"
      >
        <ChevronLeft className="size-4" /> Back to shelf
      </Link>

      <div className="flex items-start gap-4">
        <AppIcon iconUrl={app.icon_url} name={app.name} size={72} />
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-semibold tracking-tight truncate">{app.name}</h1>
          {app.description ? (
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {app.description}
            </p>
          ) : null}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <Badge variant="secondary" className="capitalize">
              {app.privacy_status === "unlisted" ? "Link-only" : app.privacy_status}
            </Badge>
            {app.category ? (
              <Badge variant="outline" className="capitalize">{app.category}</Badge>
            ) : null}
            {app.deployment_status ? (
              <Badge variant="outline" className="capitalize">{app.deployment_status}</Badge>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        {app.app_url ? (
          <a
            href={app.app_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-foreground text-background px-3 text-sm font-medium hover:bg-foreground/90"
          >
            Open <ExternalLink className="size-3.5" />
          </a>
        ) : null}
        <OpenInstallButton app={app} />
      </div>

      <Tabs defaultValue="overview" className="mt-8">
        <TabsList className="w-full grid grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="pwa">
            <span className="inline-flex items-center gap-1">
              <Smartphone className="size-3.5" /> PWA
            </span>
          </TabsTrigger>
          <TabsTrigger value="deployment" disabled>Deploy</TabsTrigger>
          <TabsTrigger value="env" disabled>Env</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="mt-4">
          <OverviewTab app={app} />
        </TabsContent>
        <TabsContent value="pwa" className="mt-4">
          <PWATab app={app} />
        </TabsContent>
        <TabsContent value="settings" className="mt-4">
          <SettingsTab app={app} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
