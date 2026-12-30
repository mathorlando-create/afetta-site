# Site da Afetta — Cestas com Afeto

Site institucional de uma página, com atendimento pelo WhatsApp. Desenvolvido por ORLANDO Marketing & Branding, sob responsabilidade de Matheus Orlando.

Feito em [Astro](https://astro.build), gera arquivos estáticos: não tem servidor, banco de dados nem serviço pago obrigatório.

## Rodar no computador

Precisa do Node.js 22.23.4 ou mais novo.

```bash
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # confere o código e gera a pasta dist/
npm run preview  # mostra a versão final
```

## Configurar

Copie `.env.example` para `.env`. Todos os campos são opcionais.

| Variável | Para que serve | Se ficar vazia |
|---|---|---|
| `SITE_URL` | Troca o domínio | Usa https://afettacestas.com.br |
| `ORLANDO_WEBSITE_URL` | Troca o link do crédito no rodapé | Usa orlandomarketingbranding.com.br |
| `GA4_ID` | Google Analytics 4 | Nenhum rastreamento, nenhum aviso de cookies |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console | A tag não é incluída |

O arquivo `.env` não vai para o GitHub.

## Onde mudar cada coisa

| Quero mudar | Arquivo |
|---|---|
| Telefone, nota do Google, endereço, mensagens do WhatsApp | `src/data/site.ts` |
| Mostrar os valores "a partir de" | `mostrarPrecos: true` em `src/data/site.ts` |
| Mostrar a rua no rodapé | `mostrarEndereco: true` em `src/data/site.ts` |
| Cestas, tábuas, estilos e ocasiões | `src/data/catalogo.ts` |
| Depoimentos e autorização de nome | `src/data/depoimentos.ts` |
| Etapas, dúvidas frequentes, galeria e posts do Instagram | `src/data/conteudo.ts` |
| Cores e tipografia | início de `src/styles/global.css` |

### Trocar ou incluir uma foto

1. Gere as larguras 420, 640, 900 e 1200 em `.avif` e `.webp`, com o nome `foto-420.avif`, `foto-640.avif` e assim por diante. Não amplie: pare na largura original.
2. Gere também `foto.jpg`, usada por navegadores antigos.
3. Coloque tudo em `public/img/` e registre largura, altura e larguras em `src/data/imagens.json`.

Use sempre fotos reais. Não use imagens geradas por IA para representar produtos.

## Publicar

Cada envio para a branch `main` publica o site sozinho, pelo GitHub Actions (`.github/workflows/publicar.yml`), no GitHub Pages. Leva cerca de dois minutos.

O domínio está em `public/CNAME` e o DNS fica no Registro.br:

| Nome | Tipo | Valor |
|---|---|---|
| afettacestas.com.br | A | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 |
| www.afettacestas.com.br | CNAME | mathorlando-create.github.io |

O repositório é público: não inclua dados de clientes, conversas nem senhas.

Para ligar o Google Analytics ou o Search Console, cadastre `GA4_ID` e `GOOGLE_SITE_VERIFICATION` em Settings, Secrets and variables, Actions, aba Variables.

## Eventos medidos

Com o GA4 ativo e aceito pelo visitante, cada clique envia o evento abaixo com o parâmetro `origem` (por exemplo `hero`, `cesta_firenze`, `cta_final`). No GA4, marque `clique_whatsapp` como evento principal e crie a dimensão personalizada `origem`.

`clique_whatsapp`, `clique_instagram`, `clique_google`
