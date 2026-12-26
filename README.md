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

Importe o repositório e mantenha as configurações sugeridas (Next.js, raiz do projeto). As variáveis são opcionais e estão em `.env.example`:

- `NEXT_PUBLIC_SISTEMA_URL`: endereço do sistema. Sem ela, "Entrar" e "Começar agora" levam à página "Em breve".
- `NEXT_PUBLIC_SITE_URL`: só para forçar um domínio diferente do principal do projeto.

Depois de mudar uma variável, publique de novo: elas entram na página durante a montagem.
