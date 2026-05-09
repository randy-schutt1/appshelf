"use client";

import { useState } from "react";
import { Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddToHomeScreenDialog } from "@/components/add-to-home-screen";
import type { App } from "@/lib/types";

export function OpenInstallButton({ app }: { app: App }) {
  const [open, setOpen] = useState(false);
  if (!app.app_url) return null;
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <Smartphone className="size-4" /> Add to Home Screen
      </Button>
      <AddToHomeScreenDialog app={app} open={open} onOpenChange={setOpen} />
    </>
  );
}
