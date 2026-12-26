"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Passa de um item ao outro sozinho, só enquanto a parte está na tela.
 * Para de vez quando a pessoa escolhe algo e nem começa com "reduzir movimento" ligado.
 */
export function useAuto(total: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [visivel, setVisivel] = useState(false);
  const [parado, setParado] = useState(true);
  const [pausa, setPausa] = useState(false);
  const tocando = visivel && !parado && !pausa;

  useEffect(() => {
    setParado(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!tocando) return;
    const t = setTimeout(() => setI((v) => (v + 1) % total), ms);
    return () => clearTimeout(t);
  }, [tocando, i, total, ms]);

  return {
    ref,
    i,
    visivel,
    tocando,
    parado,
    setParado,
    /** Escolha da pessoa: vai ao item e desliga o automático. */
    escolher: (n: number) => { setI((n + total) % total); setParado(true); },
    recomecar: () => { setI(0); setParado(false); },
    /** Passar o mouse por cima só pausa. */
    pausar: { onPointerEnter: () => setPausa(true), onPointerLeave: () => setPausa(false) },
  };
}
