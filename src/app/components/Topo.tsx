"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Icone from "./Icone";
import { CADASTRAR, ENTRAR, SECOES } from "../links";

export default function Topo() {
  const [menu, setMenu] = useState(false);
  const [secao, setSecao] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (l) => l.forEach((e) => setSecao((s) => (e.isIntersecting ? `#${e.target.id}` : s === `#${e.target.id}` ? "" : s))),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECOES.forEach(([id]) => { const el = document.querySelector(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nv">
      <div className="wr">
        <a href="#topo" aria-label="Ceifeiro, início">
          <Image className="lg" src="/ceifeiro-logo.svg" alt="Ceifeiro" width={120} height={30} priority />
        </a>
        <nav className="nv-l" aria-label="Seções">
          {SECOES.map(([href, nome]) => (
            <a key={href} href={href} className={secao === href ? "on" : ""} aria-current={secao === href ? "true" : undefined}>{nome}</a>
          ))}
        </nav>
        <div className="nv-a">
          <a className="b gh" href={ENTRAR}>Entrar</a>
          <a className="b pri" href={CADASTRAR}>Começar agora</a>
        </div>
        <button
          type="button"
          className="nv-m"
          aria-label={menu ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menu}
          aria-controls="menu"
          onClick={() => setMenu(!menu)}
        >
          <Icone nome={menu ? "fechar" : "menu"} />
        </button>
      </div>
      <div id="menu" className={menu ? "nv-sheet on" : "nv-sheet"}>
        {SECOES.map(([href, nome]) => (
          <a key={href} className="lk" href={href} onClick={() => setMenu(false)}>{nome}</a>
        ))}
        <a className="b pri" href={CADASTRAR}>Começar agora</a>
        <a className="b ln" href={ENTRAR}>Entrar</a>
      </div>
    </header>
  );
}
