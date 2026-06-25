"use client";

import { navItems } from "@/lib/config";

export function Sidebar({
  active,
  groups,
}: {
  active: string;
  groups: [string, unknown[]][];
}) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 lg:block lg:w-64">
      <p className="label-brutal mb-4">On this page</p>
      <ul className="space-y-1 border-l border-[#1F2937] pl-4">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => scrollTo(item.id)}
              className={`block w-full text-left text-sm transition-colors ${
                active === item.id
                  ? "font-bold text-pulsar"
                  : "text-orbit hover:text-starlight"
              }`}
            >
              {item.label}
            </button>
          </li>
        ))}
        {groups.map(([tag]) => (
          <li key={tag} className="pl-3">
            <button
              onClick={() => scrollTo(`group-${tag}`)}
              className={`block w-full text-left text-xs transition-colors ${
                active === `group-${tag}`
                  ? "font-bold text-pulsar"
                  : "text-orbit hover:text-starlight"
              }`}
            >
              /// {tag}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
