# Lançamentos Zona Sul · JBI Imóveis

Portal de lançamentos na Zona Sul do Rio. Home com a seleção e uma página por empreendimento, no visual do book de cada um, em português, inglês e espanhol. O formulário envia o lead ao CRM e abre o WhatsApp do Rafael.

| Arquivo | O que tem |
|---|---|
| `empreendimentos.js` | fatos, preços, cores, fontes e história de cada projeto, em três idiomas |
| `textos.js` | botões, títulos comuns, número do turismo com fonte, depoimentos |
| `data.js` | WhatsApp, faixas de preço, tipologias, IDs de anúncios |
| `app.js` / `estilo.css` | montagem das páginas e visual |
| `worker.js` | endereços, título por idioma e envio do lead ao CRM |

## Endereços

`/`, `/en`, `/es`, `/<slug>`, `/en/<slug>`, `/es/<slug>`. Para anúncios: `/<slug>?utm_source=…`, `?ver=plantas`, `?ver=precos`, `/#bairro-leblon`, `/#tipo-studio`.

## Quando chegar tabela nova

Em `empreendimentos.js`, trocar `tabela`, `precoDe`, `unidades` e `fluxo` (a soma dos `pct` é 100), e os números citados em `numeros` e `escassez`. Depois rodar `node scripts/produtos.js`.

## Novo empreendimento

1. Fotos em WebP em `img/e/<slug>/`: `nome.webp` (até 1900 px) e `nome-m.webp` (até 1000 px); `logo.webp` com fundo transparente; plantas `p-….webp`.
2. Copiar um bloco de `empreendimentos.js` e preencher só com dados do book ou da tabela oficial.
3. Rodar `node scripts/produtos.js`.

Regra: escassez e números só com fonte (book, tabela ou reportagem citada). O simulador é hipótese do visitante, nunca promessa de rentabilidade.
