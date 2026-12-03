import { ChevronRightIcon } from "@/components/icons";
import { formatParentsCount, type Kid } from "@/lib/kids";

type KidCardProps = {
  kid: Kid;
};

export function KidCard({ kid }: KidCardProps) {
  return (
    <a
      href={`/kids/${kid.id}`}
      className="flex min-w-0 items-center gap-[14px] rounded-[18px] border border-line bg-surface p-4 shadow-[0_4px_14px_-12px_rgba(120,90,60,.5)] transition duration-150 hover:-translate-y-0.5 hover:border-[#F2A78E]"
    >
      <span
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-[19px] font-semibold"
        style={{
          backgroundColor: kid.avatarBackground,
          color: kid.avatarColor,
        }}
      >
        {kid.name.charAt(0)}
      </span>

      <span className="min-w-0 flex-1">
        <span className="block font-display text-[16px] font-semibold text-ink">
          {kid.name}
        </span>
        <span className="block text-[13px] text-muted-soft">
          {kid.age} años · {formatParentsCount(kid.parentsCount)}
        </span>
      </span>

      {kid.badge ? (
        <span
          className="shrink-0 rounded-full px-[9px] py-[5px] text-[11px] font-extrabold"
          style={{
            backgroundColor: kid.badge.background,
            color: kid.badge.color,
          }}
        >
          {kid.badge.label}
        </span>
      ) : (
        <ChevronRightIcon className="shrink-0 text-[#CBB89F]" />
      )}
    </a>
  );
}
