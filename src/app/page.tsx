import type { Metadata } from "next";
import Image from "next/image";
import Aparelhos from "./components/Aparelhos";
import Historia from "./components/Historia";
import Icone, { ICONES } from "./components/Icone";
import Planos from "./components/Planos";
import Recursos from "./components/Recursos";
import Telao from "./components/Telao";
import Topo from "./components/Topo";
import { CADASTRAR, EMAIL, ENTRAR, RECUPERAR, SECOES } from "./links";

// O mesmo site também abre em *.vercel.app: o endereço oficial é um só.
export const metadata: Metadata = { alternates: { canonical: "/" } };

type Nome = keyof typeof ICONES;

const FAIXA: [Nome, string][] = [
  ["templo", "Feito para igrejas pequenas e médias"],
  ["telas", "Pastor no computador, ceifeiro no celular"],
  ["rede", "Matriz e congregações conectadas"],
];

const MOTIVOS: [Nome, string, string][] = [
  ["grafico", "Decisões com dados", "Entradas, saídas e categorias do período em um relatório pronto, sem planilha."],
  ["raio", "Menos burocracia", "Cadastros, pedidos e avisos em poucos toques, sem papel circulando entre os departamentos."],
  ["pessoa", "Fácil para todas as idades", "Letras grandes, botões claros e poucos passos, do jovem da mídia ao diácono mais experiente."],
  ["cadeado", "Cada um no seu acesso", "Pastor, pastor da matriz e ceifeiro veem só o que é da sua função e da sua igreja."],
];

const TELAO = [
  "Agenda da semana, eventos e avisos em telas separadas",
  "Pausar, voltar e avançar com um clique",
  "Nada para montar: atualiza sozinho quando você cadastra",
];

const PASSOS = [
  ["Cadastro", "Crie a conta da igreja e do pastor responsável."],
  ["Aprendizado", "Guia e vídeos em todos os planos. No plano Seara, treinamento online com a equipe."],
  ["Registro", "Cadastre membros, ceifeiros e departamentos."],
  ["Pronto", "Os ceifeiros entram pelo celular e a rotina passa para o Ceifeiro."],
];

const DUVIDAS = [
  ["Preciso instalar alguma coisa?", "Não. O Ceifeiro funciona no navegador, tanto no computador quanto no celular."],
  ["Os ceifeiros precisam de computador?", "Não. O app do ceifeiro foi feito para o celular: eventos, avisos, visitantes e pedidos ficam a um toque."],
  ["Dá para gerenciar as congregações?", "Sim. O pastor da matriz cadastra as igrejas, convida os pastores, publica eventos e avisos para todas, responde aos pedidos e acompanha os totais de cada uma no relatório da rede. Nomes de membros e lançamentos do financeiro ficam só com cada igreja."],
  ["Quem consegue ver o financeiro?", "Somente quem tem cargo de pastor. O pastor da matriz vê os totais das filiais, sem lançamentos nem nomes. Na tela, os valores podem ser ocultados com um toque."],
  ["Vocês ajudam a começar?", "Sim. Todos os planos têm guia e vídeos. Nos planos Colheita e Seara, a equipe importa a sua planilha de membros, e o Seara inclui treinamento online da secretaria e da tesouraria."],
];

export default function Inicio() {
  return (
    <div className="st" id="topo">
      <Topo />

      <main>
        <section className="s-hero">
          <div className="wr">
            <div>
              <span className="eb">Gestão para igrejas</span>
              <h1 className="h1"><span>Menos papelada.</span> <span>Mais tempo para a seara.</span></h1>
              <p className="lead">
                Membros, ceifeiros, eventos, finanças e estoque da sua igreja em um só lugar: o pastor no computador, os ceifeiros no celular.
              </p>
              <div className="ctas">
                <a className="b pri lg2" href={CADASTRAR}>Começar agora<Icone nome="seta" /></a>
                <a className="b ln lg2" href="#planos">Ver planos</a>
              </div>
              <p className="vs">“A seara é realmente grande, mas poucos são os ceifeiros.”<b>MATEUS 9:37</b></p>
            </div>
            <Aparelhos />
          </div>
        </section>

        <div className="strip">
          <div className="wr">
            {FAIXA.map(([icone, texto]) => <div key={texto}><Icone nome={icone} />{texto}</div>)}
          </div>
        </div>

        <section className="sec">
          <div className="wr">
            <div className="sh c">
              <span className="eb">Por que o Ceifeiro</span>
              <h2 className="h2">Feito para a rotina de quem cuida da igreja</h2>
              <p className="sub">
                Nada de sistema complicado: cada tela foi pensada para pastores, secretários e ceifeiros, não para especialistas em tecnologia.
              </p>
            </div>
            <div className="why">
              {MOTIVOS.map(([icone, titulo, texto]) => (
                <div key={titulo}>
                  <span className="fi"><Icone nome={icone} /></span>
                  <h3 className="h3">{titulo}</h3>
                  <p className="p">{texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Recursos />

        <Historia />

        <section className="sec cr">
          <div className="wr tl">
            <Telao />
            <div>
              <span className="eb">Apresentação</span>
              <h2 className="h2">Os avisos do culto direto no telão</h2>
              <p className="sub">
                Os eventos e avisos cadastrados viram slides em tela cheia, com letra grande e troca automática. É só abrir no computador do projetor.
              </p>
              <ul className="ck">{TELAO.map((texto) => <li key={texto}><Icone nome="certo" />{texto}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="sec" id="como">
          <div className="wr">
            <div className="sh">
              <span className="eb">Como começar</span>
              <h2 className="h2">Sua igreja funcionando em quatro passos</h2>
            </div>
            <ol className="stp">
              {PASSOS.map(([titulo, texto]) => <li key={titulo}><h3 className="h3">{titulo}</h3><p className="p">{texto}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="sec cr" id="planos">
          <div className="wr">
            <div className="sh c">
              <span className="eb">Planos</span>
              <h2 className="h2">Um plano que cabe na igreja</h2>
              <p className="sub">O sistema completo em todos os planos. A partir do plano Lavoura, entram as filiais e o relatório da rede.</p>
            </div>
            <Planos />
          </div>
        </section>

        <section className="sec" id="duvidas">
          <div className="wr fq">
            <div className="sh">
              <span className="eb">Dúvidas</span>
              <h2 className="h2">Perguntas frequentes</h2>
              <p className="sub">Não achou o que procurava? Escreva para <a href={`mailto:${EMAIL}`}><b>{EMAIL}</b></a>.</p>
            </div>
            <div className="fq-l">
              {DUVIDAS.map(([pergunta, resposta], i) => (
                <details key={pergunta} className="fq-i" name="duvidas" open={i === 0}>
                  <summary className="fq-q">{pergunta}<Icone nome="mais" /></summary>
                  <p className="fq-a">{resposta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="cf">
          <div className="wr">
            <h2 className="h2">Organize a sua igreja e volte o tempo para o que importa</h2>
            <p className="sub">Comece pelo cadastro da igreja. Leva poucos minutos.</p>
            <div className="ctas">
              <a className="b cr lg2" href={CADASTRAR}>Começar agora</a>
              <a className="b gh lg2" href={ENTRAR}>Já tenho conta</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="ft">
        <div className="wr">
          <div className="ft-g">
            <div>
              <Image className="lg" src="/ceifeiro-logo-negativo.svg" alt="Ceifeiro" width={136} height={34} />
              <p>Gestão simples para igrejas: membros, ceifeiros, agenda, finanças e estoque em um só lugar.</p>
            </div>
            <div>
              <h4>Produto</h4>
              <div className="ft-c">{SECOES.map(([href, nome]) => <a key={href} href={href}>{nome}</a>)}</div>
            </div>
            <div>
              <h4>Acesso</h4>
              <div className="ft-c">
                <a href={ENTRAR}>Entrar</a>
                <a href={CADASTRAR}>Cadastrar igreja</a>
                <a href={RECUPERAR}>Esqueci a senha</a>
              </div>
            </div>
            <div>
              <h4>Contato</h4>
              <div className="ft-c">
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <span>Segunda a sexta, das 8h às 18h</span>
              </div>
            </div>
          </div>
          <div className="ft-b"><span>© 2026 Ceifeiro</span></div>
        </div>
      </footer>
    </div>
  );
}
