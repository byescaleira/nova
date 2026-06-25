"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  Boxes,
  Database,
  FileJson,
  LayoutGrid,
  Menu,
  Search,
  Terminal,
  Zap,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BrutalistCard } from "@/components/brutalist-card";
import { Sidebar } from "@/components/docs/sidebar";
import { MobileNav } from "@/components/docs/mobile-nav";
import { ModelTable } from "@/components/docs/model-table";
import { EndpointCard } from "@/components/docs/endpoint-card";
import { CodeBlock } from "@/components/docs/code-block";
import { getJson } from "@/lib/api";
import { friendlyError } from "@/lib/errors";
import {
  SwaggerSpec,
  SwaggerOperation,
  SwaggerDefinition,
  groupOperations,
} from "@/lib/openapi";
import {
  projectName,
  projectTagline,
  projectDescription,
  baseUrl,
  specUrl,
  guides,
  errorCodes,
} from "@/lib/config";

export default function DocsPage() {
  const [spec, setSpec] = useState<SwaggerSpec | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("intro");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    getJson<SwaggerSpec>(specUrl)
      .then((data) => {
        setSpec(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(friendlyError(err));
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const handler = () => {
      const sections = [
        "intro",
        "guides",
        "models",
        "reference",
        "errors",
        ...groups.map(([t]) => `group-${t}`),
      ];
      let current = "intro";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 200) {
          current = id;
        }
      }
      setActive(current);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [spec]);

  const groups = useMemo(() => groupOperations(spec || {}), [spec]);

  const filteredGroups = useMemo(() => {
    if (!search.trim()) return groups;
    const term = search.toLowerCase();
    return groups
      .map(
        ([tag, ops]) =>
          [
            tag,
            ops.filter(
              (op) =>
                op.path?.toLowerCase().includes(term) ||
                op.summary?.toLowerCase().includes(term) ||
                op.description?.toLowerCase().includes(term)
            ),
          ] as [string, SwaggerOperation[]]
      )
      .filter(([, ops]) => ops.length > 0);
  }, [groups, search]);

  const definitions = useMemo(
    () => spec?.definitions || {},
    [spec]
  );

  const reveal = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.6, delay },
        };

  return (
    <>
      <Header />
      <MobileNav
        active={active}
        groups={groups}
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      <main className="relative z-10 flex flex-1 flex-col bg-[#0B0F19]">
        {/* Hero */}
        <section
          id="intro"
          className="relative border-b border-[#1F2937] px-6 pt-32 pb-16 md:px-8"
        >
          <div className="pointer-events-none absolute inset-0 grid-brutal opacity-40" />

          <div className="relative z-10 mx-auto max-w-5xl">
            <motion.div
              initial={reducedMotion ? {} : { opacity: 0, y: -8 }}
              animate={reducedMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-6 inline-flex items-center gap-2 border border-[#1F2937] px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-slate"
            >
              <span className="h-2 w-2 bg-pulsar" />
              {projectName} documentation
            </motion.div>

            <motion.h1
              initial={reducedMotion ? {} : { opacity: 0, y: 24 }}
              animate={reducedMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-5xl font-black uppercase tracking-tighter text-starlight md:text-7xl"
            >
              {projectTagline}
              <br />
              <span className="text-pulsar">Built for speed.</span>
            </motion.h1>

            <motion.p
              initial={reducedMotion ? {} : { opacity: 0, y: 24 }}
              animate={reducedMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-slate"
            >
              {spec?.info?.description || projectDescription}
            </motion.p>

            <motion.div
              initial={reducedMotion ? {} : { opacity: 0, y: 24 }}
              animate={reducedMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={specUrl}
                download
                className="inline-flex items-center gap-2 border border-[#1F2937] px-4 py-3 text-sm font-bold uppercase tracking-wider text-starlight transition-colors hover:border-pulsar hover:text-pulsar"
              >
                <FileJson size={16} />
                swagger.json
              </a>
              <span className="text-sm text-orbit">
                {spec?.info?.version ? `v${spec.info.version}` : ""}
              </span>
            </motion.div>

            <motion.a
              href="#guides"
              initial={reducedMotion ? {} : { opacity: 0 }}
              animate={reducedMotion ? {} : { opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-orbit transition-colors hover:text-pulsar"
            >
              <span>Read</span>
              <ArrowDown className="size-4 animate-bounce" />
            </motion.a>
          </div>
        </section>

        {/* Content grid */}
        <div className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-6 py-16 md:px-8">
          <Sidebar active={active} groups={groups} />

          <div className="min-w-0 flex-1 lg:max-w-3xl xl:max-w-4xl">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="mb-6 inline-flex items-center gap-2 border border-[#1F2937] px-3 py-2 text-xs font-bold uppercase tracking-wider text-orbit transition-colors hover:border-pulsar hover:text-pulsar lg:hidden"
            >
              <Menu size={16} />
              Menu
            </button>

            {/* Getting started */}
            <section id="guides" className="mb-20 scroll-mt-28">
              <motion.div {...reveal()}>
                <p className="label-brutal mb-2">Getting started</p>
                <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-starlight md:text-4xl">
                  How it works
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-slate">
                  Point Nova at your OpenAPI spec and it renders a complete documentation site. No
                  backend required — the build is static and the spec is fetched at runtime.
                </p>
              </motion.div>

              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {guides.map((g, i) => (
                  <motion.div key={g.title} {...reveal(i * 0.1)}>
                    <BrutalistCard accent={g.accent} className="h-full">
                      <div className="mb-4 flex h-10 w-10 items-center justify-center border border-[#1F2937] text-pulsar">
                        <g.icon size={20} />
                      </div>
                      <h3 className="mb-2 font-heading text-sm font-black uppercase tracking-wide text-starlight">
                        {g.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate">{g.body}</p>
                    </BrutalistCard>
                  </motion.div>
                ))}
              </div>

              <motion.div
                {...reveal(0.4)}
                className="mt-10 border border-[#1F2937] bg-[#111827] p-6"
              >
                <p className="label-brutal mb-4">Base URL</p>
                <CodeBlock code={baseUrl} />
                <p className="mt-4 text-sm text-slate">
                  All endpoints expect and return JSON unless otherwise noted. Update this value in{" "}
                  <code className="rounded bg-[#0B0F19] px-1 py-0.5 font-mono text-pulsar">src/lib/config.ts</code>.
                </p>
              </motion.div>
            </section>

            {/* Data models */}
            <section id="models" className="mb-20 scroll-mt-28">
              <motion.div {...reveal()}>
                <p className="label-brutal mb-2">Data models</p>
                <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-starlight md:text-4xl">
                  Shapes the API understands
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-slate">
                  These models appear in requests and responses across the API. Every timestamp is
                  returned as an RFC3339 string.
                </p>
              </motion.div>

              <div className="mt-10 space-y-8">
                {Object.entries(definitions).map(([name, def], i) => (
                  <motion.div key={name} {...reveal(i * 0.05)}>
                    <div className="mb-3 flex items-center gap-3">
                      <Boxes size={18} className="text-pulsar" />
                      <h3 className="font-heading text-lg font-black uppercase tracking-wide text-starlight">
                        {name}
                      </h3>
                    </div>
                    <ModelTable def={def as SwaggerDefinition} spec={spec || {}} />
                  </motion.div>
                ))}
              </div>
            </section>

            {/* API reference */}
            <section id="reference" className="scroll-mt-28">
              <motion.div {...reveal()}>
                <p className="label-brutal mb-2">API reference</p>
                <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-starlight md:text-4xl">
                  Endpoints
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-slate">
                  Search paths, summaries, or descriptions. Click any endpoint to switch between
                  request, success, and error tabs. All examples are generated from the OpenAPI spec.
                </p>
              </motion.div>

              <div className="relative mb-10 mt-8">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-orbit" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search endpoints..."
                  className="w-full border border-[#1F2937] bg-[#0B0F19] py-3 pl-10 pr-4 text-sm text-starlight placeholder:text-orbit focus:border-pulsar focus:outline-none"
                />
              </div>

              {loading && (
                <div className="py-24 text-center text-orbit">
                  <Terminal className="mx-auto mb-4 animate-pulse" size={32} />
                  <p className="text-sm uppercase tracking-widest">Loading API spec...</p>
                </div>
              )}

              {error && !loading && (
                <div className="border-l-2 border-mars bg-mars/10 p-6 text-starlight">
                  <p className="mb-2 text-sm font-black uppercase tracking-wide text-mars">Failed to load spec</p>
                  <p className="text-sm text-orbit">{error}</p>
                </div>
              )}

              {!loading && !error && spec && (
                <div className="space-y-14">
                  {filteredGroups.map(([tag, operations], gi) => (
                    <div
                      key={tag}
                      id={`group-${tag}`}
                      className="scroll-mt-28"
                    >
                      <div className="mb-6 flex items-center gap-3">
                        <LayoutGrid size={18} className="text-pulsar" />
                        <h3 className="text-xl font-black uppercase tracking-wide text-starlight">/// {tag}</h3>
                      </div>
                      <div className="space-y-4">
                        {operations.map((op, oi) => (
                          <EndpointCard
                            key={`${tag}-${op.method}-${op.path}-${oi}`}
                            spec={spec}
                            op={op}
                            index={oi}
                          />
                        ))}
                      </div>
                    </div>
                  ))}

                  {filteredGroups.length === 0 && (
                    <div className="border border-[#1F2937] bg-[#0B0F19] p-10 text-center">
                      <p className="font-heading text-sm font-black uppercase tracking-wide text-starlight">
                        No endpoints match &quot;{search}&quot;
                      </p>
                      <p className="mt-2 text-sm text-orbit">Try a different term or clear the search.</p>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Errors */}
            <section id="errors" className="mb-20 mt-20 scroll-mt-28">
              <motion.div {...reveal()}>
                <p className="label-brutal mb-2">Errors</p>
                <h2 className="font-heading text-3xl font-black uppercase tracking-tight text-starlight md:text-4xl">
                  When things go wrong
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-slate">
                  The API returns a consistent error envelope so clients can react programmatically.
                  Update these codes in{" "}
                  <code className="rounded bg-[#0B0F19] px-1 py-0.5 font-mono text-pulsar">src/lib/config.ts</code>{" "}
                  to match your backend.
                </p>
              </motion.div>

              <motion.div
                {...reveal(0.1)}
                className="mt-10 grid gap-6 lg:grid-cols-2"
              >
                <div className="border border-[#1F2937] bg-[#080b14] p-5">
                  <p className="label-brutal mb-3">Error envelope</p>
                  <CodeBlock
                    code={JSON.stringify(
                      {
                        code: "unauthorized",
                        message: "You need to be signed in to do that.",
                      },
                      null,
                      2
                    )}
                  />
                </div>

                <div className="overflow-hidden border border-[#1F2937]">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#1F2937] bg-[#111827]">
                      <tr>
                        <th className="px-4 py-3 text-xs font-black uppercase tracking-wider text-orbit">Code</th>
                        <th className="px-4 py-3 text-xs font-black uppercase tracking-wider text-orbit">HTTP</th>
                        <th className="px-4 py-3 text-xs font-black uppercase tracking-wider text-orbit">Meaning</th>
                      </tr>
                    </thead>
                    <tbody>
                      {errorCodes.map((e, i) => (
                        <tr
                          key={e.code}
                          className={i % 2 === 0 ? "bg-[#0B0F19]" : "bg-[#111827]/50"}
                        >
                          <td className="px-4 py-3 font-mono text-starlight">{e.code}</td>
                          <td className="px-4 py-3 font-mono text-pulsar">{e.status}</td>
                          <td className="px-4 py-3 text-orbit">{e.meaning}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
