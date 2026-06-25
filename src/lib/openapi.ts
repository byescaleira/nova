// ---------------------------------------------------------------------------
// OpenAPI / Swagger parsing helpers
// ---------------------------------------------------------------------------

export type SwaggerSpec = {
  swagger?: string;
  openapi?: string;
  info?: {
    title?: string;
    description?: string;
    version?: string;
    contact?: { name?: string; url?: string; email?: string };
    license?: { name?: string; url?: string };
  };
  host?: string;
  basePath?: string;
  schemes?: string[];
  paths?: Record<string, Record<string, SwaggerOperation>>;
  definitions?: Record<string, SwaggerDefinition>;
  components?: { schemas?: Record<string, SwaggerDefinition> };
};

export type SwaggerOperation = {
  summary?: string;
  description?: string;
  tags?: string[];
  method?: string;
  path?: string;
  consumes?: string[];
  produces?: string[];
  parameters?: SwaggerParameter[];
  responses?: Record<string, SwaggerResponse>;
  security?: Record<string, string[]>[];
  deprecated?: boolean;
};

export type SwaggerParameter = {
  name?: string;
  in?: string;
  description?: string;
  required?: boolean;
  type?: string;
  schema?: unknown;
  format?: string;
};

export type SwaggerResponse = {
  description?: string;
  schema?: unknown;
};

export type SwaggerDefinition = {
  type?: string;
  properties?: Record<string, unknown>;
  required?: string[];
  additionalProperties?: unknown | boolean;
  $ref?: string;
  items?: unknown;
  format?: string;
  description?: string;
};

export function resolveRef(
  spec: SwaggerSpec,
  ref?: string
): SwaggerDefinition | undefined {
  if (!ref) return undefined;
  const parts = ref.replace(/^#\//, "").split("/");
  let current: unknown = spec as unknown;
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return current as SwaggerDefinition;
}

export function getDefinitionName(ref?: string): string | undefined {
  if (!ref) return undefined;
  return ref.split("/").pop();
}

export function schemaExample(schema: unknown, spec: SwaggerSpec): unknown {
  if (!schema || typeof schema !== "object") return schema;
  const s = schema as Record<string, unknown>;
  if (s.$ref) {
    const resolved = resolveRef(spec, s.$ref as string);
    return resolved ? schemaExample(resolved, spec) : {};
  }
  if (s.type === "object") {
    const example: Record<string, unknown> = {};
    const props = (s.properties || {}) as Record<string, unknown>;
    for (const [key, val] of Object.entries(props)) {
      example[key] = schemaExample(val, spec);
    }
    return example;
  }
  if (s.type === "array" && s.items) {
    return [schemaExample(s.items, spec)];
  }
  if (s.type === "string") {
    if (s.format === "email") return "user@example.com";
    if (s.format === "date-time") return new Date().toISOString();
    if (s.format === "uri") return "https://example.com/callback";
    const props = (s.properties || {}) as Record<string, unknown>;
    const keys = Object.keys(props).join(" ").toLowerCase();
    if (keys.includes("token")) return "tok_********************************";
    if (keys.includes("secret")) return "sec_********************************";
    if (keys.includes("code")) return "code_********************************";
    return "string";
  }
  if (s.type === "integer" || s.type === "number") return 0;
  if (s.type === "boolean") return false;
  return schema;
}

export function schemaToString(schema: unknown, spec: SwaggerSpec): string {
  return JSON.stringify(schemaExample(schema, spec), null, 2);
}

export function groupOperations(spec: SwaggerSpec): [string, SwaggerOperation[]][] {
  if (!spec.paths) return [];
  const map = new Map<string, SwaggerOperation[]>();
  for (const [path, methods] of Object.entries(spec.paths)) {
    for (const [method, operation] of Object.entries(methods)) {
      const op: SwaggerOperation = {
        ...operation,
        method: method.toUpperCase(),
        path,
      };
      const tags = op.tags?.length ? op.tags : ["default"];
      for (const tag of tags) {
        if (!map.has(tag)) map.set(tag, []);
        map.get(tag)!.push(op);
      }
    }
  }
  return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
}

export function operationCurl(
  spec: SwaggerSpec,
  path: string,
  method: string,
  operation: SwaggerOperation
): string {
  const schemes = spec.schemes?.includes("https") ? "https" : "http";
  const host =
    spec.host || (typeof window !== "undefined" ? window.location.host : "api.example.com");
  const basePath = spec.basePath || "";
  const url = `${schemes}://${host}${basePath}${path}`;
  const bodyParam = operation.parameters?.find((p) => p.in === "body");
  const hasBody = method === "POST" || method === "PUT" || method === "PATCH";

  let curl = `curl -X ${method} "${url}"`;
  if (hasBody) {
    curl += ` \\\n  -H "Content-Type: application/json"`;
  }
  if (operation.produces?.includes("application/json")) {
    curl += ` \\\n  -H "Accept: application/json"`;
  }
  if (operation.security?.length) {
    curl += ` \\\n  -H "Authorization: Bearer <token>"`;
  }
  if (bodyParam?.schema) {
    const example = schemaToString(bodyParam.schema, spec);
    curl += ` \\\n  -d '${example.replace(/'/g, "'\\''")}'`;
  }
  return curl;
}
