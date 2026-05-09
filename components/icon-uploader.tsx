"use client";

import { useRef, useState } from "react";
import { Upload, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AppIcon } from "@/components/app-icon";

export function IconUploader({
  name,
  iconUrl,
  onChange,
}: {
  name: string;
  iconUrl: string | null;
  onChange: (url: string | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(file: File) {
    const fd = new FormData();
    fd.append("file", file);
    setUploading(true);
    const res = await fetch("/api/icons/upload", { method: "POST", body: fd });
    setUploading(false);
    if (!res.ok) {
      const { error } = await res.json().catch(() => ({ error: "Upload failed" }));
      toast.error(error || "Upload failed");
      return;
    }
    const { url } = await res.json();
    onChange(url);
  }

  return (
    <div className="flex items-center gap-4">
      <AppIcon iconUrl={iconUrl} name={name || "App"} size={64} />
      <div className="space-y-2">
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
            e.target.value = "";
          }}
        />
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
          >
            <Upload className="size-3.5" /> {uploading ? "Uploading…" : "Upload icon"}
          </Button>
          {iconUrl ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onChange(null)}
            >
              <X className="size-3.5" /> Remove
            </Button>
          ) : null}
        </div>
        <p className="text-xs text-muted-foreground">
          PNG, JPEG, WebP, or SVG. Up to 1 MB. Resized to 512×512.
        </p>
      </div>
    </div>
  );
}
