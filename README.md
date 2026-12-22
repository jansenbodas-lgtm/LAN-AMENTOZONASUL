# Lançamentos Zona Sul · JBI Imóveis

Portal de lançamentos na Zona Sul do Rio: busca por bairro, tipologia, preço e prazo; página de cada empreendimento; formulário que envia o lead ao CRM unificado e abre o WhatsApp. Baseado no portal `apartamentos` (Barra).

**Situação:** estrutura pronta, sem empreendimentos cadastrados e ainda não publicada.

## Cadastrar um empreendimento

1. Fotos em WebP em `img/e/<slug>/` (`capa.webp`, `00.webp`…, `planta-0.webp`…). Depois rode `python3 scripts/miniaturas.py`.
2. Inclua o bloco em `EMPREENDIMENTOS`, no `data.js`. Use só dados do book ou da tabela oficial.
3. Rode `node scripts/produtos.js` para atualizar o `produtos.json`.

```js
{
  slug: "nome-do-empreendimento",
  status: "lancamento",            // lancamento | obras | pronto
  entrega: "Maio de 2029",
  nome: "", assinatura: "", incorporadora: "",
  bairro: "Botafogo",              // antes de " · " = bairro usado no filtro
  endereco: "", chamada: "",
  cor: "#2F6B4F", tema: { escuro: "#1F3D2E", acento: "#D2BC86" },
  pitch: { titulo: "", desejos: [{ t: "", d: "" }], local: "" },
  capa: "img/e/<slug>/capa.webp",
  galeria: [{ src: "img/e/<slug>/00.webp", legenda: "Piscina", cat: "lazer" }],  // lazer | vista | fachada | apto
  plantas: [{ src: "img/e/<slug>/planta-0.webp", tipo: "2 quartos" }],
  unidades: [{ tipo: "2q", nome: "2 quartos", area: "70 m²", preco: null }],     // null = Sob consulta
  lazer: [], proximidades: []
}
```

## Antes de publicar

- Definir o domínio em `wrangler.jsonc` (`routes`).
- Google Ads e Meta estão desligados: preencher os IDs em `CONFIG` (`data.js`) e `META_PIXEL_ID` (`wrangler.jsonc`).

## Links para anúncios

`/<slug>`, `/#bairro-botafogo`, `/#tipo-3q`, `/#preco-1m-2m`, `/?utm_source=instagram&utm_campaign=x#<slug>`.
