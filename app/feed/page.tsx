import type { Metadata } from "next";
import { CameraIcon } from "@/components/icons";
import { MobileNav } from "@/components/mobile-nav";
import { PostCard, type Post } from "@/components/post-card";
import { Sidebar } from "@/components/sidebar";

const posts: Post[] = [
  {
    author: "Mateo",
    initial: "M",
    avatarBg: "#A9D9E8",
    avatarColor: "#1F7A93",
    time: "14:20",
    kind: "LOGRO",
    audience: "familia de Mateo",
    body: "¡Usó el orinal solito por primera vez! Estaba feliz de contárselo a todos. Un gran paso.",
    likes: 3,
    comments: 1,
  },
  {
    author: "Mateo",
    initial: "M",
    avatarBg: "#A9D9E8",
    avatarColor: "#1F7A93",
    time: "09:40",
    kind: "ACTIVIDAD",
    audience: "familia de Mateo",
    body: "Pintamos con témperas esta mañana. Mateo eligió el azul para todo y se concentró un montón mezclando colores.",
    photoLabel: "Foto · pintando con témperas",
    likes: 5,
    comments: 2,
  },
  {
    author: "Anuncio general",
    initial: "",
    avatarBg: "#CCD8F4",
    avatarColor: "#4E72C8",
    time: "07:50",
    kind: "ANUNCIO",
    audience: "toda la sala",
    body: "El viernes salimos al parque por la mañana. Recuerden mandar gorra y una botellita de agua.",
    likes: 8,
    comments: 0,
  },
];

export const metadata: Metadata = {
  title: "Feed · OpenDayCare",
};

export default function FeedPage() {
  return (
    <div className="flex h-screen bg-canvas text-ink">
      <Sidebar className="hidden md:flex" />

      <div className="flex min-w-0 flex-1 flex-col">
        <MobileNav className="md:hidden" />

        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[760px] px-5 pt-[34px] pb-20 md:px-10">
            <div className="mb-6">
              <div className="mb-1 text-[12.5px] font-extrabold tracking-[0.8px] text-brand">
                GUARDERÍA · SALA SOLES
              </div>
              <h1 className="font-display text-[30px] font-semibold text-ink">
                Buenas, Caro
              </h1>
              <p className="mt-[5px] text-[14.5px] text-muted">
                12 niños · martes 17 jun
              </p>
            </div>

            <a
              href="#"
              className="mb-6 flex items-center gap-[14px] rounded-[18px] border border-line bg-surface px-[18px] py-[14px] shadow-[0_4px_14px_-10px_rgba(120,90,60,.4)]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2937A] font-display text-[16px] font-semibold text-white">
                C
              </span>
              <span className="flex-1 text-[15px] text-muted-soft">
                Compartí un momento…
              </span>
              <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[12px] bg-brand-soft text-[#E0654A]">
                <CameraIcon />
              </span>
            </a>

            <div className="mb-[14px] flex items-center gap-[14px]">
              <span className="text-[12.5px] font-extrabold tracking-[0.8px] text-label">
                PUBLICADO HOY
              </span>
              <span className="h-px flex-1 bg-divider" />
            </div>

            <div className="flex flex-col gap-4">
              {posts.map((post) => (
                <PostCard key={`${post.author}-${post.time}`} post={post} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
