"use client";

import Link from "next/link";
import { projectName, projectLinks } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1F2937] bg-[#0B0F19] px-6 py-12 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-heading text-sm font-black uppercase tracking-wide text-[#F8FAFC]">
            {projectName}
          </p>
          <p className="text-sm text-[#64748B]">
            © {year} byescaleira. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href={projectLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-brutal"
          >
            GitHub
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl text-center">
        <p className="text-xs font-mono uppercase tracking-wider text-[#64748B]">
          Brutalist edition · Built with Next.js, Tailwind CSS, Framer Motion
        </p>
      </div>
    </footer>
  );
}
