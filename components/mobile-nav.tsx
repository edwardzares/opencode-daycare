"use client";

import { useEffect, useState } from "react";
import { SunIcon } from "@/components/icons";
import { Sidebar, type SidebarSection } from "@/components/sidebar";

type MobileNavProps = {
  className?: string;
  active?: SidebarSection;
};

const DRAWER_ID = "mobile-nav-drawer";

export function MobileNav({ className = "", active }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-surface px-4 md:hidden ${className}`}
      >
        <a href="#" className="flex items-center gap-[11px]">
          <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[12px] bg-[linear-gradient(155deg,#F8C3A8,#F2937A)]">
            <SunIcon />
          </span>
          <span className="font-display text-[17px] leading-none font-semibold text-ink">
            OpenDayCare
          </span>
        </a>

        <div className="flex items-center gap-2">
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#F2937A] font-display text-[15px] font-semibold text-white">
            C
          </span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={open}
            aria-controls={DRAWER_ID}
            className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-canvas text-muted"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      <div
        onClick={close}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-200 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        id={DRAWER_ID}
        role="dialog"
        aria-label="Menú principal"
        aria-modal={open}
        inert={!open}
        className={`fixed inset-y-0 left-0 z-50 transition-transform duration-200 ease-out md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar onNavigate={close} active={active} className="shadow-2xl" />
      </div>
    </>
  );
}
