# Ceifeiro: site

Página de apresentação do Ceifeiro, sistema de gestão para igrejas. Next.js 15, sem banco de dados.

```bash
npm ci
npm run dev
```

| Onde | O quê |
| --- | --- |
| `src/app/page.tsx` | Textos, planos e dúvidas |
| `src/app/components/` | Topo, recursos, pedido na prática, telão e planos |
| `public/telas/`, `src/app/telas.json` | Telas capturadas do sistema com dados fictícios e a posição dos botões em cada uma |
| `src/app/globals.css` | Estilos, vindos do desenho "Site" no canvas |
| `src/app/links.ts` | Endereços dos botões e email de contato |

## Publicar na Vercel

1. Add New › Project › importe este repositório. Mantenha as configurações sugeridas (Next.js, raiz do projeto, branch `main`) e publique.
2. Settings › Domains: adicione `ceifeiro.com.br` e `www.ceifeiro.com.br`, com o `www` redirecionando para o primeiro.
3. No registro.br, na zona DNS do domínio, crie os registros que a Vercel mostrar. Ela emite o HTTPS sozinha quando o DNS responde.

Variáveis, todas opcionais (Settings › Environment Variables, ambiente Production):

- `NEXT_PUBLIC_SISTEMA_URL`: `https://app.ceifeiro.com.br`, quando o sistema estiver no ar. Sem ela, "Entrar" e "Testar grátis" levam à página "Em breve".
- `NEXT_PUBLIC_SITE_URL`: só para usar um endereço diferente de `https://ceifeiro.com.br`.

Depois de mudar uma variável, publique de novo: elas entram na página durante a montagem. O plano Hobby da Vercel é só para uso não comercial; para vender o Ceifeiro, use o Pro.
