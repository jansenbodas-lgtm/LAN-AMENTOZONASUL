/* =========================================================================
   CONFIGURAÇÃO GERAL
   ========================================================================= */
window.CONFIG = {
  marca: "JBI Imóveis",
  crm: "https://crm.lancamentobarra.com.br",
  whatsapp: "5521996903909",   // número que recebe as conversas do botão de WhatsApp (Rafael)
  // Anúncios: vazio = tag desligada. O ID é o da conta (o mesmo do site da Barra); o rótulo é só da
  // conversão "ZONA SUL - Formulário", para não misturar com as da Barra e do SWELL.
  googleAdsId: "AW-10894823435",
  googleAdsLeadLabel: "YTmZCNTb59cdEIugh8so",
  metaPixelId: ""
};


/* Textos em três idiomas: T("português", "inglês", "espanhol") */
window.T = (pt, en, es) => ({ pt, en: en ?? pt, es: es ?? pt });

/* Faixas de preço do filtro (em reais) */
window.FAIXAS = [
  { id: "ate-1m",   label: T("Até R$ 1 mi", "Up to R$ 1M", "Hasta R$ 1 M"),                 min: 0,       max: 1000000 },
  { id: "1m-2m",    label: T("R$ 1 mi a R$ 2 mi", "R$ 1M to R$ 2M", "R$ 1 M a R$ 2 M"),     min: 1000000, max: 2000000 },
  { id: "2m-3m",    label: T("R$ 2 mi a R$ 3 mi", "R$ 2M to R$ 3M", "R$ 2 M a R$ 3 M"),     min: 2000000, max: 3000000 },
  { id: "acima-3m", label: T("Acima de R$ 3 mi", "Above R$ 3M", "Más de R$ 3 M"),           min: 3000000, max: Infinity }
];

window.MOMENTOS = [
  { id: "pronto", label: T("Pronto", "Ready", "Terminado") },
  { id: "planta", label: T("Na planta", "Off-plan", "En pozo") }
];

window.TIPOLOGIAS = [
  { id: "studio",    label: T("Studio", "Studio", "Studio") },
  { id: "double",    label: T("Double", "Double", "Double") },
  { id: "duplex",    label: T("Duplex", "Duplex", "Dúplex") },
  { id: "1q",        label: T("1 quarto", "1 bedroom", "1 dormitorio") },
  { id: "2q",        label: T("2 quartos", "2 bedrooms", "2 dormitorios") },
  { id: "3q",        label: T("3 quartos", "3 bedrooms", "3 dormitorios") },
  { id: "garden",    label: T("Garden", "Garden", "Garden") },
  { id: "cobertura", label: T("Cobertura", "Penthouse", "Penthouse") }
];

/* Os empreendimentos ficam em empreendimentos.js (um bloco por projeto). */
