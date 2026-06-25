"use client";

import { AnimatePresence, motion } from "framer-motion";
import { navItems } from "@/lib/config";

export function MobileNav({
  active,
  groups,
  open,
  onClose,
}: {
  active: string;
  groups: [string, unknown[]][];
  open: boolean;
  onClose: () => void;
}) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-void/80 backdrop-blur-sm lg:hidden"
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.25 }}
            className="fixed top-0 left-0 bottom-0 z-50 w-72 border-r border-[#1F2937] bg-[#0B0F19] p-6 lg:hidden"
          >
            <p className="label-brutal mb-4">On this page</p>
            <ul className="space-y-3 border-l border-[#1F2937] pl-4">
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
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
