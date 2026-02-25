"use client";

import { useState } from "react";
import Link from "next/link";
import type { WPMenuItem } from "@/lib/wordpress/types";
import clsx from "clsx";

interface NavigationMainProps {
  items: WPMenuItem[];
  logo?: React.ReactNode;
}

export function NavigationMain({ items, logo }: NavigationMainProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-[1920px] items-center justify-between px-sm py-xs desktop:px-md">
        {/* Logo */}
        <Link href="/" className="relative z-50">
          {logo ?? (
            <span className="text-xl font-bold text-black">Logo</span>
          )}
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-sm desktop:flex">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={item.path || item.url}
                target={item.target || undefined}
                className="text-sm font-medium text-black transition-colors hover:text-blue"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Burger toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-50 flex h-10 w-10 items-center justify-center desktop:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          <div className="flex w-6 flex-col gap-1.5">
            <span
              className={clsx(
                "h-0.5 w-full bg-black transition-transform",
                isOpen && "translate-y-2 rotate-45"
              )}
            />
            <span
              className={clsx(
                "h-0.5 w-full bg-black transition-opacity",
                isOpen && "opacity-0"
              )}
            />
            <span
              className={clsx(
                "h-0.5 w-full bg-black transition-transform",
                isOpen && "-translate-y-2 -rotate-45"
              )}
            />
          </div>
        </button>

        {/* Mobile overlay */}
        <div
          className={clsx(
            "fixed inset-0 z-40 flex flex-col items-center justify-center bg-white transition-opacity desktop:hidden",
            isOpen
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          )}
        >
          <ul className="flex flex-col items-center gap-md">
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.path || item.url}
                  target={item.target || undefined}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-medium text-black transition-colors hover:text-blue"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
