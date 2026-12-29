"use client";

import { useState } from "react";
import Icone, { ICONES } from "./Icone";
import Telas, { Celular, Computador } from "./Telas";
import { useAuto } from "./useAuto";

type Recurso = [icone: keyof typeof ICONES, titulo: string, texto: string, tela: string];

const PASTOR: Recurso[] = [
  ["pessoas", "Membros e departamentos", "Cadastro completo, aniversariantes do mês e novos convertidos em destaque.", "membros"],
  ["cracha", "Ceifeiros e cargos", "Cada ceifeiro com o seu acesso. O pastor decide quem entra e com qual cargo.", "ceifeiros"],
  ["igreja", "Igrejas e congregações", "A matriz convida o pastor de cada filial e acompanha os totais de todas em um só relatório.", "igrejas"],
  ["agenda", "Eventos e avisos", "Agenda da matriz e da igreja local, já pronta para o telão.", "eventos"],
  ["grafico", "Financeiro e relatórios", "Entradas e saídas por categoria, saldo na hora e resultado do período.", "financeiro"],
  ["caixa", "Estoque e pedidos", "Produtos, validade e pedidos entre a matriz e as congregações.", "estoque"],
];

const CEIFEIRO: Recurso[] = [
  ["certo", "Minhas escalas", "Veja quando você serve, confirme no toque ou peça troca.", "escalasMobile"],
  ["agenda", "Agenda de eventos", "Eventos da matriz e da igreja local, com data, horário e lugar.", "eventosMobile"],
  ["aviso", "Avisos da igreja", "Os recados da liderança em um só lugar, sem depender de grupo.", "avisosMobile"],
  ["visitante", "Registro de visitantes", "Cadastro rápido durante o culto, com o contato para acompanhar.", "visitantesMobile"],
  ["pedido", "Pedidos de material", "Peça o que o departamento precisa e veja se foi entregue.", "pedidosMobile"],
];

function Passeio({ itens, prefixo }: { itens: Recurso[]; prefixo: "pc" | "cl" }) {
  const auto = useAuto(itens.length, 5500);
  const [aberta, setAberta] = useState<string | null>(null);

  const tela = aberta ?? itens[auto.i][3];
  // Quem navega pelo menu da própria tela também move a lista ao lado.
  const atual = itens.findIndex(([, , , t]) => t === tela.split("-")[0]);

  const escolher = (n: number) => { setAberta(null); auto.escolher(n); };
  const abrir = (id: string) => { setAberta(id.slice(3)); auto.setParado(true); };

  return (
    <div className="tr" ref={auto.ref} {...auto.pausar}>
      <div className="tr-l">
        {itens.map(([icone, titulo, texto], n) => (
          <button key={titulo} type="button" className={n === atual ? "tr-i on" : "tr-i"} aria-pressed={n === atual} onClick={() => escolher(n)}>
            <span className="fi"><Icone nome={icone} /></span>
            <span className="tr-t"><b>{titulo}</b><span className="tr-x"><span>{texto}</span></span></span>
            {n === atual && !auto.parado && <i className="tr-b" key={auto.i} style={{ animationPlayState: auto.tocando ? "running" : "paused" }} />}
          </button>
        ))}
      </div>
      <p className="tr-m" aria-hidden="true">{itens[atual]?.[2]}</p>
      <div className="tr-v">
        {prefixo === "pc" ? (
          <>
            <div className="so-pc"><Computador><Telas id={`pc-${tela}`} largura={1200} altura={750} sizes="(max-width: 1100px) 90vw, 780px" onIr={abrir} /></Computador></div>
            <div className="so-cel"><Celular><Telas id={`pm-${tela.split("-")[0]}`} largura={390} altura={844} sizes="270px" onIr={abrir} /></Celular></div>
          </>
        ) : (
          <Celular><Telas id={`cl-${tela}`} largura={390} altura={844} sizes="290px" onIr={abrir} /></Celular>
        )}
        <p className="tr-n">Telas reais do sistema, com dados fictícios. Toque nos menus e botões delas.</p>
      </div>
    </div>
  );
}

export default function Recursos() {
  const [aba, setAba] = useState<"pastor" | "ceifeiro">("pastor");

  return (
    <section className="sec cr" id="recursos">
      <div className="wr">
        <div className="rc-top">
          <div className="sh">
            <span className="eb">Recursos</span>
            <h2 className="h2">Tudo o que a igreja precisa, nada que atrapalhe</h2>
          </div>
          <div className={`tb ${aba}`} role="group" aria-label="Mostrar recursos">
            <button type="button" className={aba === "pastor" ? "on" : ""} aria-pressed={aba === "pastor"} onClick={() => setAba("pastor")}>
              Para o pastor
            </button>
            <button type="button" className={aba === "ceifeiro" ? "on" : ""} aria-pressed={aba === "ceifeiro"} onClick={() => setAba("ceifeiro")}>
              Para os ceifeiros
            </button>
          </div>
        </div>
        {aba === "pastor" ? <Passeio key="pc" itens={PASTOR} prefixo="pc" /> : <Passeio key="cl" itens={CEIFEIRO} prefixo="cl" />}
      </div>
    </section>
  );
}
