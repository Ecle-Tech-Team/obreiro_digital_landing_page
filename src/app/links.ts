// Endereço do sistema. Sem ele, os botões levam à página "em breve".
const SISTEMA = process.env.NEXT_PUBLIC_SISTEMA_URL?.replace(/\/$/, "");
const tela = (nome: string) => (SISTEMA ? `${SISTEMA}/pages/${nome}` : "/production");

export const ENTRAR = tela("login");
export const CADASTRAR = tela("cadastroIgreja");
export const RECUPERAR = tela("recuperarSenha");
export const EMAIL = "ecletecnologia@gmail.com";

export const SECOES = [
  ["#recursos", "Recursos"],
  ["#como", "Como começar"],
  ["#planos", "Planos"],
  ["#duvidas", "Dúvidas"],
] as const;
