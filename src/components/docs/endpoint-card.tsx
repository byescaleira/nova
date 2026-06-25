"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronRight, Lock } from "lucide-react";
import { MethodBadge } from "@/components/method-badge";
import { CodeBlock } from "@/components/docs/code-block";
import {
  SwaggerSpec,
  SwaggerOperation,
  operationCurl,
  schemaToString,
} from "@/lib/openapi";

export function EndpointCard({
  spec,
  op,
  index,
}: {
  spec: SwaggerSpec;
  op: SwaggerOperation;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"request" | "success" | "errors">("request");
  const reducedMotion = useReducedMotion();
  const method = op.method || "GET";
  const bodyParam = op.parameters?.find((p) => p.in === "body");
  const successResponse =
    op.responses &&
    Object.entries(op.responses).find(([code]) => code.startsWith("2"));
  const errorResponse =
    op.responses &&
    Object.entries(op.responses).find(
      ([code]) => code.startsWith("4") || code.startsWith("5")
    );

  return (
    <motion.div
      initial={reducedMotion ? {} : { opacity: 0, y: 12 }}
      whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="overflow-hidden border border-[#1F2937] bg-[#0B0F19]"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#111827]"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <MethodBadge method={method} />
          <span className="font-mono text-sm text-starlight sm:truncate">{op.path}</span>
          <span className="text-sm text-orbit">{op.summary}</span>
        </div>
        <motion.div
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronRight size={18} className="shrink-0 text-orbit" />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#1F2937]"
          >
            <div className="px-5 py-5">
              {op.description && (
                <p className="mb-6 text-sm leading-relaxed text-slate">{op.description}</p>
              )}

              {op.security && op.security.length > 0 && (
                <div className="mb-6 flex flex-wrap gap-2">
                  {op.security.map((sec, idx) =>
                    Object.keys(sec).map((name) => (
                      <span
                        key={`${idx}-${name}`}
                        className="inline-flex items-center gap-1.5 border border-supernova/30 bg-supernova/10 px-2 py-1 text-xs font-medium text-supernova"
                      >
                        <Lock size={12} />
                        {name}
                      </span>
                    ))
                  )}
                </div>
              )}

              <div className="mb-6 flex gap-4 border-b border-[#1F2937] pb-1 text-xs font-black uppercase tracking-wider">
                {[
                  { key: "request", label: "Request" },
                  { key: "success", label: "Success" },
                  { key: "errors", label: "Errors" },
                ].map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key as typeof tab)}
                    className={`pb-2 transition-colors ${
                      tab === t.key
                        ? "border-b-2 border-pulsar text-pulsar"
                        : "text-orbit hover:text-starlight"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {tab === "request" && (
                <div className="space-y-6">
                  {op.parameters && op.parameters.length > 0 && (
                    <div>
                      <p className="label-brutal mb-3">Parameters</p>
                      <div className="overflow-x-auto border border-[#1F2937]">
                        <table className="w-full text-left text-sm">
                          <thead className="border-b border-[#1F2937] bg-[#111827]">
                            <tr>
                              <th className="px-4 py-2 text-xs font-black uppercase tracking-wider text-orbit">Name</th>
                              <th className="px-4 py-2 text-xs font-black uppercase tracking-wider text-orbit">In</th>
                              <th className="px-4 py-2 text-xs font-black uppercase tracking-wider text-orbit">Type</th>
                              <th className="px-4 py-2 text-xs font-black uppercase tracking-wider text-orbit">Description</th>
                            </tr>
                          </thead>
                          <tbody>
                            {op.parameters.map((param, pi) => (
                              <tr
                                key={pi}
                                className={
                                  pi % 2 === 0 ? "bg-[#0B0F19]" : "bg-[#111827]/50"
                                }
                              >
                                <td className="px-4 py-3 font-mono text-starlight">
                                  {param.name}
                                  {param.required && (
                                    <span className="ml-1 text-mars">*</span>
                                  )}
                                </td>
                                <td className="px-4 py-3 text-orbit">{param.in}</td>
                                <td className="px-4 py-3 font-mono text-pulsar">
                                  {param.type || (param.schema ? "object" : "—")}
                                </td>
                                <td className="px-4 py-3 text-orbit">{param.description || "—"}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {bodyParam?.schema ? (
                    <CodeBlock
                      code={schemaToString(bodyParam.schema, spec)}
                      label="Request body example"
                    />
                  ) : null}

                  <CodeBlock
                    code={operationCurl(spec, op.path || "", method, op)}
                    label="cURL"
                  />
                </div>
              )}

              {tab === "success" && (
                <div className="space-y-6">
                  {successResponse ? (
                    <>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-black uppercase tracking-wider text-teal">
                          {successResponse[0]} {successResponse[1].description}
                        </span>
                      </div>
                      {successResponse[1].schema ? (
                        <CodeBlock
                          code={schemaToString(successResponse[1].schema, spec)}
                          label="Response example"
                        />
                      ) : null}
                    </>
                  ) : (
                    <p className="text-sm text-orbit">No documented success response.</p>
                  )}
                </div>
              )}

              {tab === "errors" && (
                <div className="space-y-6">
                  {errorResponse?.[1].schema ? (
                    <CodeBlock
                      code={schemaToString(errorResponse[1].schema, spec)}
                      label="Error response model"
                    />
                  ) : null}
                  <div className="border border-[#1F2937] p-4">
                    <p className="mb-2 text-xs font-black uppercase tracking-wider text-orbit">Common errors</p>
                    <ul className="space-y-1 text-sm text-orbit">
                      <li>400 — invalid_body, missing_field, invalid_value</li>
                      <li>401 — unauthorized</li>
                      <li>403 — forbidden</li>
                      <li>404 — not_found</li>
                      <li>409 — conflict</li>
                      <li>500 — internal_error</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
