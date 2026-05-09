"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateAppAction } from "@/lib/actions/apps";
import type { App } from "@/lib/types";

export function PWATab({ app }: { app: App }) {
  const [theme, setTheme] = useState(app.pwa_theme_color);
  const [bg, setBg] = useState(app.pwa_background_color);
  const [display, setDisplay] = useState(app.pwa_display);
  const [pending, start] = useTransition();

  return (
    <div className="space-y-6">
      <div className="rounded-xl border p-4 sm:p-5 space-y-4">
        <h3 className="font-semibold">Manifest settings</h3>
        <div className="grid sm:grid-cols-3 gap-3">
          <div className="space-y-2">
            <Label>Theme color</Label>
            <div className="flex gap-2">
              <input
                type="color"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="h-9 w-10 rounded border"
              />
              <Input value={theme} onChange={(e) => setTheme(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Background</Label>
            <div className="flex gap-2">
              <input
                type="color"
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="h-9 w-10 rounded border"
              />
              <Input value={bg} onChange={(e) => setBg(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Display mode</Label>
            <Select value={display} onValueChange={(v) => v && setDisplay(v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="standalone">Standalone</SelectItem>
                <SelectItem value="fullscreen">Fullscreen</SelectItem>
                <SelectItem value="minimal-ui">Minimal UI</SelectItem>
                <SelectItem value="browser">Browser</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button
          onClick={() =>
            start(async () => {
              try {
                await updateAppAction({
                  id: app.id,
                  pwa_theme_color: theme,
                  pwa_background_color: bg,
                  pwa_display: display as "standalone" | "fullscreen" | "minimal-ui" | "browser",
                });
                toast.success("Saved.");
              } catch (e) {
                toast.error((e as Error).message);
              }
            })
          }
          disabled={pending}
        >
          {pending ? "Saving…" : "Save"}
        </Button>
      </div>

      <div className="rounded-xl border p-4 sm:p-5 space-y-2">
        <h3 className="font-semibold">Manifest URL</h3>
        <p className="text-sm text-muted-foreground">
          AppShelf serves a per-app PWA manifest at:
        </p>
        <code className="block w-full overflow-x-auto rounded-md bg-muted px-3 py-2 text-xs">
          /apps/{app.slug}/manifest.json
        </code>
        <p className="text-xs text-muted-foreground pt-2">
          For best Add-to-Home-Screen behavior, link this manifest from your deployed app&apos;s
          <code className="mx-1">&lt;head&gt;</code>.
        </p>
      </div>
    </div>
  );
}
