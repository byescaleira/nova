"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Rocket } from "lucide-react";
import { projectName, projectLinks } from "@/lib/config";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-[#1F2937] bg-[#0B0F19] transition-all duration-200 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 font-heading text-lg font-black uppercase tracking-tight text-[#F8FAFC] transition-colors hover:text-[#FF6B00]"
        >
          <span className="flex h-10 w-10 items-center justify-center border border-[#1F2937] text-[#FF6B00]">
            <Rocket size={20} />
          </span>
          {projectName}
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href={projectLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold uppercase tracking-[0.15em] text-[#94A3B8] transition-colors hover:text-[#FF6B00]"
          >
            GitHub
          </Link>
        </nav>
      </div>
    </header>
  );
}
