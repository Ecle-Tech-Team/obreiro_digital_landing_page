"use client";

import Telas, { Celular, Computador } from "./Telas";
import { useAuto } from "./useAuto";

// Cada par mostra os dois lados do mesmo assunto.
const PARES = [
  ["pc-inicio", "cl-inicioMobile"],
  ["pc-escalas", "cl-escalasMobile"],
  ["pc-eventos", "cl-eventosMobile"],
  ["pc-visitantes", "cl-visitantesMobile"],
];

/** Computador e celular do topo: trocam de tela juntos e acompanham o mouse. */
export default function Aparelhos() {
  const { ref, i } = useAuto(PARES.length, 4200);
  const [pc, cel] = PARES[i];

  const inclinar = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", String((e.clientX - r.left) / r.width - 0.5));
    e.currentTarget.style.setProperty("--my", String((e.clientY - r.top) / r.height - 0.5));
  };
  const soltar = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--mx", "0");
    e.currentTarget.style.setProperty("--my", "0");
  };

  return (
    <div className="mk" ref={ref} onPointerMove={inclinar} onPointerLeave={soltar}>
      <div className="mk-a">
        <Computador><Telas id={pc} largura={1200} altura={750} sizes="(max-width: 1100px) 90vw, 600px" priority /></Computador>
      </div>
      <div className="mk-b">
        <Celular><Telas id={cel} largura={390} altura={844} sizes="260px" priority /></Celular>
      </div>
    </div>
  );
}
