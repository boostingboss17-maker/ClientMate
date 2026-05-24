import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export type ChatMessage = { from: "user" | "bot"; text: string; name?: string };

export function ChatMockup({
  messages,
  className,
}: {
  messages: ChatMessage[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card/80 p-4 shadow-2xl backdrop-blur",
        className,
      )}
    >
      <div className="mb-3 flex items-center gap-2 border-b border-border/60 pb-3">
        <div className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
        <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
        <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
        <div className="ml-2 text-xs text-muted-foreground"># clientmate-chat</div>
      </div>
      <div className="space-y-4">
        {messages.map((m, i) => (
          <div key={i} className="flex items-start gap-3">
            <div
              className={cn(
                "grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold",
                m.from === "bot"
                  ? "bg-primary/15 text-primary"
                  : "bg-muted text-foreground",
              )}
            >
              {m.from === "bot" ? <Zap className="h-4 w-4" fill="currentColor" /> : (m.name?.[0] ?? "U")}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2">
                <span className={cn("text-sm font-semibold", m.from === "bot" && "text-primary")}>
                  {m.from === "bot" ? "ClientMate" : m.name ?? "You"}
                </span>
                <span className="text-[10px] text-muted-foreground">just now</span>
              </div>
              <p className="mt-0.5 text-sm leading-relaxed text-foreground/90">{m.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
