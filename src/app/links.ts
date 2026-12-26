// Endereço do sistema. Sem ele, os botões levam à página "Em breve".
const SISTEMA = process.env.NEXT_PUBLIC_SISTEMA_URL?.replace(/\/$/, "");
const tela = (nome: string) => (SISTEMA ? `${SISTEMA}/pages/${nome}` : "/em-breve");

export const ENTRAR = tela("login");
export const CADASTRAR = tela("cadastroIgreja");
export const RECUPERAR = tela("recuperarSenha");
// Endereço público deste site. Na Vercel, sem a variável, vale o domínio principal do projeto.
const DOMINIO = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || (DOMINIO ? `https://${DOMINIO}` : "http://localhost:3005");
export const EMAIL = "ecletecnologia@gmail.com";

export const SECOES = [
  ["#recursos", "Recursos"],
  ["#como", "Como começar"],
  ["#planos", "Planos"],
  ["#duvidas", "Dúvidas"],
] as const;
