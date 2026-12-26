import type { Metadata } from "next";
import Recado from "../components/Recado";

export const metadata: Metadata = { title: "Em breve", robots: { index: false } };

export default function EmBreve() {
  return <Recado titulo="Em breve" texto="Esta parte do Ceifeiro ainda está sendo preparada." />;
}
