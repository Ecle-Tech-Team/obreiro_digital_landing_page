import Image from "next/image";
import Link from "next/link";

export default function EmBreve() {
  return (
    <main className="st br404">
      <div>
        <Image className="lg" src="/ceifeiro-logo.svg" alt="Ceifeiro" width={120} height={30} priority />
        <h1 className="h2">Em breve</h1>
        <p className="sub">Esta parte do Ceifeiro ainda está sendo preparada.</p>
        <div className="ctas"><Link className="b pri lg2" href="/">Voltar ao início</Link></div>
      </div>
    </main>
  );
}
