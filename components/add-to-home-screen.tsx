"use client";

import { Copy, Smartphone, Share } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { QRCodeImg } from "@/components/qr-code";
import { Button } from "@/components/ui/button";
import type { App } from "@/lib/types";

export function AddToHomeScreenDialog({
  app,
  open,
  onOpenChange,
}: {
  app: App;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!app.app_url) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="inline-flex items-center gap-2">
            <Smartphone className="size-5" /> Install {app.name}
          </DialogTitle>
          <DialogDescription>
            Scan this code on your iPhone, then add it to your home screen.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center gap-4">
          <div className="rounded-xl bg-white p-3 ring-1 ring-black/5">
            <QRCodeImg value={app.app_url} size={220} />
          </div>
          <div className="w-full flex items-center gap-2">
            <code className="flex-1 truncate rounded-md bg-muted px-2.5 py-1.5 text-xs">
              {app.app_url}
            </code>
            <Button
              variant="outline"
              size="sm"
              onClick={async () => {
                await navigator.clipboard.writeText(app.app_url!);
                toast.success("Copied URL");
              }}
            >
              <Copy className="size-3.5" /> Copy
            </Button>
          </div>
        </div>
        <ol className="mt-2 space-y-2 text-sm text-muted-foreground list-decimal pl-5">
          <li>Open the URL in <strong className="text-foreground">Safari</strong> on your iPhone.</li>
          <li>
            Tap the <span className="inline-flex items-center gap-1"><Share className="size-3.5" /> Share</span> button.
          </li>
          <li>Tap <strong className="text-foreground">Add to Home Screen</strong>.</li>
          <li>Confirm the name and tap <strong className="text-foreground">Add</strong>.</li>
        </ol>
        <p className="text-xs text-muted-foreground border-t pt-3">
          The home-screen icon points to the URL above. If you re-deploy to a new URL, re-install.
        </p>
      </DialogContent>
    </Dialog>
  );
}
