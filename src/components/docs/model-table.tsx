import {
  SwaggerDefinition,
  SwaggerSpec,
  resolveRef,
  getDefinitionName,
} from "@/lib/openapi";

export function ModelTable({
  def,
  spec,
}: {
  def: SwaggerDefinition;
  spec: SwaggerSpec;
}) {
  const props = (def.properties || {}) as Record<string, SwaggerDefinition>;
  return (
    <div className="overflow-x-auto border border-[#1F2937]">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-[#1F2937] bg-[#111827]">
          <tr>
            <th className="px-4 py-3 text-xs font-black uppercase tracking-wider text-orbit">Field</th>
            <th className="px-4 py-3 text-xs font-black uppercase tracking-wider text-orbit">Type</th>
            <th className="px-4 py-3 text-xs font-black uppercase tracking-wider text-orbit">Description</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(props).map(([name, prop], i) => {
            const type =
              prop.type || (prop.$ref ? getDefinitionName(prop.$ref) : "object");
            const description =
              prop.description ||
              (prop.format ? `format: ${prop.format}` : "—");
            return (
              <tr
                key={name}
                className={i % 2 === 0 ? "bg-[#0B0F19]" : "bg-[#111827]/50"}
              >
                <td className="px-4 py-3 font-mono text-starlight">
                  {name}
                  {def.required?.includes(name) && (
                    <span className="ml-1 text-mars">*</span>
                  )}
                </td>
                <td className="px-4 py-3 font-mono text-pulsar">{type}</td>
                <td className="px-4 py-3 text-orbit">{description}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
