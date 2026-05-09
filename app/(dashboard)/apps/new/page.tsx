import Link from "next/link";
import { ChevronLeft, GitBranch, Sparkles, Link2 } from "lucide-react";
import { AddAppForm } from "./add-app-form";

export default function NewAppPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-6 sm:py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4"
      >
        <ChevronLeft className="size-4" /> Back
      </Link>
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Add an app</h1>
      <p className="text-sm text-muted-foreground mt-1">
        Three ways to add an app. Manual URL is live; the others land in later phases.
      </p>

      <div className="mt-6 grid grid-cols-3 gap-2">
        <SourceTile active icon={<Link2 className="size-4" />} label="Manual URL" />
        <SourceTile icon={<GitBranch className="size-4" />} label="GitHub" badge="Phase 2" />
        <SourceTile icon={<Sparkles className="size-4" />} label="AI Spec" badge="Phase 3" />
      </div>

      <div className="mt-6 rounded-2xl border bg-card p-4 sm:p-6">
        <AddAppForm />
      </div>
    </div>
  );
}

function SourceTile({
  icon,
  label,
  active = false,
  badge,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: string;
}) {
  return (
    <div
      className={`relative rounded-xl border p-3 text-center ${
        active
          ? "border-foreground bg-foreground text-background"
          : "opacity-60"
      }`}
    >
      <div className="mx-auto mb-1 flex size-7 items-center justify-center">{icon}</div>
      <div className="text-xs font-medium">{label}</div>
      {badge ? (
        <span className="absolute -top-1.5 -right-1.5 rounded-full bg-muted text-foreground text-[9px] font-medium px-1.5 py-0.5 border">
          {badge}
        </span>
      ) : null}
    </div>
  );
}
