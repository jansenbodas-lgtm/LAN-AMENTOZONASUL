// Gera produtos.json (títulos, descrições e resumo de cada empreendimento) para o worker.js.
// Uso: node scripts/produtos.js
const fs = require("fs"), path = require("path");
global.window = global;
["data.js", "textos.js", "empreendimentos.js"].forEach((f) => require(path.join(__dirname, "..", f)));
const seo = (titulo, desc) => Object.fromEntries(["pt", "en", "es"].map((l) => [l, { titulo: titulo[l], desc: desc[l] }]));
const marca = (t) => Object.fromEntries(Object.entries(t).map(([l, v]) => [l, v + " | JBI Imóveis"]));
const doc = {
  geradoEm: new Date().toISOString().slice(0, 10),
  observacao: "Valores em reais, sujeitos a alteração e disponibilidade. null = sob consulta.",
  seo: seo(TEXTOS.titulo, TEXTOS.desc),
  empreendimentos: EMPREENDIMENTOS.map((e) => ({
    slug: e.slug, nome: e.nome, assinatura: e.assinatura, incorporadora: e.incorporadora, bairro: e.bairro, endereco: e.endereco,
    status: e.status, entrega: e.entrega.pt, tabela: e.tabela ? e.tabela.pt : null, precoAPartirDe: e.precoTipo === "de" ? e.precoDe : null, precoReferencia: e.precoTipo === "ref" ? e.precoDe : null,
    unidadesNaTabela: e.unidades.length || null, tipologias: e.tipos.map((t) => ({ tipologia: t.nome.pt, metragem: t.area, valor: t.preco })),
    pagina: "/" + e.slug, foto: `/img/e/${e.slug}/${e.fotos.capa}-m.webp`, seo: seo(marca(e.seo.t), e.resumo)
  }))
};
fs.writeFileSync(path.join(__dirname, "..", "produtos.json"), JSON.stringify(doc, null, 2) + "\n");
console.log(doc.empreendimentos.length + " empreendimentos em produtos.json");
