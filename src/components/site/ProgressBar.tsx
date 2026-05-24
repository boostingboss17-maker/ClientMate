import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  current: number;
  total: number;
  color?: "violet" | "cyan";
  showLabel?: boolean;
};

export function ProgressBar({ current, total, color = "violet", showLabel = true }: Props) {
  const target = Math.min(100, Math.round((current / total) * 100));
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setPct(target), 50);
    return () => clearTimeout(t);
  }, [target]);

  return (
    <div className="w-full">
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#2a2a2a]">
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-700 ease-out",
            color === "violet"
              ? "bg-gradient-to-r from-primary to-[oklch(0.55_0.22_270)]"
              : "bg-gradient-to-r from-cyan-400 to-cyan-300"
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <div className="mt-2 text-xs text-muted-foreground">
          {current}/{total} days used
        </div>
      )}
    </div>
  );
}
