const METHOD_COLORS: Record<string, string> = {
  GET: "text-teal border-teal/40 bg-teal/10",
  POST: "text-pulsar border-pulsar/40 bg-pulsar/10",
  PUT: "text-supernova border-supernova/40 bg-supernova/10",
  PATCH: "text-supernova border-supernova/40 bg-supernova/10",
  DELETE: "text-mars border-mars/40 bg-mars/10",
};

export function MethodBadge({ method }: { method: string }) {
  const className = METHOD_COLORS[method] || "text-orbit border-orbit/40 bg-orbit/10";
  return (
    <span
      className={`inline-flex w-20 shrink-0 items-center justify-center border px-2 py-1 font-mono text-xs font-black uppercase tracking-wider ${className}`}
    >
      {method}
    </span>
  );
}
