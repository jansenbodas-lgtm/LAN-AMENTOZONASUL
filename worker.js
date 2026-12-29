/**
 * Portal Lançamentos Zona Sul (Cloudflare Worker)
 *
 *  POST /api/leads   público: envia o lead ao CRM unificado
 *  /admin            abre o CRM unificado
 *  /en, /es          home em inglês e espanhol
 *  /<slug>, /en/<slug>, /es/<slug>   página de cada empreendimento
 *
 * Os leads não ficam gravados aqui. Se o CRM não responder, a API devolve erro
 * e o navegador guarda o lead para reenviar na próxima visita.
 */
const OFICIAL = "apartamentos.lancamentozonasul.com.br", ANTIGO = "lancamentozonasul.jansenbodas.workers.dev";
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
      txt(l.idioma, 20) && "Idioma: " + txt(l.idioma, 20),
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
  if (txt(l.nome).length < 2 || txt(l.telefone, 40).replace(/\D/g, "").length < 8)
    return json({ error: "Nome e telefone são obrigatórios." }, 400);
  return await enviarAoCrm(l, request, env) ? json({ ok: true }, 201) : json({ error: "CRM indisponível" }, 502);
}

// Serve o index.html com idioma, título, descrição e foto da página; o app.js monta o conteúdo.
const HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };
async function pagina(request, env, url) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const m = url.pathname.match(/^(?:\/(en|es))?(?:\/([a-z0-9-]+))?\/?$/);
  if (!m || (!m[1] && !m[2])) return null;
  const lang = m[1] || "pt", slug = m[2] || "";
  const r = await env.ASSETS.fetch(new Request(new URL("/produtos.json", url)));
  if (!r.ok) return null;
  const doc = await r.json(), e = slug ? doc.empreendimentos.find((x) => x.slug === slug) : null;
  if (slug && !e) return null;
  const seo = (e || doc).seo[lang];
  const res = await env.ASSETS.fetch(new Request(new URL("/", url)));
  if (!res.ok) return null;
  const end = (l) => url.origin + "/" + [l === "pt" ? "" : l, slug].filter(Boolean).join("/");
  const conteudo = (v) => ({ element(el) { el.setAttribute("content", v); } });
  const extra = ["pt", "en", "es"].map((l) => `<link rel="alternate" hreflang="${l}" href="${end(l)}">`).join("")
    + `<link rel="canonical" href="${end(lang)}">` + (e ? `<meta property="og:image" content="${url.origin}${e.foto}">` : "");
  const headers = new Headers(res.headers); headers.set("content-language", HTML_LANG[lang]); headers.delete("etag");
  return new HTMLRewriter()
    .on("html", { element(el) { el.setAttribute("lang", HTML_LANG[lang]); } })
    .on("head", { element(el) { el.append(extra, { html: true }); } })
    .on("title", { element(el) { el.setInnerContent(seo.titulo); } })
    .on('meta[name="description"]', conteudo(seo.desc))
    .on('meta[property="og:title"]', conteudo(seo.titulo))
    .on('meta[property="og:description"]', conteudo(seo.desc))
    .transform(new Response(res.body, { status: 200, headers }));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // O endereço público é o próprio; o antigo (workers.dev) leva à mesma página nele, com os parâmetros do anúncio.
    if (url.hostname === ANTIGO && (request.method === "GET" || request.method === "HEAD") && !url.pathname.startsWith("/api/"))
      return Response.redirect("https://" + OFICIAL + url.pathname + url.search, 302);
    if (url.pathname === "/admin") return Response.redirect(env.CRM_URL + "/", 302);
    if (url.pathname === "/api/leads" && request.method === "POST") return novoLead(request, env);
    if (url.pathname.startsWith("/api/")) return json({ error: "Rota não encontrada" }, 404);
    return (await pagina(request, env, url)) || env.ASSETS.fetch(request);
  }
};
