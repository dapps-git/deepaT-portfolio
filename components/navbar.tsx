"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/site-data";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .filter((item) => !item.href)
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.45 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const className = solid
    ? "bg-black/85 border-b border-white/10 backdrop-blur-md"
    : "bg-transparent";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${className}`}>
      <nav className="section-shell flex h-20 items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-wide">
          COSMOTECH <span className="text-[#F27144]">ENGINEERING</span>
        </Link>

        <button
          aria-label="Toggle menu"
          className="rounded-md border border-white/20 p-2 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="block h-[2px] w-5 bg-white" />
          <span className="mt-1 block h-[2px] w-5 bg-white" />
          <span className="mt-1 block h-[2px] w-5 bg-white" />
        </button>

        <ul className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href ?? `/#${item.id}`}
                className={`text-sm font-medium transition hover:text-[#F27144] ${
                  active === item.id ? "text-[#F27144]" : "text-white"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-black/95 px-4 py-4 md:hidden">
          <ul className="space-y-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href ?? `/#${item.id}`}
                  className="text-sm"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
