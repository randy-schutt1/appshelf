import type { App } from "@/lib/types";

export function OverviewTab({ app }: { app: App }) {
  return (
    <dl className="rounded-xl border divide-y">
      <Row label="URL" value={app.app_url ?? "—"} mono />
      <Row label="Category" value={app.category ?? "—"} />
      <Row
        label="Privacy"
        value={app.privacy_status === "unlisted" ? "Link-only" : app.privacy_status}
      />
      <Row
        label="Created"
        value={new Date(app.created_at).toLocaleDateString()}
      />
      <Row
        label="Last updated"
        value={new Date(app.updated_at).toLocaleDateString()}
      />
    </dl>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="grid grid-cols-3 gap-2 px-4 py-3 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={`col-span-2 truncate ${mono ? "font-mono text-xs" : ""}`}>
        {value}
      </dd>
    </div>
  );
}
