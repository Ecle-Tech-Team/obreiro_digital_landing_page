"use client";

import { useState } from "react";
import Icone from "./Icone";
import { CADASTRAR } from "../links";

const SEM_LIMITE = Infinity;
const PLANOS = [
  { nome: "Semeadura", para: "Para a igreja pequena ou que está começando.", mes: "29,90", filiais: 0, membros: 150, itens: ["Sistema completo para 1 igreja", "Até 150 membros", "Guia e vídeos", "Suporte por email"] },
  { nome: "Lavoura", para: "Para a igreja com poucas congregações.", mes: "49,90", filiais: 3, membros: 300, itens: ["Todas as funções", "Matriz e até 3 filiais", "Relatório da rede", "Até 300 membros", "Guia e vídeos", "Suporte por email"] },
  { nome: "Colheita", para: "Para a igreja com várias congregações.", mes: "89,90", filiais: 10, membros: SEM_LIMITE, itens: ["Todas as funções", "Matriz e até 10 filiais", "Relatório da rede", "Membros ilimitados", "Importação da sua planilha", "Suporte por email e WhatsApp"] },
  { nome: "Seara", para: "Para campo, ministério ou convenção.", mes: "199,90", filiais: SEM_LIMITE, membros: SEM_LIMITE, itens: ["Todas as funções", "Matriz e filiais ilimitadas", "Relatório da rede", "Membros ilimitados", "Importação e treinamento online", "WhatsApp prioritário"] },
];
const MAX_MEMBROS = 500, MAX_FILIAIS = 15;

function Regua({ id, nome, valor, max, passo, texto, onMudar }: { id: string; nome: string; valor: number; max: number; passo: number; texto: string; onMudar: (n: number) => void }) {
  return (
    <div className="rg">
      <label htmlFor={id}>{nome}<output htmlFor={id}>{texto}</output></label>
      <input id={id} type="range" min={0} max={max} step={passo} value={valor} aria-valuetext={texto} style={{ "--v": `${(valor / max) * 100}%` } as React.CSSProperties} onChange={(e) => onMudar(Number(e.target.value))} />
    </div>
  );
}

export default function Planos() {
  const [membros, setMembros] = useState(180);
  const [filiais, setFiliais] = useState(1);
  const ideal = PLANOS.find((p) => membros <= p.membros && filiais <= p.filiais) ?? PLANOS[3];

  return (
    <>
      <div className="cal">
        <Regua id="membros" nome="Membros" valor={membros} max={MAX_MEMBROS} passo={10} texto={membros === MAX_MEMBROS ? `${MAX_MEMBROS} ou mais` : String(membros)} onMudar={setMembros} />
        <Regua id="filiais" nome="Congregações, além da sede" valor={filiais} max={MAX_FILIAIS} passo={1} texto={filiais === 0 ? "nenhuma" : filiais === MAX_FILIAIS ? `${MAX_FILIAIS} ou mais` : String(filiais)} onMudar={setFiliais} />
        <p aria-live="polite">Seu plano: <b key={ideal.nome}>{ideal.nome}</b></p>
      </div>
      <div className="pl">
        {PLANOS.map((plano) => {
          const hi = plano === ideal;
          return (
            <div key={plano.nome} className={hi ? "pc hi" : "pc"}>
              <h3 className="pc-n">{plano.nome}{hi && <em>Para você</em>}</h3>
              <p className="pc-d">{plano.para}</p>
              <p className="pc-v">R$ {plano.mes}<small>/mês</small></p>
              <ul>{plano.itens.map((item) => <li key={item}><Icone nome="certo" />{item}</li>)}</ul>
              <a className={hi ? "b ln" : "b pri"} href={CADASTRAR} aria-label={`Testar grátis o plano ${plano.nome}`}>Testar grátis</a>
            </div>
          );
        })}
      </div>
      <p className="pl-n">14 dias de teste grátis, sem fidelidade e sem taxa de adesão.</p>
    </>
  );
}
