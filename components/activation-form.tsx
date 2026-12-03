"use client";

import type { FormEvent } from "react";

const activationInvite = {
  initial: "M",
  childName: "Mateo",
  room: "Sala Soles",
  code: "7K4P9",
  email: "lucia.fernandez@gmail.com",
} as const;

export function ActivationForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-[22px] flex items-center gap-[14px] rounded-[16px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[14px]">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#A9D9E8] font-display text-[19px] font-semibold text-[#1F7A93]">
          {activationInvite.initial}
        </div>
        <div>
          <div className="text-[13px] text-[#94887B]">Te invitaron a seguir a</div>
          <div className="font-display text-[17px] font-semibold text-[#3F362E]">
            {activationInvite.childName} · {activationInvite.room}
          </div>
        </div>
      </div>

      <div className="mb-2 text-[12px] font-bold tracking-[0.7px] text-[#94887B]">
        CÓDIGO DE INVITACIÓN
      </div>
      <input
        value={activationInvite.code}
        readOnly
        required
        className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[14px] font-display text-[18px] font-bold tracking-[3px] text-[#3F362E] focus:outline-none"
      />

      <div className="mb-2 text-[12px] font-bold tracking-[0.7px] text-[#94887B]">
        EMAIL
      </div>
      <input
        defaultValue={activationInvite.email}
        type="email"
        required
        className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[14px] text-[15px] text-[#3F362E] focus:outline-none"
      />

      <div className="mb-2 text-[12px] font-bold tracking-[0.7px] text-[#94887B]">
        CREAR CONTRASEÑA
      </div>
      <input
        type="password"
        required
        placeholder="••••••••"
        className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#F2A78E] bg-white px-4 py-[14px] text-[15px] text-[#3F362E] placeholder:text-[#B6A99B] focus:outline-none"
      />

      <div className="mb-6 flex cursor-default items-start gap-3 rounded-[14px] bg-[#FBF1D6] px-4 py-[14px]">
        <span className="mt-[1px] flex h-6 w-6 flex-none items-center justify-center rounded-[8px] bg-[#5FB97E]">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
        <span className="text-[14px] leading-[1.45] text-[#8A7234]">
          Autorizo a la guardería a tomar y compartir fotos de mi hijo dentro de
          la app.
        </span>
      </div>

      <button
        type="submit"
        className="block w-full cursor-pointer rounded-[15px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] px-4 py-[15px] text-center text-[16px] font-extrabold text-white shadow-[0_10px_22px_-8px_rgba(238,129,100,.7)]"
      >
        Activar mi cuenta
      </button>
    </form>
  );
}
