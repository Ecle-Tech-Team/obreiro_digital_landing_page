import Image from "next/image";
import Link from "next/link";

/** Página curta, com um aviso e a volta ao início. */
export default function Recado({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <main className="st br404">
      <div>
        <Image className="lg" src="/ceifeiro-logo.svg" alt="Ceifeiro" width={120} height={30} priority />
        <h1 className="h2">{titulo}</h1>
        <p className="sub">{texto}</p>
        <div className="ctas"><Link className="b pri lg2" href="/">Voltar ao início</Link></div>
      </div>
    </main>
  );
}
