// Gera produtos.json com todos os empreendimentos do site (a partir de data.js).
// Uso: node scripts/produtos.js
const fs = require("fs"), path = require("path");
global.window = {};
require(path.join(__dirname, "..", "data.js"));
const STATUS = { lancamento: "Lançamento", obras: "Em obras", pronto: "Pronto para morar" };
const out = window.EMPREENDIMENTOS.map((e) => {
  const tip = (e.unidades || []).map((u) => ({
    tipologia: u.nome,
    metragem: u.area,
    vendido: !!u.vendido,
    valor: typeof u.preco === "number" ? u.preco : null,
    valorTipo: u.vendido ? "100% vendido" : u.precoLabel || "a partir de"
  }));
  const precos = tip.filter((t) => !t.vendido && t.valor && t.valorTipo === "a partir de").map((t) => t.valor);
  return {
    slug: e.slug,
    nome: e.nome,
    assinatura: e.assinatura || "",
    incorporadora: e.incorporadora || "",
    bairro: e.bairro,
    endereco: e.endereco || "",
    status: STATUS[e.status] || "Não informado",
    entrega: e.entrega || "",
    precoAPartirDe: precos.length ? Math.min(...precos) : null,
    unidadesDisponiveis: (e.disponiveis || []).length || null,
    tipologias: tip,
    pagina: "/" + e.slug
  };
});
const doc = {
  geradoEm: new Date().toISOString().slice(0, 10),
  fonte: "data.js do portal Lançamentos Zona Sul",
  observacao: "Valores em reais, 'a partir de', sujeitos a alteração e disponibilidade. valor null = sem preço publicado (tipologia vendida).",
  total: out.length,
  empreendimentos: out
};
fs.writeFileSync(path.join(__dirname, "..", "produtos.json"), JSON.stringify(doc, null, 2) + "\n");
console.log(out.length + " empreendimentos em produtos.json");
