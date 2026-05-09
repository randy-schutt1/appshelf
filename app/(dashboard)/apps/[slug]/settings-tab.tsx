"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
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
import { updateAppAction, deleteAppAction } from "@/lib/actions/apps";
import type { App } from "@/lib/types";

export function SettingsTab({ app }: { app: App }) {
  const [name, setName] = useState(app.name);
  const [description, setDescription] = useState(app.description ?? "");
  const [appUrl, setAppUrl] = useState(app.app_url ?? "");
  const [category, setCategory] = useState(app.category ?? "");
  const [privacy, setPrivacy] = useState<"private" | "unlisted">(
    app.privacy_status === "shared" ? "unlisted" : (app.privacy_status as "private" | "unlisted"),
  );
  const [iconUrl, setIconUrl] = useState<string | null>(app.icon_url);
  const [pending, start] = useTransition();
  const [deleting, startDelete] = useTransition();

  return (
    <div className="space-y-6">
      <div className="rounded-xl border p-4 sm:p-5 space-y-4">
        <IconUploader name={name} iconUrl={iconUrl} onChange={setIconUrl} />
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="app_url">URL</Label>
          <Input
            id="app_url"
            type="url"
            value={appUrl}
            onChange={(e) => setAppUrl(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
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
        <Button
          onClick={() =>
            start(async () => {
              try {
                await updateAppAction({
                  id: app.id,
                  name,
                  description: description || null,
                  app_url: appUrl,
                  category: category || null,
                  privacy_status: privacy,
                  icon_url: iconUrl,
                });
                toast.success("Saved.");
              } catch (e) {
                toast.error((e as Error).message);
              }
            })
          }
          disabled={pending}
        >
          {pending ? "Saving…" : "Save changes"}
        </Button>
      </div>

      <div className="rounded-xl border border-destructive/40 p-4 sm:p-5">
        <h3 className="font-semibold text-destructive">Delete app</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Removes this app from your shelf. This does not delete the deployed site itself.
        </p>
        <Button
          variant="destructive"
          className="mt-4"
          disabled={deleting}
          onClick={() => {
            if (!confirm(`Delete "${app.name}" from your shelf?`)) return;
            startDelete(async () => {
              try {
                await deleteAppAction(app.id);
              } catch (e) {
                toast.error((e as Error).message);
              }
            });
          }}
        >
          <Trash2 className="size-4" /> {deleting ? "Deleting…" : "Delete"}
        </Button>
      </div>
    </div>
  );
}
