"use client";

import dados from "../telas.json";
import Telas, { Celular, Computador } from "./Telas";
import { useAuto } from "./useAuto";

const F = dados.historia;
type Lado = "cel" | "pc";

// Um pedido de verdade, feito e entregue no sistema para estas capturas.
const PASSOS: { titulo: string; texto: string; lado: Lado; cel: string; pc: string; foco: number[]; botao: string }[] = [
  { titulo: "O ceifeiro pede", texto: "Na congregação, pelo celular: 12 sucos de uva para a ceia.", lado: "cel", cel: "h-c1", pc: "pc-pedidos", foco: F.c1, botao: "Enviar pedido" },
  { titulo: "A matriz recebe", texto: "O pedido aparece no painel, com a igreja e a data.", lado: "pc", cel: "h-c2", pc: "h-p1", foco: F.p1, botao: "Entregar" },
  { titulo: "O pastor entrega", texto: "Marca a entrega com a data, ou recusa explicando o motivo.", lado: "pc", cel: "h-c2", pc: "h-p2", foco: F.p2, botao: "Confirmar entrega" },
  { titulo: "Todos ficam sabendo", texto: "Quem pediu vê “Entregue” no celular. Sem ligação e sem papel.", lado: "cel", cel: "h-c4", pc: "h-p3", foco: F.c4, botao: "Ver de novo" },
];

export default function Historia() {
  const auto = useAuto(PASSOS.length, 5000);
  const p = PASSOS[auto.i];
  const [x, y, w, h] = auto.i === 2 ? F.p2 : F.p1;
  const seguir = () => (auto.i === PASSOS.length - 1 ? auto.recomecar() : auto.escolher(auto.i + 1));
  const alvo = (lado: Lado) => (p.lado === lado ? { foco: p.foco, focoNome: p.botao, onFoco: seguir } : {});

  return (
    <section className="sec ht" id="na-pratica">
      <div className="wr">
        <div className="sh c">
          <span className="eb">Na prática</span>
          <h2 className="h2">Um toque no celular, e a matriz já sabe</h2>
          <p className="sub">Acompanhe um pedido de material, da congregação à sede. Toque no destaque verde para avançar.</p>
        </div>

        <div ref={auto.ref} {...auto.pausar}>
          <ol className="ht-p">
            {PASSOS.map((passo, n) => (
              <li key={passo.titulo}>
                <button type="button" className={n === auto.i ? "on" : n < auto.i ? "ok" : ""} aria-current={n === auto.i ? "step" : undefined} onClick={() => auto.escolher(n)}>
                  <i className="ht-b">
                    {n === auto.i && <span key={auto.i} className={auto.parado ? "cheia" : ""} style={{ animationPlayState: auto.tocando ? "running" : "paused" }} />}
                  </i>
                  <b>{passo.titulo}</b>
                  <span>{passo.texto}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className={`ht-c no-${p.lado}`}>
            <Celular><Telas id={p.cel} largura={390} altura={844} sizes="260px" {...alvo("cel")} /></Celular>
            <div className="ht-f" aria-hidden="true">
              {(auto.i === 1 || auto.i === 3) && <span key={auto.i} className={auto.i === 1 ? "ida" : "volta"} />}
            </div>
            <Computador>
              <div className="ht-z" style={{ "--fx": auto.i === 2 ? 0.5 : (x + w / 2) / 100, "--fy": (y + h / 2) / 100 } as React.CSSProperties}>
                <Telas id={p.pc} largura={1200} altura={750} sizes="(max-width: 760px) 180vw, 800px" {...alvo("pc")} />
              </div>
            </Computador>
          </div>
        </div>
      </div>
    </section>
  );
}
