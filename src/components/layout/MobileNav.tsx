"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { navItems } from "@/data/nav";
import { isActiveNav } from "@/lib/isActiveNav";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  // Which item's sub-list is expanded in the mobile menu (e.g. "/specialities"). Collapsed by default.
  const [expanded, setExpanded] = useState<string | null>(null);
  const close = () => {
    setOpen(false);
    setExpanded(null);
  };
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setExpanded(null);
    };
    // The header height changes with screen width, so start the menu exactly at the header's bottom edge.
    const header = document.querySelector("header");
    const syncHeaderHeight = () => {
      if (header) document.documentElement.style.setProperty("--header-h", `${Math.round(header.getBoundingClientRect().bottom)}px`);
    };
    if (open) {
      syncHeaderHeight();
      window.addEventListener("resize", syncHeaderHeight);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", syncHeaderHeight);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => (open ? close() : setOpen(true))}
        className="rounded-full p-2.5 text-ink-900 hover:bg-brand-50"
      >
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      {/* Rendered into <body>: the header's backdrop-blur would otherwise make "fixed" relative to the header,
          shrinking the panel to a thin strip under it. */}
      {open && createPortal(
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-[var(--header-h,8rem)] z-50 overflow-y-auto bg-white p-5"
          onClick={(e) => (e.target as HTMLElement).closest("a") && close()}
        >
          <ul className="space-y-1">
            {navItems.map((item) => {
              const active = isActiveNav(pathname, item.href);
              const isOpen = expanded === item.href;
              const subId = `mobile-sub-${item.href.replace(/\W+/g, "") || "home"}`;
              return (
                <li key={item.href}>
                  <div className={`flex items-center rounded-xl ${active ? "bg-brand-50" : ""}`}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex-1 rounded-xl px-3 py-3 text-lg font-bold hover:bg-brand-50 ${active ? "text-brand-700" : "text-ink-900"}`}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={subId}
                        aria-label={`${isOpen ? "Hide" : "Show"} ${item.label} list`}
                        onClick={() => setExpanded(isOpen ? null : item.href)}
                        className="mr-1 flex h-10 w-10 items-center justify-center rounded-full text-ink-900 hover:bg-brand-100"
                      >
                        <ChevronDown aria-hidden className={`h-5 w-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>
                  {item.children && (
                    // Height animates via grid rows; `inert` keeps hidden links out of the tab order.
                    <div
                      id={subId}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden" inert={!isOpen}>
                        <ul className="ml-3 border-l border-brand-100 pl-3">
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} className="block py-1.5 text-ink-700">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <Link href="/appointment" className="mt-6 block rounded-full bg-brand-600 px-6 py-3 text-center font-semibold text-white">
            Book Appointment
          </Link>
        </nav>,
        document.body,
      )}
    </div>
  );
}
