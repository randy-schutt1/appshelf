"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { ExternalLink, MoreVertical, Smartphone, Settings, Archive, ArchiveRestore } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AppIcon } from "@/components/app-icon";
import { AddToHomeScreenDialog } from "@/components/add-to-home-screen";
import {
  archiveAppAction,
  unarchiveAppAction,
} from "@/lib/actions/apps";
import type { App } from "@/lib/types";

export function AppCard({ app }: { app: App }) {
  const [athOpen, setAthOpen] = useState(false);
  const [pending, start] = useTransition();
  const archived = !!app.archived_at;

  return (
    <>
      <div className="group relative rounded-2xl border bg-card p-4 transition hover:border-foreground/20 hover:shadow-sm">
        <div className="flex items-start gap-3">
          <Link href={`/apps/${app.slug}`} className="shrink-0">
            <AppIcon iconUrl={app.icon_url} name={app.name} size={56} />
          </Link>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <Link href={`/apps/${app.slug}`} className="min-w-0">
                <h3 className="truncate font-semibold leading-tight">{app.name}</h3>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="-mr-1 -mt-1 shrink-0"
                      aria-label="App menu"
                    >
                      <MoreVertical className="size-4" />
                    </Button>
                  }
                />
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem
                    render={
                      <Link href={`/apps/${app.slug}`}>
                        <Settings className="size-4" /> Manage
                      </Link>
                    }
                  />
                  <DropdownMenuItem onSelect={() => setAthOpen(true)}>
                    <Smartphone className="size-4" /> Add to Home Screen
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  {archived ? (
                    <DropdownMenuItem
                      onSelect={() =>
                        start(async () => {
                          try {
                            await unarchiveAppAction(app.id);
                            toast.success("Restored.");
                          } catch (e) {
                            toast.error((e as Error).message);
                          }
                        })
                      }
                    >
                      <ArchiveRestore className="size-4" /> Restore
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem
                      onSelect={() =>
                        start(async () => {
                          try {
                            await archiveAppAction(app.id);
                            toast.success("Archived.");
                          } catch (e) {
                            toast.error((e as Error).message);
                          }
                        })
                      }
                    >
                      <Archive className="size-4" /> Archive
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {app.description ? (
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                {app.description}
              </p>
            ) : null}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <Badge variant="secondary" className="capitalize">
                {app.privacy_status === "unlisted" ? "Link-only" : app.privacy_status}
              </Badge>
              {app.category ? (
                <Badge variant="outline" className="capitalize">
                  {app.category}
                </Badge>
              ) : null}
              {app.deployment_status ? (
                <Badge
                  variant={
                    app.deployment_status === "live"
                      ? "default"
                      : app.deployment_status === "failed"
                      ? "destructive"
                      : "secondary"
                  }
                  className="capitalize"
                >
                  {app.deployment_status}
                </Badge>
              ) : null}
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          {app.app_url ? (
            <a
              href={app.app_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-foreground text-background text-sm font-medium hover:bg-foreground/90"
            >
              Open <ExternalLink className="size-3.5" />
            </a>
          ) : (
            <span className="inline-flex h-9 flex-1 items-center justify-center rounded-md border text-xs text-muted-foreground">
              No URL set
            </span>
          )}
          <Button
            variant="outline"
            size="sm"
            className="h-9"
            onClick={() => setAthOpen(true)}
            disabled={!app.app_url}
            aria-label="Add to Home Screen"
          >
            <Smartphone className="size-4" />
          </Button>
        </div>
        {pending ? (
          <div className="absolute inset-0 rounded-2xl bg-background/40" />
        ) : null}
      </div>
      <AddToHomeScreenDialog app={app} open={athOpen} onOpenChange={setAthOpen} />
    </>
  );
}
