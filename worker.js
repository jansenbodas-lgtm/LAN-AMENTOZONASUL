/**
 * Portal Lançamentos Zona Sul (Cloudflare Worker)
 *
 *  POST /api/leads   público: envia o lead ao CRM unificado
 *  /admin            abre o CRM unificado
 *  /<slug>           endereço limpo de cada empreendimento (para anúncios)
 *
 * Os leads não ficam gravados aqui. Se o CRM não responder, a API devolve erro
 * e o navegador guarda o lead para reenviar na próxima visita.
 */
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
const txt = (v, max = 300) => String(v ?? "").trim().slice(0, max);

async function enviarAoCrm(l, request, env) {
  const u = l.utm && typeof l.utm === "object" ? l.utm : {};
  const slug = txt(l.empreendimentoSlug, 80) || "geral", geral = slug === "geral";
  const cf = request.cf || {};
  const payload = {
    empreendimento: geral ? "zona-sul" : slug,
    empreendimento_nome: geral ? "Portal Lançamentos Zona Sul" : txt(l.empreendimento, 80),
    nome: txt(l.nome, 120), telefone: txt(l.telefone, 40), email: txt(l.email, 160),
    interesse: txt(l.tipologia, 80),
    origem: "Portal Zona Sul · " + (txt(l.origem, 120) || "Site"),
    cta: [
      txt(l.busca, 160) || "Pop-up WhatsApp",
      txt(l.prazo, 40) && "Compra: " + txt(l.prazo, 40).toLowerCase(),
      l.aceiteContato === false && "NÃO aceitou receber contato"
    ].filter(Boolean).join(" · "),
    utm_source: u.utm_source, utm_medium: u.utm_medium, utm_campaign: u.utm_campaign,
    utm_term: u.utm_term, utm_content: u.utm_content, gclid: u.gclid, fbclid: u.fbclid,
    pagina: txt(l.pagina, 400), referrer: txt(l.referrer, 300),
    event_id: txt(l.event_id, 80), fbp: txt(l.fbp, 200), fbc: txt(l.fbc, 300),
    empreendimento_pixel: env.META_PIXEL_ID || "",
    client_ip: request.headers.get("cf-connecting-ip") || undefined,
    client_user_agent: request.headers.get("user-agent") || undefined,
    cidade: [cf.city, cf.region].filter(Boolean).join(" / ") || undefined
  };
  try {
    const r = await fetch(env.CRM_URL + "/api/leads", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(8000)
    });
    if (!r.ok) console.error("CRM recusou o lead: HTTP " + r.status);
    return r.ok;
  } catch (e) {
    console.error("CRM indisponível:", e.message);
    return false;
  }
}

async function novoLead(request, env) {
  let b;
  try { b = await request.json(); } catch (_) { return json({ error: "JSON inválido" }, 400); }
  const l = (b && b.lead) || b || {};
  if (txt(l.nome).length < 2 || txt(l.telefone, 40).replace(/\D/g, "").length < 10)
    return json({ error: "Nome e telefone são obrigatórios." }, 400);
  return await enviarAoCrm(l, request, env) ? json({ ok: true }, 201) : json({ error: "CRM indisponível" }, 502);
}

// Serve o index.html com título e descrição do empreendimento; o app.js abre a página dele.
async function paginaLimpa(request, env, url) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const m = url.pathname.match(/^\/([a-z0-9-]+)\/?$/);
  if (!m) return null;
  const r = await env.ASSETS.fetch(new Request(new URL("/produtos.json", url)));
  if (!r.ok) return null;
  const e = ((await r.json()).empreendimentos || []).find((x) => x.slug === m[1]);
  if (!e) return null;
  const res = await env.ASSETS.fetch(new Request(new URL("/", url)));
  if (!res.ok) return null;
  const preco = e.precoAPartirDe ? ` a partir de R$ ${Number(e.precoAPartirDe).toLocaleString("pt-BR")}` : "";
  const titulo = `${e.nome}${e.assinatura ? " " + e.assinatura : ""}: ${e.status}${preco} | JBI Imóveis`;
  const desc = `${e.nome} (${e.bairro}). ${e.status}${e.entrega ? ", entrega " + e.entrega : ""}. Fale com um consultor da JBI Imóveis.`;
  const conteudo = (v) => ({ element(el) { el.setAttribute("content", v); } });
  return new HTMLRewriter()
    .on("title", { element(el) { el.setInnerContent(titulo); } })
    .on('meta[name="description"]', conteudo(desc))
    .on('meta[property="og:title"]', conteudo(titulo))
    .on('meta[property="og:description"]', conteudo(desc))
    .transform(new Response(res.body, { status: 200, headers: res.headers }));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/admin") return Response.redirect(env.CRM_URL + "/", 302);
    if (url.pathname === "/api/leads" && request.method === "POST") return novoLead(request, env);
    if (url.pathname.startsWith("/api/")) return json({ error: "Rota não encontrada" }, 404);
    return (await paginaLimpa(request, env, url)) || env.ASSETS.fetch(request);
  }
};
