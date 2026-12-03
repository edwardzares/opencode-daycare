"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

export function LoginForm() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/feed");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-2 text-[12px] font-bold tracking-[0.7px] text-[#94887B]">
        EMAIL
      </div>
      <input
        type="email"
        required
        placeholder="tu@email.com"
        className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[14px] text-[15px] text-[#3F362E] placeholder:text-[#B6A99B] focus:outline-none"
      />

      <div className="mb-2 text-[12px] font-bold tracking-[0.7px] text-[#94887B]">
        CONTRASEÑA
      </div>
      <input
        type="password"
        required
        placeholder="••••••••"
        className="mb-[10px] w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[14px] text-[15px] text-[#3F362E] placeholder:text-[#B6A99B] focus:outline-none"
      />

      <div className="mb-5 text-right">
        <a
          href="#"
          className="cursor-pointer text-[13.5px] font-bold text-[#C5503A]"
        >
          ¿Olvidaste tu contraseña?
        </a>
      </div>

      <button
        type="submit"
        className="block w-full cursor-pointer rounded-[15px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] px-4 py-[15px] text-center text-[16px] font-extrabold text-white shadow-[0_10px_22px_-8px_rgba(238,129,100,.7)]"
      >
        Iniciar sesión
      </button>

      <p className="mt-6 mb-0 text-center text-[14.5px] text-[#94887B]">
        ¿Te invitó la guardería?{" "}
        <Link href="/activate-account" className="font-extrabold text-[#C5503A]">
          Activá tu cuenta
        </Link>
      </p>
    </form>
  );
}
