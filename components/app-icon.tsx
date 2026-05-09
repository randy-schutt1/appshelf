import { cn } from "@/lib/utils";

export function AppIcon({
  iconUrl,
  name,
  className,
  size = 48,
}: {
  iconUrl?: string | null;
  name: string;
  className?: string;
  size?: number;
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  if (iconUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={iconUrl}
        alt={`${name} icon`}
        width={size}
        height={size}
        className={cn(
          "rounded-[22%] object-cover bg-muted ring-1 ring-black/5 dark:ring-white/10",
          className,
        )}
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <div
      className={cn(
        "rounded-[22%] flex items-center justify-center bg-gradient-to-br from-zinc-700 to-zinc-900 text-white font-semibold tracking-tight ring-1 ring-black/5 dark:ring-white/10",
        className,
      )}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.4) }}
    >
      {initials || "·"}
    </div>
  );
}
