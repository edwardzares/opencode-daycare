import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MobileNav } from "@/components/mobile-nav";
import { Sidebar } from "@/components/sidebar";
import {
  AlertTriangleIcon,
  ChevronLeftIcon,
  PlusThinIcon,
  SunIcon,
} from "@/components/icons";
import { getKidById, kids } from "@/lib/kids";

type KidProfilePageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return kids.map((kid) => ({ id: kid.id }));
}

const parentStatusStyles = {
  active: { background: "#CFEBD8", color: "#3E9B6C", label: "ACTIVA" },
  pending: { background: "#F7E7A6", color: "#9A7B1E", label: "PENDIENTE" },
};

export default function KidProfilePage({ params }: KidProfilePageProps) {
  return (
    <div className="flex h-screen bg-canvas text-ink">
      <Sidebar active="kids" className="hidden md:flex" />

      <div className="flex min-w-0 flex-1 flex-col">
        <MobileNav active="kids" className="md:hidden" />

        <main className="min-h-0 flex-1 overflow-y-auto">
          <Suspense fallback={<KidProfileFallback />}>
            <KidProfileContent params={params} />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

async function KidProfileContent({ params }: KidProfilePageProps) {
  const { id } = await params;
  const kid = getKidById(id);

  if (!kid) {
    notFound();
  }

  const infoRows = [
    { label: "Fecha de nacimiento", value: kid.birthDate },
    { label: "Sala", value: kid.classroom },
    { label: "Ingreso", value: kid.enrollmentDate },
  ];

  return (
    <div className="mx-auto w-full max-w-[820px] px-5 pt-[34px] pb-20 md:px-10">
      <a
        href="/kids"
        className="mb-5 flex items-center gap-[7px] text-[14px] font-bold text-muted"
      >
        <ChevronLeftIcon />
        Volver a Niños
      </a>

      <div className="flex flex-wrap items-start gap-[26px]">
        <div className="flex min-w-[300px] flex-1 flex-col gap-[18px]">
          <div className="flex items-center gap-[18px]">
            <span
              className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-full font-display text-[34px] font-semibold"
              style={{
                backgroundColor: kid.avatarBackground,
                color: kid.avatarColor,
              }}
            >
              {kid.name.charAt(0)}
            </span>

            <div className="flex-1">
              <h1 className="font-display text-[28px] font-semibold text-ink">
                {kid.name}
              </h1>
              <p className="mt-[3px] text-[15px] text-muted">
                {kid.age} años · Sala {kid.classroom}
              </p>
            </div>

            <a
              href="#"
              className="rounded-[12px] border-[1.5px] border-line bg-surface px-4 py-[9px] text-[14px] font-bold text-nav-text"
            >
              Editar
            </a>
          </div>

          <div className="flex gap-[14px] rounded-[16px] bg-[#FBDAD6] px-[18px] py-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-[#F4A8A0]">
              <AlertTriangleIcon />
            </span>
            <div>
              <div className="mb-0.5 text-[15px] font-extrabold text-[#C5413A]">
                Alergias y notas
              </div>
              <div className="text-[14.5px] leading-[1.5] text-[#B25249]">
                {kid.allergies}
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[16px] border border-line bg-surface">
            {infoRows.map((row, index) => (
              <div
                key={row.label}
                className={`flex justify-between px-[18px] py-[15px] ${
                  index < infoRows.length - 1
                    ? "border-b border-card-divider"
                    : ""
                }`}
              >
                <span className="text-[14.5px] text-muted">{row.label}</span>
                <span className="text-[14.5px] font-extrabold text-ink">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col gap-[14px] md:w-[300px] md:flex-none">
          <a
            href="#"
            className="flex w-full items-center justify-center gap-[9px] rounded-[14px] bg-ink p-[13px] text-[15px] font-extrabold text-white"
          >
            <SunIcon />
            Resumen del día
          </a>

          <div className="rounded-[16px] border border-line bg-surface px-[18px] py-4">
            <div className="mb-[14px] text-[12.5px] font-extrabold tracking-[0.8px] text-label">
              PADRES VINCULADOS
            </div>

            <div className="flex flex-col gap-[14px]">
              {kid.parents.length === 0 && (
                <p className="text-[14px] text-muted-soft">
                  Sin padres vinculados todavía.
                </p>
              )}

              {kid.parents.map((parent) => {
                const status = parentStatusStyles[parent.status];

                return (
                  <div key={parent.name} className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-[16px] font-semibold"
                      style={{
                        backgroundColor: parent.avatarBackground,
                        color: parent.avatarColor,
                      }}
                    >
                      {parent.name.charAt(0)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14.5px] font-extrabold text-ink">
                        {parent.name}
                      </span>
                      <span className="block text-[12.5px] text-muted-soft">
                        {parent.relation}
                      </span>
                    </span>
                    <span
                      className="shrink-0 rounded-full px-[9px] py-1 text-[10.5px] font-extrabold"
                      style={{
                        backgroundColor: status.background,
                        color: status.color,
                      }}
                    >
                      {status.label}
                    </span>
                  </div>
                );
              })}

              <a href="#" className="flex items-center gap-3 pt-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-dashed border-[#D8CBBA] text-[#B0A290]">
                  <PlusThinIcon />
                </span>
                <span className="text-[14.5px] font-extrabold text-[#C5503A]">
                  Vincular otro padre
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KidProfileFallback() {
  return (
    <div
      aria-busy="true"
      className="mx-auto w-full max-w-[820px] px-5 pt-[34px] pb-20 md:px-10"
    >
      <div className="mb-5 h-4 w-32 animate-pulse rounded-full bg-divider" />
      <div className="flex flex-wrap items-start gap-[26px]">
        <div className="flex min-w-[300px] flex-1 flex-col gap-[18px]">
          <div className="flex items-center gap-[18px]">
            <div className="h-[84px] w-[84px] shrink-0 animate-pulse rounded-full bg-[#E4D6C4]" />
            <div className="flex-1 space-y-2">
              <div className="h-7 w-52 animate-pulse rounded-full bg-divider" />
              <div className="h-4 w-36 animate-pulse rounded-full bg-[#EFE3D3]" />
            </div>
          </div>
          <div className="h-[92px] animate-pulse rounded-[16px] bg-[#F3D9D5]" />
          <div className="h-[172px] rounded-[16px] border border-line bg-surface" />
        </div>
        <div className="flex w-full flex-col gap-[14px] md:w-[300px] md:flex-none">
          <div className="h-[46px] animate-pulse rounded-[14px] bg-[#D9D0C5]" />
          <div className="h-[220px] rounded-[16px] border border-line bg-surface" />
        </div>
      </div>
    </div>
  );
}
