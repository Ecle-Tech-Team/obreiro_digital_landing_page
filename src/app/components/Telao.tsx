"use client";

import dados from "../telas.json";
import Telas, { posicao } from "./Telas";
import { useAuto } from "./useAuto";

const { n, ctl, seg } = dados.tv;

/** O telão de verdade: os três botões do canto funcionam. */
export default function Telao() {
  const auto = useAuto(n, 4500);
  const { i } = auto;

  return (
    <div className="tv" ref={auto.ref}>
      <Telas id={`tv-${i}`} largura={1600} altura={900} sizes="(max-width: 760px) 92vw, 620px" alt={`Telão do culto, tela ${i + 1} de ${n}`} />
      {seg.map((r, k) => (
        <span key={k} className="tv-g" style={posicao(r)} aria-hidden="true">
          {k < i && <i className="cheia" />}
          {k === i && <i key={i} className={auto.parado ? "cheia" : ""} style={{ animationPlayState: auto.tocando ? "running" : "paused" }} />}
        </span>
      ))}
      <button type="button" className="ts-p" style={posicao(ctl[0])} aria-label="Tela anterior" onClick={() => auto.escolher(i - 1)} />
      <button type="button" className="tv-k" style={posicao(ctl[1])} aria-label={auto.parado ? "Continuar" : "Pausar"} onClick={() => auto.setParado(!auto.parado)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={auto.parado ? "M7 5l11 7-11 7z" : "M8 5v14M16 5v14"} /></svg>
      </button>
      <button type="button" className="ts-p" style={posicao(ctl[2])} aria-label="Próxima tela" onClick={() => auto.escolher(i + 1)} />
    </div>
  );
}
