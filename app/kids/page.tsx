import { KidCard } from "@/components/kid-card";
import { MobileNav } from "@/components/mobile-nav";
import { Sidebar } from "@/components/sidebar";
import { PlusIcon, SearchIcon } from "@/components/icons";
import { kids } from "@/lib/kids";

export default function KidsPage() {
  return (
    <div className="flex h-screen bg-canvas text-ink">
      <Sidebar active="kids" className="hidden md:flex" />

      <div className="flex min-w-0 flex-1 flex-col">
        <MobileNav active="kids" className="md:hidden" />

        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[880px] px-5 pt-[34px] pb-20 md:px-10">
            <div className="mb-[22px] flex items-end justify-between gap-4">
              <div>
                <div className="mb-1 text-[12.5px] font-extrabold tracking-[0.8px] text-brand">
                  GESTIÓN
                </div>
                <h1 className="font-display text-[30px] font-semibold text-ink">
                  Niños
                </h1>
              </div>

              <a
                href="#"
                className="flex items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] px-[18px] py-[11px] text-[14.5px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(238,129,100,.7)]"
              >
                <PlusIcon />
                Agregar niño
              </a>
            </div>

            <label className="mb-[22px] flex items-center gap-[11px] rounded-[14px] border border-line bg-surface px-4 py-3">
              <SearchIcon className="text-[#B0A290]" />
              <span className="sr-only">Buscar niño</span>
              <input
                type="search"
                placeholder="Buscar niño…"
                className="min-w-0 flex-1 border-none bg-transparent text-[15px] text-ink placeholder:text-[#B6A99B] focus:outline-none"
              />
            </label>

            <div className="mb-[14px] flex items-center gap-3">
              <span className="text-[12.5px] font-extrabold tracking-[0.8px] text-ink">
                SALA SOLES
              </span>
              <span className="text-[13px] text-muted-soft">
                {kids.length} niños
              </span>
              <span className="h-px flex-1 bg-divider" />
            </div>

            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              {kids.map((kid) => (
                <KidCard key={kid.id} kid={kid} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
