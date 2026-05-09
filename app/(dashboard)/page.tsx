import Link from "next/link";
import { Plus } from "lucide-react";
import { getApps } from "@/lib/db/queries";
import { DashboardGrid } from "@/components/dashboard-grid";
import { buttonVariants } from "@/components/ui/button";

export default async function DashboardPage() {
  const [apps, archived] = await Promise.all([
    getApps(),
    getApps({ archived: true }),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10 pb-28">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Your AppShelf
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {apps.length === 0
              ? "Add your first app to get started."
              : `${apps.length} ${apps.length === 1 ? "app" : "apps"} on the shelf.`}
          </p>
        </div>
        <Link
          href="/apps/new"
          className={`${buttonVariants()} hidden sm:inline-flex`}
        >
          <Plus className="size-4" /> Add app
        </Link>
      </div>

      {apps.length === 0 && archived.length === 0 ? (
        <EmptyState />
      ) : (
        <DashboardGrid apps={apps} archived={archived} />
      )}

      {/* Mobile FAB */}
      <Link
        href="/apps/new"
        aria-label="Add app"
        className="sm:hidden fixed bottom-6 right-6 z-20 inline-flex size-14 items-center justify-center rounded-full bg-foreground text-background shadow-lg shadow-black/20 active:scale-95 transition"
      >
        <Plus className="size-6" />
      </Link>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed py-16 text-center">
      <div className="mx-auto mb-4 size-14 rounded-2xl bg-muted flex items-center justify-center">
        <Plus className="size-6 text-muted-foreground" />
      </div>
      <h2 className="font-semibold">Your shelf is empty</h2>
      <p className="mt-1 text-sm text-muted-foreground max-w-sm mx-auto">
        Add a deployed app by URL, give it an icon, and install it on your phone.
      </p>
      <Link
        href="/apps/new"
        className={`${buttonVariants()} mt-6`}
      >
        <Plus className="size-4" /> Add your first app
      </Link>
    </div>
  );
}
