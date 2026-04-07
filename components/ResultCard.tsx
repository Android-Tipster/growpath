"use client";

interface ResultCardProps {
  result: string | null;
  error: string | null;
}

export default function ResultCard({ result, error }: ResultCardProps) {
  if (error) {
    return (
      <div className="bg-brand-amber/10 border border-brand-amber/40 rounded-xl p-5">
        <div className="flex items-start gap-3">
          <span className="text-brand-amber text-lg shrink-0">⚠️</span>
          <div>
            <p className="text-brand-amber font-medium text-sm mb-1">Error</p>
            <p className="text-brand-amber/80 text-sm">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const lines = result.split("\n");

  return (
    <div className="bg-brand-card border border-brand-green/30 rounded-xl p-5 shadow-lg shadow-brand-green/5">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-brand-border">
        <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
        <span className="text-brand-green text-xs font-semibold uppercase tracking-wider">
          AI Analysis
        </span>
      </div>
      <div className="space-y-1.5">
        {lines.map((line, i) => {
          if (!line.trim()) {
            return <div key={i} className="h-2" />;
          }

          const isBold =
            line.startsWith("**") ||
            line.match(/^[A-Z][^a-z]*:/) ||
            line.match(/^\d+\)/) ||
            line.startsWith("##") ||
            line.startsWith("###");

          const cleanLine = line
            .replace(/^\*\*(.+)\*\*$/, "$1")
            .replace(/^##+ /, "")
            .replace(/\*\*(.+?)\*\*/g, "$1");

          if (isBold && !line.startsWith("-") && !line.startsWith("*")) {
            return (
              <p
                key={i}
                className="text-brand-light font-semibold text-sm mt-3 first:mt-0"
              >
                {cleanLine}
              </p>
            );
          }

          if (line.startsWith("- ") || line.startsWith("* ")) {
            return (
              <div key={i} className="flex items-start gap-2">
                <span className="text-brand-green mt-1 shrink-0 text-xs">
                  ▸
                </span>
                <p className="text-brand-text/80 text-sm">
                  {line.replace(/^[-*] /, "")}
                </p>
              </div>
            );
          }

          return (
            <p key={i} className="text-brand-text/80 text-sm leading-relaxed">
              {cleanLine}
            </p>
          );
        })}
      </div>
    </div>
  );
}
