"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { AppCard } from "@/components/app-card";
import type { App } from "@/lib/types";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "private", label: "Private" },
  { id: "unlisted", label: "Link-only" },
  { id: "archived", label: "Archived" },
] as const;

type Filter = (typeof FILTERS)[number]["id"];

export function DashboardGrid({
  apps,
  archived,
}: {
  apps: App[];
  archived: App[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");

  const visible = useMemo(() => {
    const source = filter === "archived" ? archived : apps;
    return source.filter((a) => {
      if (filter === "private" && a.privacy_status !== "private") return false;
      if (filter === "unlisted" && a.privacy_status !== "unlisted") return false;
      if (q) {
        const needle = q.toLowerCase();
        return (
          a.name.toLowerCase().includes(needle) ||
          (a.description?.toLowerCase().includes(needle) ?? false) ||
          (a.category?.toLowerCase().includes(needle) ?? false)
        );
      }
      return true;
    });
  }, [apps, archived, filter, q]);

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search apps…"
          className="pl-9"
        />
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => {
          const count =
            f.id === "all"
              ? apps.length
              : f.id === "archived"
              ? archived.length
              : apps.filter((a) => a.privacy_status === f.id).length;
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                active
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background hover:bg-muted"
              }`}
            >
              {f.label}
              <Badge
                variant={active ? "secondary" : "outline"}
                className="ml-1.5 px-1.5 text-[10px]"
              >
                {count}
              </Badge>
            </button>
          );
        })}
      </div>
      {visible.length === 0 ? (
        <div className="rounded-xl border border-dashed py-12 text-center text-sm text-muted-foreground">
          {q ? "No apps match your search." : "No apps here yet."}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {visible.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
}
