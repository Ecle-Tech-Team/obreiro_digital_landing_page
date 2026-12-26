export const ICONES = {
  seta: "M5 12h14M12 5l7 7-7 7",
  menu: "M4 7h16M4 12h16M4 17h16",
  fechar: "M18 6 6 18M6 6l12 12",
  mais: "M12 5v14M5 12h14",
  certo: "M20 6 9 17l-5-5",
  templo: "M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5",
  telas: "M4 4h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16.5 8h4A1.5 1.5 0 0 1 22 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 16.5 8zM6 19h6",
  rede: "M12 7.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M5 21.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M19 21.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M12 7.5v4M12 11.5 6.5 17M12 11.5l5.5 5.5",
  grafico: "M3 3v18h18M18 17V9M13 17V5M8 17v-3",
  raio: "M13 2 3 14h9l-1 8 10-12h-9l1-8z",
  pessoa: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0",
  cadeado: "M5 11h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4",
  pessoas: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  cracha: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M7 21a5 5 0 0 1 10 0M9 3h6M5 5h14v16H5z",
  igreja: "M3 21h18M5 21V10l7-5 7 5v11M12 2v3M10 21v-5h4v5",
  agenda: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  caixa: "M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8",
  aviso: "M22 17H2a3 3 0 0 0 3-3V9a7 7 0 0 1 14 0v5a3 3 0 0 0 3 3M10.3 21a1.94 1.94 0 0 0 3.4 0",
  visitante: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M19 8v6M22 11h-6",
  pedido: "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 3h6v4H9zM9 12h6M9 16h4",
};

export default function Icone({ nome }: { nome: keyof typeof ICONES }) {
  return (
    <svg className="si" viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONES[nome]} />
    </svg>
  );
}
