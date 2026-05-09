"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IconUploader } from "@/components/icon-uploader";
import { createAppAction } from "@/lib/actions/apps";

export function AddAppForm() {
  const [pending, start] = useTransition();
  const [name, setName] = useState("");
  const [appUrl, setAppUrl] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [iconUrl, setIconUrl] = useState<string | null>(null);
  const [privacy, setPrivacy] = useState<"unlisted" | "private">("unlisted");
  const [theme, setTheme] = useState("#0a0a0a");
  const [bg, setBg] = useState("#ffffff");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    start(async () => {
      try {
        await createAppAction({
          name: name.trim(),
          app_url: appUrl.trim(),
          description: description.trim() || null,
          category: category.trim() || null,
          icon_url: iconUrl,
          privacy_status: privacy,
          pwa_theme_color: theme,
          pwa_background_color: bg,
        });
      } catch (err) {
        toast.error((err as Error).message);
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <IconUploader name={name} iconUrl={iconUrl} onChange={setIconUrl} />

      <div className="space-y-2">
        <Label htmlFor="name">App name</Label>
        <Input
          id="name"
          required
          maxLength={80}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Jasad Tracker"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="app_url">App URL</Label>
        <Input
          id="app_url"
          type="url"
          required
          value={appUrl}
          onChange={(e) => setAppUrl(e.target.value)}
          placeholder="https://my-app.vercel.app"
        />
        <p className="text-xs text-muted-foreground">
          The deployed URL of your app. This is what opens when you tap the icon.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          maxLength={280}
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What does it do?"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Input
            id="category"
            maxLength={40}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Productivity"
          />
        </div>
        <div className="space-y-2">
          <Label>Privacy</Label>
          <Select value={privacy} onValueChange={(v) => setPrivacy(v as typeof privacy)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unlisted">Link-only</SelectItem>
              <SelectItem value="private">Private (metadata only)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <details className="rounded-lg border p-3 [&[open]>summary]:mb-3">
        <summary className="cursor-pointer text-sm font-medium select-none">
          PWA appearance
        </summary>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="theme">Theme color</Label>
            <div className="flex gap-2">
              <input
                type="color"
                id="theme"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="h-9 w-10 rounded border bg-background"
              />
              <Input value={theme} onChange={(e) => setTheme(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="bg">Background</Label>
            <div className="flex gap-2">
              <input
                type="color"
                id="bg"
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="h-9 w-10 rounded border bg-background"
              />
              <Input value={bg} onChange={(e) => setBg(e.target.value)} />
            </div>
          </div>
        </div>
      </details>

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Saving…" : "Add to shelf"}
      </Button>
    </form>
  );
}
