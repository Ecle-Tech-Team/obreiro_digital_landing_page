"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import dados from "../telas.json";

type Area = number[];
type Ponto = { para: string; nome: string; r: Area };

const PONTOS = dados.pontos as Record<string, Ponto[]>;
const NOMES: Record<string, string> = {
  inicio: "Início", eventos: "Eventos", escalas: "Escalas", congregar: "Congregar", igrejas: "Igrejas", acessoApp: "Acesso ao app",
  visitantes: "Visitantes", cartas: "Cartas", financeiro: "Financeiro", relatorio: "Relatório financeiro", pedidos: "Pedidos",
  estoque: "Estoque", membros: "Membros", ceifeiros: "Ceifeiros", departamentos: "Departamentos", avisos: "Avisos",
};
const nomeDa = (id: string) => NOMES[id.split("-")[1]?.replace("Mobile", "")] ?? "Ceifeiro";

/** Posição em % medida na tela verdadeira, na hora da captura. */
export const posicao = ([x, y, w, h]: Area) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` });

type Props = {
  /** Nome do arquivo em public/telas. */
  id: string;
  largura: number;
  altura: number;
  sizes: string;
  /** Com ela, os menus e botões da tela funcionam. */
  onIr?: (id: string) => void;
  /** Destaque pulsante; com `onFoco`, vira botão. */
  foco?: Area;
  focoNome?: string;
  onFoco?: () => void;
  priority?: boolean;
  alt?: string;
};

export default function Telas({ id, largura, altura, sizes, onIr, foco, focoNome, onFoco, priority, alt }: Props) {
  const [abertas, setAbertas] = useState([id]);
  const [prontas, setProntas] = useState<string[]>([]);
  const [mostrada, setMostrada] = useState(id);

  if (!abertas.includes(id)) setAbertas([...abertas, id]);

  // A tela anterior fica até a nova terminar de carregar.
  useEffect(() => {
    if (prontas.includes(id)) setMostrada(id);
  }, [id, prontas]);

  const chegou = mostrada === id;

  return (
    <div className="ts" style={{ aspectRatio: `${largura} / ${altura}` }}>
      {abertas.map((tela) => (
        <Image
          key={tela}
          className={tela === mostrada ? "on" : ""}
          src={`/telas/${tela}.webp`}
          alt={tela === mostrada ? alt ?? `Tela ${nomeDa(tela)} do Ceifeiro` : ""}
          width={largura}
          height={altura}
          sizes={sizes}
          priority={priority && tela === abertas[0]}
          onLoad={() => setProntas((l) => (l.includes(tela) ? l : [...l, tela]))}
        />
      ))}
      {chegou && onIr && PONTOS[id]?.map((p, n) => (
        <button key={`${id}-${n}`} type="button" className="ts-p" style={posicao(p.r)} aria-label={`${p.nome}: abrir ${nomeDa(p.para)}`} onClick={() => onIr(p.para)} />
      ))}
      {chegou && foco && (onFoco
        ? <button key={`f-${id}`} type="button" className="ts-f" style={posicao(foco)} aria-label={focoNome} onClick={onFoco} />
        : <span key={`f-${id}`} className="ts-f" style={posicao(foco)} aria-hidden="true" />)}
    </div>
  );
}

export function Computador({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`br ${className}`}><div className="br-t" aria-hidden="true"><i /><i /><i /></div>{children}</div>;
}

export function Celular({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`cl ${className}`}><div className="cl-s">{children}</div></div>;
}
