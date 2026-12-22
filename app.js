(function () {
  "use strict";

  const MOMS = window.MOMENTOS || [];
  const C = window.CONFIG, EMPS = window.EMPREENDIMENTOS, FAIXAS = window.FAIXAS, TIPOS = window.TIPOLOGIAS;
  const $ = (s, el = document) => el.querySelector(s);
  const app = $("#app");

  /* ---------- utilidades ---------- */
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const brl = (n) => (n == null || !isFinite(n)) ? "Sob consulta" : n >= 1000000
    ? "R$ " + (n / 1000000).toLocaleString("pt-BR", { maximumFractionDigits: 2 }) + " mi"
    : "R$ " + Math.round(n / 1000).toLocaleString("pt-BR") + " mil";
  const tipoLabel = (id) => (TIPOS.find((t) => t.id === id) || {}).label || (id === "consulta" ? "Tipologias sob consulta" : id);
  const faixaDe = (preco) => FAIXAS.find((f) => preco >= f.min && preco < f.max);
  const precos = (us) => us.map((u) => u.preco).filter((x) => x != null);
  const minOf = (us) => { const p = precos(us); return p.length ? Math.min(...p) : null; };
  const minPreco = (e) => minOf(e.unidades);
  const maxPreco = (e) => { const p = precos(e.unidades); return p.length ? Math.max(...p) : null; };
  const empBySlug = (s) => EMPS.find((e) => e.slug === s);
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }
  };
  const ICON = {
    crane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V4l12 3M6 7h14M18 7v5M17 12h2v2h-2zM3 21h8"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/></svg>',
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>'
  };

  /* ---------- origem do lead (UTM) ---------- */
  const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "gbraid", "wbraid", "fbclid"];
  const utm = (() => {
    let saved = {};
    try { saved = JSON.parse(sessionStorage.getItem("utm") || "{}"); } catch (_) {}
    try {
      const q = new URLSearchParams(location.search);
      UTM_KEYS.forEach((k) => { if (q.get(k)) saved[k] = q.get(k); });
      sessionStorage.setItem("utm", JSON.stringify(saved));
    } catch (_) {}
    return saved;
  })();
  /* ---------- Anúncios: conversão de lead no Google Ads e na Meta ----------
     O mesmo event_id vai para o CRM, que envia o Lead também pelo servidor
     (API de Conversões); a Meta conta uma vez só. */
  const GADS_ID = C.googleAdsId, GADS_LEAD_LABEL = C.googleAdsLeadLabel;
  const cookie = (n) => { const m = document.cookie.match(new RegExp("(?:^|; )" + n + "=([^;]*)")); return m ? decodeURIComponent(m[1]) : ""; };
  function metaIds() {
    let fbc = cookie("_fbc"); const fbclid = new URLSearchParams(location.search).get("fbclid") || utm.fbclid;
    if (!fbc && fbclid) fbc = "fb.1." + Date.now() + "." + fbclid;
    return { fbp: cookie("_fbp"), fbc, event_id: "lead_" + Date.now() + "_" + Math.random().toString(36).slice(2, 10) };
  }
  function anunciosLead(lead) {
    try {
      if (typeof window.fbq === "function") window.fbq("track", "Lead", { content_name: lead.empreendimento, content_category: "Imóvel" }, { eventID: lead.event_id });
    } catch (_) {}
    try {
      if (typeof window.gtag !== "function") return;
      let tel = String(lead.telefone || "").replace(/\D/g, ""); if (tel.length === 10 || tel.length === 11) tel = "55" + tel;
      const partes = String(lead.nome || "").trim().split(/\s+/);
      const ud = { address: { country: "BR" } };
      if (lead.email) ud.email = lead.email.trim().toLowerCase();
      if (tel) ud.phone_number = "+" + tel;
      if (partes[0]) ud.address.first_name = partes[0];
      if (partes.length > 1) ud.address.last_name = partes[partes.length - 1];
      window.gtag("set", "user_data", ud);
      window.gtag("event", "generate_lead", { send_to: GADS_ID, empreendimento: lead.empreendimentoSlug });
      window.gtag("event", "conversion", { send_to: GADS_ID + "/" + GADS_LEAD_LABEL, transaction_id: lead.event_id });
    } catch (_) {}
  }

  let ultimaBusca = ""; // ex.: "Busca por preço: Até R$ 600 mil"

  /* =====================================================================
     CRM UNIFICADO — o lead vai para a API do site (/api/leads) e aparece no CRM unificado com o empreendimento de origem.
     Se a API não responder (ex.: prévia local), o lead fica guardado no
     navegador e é reenviado na próxima visita.
     ===================================================================== */
  const Store = {
    async send(lead) {
      const r = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lead }) });
      if (!r.ok) throw new Error("API " + r.status);
    },
    async add(lead) {
      try { await this.send(lead); }
      catch (e) { const q = ls.get("leadsPendentes", []); q.push(lead); ls.set("leadsPendentes", q); }
    },
    async flush() {
      const q = ls.get("leadsPendentes", []); if (!q.length || location.protocol === "file:") return;
      const rest = [];
      for (const l of q) { try { await this.send(l); } catch (_) { rest.push(l); } }
      ls.set("leadsPendentes", rest);
    }
  };
  Store.flush();

  /* ---------- navegação ---------- */
  function navLinks() {
    $("#topNav").innerHTML = `<a href="#inicio">Lançamentos</a><button class="btn btn-wa nav-wa" type="button" id="navWa">${ICON.wa}<span class="hide-sm">Falar com consultor</span></button>`;
    $("#navWa").onclick = () => openLead("geral", "");
  }

  /* ---------- HOME ---------- */
  const bairroDe = (e) => e.bairro.split(" · ")[0];
  const slugBairro = (b) => b.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const state = { bairros: new Set(), tipos: new Set(), faixas: new Set(), pronto: false, planta: false, aberto: null };
  const temFiltro = () => state.bairros.size || state.tipos.size || state.faixas.size || state.pronto || state.planta;

  function parseHomeHash(h) {
    if (h.startsWith("bairro-")) { const b = EMPS.map(bairroDe).find((x) => slugBairro(x) === h.slice(7)); if (b) state.bairros = new Set([b]); }
    else if (h.startsWith("tipo-")) { state.tipos = new Set([h.slice(5)]); }
    else if (h.startsWith("preco-")) { state.faixas = new Set([h.slice(6)]); }
    else if (h === "momento-pronto") { state.pronto = true; }
    else if (h === "momento-planta") { state.planta = true; }
  }

  const momentoOk = (e, id) => id === "pronto" ? e.status === "pronto" : id === "planta" ? (e.status === "obras" || e.status === "lancamento") : false;
  const statusTxt = (e) => {
    const ent = (e.entrega || "").replace(/^(Janeiro|Fevereiro|Março|Abril|Maio|Junho|Julho|Agosto|Setembro|Outubro|Novembro|Dezembro|A confirmar)/, (m) => m.toLowerCase());
    if (e.status === "pronto") return "Pronto para morar";
    if (e.status === "obras") return "Em obras · entrega " + ent;
    if (e.status === "lancamento") return "Lançamento · entrega " + ent;
    return "Entrega: consulte";
  };
  window.statusTxt = statusTxt;
  const momLabel = (id) => (MOMS.find((m) => m.id === id) || {}).label || id;

  const temTipo = (u, id) => u.tipo === id || (u.tipos || []).includes(id);
  // linhas do card: unidades com o mesmo "grupo" viram uma linha só (menor preço, faixa de área)
  const linhasCard = (us) => {
    const out = [], idx = {};
    us.forEach((u) => {
      if (!u.grupo) return out.push({ nome: u.nome, area: u.area, us: [u] });
      if (idx[u.grupo] == null) { idx[u.grupo] = out.length; out.push({ nome: u.grupo, us: [] }); }
      out[idx[u.grupo]].us.push(u);
    });
    const num = (t) => [...String(t).matchAll(/(\d[\d.]*)(?=\s*(?:a\s*[\d.]+\s*)?m²)|a\s*(\d[\d.]*)\s*m²/g)].map((m) => +(m[1] || m[2]).replace(/\./g, ""));
    return out.map((l) => {
      if (l.area) return l;
      const ns = l.us.flatMap((u) => num(u.area)), lo = Math.min(...ns), hi = Math.max(...ns), f = (n) => n.toLocaleString("pt-BR");
      return { nome: l.nome, area: lo === hi ? f(lo) + " m²" : f(lo) + " a " + f(hi) + " m²", us: l.us };
    });
  };
  const naFaixa = (u, id) => { const f = FAIXAS.find((x) => x.id === id); return f && u.preco != null && u.preco >= f.min && u.preco < f.max; };
  // unidade atende aos filtros de tipologia e preço (ignora = grupo que não deve ser considerado, para contar opções)
  const unidadeOk = (u, ignora) => {
    if (u.vendido) return false;
    if (ignora !== "tipos" && state.tipos.size && ![...state.tipos].some((id) => temTipo(u, id))) return false;
    if (ignora !== "faixas" && state.faixas.size && ![...state.faixas].some((id) => naFaixa(u, id))) return false;
    return true;
  };
  const empOk = (e, ignora) => (ignora === "bairros" || !state.bairros.size || state.bairros.has(bairroDe(e))) && ((!state.pronto && !state.planta) || (state.pronto && momentoOk(e, "pronto")) || (state.planta && momentoOk(e, "planta")));
  function filtrar(ignora) {
    const filtraUnid = state.tipos.size || state.faixas.size || ignora;
    return EMPS.filter((e) => empOk(e, ignora)).map((e) => ({ e, hits: filtraUnid ? e.unidades.filter((u) => unidadeOk(u, ignora)) : e.unidades }))
      .filter((r) => r.hits.length)
      .sort((a, b) => (minOf(a.hits) ?? 9e12) - (minOf(b.hits) ?? 9e12));
  }
  function resumoBusca() {
    const p = [];
    if (state.bairros.size) p.push([...state.bairros].join(" ou "));
    if (state.tipos.size) p.push([...state.tipos].map(tipoLabel).join(" ou "));
    if (state.faixas.size) p.push([...state.faixas].map((id) => (FAIXAS.find((f) => f.id === id) || {}).label).join(" ou "));
    if (state.pronto || state.planta) p.push([state.pronto && "pronto para morar", state.planta && "na planta"].filter(Boolean).join(" ou "));
    return p.join(" · ");
  }

  const DEPOIMENTOS = [
    { nome: "Natascha Wegmuller", txt: "Gostaria de deixar registrado meu enorme agradecimento ao Rafael pelo atendimento simplesmente impecável!\n\nMais do que um excelente corretor, Rafael é um profissional que realmente faz a diferença. Desde o primeiro contato, demonstrou dedicação, competência, transparência e, acima de tudo, um cuidado genuíno com o cliente.\n\nMesmo estando no exterior e realizando toda a compra à distância, me transmitiu confiança e segurança em cada etapa. Sempre atencioso, paciente e disponível, fez com que uma decisão tão importante se tornasse uma experiência tranquila e especial.\n\nÉ raro encontrar profissionais que trabalham com tanto comprometimento e excelência. Rafael não se limita a vender um imóvel, ele entende a importância do sonho que está ajudando a realizar.\n\nProfissional extraordinário, atendimento nota mil! Recomendo de olhos fechados. Muito obrigada por tudo, Rafael!" },
    { nome: "Diogo Aznar", txt: "Atendimento diferenciado, eu moro no Kuwait e tive uma experiência excepcional, obrigado pelo comprometimento." },
    { nome: "Laíza Nunes", txt: "Experiência incrível! Rafael foi super solícito e tirou todas as dúvidas que eu tinha!!! Recomendo muito." },
    { nome: "Alex Caldeira", txt: "Um profissional diferente, sou muito grato pela atenção, pelas explicações dadas, e pelo respeito no atendimento." },
    { nome: "Vânia Ribeiro", txt: "Atendimento do Sr Rafael foi honesto e bem objetivo, atendeu minhas expectativas, super recomendo!" },
    { nome: "Marta Elini", txt: "Recomendo! Confiança total no trabalho dessa imobiliária. Além da gentileza, a presteza e honestidade são a tônica da empresa. Excelente experiência." },
    { nome: "Regis Gilardi", txt: "Rafael atencioso, ótimo para explicar o projeto e acompanhar o andamento das negociações, compromisso e respeito com o cliente." },
    { nome: "Flavio Teixeira Pontes", txt: "Rafael fez um ótimo atendimento na compra do meu imóvel, com clareza e profissionalismo!" },
    { nome: "Marilene Gondim", txt: "Excelente atendimento. Acolhedor e com os detalhes pertinentes ao negócio, acima das expectativas." },
  ];
  function depoimentosHTML() {
    const marcas = ["Cyrela", "Patrimar", "Carvalho Hosken", "Tegra", "Living", "Gafisa"];
    const ini = (n) => n.split(" ").map((p) => p[0]).slice(0, 2).join("");
    return `
      <section class="wrap depo" id="depoimentos" aria-labelledby="depoTit">
        <div class="depo-intro">
          <span class="eyebrow">Quem atende você</span>
          <h2 id="depoTit">Mais de 20 anos de mercado, do lançamento às chaves.</h2>
          <p>À frente da JBI Imóveis, o corretor Rafael Bodas atua no mercado imobiliário há mais de 20 anos, com foco em lançamentos e imóveis prontos no Rio de Janeiro. Trabalhamos com empreendimentos das principais incorporadoras e acompanhamos cada etapa da compra: escolha da unidade, leitura da tabela e do fluxo de pagamento, simulação de financiamento, proposta e assinatura.</p>
          <p>Boa parte dos nossos clientes compra à distância, inclusive do exterior, com todo o atendimento feito por vídeo, WhatsApp e assinatura digital.</p>
          <div class="depo-creci"><span><b>Rafael Bodas</b><small>Corretor · CRECI 46697 · mais de 20 anos de mercado</small></span><span><b>Carla Jansen</b><small>Corretora · CRECI 94190</small></span></div>
          <ul class="depo-marcas" aria-label="Incorporadoras com que trabalhamos">${marcas.map((m) => `<li>${m}</li>`).join("")}</ul>
          <div class="depo-nota"><b>5,0</b><span class="stars" aria-hidden="true">★★★★★</span><span>Avaliações de clientes no Google</span><a class="depo-link" href="https://www.google.com/maps/place/JBI+Imobili%C3%A1ria/@-22.9718228,-43.3695816,17z/data=!4m8!3m7!1s0x9bdb6ae2b4f2f7:0x4214700623ecabca!8m2!3d-22.9718228!4d-43.3695816!9m1!1b1!16s%2Fg%2F11t2cpnvy3" target="_blank" rel="noopener">Ver todas no Google →</a></div>
        </div>
        <div class="depo-lista">${DEPOIMENTOS.map((d) => `
          <figure class="depo-card">
            <span class="stars" role="img" aria-label="5 de 5 estrelas">★★★★★</span>
            <blockquote>${d.txt.split("\n\n").map((p) => `<p>${esc(p)}</p>`).join("")}</blockquote>
            <figcaption><span class="depo-av" aria-hidden="true">${esc(ini(d.nome))}</span><span><b>${esc(d.nome)}</b><small>Avaliação no Google</small></span></figcaption>
          </figure>`).join("")}</div>
      </section>`;
  }

  function renderHome() {
    document.title = "Lançamentos na Zona Sul do Rio · JBI Imóveis";
    const qtd = (n) => n ? n + (n > 1 ? " opções" : " opção") : "sem opções";
    const baseT = filtrar("tipos"), baseF = filtrar("faixas");
    const optsTipo = TIPOS.map((t) => {
      const n = baseT.filter((r) => r.e.unidades.some((u) => temTipo(u, t.id) && unidadeOk(u, "tipos"))).length, on = state.tipos.has(t.id);
      return `<button class="chip" type="button" data-tipo-f="${t.id}" aria-pressed="${on}" ${n || on ? "" : "disabled"}><span class="big">${esc(t.label)}</span><small>${qtd(n)}</small></button>`;
    }).join("");
    const optsFaixa = FAIXAS.map((f) => {
      const n = baseF.filter((r) => r.e.unidades.some((u) => naFaixa(u, f.id) && unidadeOk(u, "faixas"))).length, on = state.faixas.has(f.id);
      return `<button class="chip" type="button" data-faixa-f="${f.id}" aria-pressed="${on}" ${n || on ? "" : "disabled"}><span class="big">${esc(f.label)}</span><small>${qtd(n)}</small></button>`;
    }).join("");
    const bairros = [...new Set(EMPS.map(bairroDe))].sort((x, y) => x.localeCompare(y, "pt-BR"));
    const baseB = filtrar("bairros");
    const optsBairro = bairros.map((b) => {
      const n = baseB.filter((r) => bairroDe(r.e) === b).length, on = state.bairros.has(b);
      return `<button class="chip" type="button" data-bairro-f="${esc(b)}" aria-pressed="${on}" ${n || on ? "" : "disabled"}><span class="big">${esc(b)}</span><small>${qtd(n)}</small></button>`;
    }).join("");
    const res = filtrar();
    const titulo = temFiltro() ? "Resultado da sua busca" : "Todos os empreendimentos";
    ultimaBusca = temFiltro() ? "Busca: " + resumoBusca() : "";
    const cnt = (set) => set.size ? ` <em class="fcount">${set.size}</em>` : "";

    const mosaic = (window.HERO_MOSAICO || []).filter((m) => empBySlug(m.slug)).slice(0, 6);

    app.innerHTML = `
      <section class="hero${EMPS.length ? "" : " sem-lista"}">
        <div class="wrap hero-grid${mosaic.length ? "" : " hero-solo"}">
          <div class="hero-copy">
            <span class="eyebrow">Ipanema · Leblon · Zona Sul</span>
            <h1>Sal na pele, sol no corpo, <em>chave na mão.</em></h1>
            <p class="lede">Ipanema e Leblon no fim da tarde: o mar logo ali, o corpo ainda quente de sol e a noite inteira pela frente. Para morar ou investir, poucos lugares despertam tanto desejo.</p>
            <p class="lede">${EMPS.length ? "Escolha por bairro, tipologia, preço ou prazo de entrega." : "A seleção de lançamentos está chegando. Conte o que você procura e um consultor responde pelo WhatsApp."}</p>
            <div class="hero-cta">
              ${EMPS.length ? `<a class="btn btn-light" href="#lista" id="heroVer">Ver empreendimentos</a>` : ""}
              <button class="btn btn-outline-light" type="button" data-lead="geral">${ICON.wa} Falar com consultor</button>
            </div>
            ${EMPS.length ? `<div class="hero-list">${EMPS.slice(0, 6).map((e) => `<b>${esc(e.nome)}</b>`).join("<span>·</span>")}${EMPS.length > 6 ? `<span>e mais ${EMPS.length - 6}</span>` : ""}</div>` : ""}
          </div>
          ${mosaic.length ? `<div class="mosaic" aria-label="Destaques">${mosaic.map((m, i) => {
            const e = empBySlug(m.slug) || {};
            return `<a class="frame f${i + 1}" href="#${esc(m.slug)}" style="--r:${m.r || 0}deg;--d:${7 + (i % 3) * 1.5}s;--delay:${-i * 1.3}s"><img src="${esc(mini(m.src))}" onerror="this.onerror=null;this.src='${esc(m.src)}'" alt="${esc((e.nome || "") + " " + (e.assinatura || ""))}" ${i > 2 ? 'loading="lazy"' : ""}><span>${esc(e.nome || "")}</span></a>`;
          }).join("")}</div>` : ""}
        </div>
        <span class="foto-cred">Perspectiva ilustrada: LeBleu Signature Studios</span>
      </section>

      ${EMPS.length ? `<section class="wrap finder">
        <div class="search-panel">
          <div class="panel-head">
            <h2>Como você quer buscar?</h2>
            <p class="muted fhint">Combine quantos filtros quiser.</p>
          </div>
          <div class="fbar" role="group" aria-label="Filtros">
            <button class="fbtn${state.aberto === "bairro" ? " open" : ""}${state.bairros.size ? " on" : ""}" type="button" data-abrir="bairro" aria-expanded="${state.aberto === "bairro"}">${ICON.pin}<span>Bairro</span>${cnt(state.bairros)}<i class="chev" aria-hidden="true"></i></button>
            <button class="fbtn${state.aberto === "tipologia" ? " open" : ""}${state.tipos.size ? " on" : ""}" type="button" data-abrir="tipologia" aria-expanded="${state.aberto === "tipologia"}">${ICON.bed}<span>Tipologia</span>${cnt(state.tipos)}<i class="chev" aria-hidden="true"></i></button>
            <button class="fbtn${state.aberto === "preco" ? " open" : ""}${state.faixas.size ? " on" : ""}" type="button" data-abrir="preco" aria-expanded="${state.aberto === "preco"}">${ICON.tag}<span>Preço</span>${cnt(state.faixas)}<i class="chev" aria-hidden="true"></i></button>
            <button class="fbtn toggle${state.pronto ? " on" : ""}" type="button" data-mom="pronto" aria-pressed="${state.pronto}">${ICON.key}<span>Pronto para morar</span><i class="tick" aria-hidden="true"></i></button>
            <button class="fbtn toggle${state.planta ? " on" : ""}" type="button" data-mom="planta" aria-pressed="${state.planta}">${ICON.crane}<span>Na planta</span><i class="tick" aria-hidden="true"></i></button>
          </div>
          ${state.aberto === "bairro" ? `<div class="chips" role="group" aria-label="Bairros">${optsBairro}</div>` : ""}
          ${state.aberto === "tipologia" ? `<div class="chips" role="group" aria-label="Tipologias">${optsTipo}</div>` : ""}
          ${state.aberto === "preco" ? `<div class="chips" role="group" aria-label="Faixas de preço">${optsFaixa}</div>` : ""}
          <div class="fsum">
            <span>${temFiltro() ? `<b>${res.length}</b> ${res.length === 1 ? "empreendimento" : "empreendimentos"} · ${esc(resumoBusca())}` : `<b>${res.length}</b> ${res.length === 1 ? "empreendimento" : "empreendimentos"} na Zona Sul`}</span>
            <div class="fsum-act">
              ${temFiltro() ? `<button class="linkish" type="button" id="limpar">Limpar filtros</button>` : ""}
              <button class="btn btn-primary" type="button" id="verRes" ${res.length ? "" : "disabled"}>Ver ${res.length} ${res.length === 1 ? "opção" : "opções"} →</button>
            </div>
          </div>
        </div>
        <div class="stats">
          <div class="stat"><b>${EMPS.length}</b><span>${EMPS.length === 1 ? "lançamento selecionado" : "lançamentos selecionados"}</span></div>
          <div class="stat"><b>${TIPOS.filter((t) => EMPS.some((e) => e.unidades.some((u) => temTipo(u, t.id)))).length} tipologias</b><span>para comparar</span></div>
          <div class="stat"><b>${bairros.length} ${bairros.length === 1 ? "bairro" : "bairros"}</b><span>${esc(bairros.join(", "))}</span></div>
        </div>
      </section>

      <section class="wrap results" id="lista" aria-live="polite">
        <div class="results-head">
          <div style="display:grid;gap:6px">
            <span class="eyebrow">${res.length} ${res.length === 1 ? "empreendimento" : "empreendimentos"}</span>
            <h2>${esc(titulo)}</h2>
          </div>
        </div>
        ${res.length ? `<div class="grid">${res.map(cardHTML).join("")}</div>` : `
          <div class="empty">
            <h3>Nenhum empreendimento nesta opção agora</h3>
            <p class="muted">Fale com um consultor: novos lançamentos chegam toda semana.</p>
            <button class="btn btn-wa" type="button" data-lead="geral">${ICON.wa} Falar com um consultor</button>
          </div>`}
        <p class="note">Valores "a partir de" são referência e podem mudar sem aviso. Imagens ilustrativas.</p>
      </section>` : ""}
      ${depoimentosHTML()}
      <section class="cta-foto">
        <div class="wrap"><div class="cta-band">
          <div>
            <h2>O próximo verão pode ser na sua varanda.</h2>
            <p>Conte o que você precisa e um consultor monta uma seleção de imóveis na Zona Sul para você.</p>
          </div>
          <button class="btn btn-wa" type="button" data-lead="geral">${ICON.wa} Falar com um consultor</button>
        </div></div>
        <span class="foto-cred">Perspectiva ilustrada: LeBleu Signature Studios</span>
      </section>`;

    const rerender = () => { const y = window.scrollY; renderHome(); window.scrollTo(0, y); };
    app.querySelectorAll("[data-abrir]").forEach((b) => b.onclick = () => { state.aberto = state.aberto === b.dataset.abrir ? null : b.dataset.abrir; rerender(); });
    app.querySelectorAll("[data-mom]").forEach((b) => b.onclick = () => { state[b.dataset.mom] = !state[b.dataset.mom]; rerender(); });
    app.querySelectorAll("[data-bairro-f]").forEach((b) => b.onclick = () => { const id = b.dataset.bairroF; state.bairros.has(id) ? state.bairros.delete(id) : state.bairros.add(id); rerender(); });
    app.querySelectorAll("[data-tipo-f]").forEach((b) => b.onclick = () => { const id = b.dataset.tipoF; state.tipos.has(id) ? state.tipos.delete(id) : state.tipos.add(id); rerender(); });
    app.querySelectorAll("[data-faixa-f]").forEach((b) => b.onclick = () => { const id = b.dataset.faixaF; state.faixas.has(id) ? state.faixas.delete(id) : state.faixas.add(id); rerender(); });
    const l = $("#limpar"); if (l) l.onclick = () => { state.bairros.clear(); state.tipos.clear(); state.faixas.clear(); state.pronto = state.planta = false; state.aberto = null; rerender(); };
    const vr = $("#verRes"); if (vr) vr.onclick = () => $("#lista").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    bindLeadButtons();
    const hv = $("#heroVer"); if (hv) hv.onclick = (ev) => { ev.preventDefault(); $("#lista").scrollIntoView({ behavior: "smooth" }); };
  }



  // miniaturas de 900 px (img/t/...), geradas por scripts/miniaturas.py; se faltar, cai na foto original
  const mini = (src) => String(src || "").replace(/^img\/e\//, "img/t/e/");
  const imgMini = (src, extra = "") => `<img src="${esc(mini(src))}" onerror="this.onerror=null;this.src='${esc(src)}'" ${extra}>`;
  function thumbsDe(e) {
    const g = e.galeria || [];
    const apto = g.find((x) => /apart|sala|quarto|varanda|suíte|decorad|studio/i.test(x.legenda));
    const amb = g.find((x) => x !== apto && x.src !== e.capa && /fachada|acesso|torre|lounge|gourmet|fitness|spa|salão|festas|bar|cabana|pool house|jardim|parque|quadra/i.test(x.legenda));
    return [amb || g[1], apto || g[g.length - 1]].filter(Boolean);
  }

  function cardHTML({ e, hits }) {
    const hitSet = new Set(hits);
    const de = minOf(hits);
    return `
      <article class="card">
        <a class="card-media" href="#${e.slug}" tabindex="-1" aria-hidden="true">
          <span class="media-clip">${imgMini(e.capa, 'class="card-img" alt="" loading="lazy" decoding="async"')}</span>
          <span class="price-pill">${de != null ? `${temFiltro() ? "Na sua busca, a partir de" : "A partir de"} <b>${brl(de)}</b>` : "Valores sob consulta"}</span>
          <div class="card-over"><h3>${esc(e.nome)}</h3><span>${esc(e.assinatura)}</span></div>
          <div class="thumbs">${thumbsDe(e).map((g) => `<div class="thumb">${imgMini(g.src, 'alt="" loading="lazy" decoding="async"')}</div>`).join("")}</div>
        </a>
        <div class="card-body">
          <div class="loc">${ICON.pin}<span>${esc(e.bairro)}</span></div>
          <span class="entrega st-${esc(e.status || "nd")}">${ICON.key}${esc(statusTxt(e))}</span>
          <p class="muted" style="font-size:.93rem">${esc(e.chamada)}</p>
          <ul class="units">
            ${linhasCard(e.unidades).map((l) => { const vivos = l.us.filter((u) => !u.vendido), vendido = !vivos.length, ps = vivos.filter((u) => u.preco != null), m = ps.length ? ps.reduce((a, b) => (b.preco < a.preco ? b : a)) : null;
              return `<li class="${vendido ? "sold" : (state.tipos.size || state.faixas.size) ? (l.us.some((u) => hitSet.has(u)) ? "hit" : "off") : ""}"><span>${esc(l.nome)} · ${esc(l.area)}</span><b>${vendido ? "100% vendido" : m ? (m.precoLabel === "valor médio" ? "<small>média</small> " : "") + brl(m.preco) : "Sob consulta"}</b></li>`; }).join("")}
          </ul>
          <div class="card-foot">
            <a class="btn btn-primary btn-block" href="#${e.slug}">Conhecer o ${esc(e.nome)} →</a>
          </div>
        </div>
      </article>`;
  }

  /* ---------- PÁGINA DO EMPREENDIMENTO ---------- */
  const CATS = [
    { id: "lazer", label: "Lazer" },
    { id: "vista", label: "Vista" },
    { id: "fachada", label: "Fachada" },
    { id: "apto", label: "Apartamento" }
  ];
  function catDe(legenda) {
    const l = legenda.toLowerCase();
    if (/apartamento|sala|quarto|suíte|decorad|studio|garden com|terraço da cobertura|cobertura com|coberturas lineares|varanda/.test(l)) return "apto";
    if (/fachada|acesso|torre|lobby|pórtico/.test(l)) return "fachada";
    if (/vista|aérea|aerea|parque|golf|península|bairro|lagoa|área preservada/.test(l)) return "vista";
    return "lazer";
  }

  const SEM_DISP = true; // não exibir unidades disponíveis nas páginas dos empreendimentos
  function renderEmp(e) {
    document.title = e.nome + " " + e.assinatura;
    if (e.soDisp && e.plantas) {
      const D = e.disponiveis || [];
      const tem = (pl) => (!pl.disp && !pl.unid) || (pl.unid ? D.some((d) => pl.unid.includes(d.edificio + "|" + d.unidade)) : D.some((d) => [].concat(pl.disp).includes(d.tipologia)));
      e = Object.assign({}, e, { plantas: e.plantas.filter(tem) });
    }
    const grupoDe = (pl) => pl.grupo || pl.tipo;
    const plGrupos = [...new Set((e.plantas || []).map(grupoDe))];
    const disp = e.disponiveis || [];
    const dispOpts = [...new Set(disp.map((d) => d.tipologia).concat((e.plantas || []).flatMap((pl) => [].concat(pl.disp || []))))]
      .map((t) => ({ t, n: disp.filter((d) => d.tipologia === t).length }));
    const dispHTML = (t) => {
      const us = disp.filter((d) => d.tipologia === t);
      if (!us.length) return `<div class="disp-sold"><b>100% vendido</b><span>Esta planta não tem mais unidades disponíveis.</span><button class="btn btn-ghost" type="button" data-lead="${e.slug}" data-tipo="${esc(t)} (lista de espera)">Avisar se surgir unidade</button></div>`;
      return `<div class="table-scroll disp-scroll"><table>
        <thead><tr><th>Edifício</th><th>Unidade</th><th>Área</th><th>Valor</th><th></th></tr></thead>
        <tbody>${us.map((d) => `<tr><td>${esc(d.edificio)}</td><td><b>${esc(d.unidade)}</b></td><td class="num">${esc(d.area)}</td><td class="num">${brl(d.preco)}</td>
          <td style="text-align:right"><button class="linkish" type="button" data-lead="${e.slug}" data-tipo="${esc(d.edificio + " · unidade " + d.unidade)}">Tenho interesse</button></td></tr>`).join("")}</tbody>
      </table></div>`;
    };
    const t = e.tema || { escuro: "#0D2A30", acento: "#E9A23B" };
    const p = e.pitch || {};
    const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(e.endereco);
    const fotos = [{ src: e.capa, legenda: e.nome + " " + e.assinatura, cat: "lazer" }].concat((e.galeria || []).filter((g) => g.src !== e.capa))
      .map((g) => ({ ...g, cat: g.cat || catDe(g.legenda) }));
    const catsUsadas = CATS.filter((c) => fotos.some((f) => f.cat === c.id));
    const tipos = [...new Set(e.unidades.flatMap((u) => [u.tipo, ...(u.tipos || [])]).sort((a, b) => TIPOS.findIndex((t) => t.id === a) - TIPOS.findIndex((t) => t.id === b)).map((id) => {
      const m = /^(\d)q$/.exec(id), us = e.unidades.filter((u) => u.tipo === id || (u.tipos || []).includes(id));
      return m && us.length && us.every((u) => /suítes?/i.test(u.nome) && !/quartos?/i.test(u.nome)) ? m[1] + " suítes" : tipoLabel(id);
    }))].join(", ");

    app.innerHTML = `
      <div class="emp" style="--e-dark:${t.escuro};--e-acc:${t.acento};--e-cor:${e.cor}">
      <section class="e-hero">
        <img class="e-hero-img" src="${esc(e.capa)}" alt="" fetchpriority="high"${e.capaPos ? ` style="object-position:${esc(e.capaPos)}"` : ""}>
        <div class="wrap e-hero-in">
          <a class="e-back" href="#inicio">← Todos os lançamentos</a>
          <span class="e-eyebrow">${esc(e.bairro)}</span>
          <span class="e-status st-${esc(e.status || "nd")}">${ICON.key}${esc(statusTxt(e))}</span>
          <h1>${esc(e.nome)} <span>${esc(e.assinatura)}</span></h1>
          <p class="e-claim">${esc(p.titulo || e.chamada)}</p>
          <div class="e-hero-row">
            <div class="e-price"><small>${minPreco(e) == null ? "Valores" : "Unidades a partir de"}</small><b>${minPreco(e) == null ? "Sob consulta" : brl(minPreco(e))}</b><small>${esc(tipos)}</small></div>
            <div class="e-hero-cta">
              <button class="btn e-btn-acc" type="button" data-lead="${e.slug}" data-tipo="Tabela de preços">Receber tabela e plantas</button>
              <button class="btn btn-wa" type="button" data-lead="${e.slug}">Consultar unidades</button>
            </div>
          </div>
          ${p.escassez ? `<p class="e-scarcity"><span class="dot"></span>${esc(p.escassez)}</p>` : ""}
        </div>
      </section>

      <section class="wrap e-section">
        <div class="e-head">
          <span class="e-kicker">Por que morar aqui</span>
          <h2>${esc(e.chamada)}</h2>
        </div>
        <div class="e-wants">${(p.desejos || []).map((d) => `<article class="e-want"><h3>${esc(d.t)}</h3><p>${esc(d.d)}</p></article>`).join("")}</div>
      </section>

      <section class="e-gallery-band" id="fotos">
        <div class="wrap e-section">
          <div class="e-head e-head-row">
            <div><span class="e-kicker e-kicker-light">Galeria</span><h2>Conheça cada espaço</h2></div>
            <div class="e-chips" role="tablist" aria-label="Filtrar fotos">
              <button type="button" class="e-chip" data-cat="" aria-pressed="true">Todas</button>
              ${catsUsadas.map((c) => `<button type="button" class="e-chip" data-cat="${c.id}" aria-pressed="false">${c.label}</button>`).join("")}
            </div>
          </div>
          <div class="carousel" id="carousel">
            <div class="c-track" id="cTrack"></div>
            <button class="c-nav c-prev" type="button" aria-label="Foto anterior">‹</button>
            <button class="c-nav c-next" type="button" aria-label="Próxima foto">›</button>
          </div>
          <div class="c-bar"><span id="cCap"></span><span id="cCount" class="c-count"></span></div>
          <div class="c-thumbs" id="cThumbs"></div>
          <p class="e-note-light">Imagens ilustrativas.</p>
        </div>
      </section>

      <section class="wrap e-section" id="precos">
        <div class="e-head">
          <span class="e-kicker">Plantas e valores</span>
          <h2>${minPreco(e) == null ? "Valores sob consulta" : minPreco(e) === maxPreco(e) ? "A partir de " + brl(minPreco(e)) : "De " + brl(minPreco(e)) + " a " + brl(maxPreco(e))}</h2>
        </div>
        <div class="e-plans">${e.unidades.map((u) => `
          <article class="e-plan${u.vendido ? " is-sold" : ""}">
            <span class="e-plan-type">${esc(tipoLabel(u.tipo))}${u.vendido ? ` <em class="sold-tag">100% vendido</em>` : ""}</span>
            <h3>${esc(u.nome)}</h3>
            <p class="muted">${esc(u.area)}</p>
            <p class="e-plan-price">${u.vendido ? "100% vendido" : u.preco != null ? `<small>${esc(u.precoLabel || "a partir de")}</small> ${brl(u.preco)}` : "Sob consulta"}</p>
            ${u.vendido ? `<button class="btn btn-ghost btn-block" type="button" data-lead="${e.slug}" data-tipo="${esc(u.nome)} (lista de espera)">Avisar se surgir unidade</button>` : `<button class="btn e-btn-dark btn-block" type="button" data-lead="${e.slug}" data-tipo="${esc(u.nome)}">Quero esta planta</button>`}
          </article>`).join("")}
        </div>
        <!-- lista de unidades disponíveis removida das páginas (pedido de 14/12/2026) -->
        ${p.urgencia ? `<div class="e-urgency"><div><b>Atenção</b><p>${esc(p.urgencia)}</p></div><button class="btn e-btn-dark" type="button" data-lead="${e.slug}" data-tipo="Tabela de preços">Garantir condição atual</button></div>` : ""}
        <p class="note">Valores de referência, sujeitos a disponibilidade e alteração sem aviso.</p>
      </section>


      ${(e.plantas || []).length ? `
      <section class="e-plans-band" id="plantas">
        <div class="wrap e-section">
          <div class="e-head e-head-row">
            <div><span class="e-kicker">Plantas</span><h2>Escolha a planta ideal para você</h2></div>
            ${plGrupos.length > 1 ? `<div class="e-chips e-chips-dark" id="plGrupos" role="group" aria-label="Tipos de planta">${plGrupos.map((g, k) => `<button type="button" class="e-chip" data-plg="${k}" aria-pressed="${k === 0}">${esc(g)} <small>${e.plantas.filter((pl) => grupoDe(pl) === g).length}</small></button>`).join("")}</div>` : ""}
          </div>
          <div class="e-chips e-chips-dark pl-opts" id="plTabs" role="group" aria-label="Opções de planta"></div>
          <a class="e-plan-view" id="plView" href="${esc(e.plantas[0].src)}" target="_blank" rel="noopener" title="Abrir planta em tamanho real">
            <img id="plImg" src="${esc(e.plantas[0].src)}" alt="Planta ilustrativa: ${esc(e.plantas[0].tipo)}" loading="lazy">
            <span class="e-zoom">Ampliar</span>
          </a>
          <div class="pl-disp" id="plDisp" aria-live="polite"></div>
          <div class="e-plan-foot">
            <p class="note">Plantas ilustrativas do book oficial, com sugestão de decoração. Medidas e opções podem variar por unidade.</p>
            <button class="btn e-btn-dark" type="button" data-lead="${e.slug}" data-tipo="Plantas completas">Receber todas as plantas</button>
          </div>
        </div>
      </section>` : ""}
      ${(e.lazer || []).length ? `<section class="wrap e-section" id="lazer">
        <div class="e-head">
          <span class="e-kicker">Lazer</span>
          <h2>${e.lazer.length} espaços para viver o condomínio</h2>
        </div>
        <ul class="e-lazer">${e.lazer.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
      </section>` : ""}

      <section class="wrap e-section" id="localizacao">
        ${e.localFoto ? `<figure class="e-loc-photo"><img src="${esc(e.localFoto)}" alt="Região do ${esc(e.nome)}" loading="lazy"><figcaption>${esc(e.bairro)}</figcaption></figure>` : ""}
        <div class="e-loc">
          <div class="e-loc-txt">
            <span class="e-kicker">Localização</span>
            <h2>${esc(e.bairro.split(" · ")[0])}</h2>
            <p>${esc(p.local || "")}</p>
            <p class="e-addr">${ICON.pin}<span>${esc(e.endereco)}</span></p>
            <a class="btn btn-ghost" href="${maps}" target="_blank" rel="noopener">Abrir no Google Maps</a>
          </div>
          <ul class="e-near">${(e.proximidades || []).map((x) => {
            const m = x.match(/^(.*?)\s+[–-]\s+(\d+\s*min)$/);
            return m ? `<li><span>${esc(m[1])}</span><b>${esc(m[2])}</b></li>` : `<li><span>${esc(x)}</span></li>`;
          }).join("")}</ul>
        </div>
      </section>

      <section class="e-final">
        <div class="wrap e-final-in">
          <span class="e-kicker e-kicker-light">Não fique de fora</span>
          <h2>${esc(p.fomo || "Fale com um consultor e garanta a sua unidade.")}</h2>
          <div class="e-hero-cta">
            <button class="btn e-btn-acc" type="button" data-lead="${e.slug}" data-tipo="Tabela de preços">Receber tabela e plantas</button>
            <button class="btn btn-wa" type="button" data-lead="${e.slug}">Consultar unidades</button>
          </div>
          <p class="e-final-small">Realização: ${esc(e.incorporadora)}</p>
        </div>
      </section>
      </div>
      <div class="mobile-cta"><button class="btn btn-wa btn-block" type="button" data-lead="${e.slug}" data-tipo="Tabela de preços">Receber tabela e unidades disponíveis</button></div>`;
    document.body.classList.add("has-mobile-cta");
    bindLeadButtons();
    setupCarousel(fotos);
    const showDisp = (k) => { const b = $("#dispBox"); if (!b || !dispOpts[k]) return; b.innerHTML = dispHTML(dispOpts[k].t); bindLeadButtons(b); };
    const sel = $("#dispSel"); if (sel) { sel.onchange = () => showDisp(+sel.value); showDisp(0); }
    const plDisp = (pl) => {
      const box = $("#plDisp"); if (!box) return;
      // as páginas não mostram mais quais unidades estão disponíveis
      if (SEM_DISP || (!pl.disp && !pl.unid)) { box.innerHTML = ""; box.hidden = true; return; }
      const ds = [].concat(pl.disp || []), us = pl.unid ? disp.filter((d) => pl.unid.includes(d.edificio + "|" + d.unidade)) : disp.filter((d) => ds.includes(d.tipologia));
      const n = us.length, rot = pl.unid ? (pl.unid.length === 1 ? "unidade " + pl.unid[0].split("|").reverse().join(" · ") : pl.unid.length + " unidades desta planta") : ds.join(" e ");
      const k = dispOpts.findIndex((o) => (pl.unid ? us.some((d) => d.tipologia === o.t) : ds.includes(o.t)) && o.n);
      box.hidden = false;
      box.innerHTML = n ? `<span class="pl-disp-n"><b>${n}</b> ${n === 1 ? "unidade disponível" : "unidades disponíveis"}${pl.unid ? " nesta planta" : " · " + esc(rot)}</span>
        <span class="pl-disp-u">${us.slice(0, 4).map((d) => `${esc(d.edificio)} · ${esc(d.unidade)} · ${brl(d.preco)}`).join("<br>")}${n > 4 ? `<br>e mais ${n - 4}` : ""}</span>
        <button class="btn e-btn-dark" type="button" data-ver-disp="${k}">Ver disponibilidade</button>`
        : `<span class="pl-disp-n is-sold"><b>100% vendido</b> · ${esc(rot)}</span><button class="btn btn-ghost" type="button" data-lead="${e.slug}" data-tipo="${esc(rot)} (lista de espera)">Avisar se surgir unidade</button>`;
      bindLeadButtons(box);
      const v = box.querySelector("[data-ver-disp]");
      if (v) v.onclick = () => { if (sel) { sel.value = v.dataset.verDisp; showDisp(+sel.value); } $(".e-avail").scrollIntoView({ behavior: "smooth", block: "start" }); };
    };
    const verPl = (i) => {
      const pl = e.plantas[i];
      $("#plImg").src = pl.src; $("#plImg").alt = "Planta ilustrativa: " + pl.tipo; $("#plView").href = pl.src;
      document.querySelectorAll("[data-pl]").forEach((x) => x.setAttribute("aria-pressed", +x.dataset.pl === i));
      plDisp(pl);
    };
    const rotDisp = (pl) => {
      if (SEM_DISP || !pl.unid || !e.soDisp) return "";
      const us = disp.filter((d) => pl.unid.includes(d.edificio + "|" + d.unidade)).map((d) => d.unidade + " · " + d.edificio.replace("Bloco ", "B"));
      return us.length ? us.slice(0, 2).join(", ") + (us.length > 2 ? " +" + (us.length - 2) : "") : "";
    };
    const abrirGrupo = (gi) => {
      const g = plGrupos[gi], idx = e.plantas.map((pl, i) => i).filter((i) => grupoDe(e.plantas[i]) === g), box = $("#plTabs");
      document.querySelectorAll("[data-plg]").forEach((x) => x.setAttribute("aria-pressed", +x.dataset.plg === gi));
      box.innerHTML = idx.length > 1 ? idx.map((i, n) => `<button type="button" class="e-chip" data-pl="${i}">${esc(e.plantas[i].rot || rotDisp(e.plantas[i]) || "Opção " + (n + 1))}</button>`).join("") : "";
      box.hidden = idx.length < 2;
      box.querySelectorAll("[data-pl]").forEach((b) => b.onclick = () => verPl(+b.dataset.pl));
      verPl(idx[0]);
    };
    if ((e.plantas || []).length) {
      document.querySelectorAll("[data-plg]").forEach((b) => b.onclick = () => abrirGrupo(+b.dataset.plg));
      abrirGrupo(0);
    }
  }

  function setupCarousel(all) {
    let list = all, i = 0, timer = null;
    const track = $("#cTrack"), thumbs = $("#cThumbs");
    const draw = () => {
      track.innerHTML = list.map((f, k) => `<figure class="c-slide${k === 0 ? " on" : ""}"><img src="${esc(f.src)}" alt="${esc(f.legenda)}" ${k > 1 ? 'loading="lazy"' : ""}></figure>`).join("");
      thumbs.innerHTML = list.map((f, k) => `<button type="button" class="c-thumb" data-k="${k}" aria-label="${esc(f.legenda)}">${imgMini(f.src, 'alt="" loading="lazy" decoding="async"')}</button>`).join("");
      thumbs.querySelectorAll(".c-thumb").forEach((b) => b.onclick = () => { go(+b.dataset.k); stop(); });
      go(0);
    };
    const go = (k) => {
      i = (k + list.length) % list.length;
      track.querySelectorAll(".c-slide").forEach((s, n) => s.classList.toggle("on", n === i));
      thumbs.querySelectorAll(".c-thumb").forEach((b, n) => b.setAttribute("aria-current", n === i));
      const cur = thumbs.querySelector(`[data-k="${i}"]`); if (cur) thumbs.scrollTo({ left: cur.offsetLeft - thumbs.clientWidth / 2 + cur.clientWidth / 2, behavior: "smooth" });
      $("#cCap").textContent = list[i].legenda; $("#cCount").textContent = (i + 1) + " / " + list.length;
    };
    const stop = () => { clearInterval(timer); timer = null; };
    $(".c-prev").onclick = () => { go(i - 1); stop(); };
    $(".c-next").onclick = () => { go(i + 1); stop(); };
    let x0 = null;
    track.addEventListener("touchstart", (ev) => { x0 = ev.touches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", (ev) => { if (x0 === null) return; const dx = ev.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); stop(); } x0 = null; });
    document.querySelectorAll(".e-chip").forEach((c) => c.onclick = () => {
      document.querySelectorAll(".e-chip").forEach((x) => x.setAttribute("aria-pressed", x === c));
      list = c.dataset.cat ? all.filter((f) => f.cat === c.dataset.cat) : all; draw(); stop();
    });
    draw();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(() => { if (!document.getElementById("cTrack")) return stop(); go(i + 1); }, 5000);
  }

  /* ---------- POP-UP DE LEAD ---------- */
  const modal = $("#leadModal"), form = $("#leadForm");
  let leadCtx = null;

  function bindLeadButtons() {
    app.querySelectorAll("[data-lead]").forEach((b) => b.onclick = () => openLead(b.dataset.lead, b.dataset.tipo || ""));
  }

  // título da janela conforme o botão clicado: a pessoa recebe algo em troca dos dados
  function tituloLead(e, tipo, extra) {
    if (/lista de espera/.test(tipo)) return "Avisar quando surgir unidade";
    if (tipo === "Plantas completas") return "Receber todas as plantas";
    if (!e) return extra && extra.nome ? "Receber valores e condições" : "Receber lançamentos para o seu perfil";
    if (tipo && tipo !== "Tabela de preços") return "Receber valores desta opção";
    return "Receber tabela atualizada e unidades disponíveis";
  }
  function passoLead(n) {
    $("#leadStep1").hidden = n !== 1; $("#leadStep2").hidden = n !== 2;
    setTimeout(() => (n === 1 ? form.querySelector(".lf-opt") : $("#f-nome")).focus(), 30);
  }
  function openLead(slug, tipo, extra) {
    const e = empBySlug(slug);
    leadCtx = { e, tipo, extra: extra || null };
    $("#leadEyebrow").textContent = e ? e.nome + " " + e.assinatura : (extra && extra.nome) || "Atendimento";
    $("#leadTitle").textContent = tituloLead(e, tipo, extra);
    $("#leadIntro").textContent = "Responda e receba em seguida no seu WhatsApp.";
    $("#f-tipo").value = tipo && tipo !== "Tabela de preços" && tipo !== "Plantas completas" ? tipo : "";
    $("#f-prazo").value = "";
    form.querySelectorAll(".lf-opt").forEach((o) => o.setAttribute("aria-pressed", "false"));
    $("#leadSubmit").innerHTML = ICON.wa + " Receber no WhatsApp";
    $("#leadSubmit").disabled = false;
    form.hidden = false; $("#leadOk").hidden = true;
    form.querySelectorAll(".err").forEach((x) => x.hidden = true);
    const saved = ls.get("leadDraft", {});
    ["nome", "telefone"].forEach((k) => { if (saved[k] && !form[k].value) form[k].value = saved[k]; });
    modal.hidden = false;
    passoLead(1);
  }
  form.querySelectorAll(".lf-opt").forEach((o) => o.onclick = () => {
    form.querySelectorAll(".lf-opt").forEach((x) => x.setAttribute("aria-pressed", String(x === o)));
    $("#f-prazo").value = o.dataset.prazo;
    passoLead(2);
  });
  $("#leadBack").onclick = () => passoLead(1);
  function closeLead() { modal.hidden = true; }
  $("#leadClose").onclick = closeLead;
  modal.addEventListener("click", (ev) => { if (ev.target === modal) closeLead(); });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && !modal.hidden) closeLead(); });

  $("#f-tel").addEventListener("input", (ev) => {
    let d = ev.target.value.replace(/\D/g, "").slice(0, 11);
    ev.target.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
  });

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    if (!form.prazo.value) return passoLead(1);
    const nome = form.nome.value.trim(), tel = form.telefone.value.replace(/\D/g, ""), email = "";
    const bad = { nome: nome.length < 2, telefone: tel.length < 10 || tel.length > 11 };
    ["nome", "telefone"].forEach((k) => form[k].closest(".field").querySelector(".err").hidden = !bad[k]);
    if (bad.nome || bad.telefone) return;

    const e = leadCtx.e, ex = leadCtx.extra;
    const lead = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      criadoEm: new Date().toISOString(),
      nome, telefone: form.telefone.value.trim(), email,
      empreendimento: e ? (e.nome + " " + e.assinatura).trim() : (ex && ex.nome) || "Busca geral",
      empreendimentoSlug: e ? e.slug : (ex && ex.slug) || "geral",
      tipologia: form.tipologia.value || "",
      prazo: form.prazo.value || "",
      busca: (ex && ex.busca) || ultimaBusca,
      origem: utm.utm_source ? [utm.utm_source, utm.utm_medium, utm.utm_campaign].filter(Boolean).join(" / ") : "Site",
      utm,
      pagina: location.href, referrer: document.referrer || "",
      ...metaIds(),
      aceiteContato: $("#f-ok").checked,
      status: "Novo"
    };
    ls.set("leadDraft", { nome, telefone: lead.telefone });
    const btn = $("#leadSubmit"); btn.disabled = true; btn.textContent = "Enviando…";
    anunciosLead(lead);
    try { await Store.add(lead); } catch (err) { console.warn(err); }

    const linhas = [
      `*Lead do site · ${lead.empreendimentoSlug === "geral" ? "Atendimento geral" : lead.empreendimento}*`,
      lead.empreendimentoSlug === "geral" ? `Olá! Sou ${nome} e quero ajuda para encontrar um imóvel na Zona Sul.` : `Olá! Sou ${nome} e tenho interesse no *${lead.empreendimento}*.`,
      lead.tipologia ? `Interesse: ${lead.tipologia}` : "",
      lead.prazo ? `Pretendo comprar: ${lead.prazo.toLowerCase()}` : "",
      lead.busca ? `Busca no site: ${lead.busca}` : "",
      "Pode me enviar mais informações?"
    ].filter(Boolean);
    const msg = linhas.join("\n");
    const wa = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`;
    form.hidden = true; $("#leadOk").hidden = false;
    $("#okText").textContent = (lead.empreendimentoSlug === "geral" ? "Um consultor" : "Um consultor do " + lead.empreendimento) + " já foi avisado. Toque abaixo para iniciar a conversa.";
    const a = $("#okWa"); a.href = wa; a.innerHTML = ICON.wa + " Abrir conversa no WhatsApp";
    const fmt = (num) => { const n = String(num).replace(/\D/g, "").replace(/^55/, ""); return `(${n.slice(0, 2)}) ${n.slice(2, n.length - 4)}-${n.slice(-4)}`; };
    $("#okConsult").innerHTML = (C.consultores || []).map((c) => `<li><b>${esc(c.nome)}</b><span>${fmt(c.telefone)}</span></li>`).join("");
    a.focus();
  });

  /* ---------- roteamento por #hash ---------- */
  function currentRoute() { return decodeURIComponent(location.hash.replace(/^#/, "")); }
  let silent = false;
  function setHash(h) { if (currentRoute() === h) return; silent = true; location.hash = h; }

  let verSecao = (() => { try { return new URLSearchParams(location.search).get("ver") || ""; } catch (_) { return ""; } })();
  function route() {
    if (silent) { silent = false; return; }
    const h = currentRoute();
    document.body.classList.remove("has-mobile-cta");
    closeLead();
    const e = empBySlug(h);
    if (e) {
      renderEmp(e);
      // ?ver=fotos|plantas|precos|lazer|localizacao (sitelinks dos anúncios): abre direto na seção
      const ver = verSecao; verSecao = "";
      if (ver && /^[a-z]+$/.test(ver)) { const ir = () => { const s = document.getElementById(ver); if (s) s.scrollIntoView(); }; setTimeout(ir, 60); setTimeout(ir, 700); return; }
    }
    else if (h === "crm") { location.href = C.crm; return; }
    else {
      parseHomeHash(h); renderHome();
    }
    window.scrollTo(0, 0);
  }

  // endereço limpo (/green-view, vindo dos anúncios) vira a rota #green-view, mantendo ?gclid/utm
  (function () {
    const m = location.pathname.match(/^\/([a-z0-9-]+)\/?$/);
    if (m && !location.hash && empBySlug(m[1])) {
      try { history.replaceState(null, "", "/" + location.search + "#" + m[1]); } catch (_) { location.replace("/" + location.search + "#" + m[1]); }
    }
  })();
  navLinks();
  window.openLead = openLead;
  window.addEventListener("hashchange", route);
  route();
})();
