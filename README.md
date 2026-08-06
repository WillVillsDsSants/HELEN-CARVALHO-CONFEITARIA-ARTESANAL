# Helen Carvalho Doces Finos

Site institucional da confeitaria artesanal Helen Carvalho, em Bauru, SP.

Página única, estática, com catálogo e montagem de orçamento enviado por WhatsApp.
Não há checkout, login, cadastro nem processamento de pagamento.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Radix UI ·
Framer Motion · React Hook Form · Zod

Duas observações sobre versões:

- **Next 16, não 15.** O 15 arrasta advisories altos em `sharp` e `postcss` que
  só o 16 resolve. `npm audit` reporta zero vulnerabilidades.
- **Tailwind v4 sem `tailwind.config.ts`.** Os tokens vivem em `@theme` dentro de
  [app/globals.css](app/globals.css). É lá que se mexe em cor, tipografia e curva
  de animação.

## Comandos

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run start
npm run lint
npm run typecheck
npm run photos     # baixa as fotos de referência e regenera o manifesto
```

## Identidade

O verde é o protagonista. Ele carrega os títulos, o rodapé, os campos de
destaque e as ações. O creme dá respiro, o champanhe aparece só em filetes e
numerais, e o marrom fica restrito a texto secundário.

| Token | Valor | Uso |
| --- | --- | --- |
| `olive` | `#7E8F55` | ações, sobrelinhas, foco |
| `olive-deep` | `#59663E` | títulos, campos escuros |
| `olive-night` | `#39422A` | rodapé e faixa de casamentos |
| `olive-mist` | `#EEF0E6` | superfícies claras de apoio |
| `cream` | `#F6F2EA` | fundo |
| `champagne` | `#C5A46A` | filetes e numerais |
| `cocoa` | `#5B4030` | apenas texto secundário |

Cada seção tem composição própria de propósito: sobreposição no herói, imagens
desalinhadas em A Casa, grade em onda nas categorias, campo verde na Seleção da
Casa, mosaico irregular na galeria, depoimento grande contra coluna estreita.
Nenhuma superfície se repete em sequência.

## Onde mexer

| Preciso alterar | Arquivo |
| --- | --- |
| Telefone, e-mail, horários, redes, menu | `lib/site.ts` |
| Produtos, preços, mínimos, unidades | `data/products.ts` |
| Categorias | `data/categories.ts` |
| Passos, depoimentos, perguntas frequentes | `data/content.ts` |
| Cores, tipografia, espaçamentos | `app/globals.css` (`@theme`) |
| Texto da mensagem de WhatsApp | `lib/whatsapp.ts` |
| Fotografia | `public/fotos/` |

## Fotografia

**Este é o item que falta para o site ficar pronto.**

Para publicar uma foto, salve o arquivo em `public/fotos` com o nome do slot:

```
public/fotos/brigadeiro-belga.jpg   ->   slot "brigadeiro-belga"
```

Nenhum código precisa ser alterado. O `prebuild` roda
`scripts/photo-manifest.mjs`, que varre a pasta e escreve
`lib/photo-manifest.json`. Slot sem arquivo cai numa placa tonal verde do
componente `<Photo />`, então a página nunca mostra imagem quebrada.

A lista completa de slots, com o enquadramento esperado de cada um, está em
`PHOTO_SLOTS` dentro de [lib/images.ts](lib/images.ts).

### Sobre as imagens que já estão no repositório

São **11 imagens originais** do Unsplash, usadas como referência de layout. Elas
passaram por curadoria visual: cada uma foi aberta e comparada com a direção de
arte. Foram descartadas as que tinham rosa, vermelho, fundo colorido, buquê
berrante ou cozinha industrial, mesmo quando o assunto batia.

**Atenção:** essas 11 imagens estão repetidas em 35 slots para que nenhum espaço
ficasse vazio. Ou seja, a mesma foto aparece em mais de um lugar, e isso é
visível na grade do catálogo. É estado de maquete, não de publicação.

Substituir por fotografia própria da Helen, produto por produto, é o que resolve
a repetição e sustenta a percepção de valor. Basta salvar cada arquivo com o
nome do slot: o manifesto se atualiza sozinho.

Dois slots seguem na placa verde de propósito, à espera de foto de bolo:
`bolo-red-velvet` e `bolo-naked`. Só existe uma fotografia de bolo no conjunto, e
repeti-la três vezes na mesma grade ficaria pior do que o espaço tratado.

Para rebaixar tudo por uma URL externa em vez de arquivo local, use `overrides`
em [lib/images.ts](lib/images.ts) e registre o domínio em `images.remotePatterns`
no `next.config.mjs`.

### Direção de arte

Luz natural lateral. Fundo limpo. Madeira, linho, pedra, louça branca.
Tons de creme e terra, com detalhe verde. Profundidade de campo curta.
Enquadramento com respiro. Sem rosa, sem vermelho, sem aparência de banco de
imagens.

## Orçamento

O carrinho é um construtor de orçamento, não uma loja.

- O estado vive em `lib/quote-store.ts`, um store externo lido com
  `useSyncExternalStore`. Não há provider.
- A seleção é salva em `localStorage` e sobrevive entre visitas.
- A faixa verde abaixo do catálogo mostra a lista em tempo real.
- Ao enviar, `lib/whatsapp.ts` monta a mensagem e abre `wa.me`.

Formato da mensagem gerada:

```
Olá Helen!

Gostaria de solicitar um orçamento.

Itens escolhidos:

• 30 Brigadeiro Belga
• 20 Bem Casado Tradicional
   Fita verde oliva.
• 1 Bolo Red Velvet

Observações:

Data do evento: 15/11/2026
Entrega no salão às 16h.

Meu nome é Marina.

Obrigado!
```

## Antes de publicar

- [ ] Fotografar o catálogo e salvar em `public/fotos`
- [ ] Confirmar preços e pedidos mínimos em `data/products.ts`
- [ ] Confirmar e-mail e domínio em `lib/site.ts` (`url` alimenta SEO e sitemap)
- [ ] Adicionar `public/og-image.jpg` (1200x630) e referenciar em `app/layout.tsx`
- [ ] Adicionar `app/icon.png` para o favicon
- [ ] Trocar os depoimentos em `data/content.ts` por nomes reais autorizados

## Deploy

Build totalmente estático. Qualquer host de Next.js serve, Vercel sendo o caminho
mais curto.
#   H E L E N - C A R V A L H O - C O N F E I T A R I A - A R T E S A N A L
