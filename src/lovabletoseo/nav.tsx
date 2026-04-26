// lovabletoseo:managed — AUTO-GENERATED. Edit the strategy + re-run rather than editing this file directly.
import { Link } from "@tanstack/react-router";

export const compareLinks = [
  { to: "/vs/klipfolio", label: "vs Klipfolio" },
  { to: "/vs/databox", label: "vs Databox" },
  { to: "/vs/cometly", label: "vs Cometly" }
];

export const guideLinks = [

];

export function LovabletoseoNav() {
  if (compareLinks.length === 0 && guideLinks.length === 0) return null;
  return (
    <aside
      aria-label="FlowMetrics — more pages"
      className="border-t bg-card/50"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground/70">Compare</span>
          {compareLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

      </div>
    </aside>
  );
}
