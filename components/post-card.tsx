import { CommentIcon, HeartIcon, MegaphoneIcon, PhotoIcon } from "@/components/icons";

export type Post = {
  author: string;
  initial: string;
  avatarBg: string;
  avatarColor: string;
  time: string;
  kind: "LOGRO" | "ACTIVIDAD" | "ANUNCIO";
  audience: string;
  body: string;
  photoLabel?: string;
  likes: number;
  comments: number;
};

const kindStyles: Record<
  Post["kind"],
  { badge: string; dot: string; text: string }
> = {
  LOGRO: {
    badge: "bg-[#CFEBD8]",
    dot: "bg-[#3E9B6C]",
    text: "text-[#3E9B6C]",
  },
  ACTIVIDAD: {
    badge: "bg-[#C7E7F1]",
    dot: "bg-[#2E89A6]",
    text: "text-[#2E89A6]",
  },
  ANUNCIO: {
    badge: "bg-[#CCD8F4]",
    dot: "bg-[#4E72C8]",
    text: "text-[#4E72C8]",
  },
};

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  const style = kindStyles[post.kind];

  return (
    <article className="rounded-[20px] border border-line bg-surface px-[22px] py-[20px] shadow-[0_4px_16px_-12px_rgba(120,90,60,.5)]">
      <div className="mb-[14px] flex items-center gap-3">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-[17px] font-semibold"
          style={{ backgroundColor: post.avatarBg, color: post.avatarColor }}
        >
          {post.initial ? post.initial : <MegaphoneIcon />}
        </div>

        <div className="min-w-0 flex-1">
          <div className="font-display text-[16.5px] font-semibold text-ink">
            {post.author}
          </div>
          <div className="text-[12.5px] text-muted-soft">
            {post.time} · publicado por vos
          </div>
        </div>

        <div
          className={`flex items-center gap-[7px] rounded-full px-3 py-[6px] ${style.badge}`}
        >
          <span className={`h-2 w-2 rounded-full ${style.dot}`} />
          <span
            className={`text-[12px] font-extrabold tracking-[0.5px] ${style.text}`}
          >
            {post.kind}
          </span>
        </div>
      </div>

      <div className="mb-[10px] text-[12.5px] text-muted-soft">
        Para: {post.audience}
      </div>

      <p className="text-[15.5px] leading-[1.55] text-body-text">{post.body}</p>

      {post.photoLabel && (
        <a
          href="#"
          className="mt-[14px] flex h-[200px] flex-col items-center justify-center gap-2 rounded-[16px] border-[1.5px] border-dashed border-photo-border bg-photo-bg text-photo-text"
        >
          <PhotoIcon />
          <span className="text-[13.5px]">{post.photoLabel}</span>
        </a>
      )}

      <div className="mt-4 flex items-center gap-[18px] border-t border-card-divider pt-[14px]">
        <span className="flex items-center gap-[7px] text-[14px] font-bold text-[#E0654A]">
          <HeartIcon />
          {post.likes}
        </span>
        <a
          href="#"
          className="flex items-center gap-[7px] text-[14px] font-bold text-muted"
        >
          <CommentIcon />
          {post.comments}
        </a>
        <span className="flex-1" />
        <a href="#" className="text-[14px] font-extrabold text-[#C5503A]">
          Editar
        </a>
      </div>
    </article>
  );
}
