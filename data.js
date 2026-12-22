/* =========================================================================
   CONFIGURAÇÃO GERAL
   ========================================================================= */
window.CONFIG = {
  marca: "JBI Imóveis",
  crm: "https://crm.lancamentobarra.com.br",
  whatsapp: "5521996903909",   // número que recebe as conversas do botão de WhatsApp (Rafael)
  consultores: [
    { nome: "Carla Jansen", telefone: "5521983799691" },
    { nome: "Rafael Bodas", telefone: "5521996903909" }
  ],
  // Anúncios: vazio = tag desligada. Preencher só quando a campanha da Zona Sul for definida,
  // para não misturar as conversões com as da Barra.
  googleAdsId: "",
  googleAdsLeadLabel: "",
  metaPixelId: ""
};

/* Faixas de preço do filtro (em reais) */
window.FAIXAS = [
  { id: "ate-1m",   label: "Até R$ 1 mi",         min: 0,       max: 1000000 },
  { id: "1m-2m",    label: "R$ 1 mi a R$ 2 mi",   min: 1000000, max: 2000000 },
  { id: "2m-4m",    label: "R$ 2 mi a R$ 4 mi",   min: 2000000, max: 4000000 },
  { id: "acima-4m", label: "Acima de R$ 4 mi",    min: 4000000, max: Infinity }
];

window.MOMENTOS = [
  { id: "pronto", label: "Pronto para morar" },
  { id: "planta", label: "Na planta" }
];

window.TIPOLOGIAS = [
  { id: "studio",    label: "Studio" },
  { id: "1q",        label: "1 quarto" },
  { id: "2q",        label: "2 quartos" },
  { id: "3q",        label: "3 quartos" },
  { id: "4q",        label: "4 quartos" },
  { id: "5q",        label: "5 quartos" },
  { id: "garden",    label: "Garden" },
  { id: "cobertura", label: "Cobertura" },
  { id: "casa",      label: "Casa" },
  { id: "loja",      label: "Loja" }
];

/* Fotos de destaque no topo da home: até 6, ex. { slug, src: "img/e/<slug>/capa.webp", r: -2 } */
window.HERO_MOSAICO = [];

/* =========================================================================
   EMPREENDIMENTOS
   Só entram dados vindos do book ou da tabela oficial. Sem preço: preco: null
   (aparece "Sob consulta"). O modelo de cadastro está no README.md.
   ========================================================================= */
window.EMPREENDIMENTOS = [];
