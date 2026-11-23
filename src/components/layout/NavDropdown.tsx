"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/data/nav";
import { isActiveNav } from "@/lib/isActiveNav";

/**
 * Header menu item with a hover/focus dropdown. Choosing an item closes the menu:
 * focus leaves the link and the menu stays hidden until the pointer leaves the item.
 */
export function NavDropdown({ item }: { item: NavItem }) {
  const [closed, setClosed] = useState(false);
  const active = isActiveNav(usePathname(), item.href);

  return (
    <li className="group relative" onMouseLeave={() => setClosed(false)}>
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={`relative block rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:bg-brand-50 hover:text-brand-700 ${
          active ? "bg-brand-50 text-brand-700" : "text-ink-700"
        }`}
      >
        {item.label}
        {/* Orange underline marks the current page */}
        <span
          aria-hidden
          className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-center rounded-full bg-brand-600 transition-transform duration-300 ${
            active ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </Link>
      {item.children && (
        <ul
          className={`invisible absolute left-0 top-full z-50 max-h-[70vh] min-w-64 overflow-auto rounded-2xl bg-white p-2 opacity-0 shadow-soft transition ${
            closed ? "" : "group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
          }`}
        >
          {item.children.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                onClick={(e) => {
                  setClosed(true);
                  e.currentTarget.blur();
                }}
                className="block rounded-xl px-3 py-2 text-sm text-ink-700 hover:bg-brand-50"
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
