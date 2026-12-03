import Link from "next/link";
import type { ReactNode } from "react";
import {
  BellIcon,
  ChildrenIcon,
  HomeIcon,
  LogoutIcon,
  PlusIcon,
  SunIcon,
  UserIcon,
} from "@/components/icons";

export type SidebarSection = "feed" | "kids" | "notices" | "account";

type SidebarProps = {
  className?: string;
  onNavigate?: () => void;
  active?: SidebarSection;
};

type NavLinkProps = {
  href: string;
  label: string;
  icon: ReactNode;
  active?: boolean;
  onNavigate?: () => void;
};

const NavLink = ({ href, label, icon, active = false, onNavigate }: NavLinkProps) => {
  const className = `flex items-center gap-3 rounded-xl px-3 py-[11px] text-[14.5px] ${
    active
      ? "bg-brand-soft font-extrabold text-brand"
      : "font-semibold text-nav-text"
  }`;

  if (href.startsWith("#") || href === "#") {
    return (
      <a
        href={href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={className}
      >
        {icon}
        {label}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={className}
    >
      {icon}
      {label}
    </Link>
  );
};

export function Sidebar({
  className = "",
  onNavigate,
  active = "feed",
}: SidebarProps) {
  return (
    <aside
      className={`sticky top-0 flex h-screen w-[248px] shrink-0 flex-col border-r border-line bg-surface px-4 py-6 ${className}`}
    >
      <a
        href="#"
        onClick={onNavigate}
        className="flex items-center gap-[11px] px-2 pt-1 pb-[22px]"
      >
        <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[12px] bg-[linear-gradient(155deg,#F8C3A8,#F2937A)]">
          <SunIcon />
        </span>
        <span>
          <span className="block font-display text-[17px] leading-none font-semibold text-ink">
            OpenDayCare
          </span>
          <span className="mt-[2px] block text-[11.5px] text-muted-soft">
            Sala Soles
          </span>
        </span>
      </a>

      <a
        href="#"
        onClick={onNavigate}
        className="mb-[18px] flex w-full items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] p-3 text-[14.5px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(238,129,100,.75)]"
      >
        <PlusIcon /> Nueva publicación
      </a>

      <nav aria-label="Navegación principal" className="flex flex-1 flex-col gap-1">
        <NavLink
          href="/feed"
          label="Feed"
          icon={<HomeIcon />}
          active={active === "feed"}
          onNavigate={onNavigate}
        />
        <NavLink
          href="/kids"
          label="Niños"
          icon={<ChildrenIcon />}
          active={active === "kids"}
          onNavigate={onNavigate}
        />
        <NavLink
          href="#"
          label="Avisos"
          icon={<BellIcon />}
          active={active === "notices"}
          onNavigate={onNavigate}
        />
        <NavLink
          href="#"
          label="Mi cuenta"
          icon={<UserIcon />}
          active={active === "account"}
          onNavigate={onNavigate}
        />
      </nav>

      <div className="mt-[10px] border-t border-line pt-[14px]">
        <div className="flex items-center gap-[11px] px-2 py-[6px]">
          <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#F2937A] font-display text-[16px] font-semibold text-white">
            C
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[14px] font-extrabold text-ink">
              Caro Giménez
            </span>
            <span className="block text-[12px] text-muted-soft">
              Maestra · Soles
            </span>
          </span>
          <Link
            href="/"
            onClick={onNavigate}
            title="Cerrar sesión"
            aria-label="Cerrar sesión"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-canvas text-muted"
          >
            <LogoutIcon />
          </Link>
        </div>
      </div>
    </aside>
  );
}
