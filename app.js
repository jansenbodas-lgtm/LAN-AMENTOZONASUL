/* Portal Lançamentos Zona Sul: home, páginas dos empreendimentos, formulário e idiomas.
   Dados em data.js, empreendimentos.js e textos.js. */
(function () {
  "use strict";
  const C = window.CONFIG, EMPS = window.EMPREENDIMENTOS, FAIXAS = window.FAIXAS, TIPOS = window.TIPOLOGIAS, MOMS = window.MOMENTOS, X = window.TEXTOS;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const app = $("#app");

  /* ---------- endereço: /, /en, /es, /slug, /en/slug, /es/slug ---------- */
  const IDIOMAS = { pt: "pt-BR", en: "en-US", es: "es-AR" };
  const partes = location.pathname.split("/").filter(Boolean);
  const lang = partes[0] === "en" || partes[0] === "es" ? partes.shift() : "pt";
  const url = (slug, l = lang) => "/" + [l === "pt" ? "" : l, slug || ""].filter(Boolean).join("/");
  const L = (v) => v == null ? "" : typeof v === "object" ? (v[lang] ?? v.pt) : v;
  const t = (k, o = {}) => L(X[k]).replace(/\{(\w)\}/g, (_, c) => o[c] ?? "");
  const emp = (s) => EMPS.find((e) => e.slug === s);
  document.documentElement.lang = IDIOMAS[lang];

  // endereços antigos com # (anúncios e links já enviados)
  const hash = decodeURIComponent(location.hash.slice(1));
  if (!partes.length && emp(hash)) { location.replace(url(hash) + location.search); return; }

  /* ---------- utilidades ---------- */
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nf = (n, o) => n.toLocaleString(IDIOMAS[lang], o);
  const brl = (n) => "R$ " + nf(Math.round(n));
  const area = (a) => a == null ? "—" : nf(a, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " m²";
  const foto = (e, k) => `/img/e/${e.slug}/${k}.webp`;
  const img = (e, k, extra = 'loading="lazy"', sizes = "(max-width:900px) 100vw, 60vw") =>
    `<img src="${foto(e, k)}" srcset="${foto(e, k + "-m")} 1000w, ${foto(e, k)} 1900w" sizes="${sizes}" alt="${esc(e.nome + " " + e.assinatura)}" decoding="async" ${extra}>`;
  const logo = (e) => `<img class="logo" src="/img/e/${e.slug}/logo.webp" alt="${esc(e.nome + " " + e.assinatura)}">`;
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }
  };
  const WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  const vendido = (e) => !!e && e.status === "vendido", semPreco = (e) => vendido(e) ? "st_vendido" : "consulta";
  const precoTxt = (e) => e.precoDe ? `<small>${t(e.precoTipo === "ref" ? "referencia" : "aPartir")}</small> <b>${brl(e.precoDe)}</b>` : `<b>${t(semPreco(e))}</b>`;

  /* ---------- origem do lead (UTM) ---------- */
  const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "gbraid", "wbraid", "fbclid"];
  const utm = (() => {
    let s = {};
    try { s = JSON.parse(sessionStorage.getItem("utm") || "{}"); } catch (_) {}
    try {
      const q = new URLSearchParams(location.search);
      UTM_KEYS.forEach((k) => { if (q.get(k)) s[k] = q.get(k); });
      sessionStorage.setItem("utm", JSON.stringify(s));
    } catch (_) {}
    return s;
  })();

  /* ---------- anúncios: o mesmo event_id vai para o CRM, e a Meta conta uma vez só ---------- */
  const cookie = (n) => { const m = document.cookie.match(new RegExp("(?:^|; )" + n + "=([^;]*)")); return m ? decodeURIComponent(m[1]) : ""; };
  function metaIds() {
    let fbc = cookie("_fbc"); if (!fbc && utm.fbclid) fbc = "fb.1." + Date.now() + "." + utm.fbclid;
    return { fbp: cookie("_fbp"), fbc, event_id: "lead_" + Date.now() + "_" + Math.random().toString(36).slice(2, 10) };
  }
  function anunciosLead(lead) {
    try { if (typeof window.fbq === "function") window.fbq("track", "Lead", { content_name: lead.empreendimento, content_category: "Imóvel" }, { eventID: lead.event_id }); } catch (_) {}
    try {
      if (typeof window.gtag !== "function") return;
      window.gtag("set", "user_data", { email: lead.email.toLowerCase(), phone_number: "+" + lead.telefone.replace(/\D/g, "") });
      window.gtag("event", "generate_lead", { send_to: C.googleAdsId, empreendimento: lead.empreendimentoSlug });
      window.gtag("event", "conversion", { send_to: C.googleAdsId + "/" + C.googleAdsLeadLabel, transaction_id: lead.event_id });
    } catch (_) {}
  }

  /* ---------- CRM: se a API falhar, o lead fica no navegador e é reenviado na próxima visita ---------- */
  const Store = {
    async send(lead) {
      const r = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lead }) });
      if (!r.ok) throw new Error("API " + r.status);
    },
    async add(lead) {
      try { await this.send(lead); return true; }
      catch (_) { ls.set("leadsPendentes", [...ls.get("leadsPendentes", []), lead]); return false; }
    },
    async flush() {
      const q = ls.get("leadsPendentes", []); if (!q.length) return;
      const resto = [];
      for (const l of q) { try { await this.send(l); } catch (_) { resto.push(l); } }
      ls.set("leadsPendentes", resto);
    }
  };
  Store.flush();

  /* ---------- cabeçalho e rodapé ---------- */
  function moldura(slug) {
    $(".brand").href = url("");
    $("#topNav").innerHTML = `<a class="nav-link" href="${url("")}#lista">${t("todos")}</a>
      <div class="langs" role="group" aria-label="${t("idioma")}">${["pt", "en", "es"].map((l) => `<a href="${url(slug, l)}${location.search}" hreflang="${l}" lang="${l}" aria-label="${{ pt: "Português", en: "English", es: "Español" }[l]}" ${l === lang ? 'aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div>
      <button class="btn btn-top" type="button" data-lead>${WA}<span>${t("falar")}</span></button>`;
    $("#rodape").textContent = t("rodape"); $("#corretor").textContent = t("corretor");
    $("#creci").textContent = `Rafael Bodas · CRECI 46697 · Carla Jansen · CRECI 94190`;
  }

  /* ---------- blocos comuns ---------- */
  const rioHTML = (e) => `
    <section class="rio" ${e ? `style="--foto:url(${foto(e, e.fotos.rio)})"` : ""}>
      <div class="wrap rio-in">
        <div class="rio-txt"><span class="k">${t("rioK")}</span><h2>${t("rioT")}</h2><p>${t("rioP")}</p></div>
        <dl class="rio-n">${[1, 2, 3].map((i) => `<div><dt>${t("rio" + i + "n")}</dt><dd>${t("rio" + i)}</dd></div>`).join("")}</dl>
        <p class="fonte">${t("fonte")}: <a href="${window.FONTE_TURISMO.url}" target="_blank" rel="noopener">${window.FONTE_TURISMO.nome}</a></p>
      </div>
    </section>`;

  const cardHTML = (e) => `
    <a class="capa c-${e.tema.classe}" href="${url(e.slug)}" style="--e:${e.tema.escuro};--a:${e.tema.acento}">
      ${img(e, e.fotos.capa, 'loading="lazy"', "(max-width:900px) 100vw, 50vw")}
      <span class="capa-st">${t("st_" + e.status)}</span>
      <span class="capa-in">
        ${logo(e)}
        <span class="capa-claim">${esc(L(e.claim))}</span>
        <span class="capa-pe"><span class="capa-preco">${precoTxt(e)}</span><span class="capa-ir">${t("entrar")} <i aria-hidden="true">→</i></span></span>
      </span>
    </a>`;

  /* ---------- HOME ---------- */
  const semAcento = (b) => b.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const f = { bairro: "", tipo: "", preco: "", mom: "" };
  const momentoOk = (e) => !f.mom || (f.mom === "pronto" ? e.status === "pronto" : e.status === "lancamento" || e.status === "obras");
  function filtrar() {
    const fx = FAIXAS.find((x) => x.id === f.preco);
    const naFaixa = (p) => p != null && p >= fx.min && p < fx.max;
    return EMPS.filter((e) => (!f.bairro || semAcento(e.bairro) === f.bairro) && momentoOk(e)
      && (!f.tipo || e.tipos.some((x) => x.id === f.tipo))
      && (!fx || (e.unidades.length ? e.unidades.some((u) => (!f.tipo || u[1] === f.tipo) && naFaixa(u[3])) : e.tipos.some((x) => (!f.tipo || x.id === f.tipo) && naFaixa(x.preco)))));
  }
  function lista() {
    const r = filtrar(), ativo = Object.values(f).some(Boolean);
    $("#cards").innerHTML = r.length ? r.map(cardHTML).join("") : `<div class="nada"><p>${t("nada")}</p><button class="btn btn-wa" type="button" data-lead>${WA} ${t("falar")}</button></div>`;
    $("#cards").className = "capas n" + r.length;
    $("#limpar").hidden = !ativo;
  }
  const buscaTxt = () => { const r = $$("#filtros select").filter((s) => s.value).map((s) => s.selectedOptions[0].textContent); return r.length ? "Busca: " + r.join(" · ") : ""; };

  function home() {
    document.title = t("titulo");
    const m = hash.match(/^(bairro|tipo|preco|momento)-(.+)$/); if (m) f[m[1] === "momento" ? "mom" : m[1]] = m[2];
    const bairros = [...new Set(EMPS.map((e) => e.bairro))].map((b) => ({ id: semAcento(b), label: b }));
    const sel = (k, rot, ops) => `<label><span>${t(rot)}</span><select data-f="${k}"><option value="">${t("qualquer")}</option>${ops.map((o) => `<option value="${o.id}" ${f[k] === o.id ? "selected" : ""}>${esc(L(o.label))}</option>`).join("")}</select></label>`;
    const tipos = TIPOS.filter((x) => EMPS.some((e) => e.tipos.some((y) => y.id === x.id)));
    const precos = FAIXAS.filter((x) => EMPS.some((e) => [...e.unidades.map((u) => u[3]), ...e.tipos.map((y) => y.preco)].some((p) => p != null && p >= x.min && p < x.max)));
    app.innerHTML = `
      <section class="hero"><div class="wrap hero-copy">
        <span class="k">Ipanema · Leblon · Arpoador · Urca · Laranjeiras · Humaitá</span>
        <h1>${t("h1a")} <em>${t("h1b")}</em></h1>
        <p>${t("heroP")}</p>
        <div class="cta-row"><a class="btn btn-light" href="#lista">${t("ver")}</a><button class="btn btn-line" type="button" data-lead>${WA} ${t("falar")}</button></div>
      </div><span class="foto-cred">${t("cred")}</span></section>
      <section class="selecao" id="lista">
        <div class="wrap">
          <div class="sel-head"><span class="k">${t("listaK")}</span><h2>${t("listaT")}</h2><p>${t("listaP")}</p></div>
          <div class="filtros" id="filtros">${sel("bairro", "fBairro", bairros)}${sel("tipo", "fTipo", tipos)}${sel("preco", "fPreco", precos)}${sel("mom", "fMom", MOMS)}<button class="linkish" type="button" id="limpar">${t("limpar")}</button></div>
          <div id="cards" aria-live="polite"></div>
        </div>
      </section>
      ${rioHTML()}
      ${depoimentos()}
      <section class="cta-foto"><div class="wrap"><h2>${t("fimT")}</h2><p>${t("fimP")}</p><button class="btn btn-wa" type="button" data-lead>${WA} ${t("falar")}</button></div><span class="foto-cred">${t("cred")}</span></section>`;
    lista();
    $("#filtros").addEventListener("change", (ev) => { f[ev.target.dataset.f] = ev.target.value; lista(); });
    $("#limpar").onclick = () => { Object.keys(f).forEach((k) => f[k] = ""); $$("#filtros select").forEach((s) => s.value = ""); lista(); };
    if (hash === "lista" || m) $("#lista").scrollIntoView();
  }

  function depoimentos() {
    const ini = (n) => n.split(" ").map((p) => p[0]).slice(0, 2).join("");
    return `<section class="wrap depo" id="depoimentos">
      <div class="depo-intro"><span class="k">${t("depK")}</span><h2>${t("depT")}</h2><p>${t("dep1")}</p><p>${t("dep2")}</p>
        <div class="depo-creci"><span><img src="/img/consultores/rafael.webp" alt="" loading="lazy"><b>Rafael Bodas</b><small>${t("creci1")}</small></span><span><img src="/img/consultores/carla.webp" alt="" loading="lazy"><b>Carla Jansen</b><small>${t("creci2")}</small></span></div>
        <div class="depo-nota"><b>${nf(5, { minimumFractionDigits: 1 })}</b><span class="stars" aria-hidden="true">★★★★★</span><span>${t("depN")}</span><a href="https://www.google.com/maps/place/JBI+Imobili%C3%A1ria/@-22.9718228,-43.3695816,17z/data=!4m8!3m7!1s0x9bdb6ae2b4f2f7:0x4214700623ecabca!8m2!3d-22.9718228!4d-43.3695816!9m1!1b1!16s%2Fg%2F11t2cpnvy3" target="_blank" rel="noopener">${t("depL")} →</a></div>
      </div>
      <div class="depo-lista">${window.DEPOIMENTOS.map((d) => `<figure><span class="stars" role="img" aria-label="5/5">★★★★★</span><blockquote>${L(d.txt).split("\n\n").map((p) => `<p>${esc(p)}</p>`).join("")}</blockquote><figcaption><i aria-hidden="true">${esc(ini(d.nome))}</i><span><b>${esc(d.nome)}</b><small>${t("depA")}${t("depTr") ? " · " + t("depTr") : ""}</small></span></figcaption></figure>`).join("")}</div>
    </section>`;
  }

  /* ---------- PÁGINA DO EMPREENDIMENTO ---------- */
  // traço que cada book usa como assinatura gráfica
  const TRACO = {
    lebleu: '<svg viewBox="0 0 1200 220" preserveAspectRatio="none"><path d="M0 205 C160 200 230 190 330 168 C400 152 430 120 480 88 C510 68 530 60 556 74 C590 94 610 128 650 134 C690 140 712 92 748 48 C768 24 786 18 806 40 C850 90 880 160 960 184 C1040 204 1120 205 1200 206"/></svg>',
    swell: '<svg viewBox="0 0 300 420"><path d="M60 420 V120 A60 60 0 1 1 120 180 H290"/><circle cx="120" cy="120" r="26"/></svg>',
    arti: '<svg viewBox="0 0 600 420"><path d="M0 90 H230 A130 130 0 0 1 360 220 V420 M360 0 V90 A130 130 0 0 0 490 220 H600"/></svg>',
    ipa: '<svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="198"/><path d="M200 200 L200 2 A198 198 0 0 1 398 200 Z" class="cheio"/></svg>',
    amare: '<svg viewBox="0 0 1200 420" preserveAspectRatio="none"><path d="M0 400 C180 400 190 250 330 250 S470 120 640 120 S820 20 1200 20 M0 300 C140 300 170 150 300 150 S430 30 620 30 S760 -40 900 -40"/></svg>',
    ceu: '<svg viewBox="0 0 900 300"><path d="M210 40 H140 A110 110 0 0 0 140 260 H210 M560 40 H340 V260 H560 M340 150 H530 M400 0 H500 M640 40 V170 A90 90 0 0 0 820 170 V40"/></svg>',
    arc: '<svg viewBox="0 0 600 420"><path d="M0 420 A420 420 0 0 1 420 0 H600 M110 420 A310 310 0 0 1 420 110 H600"/></svg>',
    rio: '<svg viewBox="0 0 1200 420" preserveAspectRatio="none"><path d="M-40 0 C30 90 -90 170 -10 250 S-30 360 20 420 M24 0 C94 90 -26 170 54 250 S34 360 84 420 M88 0 C158 90 38 170 118 250 S98 360 148 420 M152 0 C222 90 102 170 182 250 S162 360 212 420 M216 0 C286 90 166 170 246 250 S226 360 276 420 M280 0 C350 90 230 170 310 250 S290 360 340 420 M344 0 C414 90 294 170 374 250 S354 360 404 420 M408 0 C478 90 358 170 438 250 S418 360 468 420 M472 0 C542 90 422 170 502 250 S482 360 532 420 M536 0 C606 90 486 170 566 250 S546 360 596 420 M600 0 C670 90 550 170 630 250 S610 360 660 420 M664 0 C734 90 614 170 694 250 S674 360 724 420 M728 0 C798 90 678 170 758 250 S738 360 788 420 M792 0 C862 90 742 170 822 250 S802 360 852 420 M856 0 C926 90 806 170 886 250 S866 360 916 420 M920 0 C990 90 870 170 950 250 S930 360 980 420 M984 0 C1054 90 934 170 1014 250 S994 360 1044 420 M1048 0 C1118 90 998 170 1078 250 S1058 360 1108 420 M1112 0 C1182 90 1062 170 1142 250 S1122 360 1172 420 M1176 0 C1246 90 1126 170 1206 250 S1186 360 1236 420"/></svg>',
    oba: '<svg viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax slice"><path d="M-100 200 V100 A100 100 0 0 1 100 100 V200 M0 200 V100 A100 100 0 0 1 200 100 V200 M100 200 V100 A100 100 0 0 1 300 100 V200 M200 200 V100 A100 100 0 0 1 400 100 V200 M300 200 V100 A100 100 0 0 1 500 100 V200 M400 200 V100 A100 100 0 0 1 600 100 V200 M500 200 V100 A100 100 0 0 1 700 100 V200 M600 200 V100 A100 100 0 0 1 800 100 V200 M700 200 V100 A100 100 0 0 1 900 100 V200 M800 200 V100 A100 100 0 0 1 1000 100 V200 M900 200 V100 A100 100 0 0 1 1100 100 V200 M1000 200 V100 A100 100 0 0 1 1200 100 V200 M1100 200 V100 A100 100 0 0 1 1300 100 V200"/></svg>',
    lazur: '<svg viewBox="0 0 1200 300" preserveAspectRatio="none"><path d="M0 90 C150 0 250 0 400 90 S650 180 800 90 S1050 0 1200 90 M0 180 C150 90 250 90 400 180 S650 270 800 180 S1050 90 1200 180 M0 270 C150 180 250 180 400 270 S650 360 800 270 S1050 180 1200 270"/></svg>',
    dias: '<svg viewBox="0 0 900 420"><path d="M0 60 H640 A120 120 0 0 1 760 180 V420 M0 130 H620 A90 90 0 0 1 710 220 V420 M0 200 H600 A60 60 0 0 1 660 260 V420 M0 270 H580 A30 30 0 0 1 610 300 V420"/></svg>',
    hum: '<svg viewBox="0 0 600 240"><path d="M0 238 H600 M60 238 V90 A60 60 0 0 1 180 90 V238 M240 238 V90 A60 60 0 0 1 360 90 V238 M420 238 V90 A60 60 0 0 1 540 90 V238"/></svg>'
  };
  const capitulo = (e, c, i) => {
    const txt = `<div class="cap-txt"><span class="k">${esc(L(c.k))}</span><h2>${esc(L(c.t))}</h2><p>${esc(L(c.p))}</p></div>`;
    if (c.forma === "cheia") return `<section class="cap cheia ${i % 2 && c.texto !== "esq" ? "dir" : ""}">${img(e, c.fotos[0], 'loading="lazy"', "100vw")}<div class="wrap">${txt}</div></section>`;
    return `<section class="cap ${c.forma} ${i % 2 ? "inv" : ""}"><div class="wrap cap-grid"><div class="cap-fotos">${c.fotos.map((k, j) => `<figure class="f${j + 1}">${img(e, k)}</figure>`).join("")}</div>${txt}</div></section>`;
  };
  // vendido: o 1º botão vira lista de espera e o 2º leva ao projeto em `alternativa`
  const cta = (e, k = "quero", tipo = "", cls = "btn-acc") => vendido(e) && k === "receber" && emp(e.alternativa) ? `<a class="btn ${cls}" href="${url(e.alternativa)}">${t("conhecer", { e: emp(e.alternativa).nome })}</a>` : `<button class="btn ${cls}" type="button" data-lead="${e.slug}" data-tipo="${tipo}">${t(vendido(e) ? "espera" : k)}</button>`;

  function pagina(e) {
    const th = e.tema, S = (x) => document.body.style.setProperty(...x);
    const fl = document.createElement("link"); fl.rel = "stylesheet"; fl.href = `https://fonts.googleapis.com/css2?family=${th.fontes}&display=swap`; document.head.appendChild(fl);
    document.body.classList.add("emp", "t-" + th.classe);
    [["--e", th.escuro], ["--a", th.acento], ["--ink", th.tinta], ["--real", th.realce], ["--papel", th.papel], ["--papel2", th.papel2], ["--claro", th.claro], ["--ft", `"${th.titulo}"`], ["--fc", `"${th.corpo}"`]].forEach(S);
    document.title = L(e.seo.t) + " | JBI Imóveis";
    const mes = L(e.tabela), tipoNome = (id) => L((e.tipos.find((x) => x.id === id) || {}).nome);
    const refs = e.unidades.length ? e.unidades.map((u) => ({ v: u[3], r: `${u[0]} · ${tipoNome(u[1])}${u[2] ? " · " + area(u[2]) : ""}` })) : e.precoDe ? [{ v: e.precoDe, r: t("fluxoRef") }] : [];
    const ini = Math.max(0, refs.findIndex((r) => r.v === e.precoDe));
    const caps = e.capitulos.map((c, i) => capitulo(e, c, i));

    app.innerHTML = `
      <section class="e-hero">
        ${img(e, e.fotos.hero, 'fetchpriority="high"', "100vw")}
        <div class="wrap e-hero-in">
          ${logo(e)}
          <h1>${esc(L(e.claim))}</h1>
          <p class="e-res">${esc(L(e.resumo))}</p>
          <div class="cta-row">${cta(e)}${cta(e, "receber", "", "btn-line")}</div>
          <ul class="e-fatos"><li><small>${t("enderecoL")}</small>${esc(e.endereco)}</li><li><small>${t("entregaL")}</small>${esc(L(e.entrega))}</li><li>${e.precoDe ? `<small>${t(e.precoTipo === "ref" ? "referencia" : "aPartir")}</small>${brl(e.precoDe)}` : `<small>${t("fPreco")}</small>${t(semPreco(e))}`}</li></ul>
        </div>
      </section>
      <section class="abre"><div class="traco" aria-hidden="true">${TRACO[th.classe]}</div><div class="wrap"><h2>${esc(L(e.abertura.t))}</h2><p>${esc(L(e.abertura.p))}</p></div></section>
      ${caps.slice(0, 2).join("")}
      <section class="nums"><dl class="wrap">${e.numeros.map((n) => `<div><dt>${esc(lang === "en" ? n.n.replace("9.300", "9,300").replace("2 e 3", "2 & 3").replace("Nº", "No.") : lang === "es" ? n.n.replace(" e ", " y ") : n.n)}</dt><dd>${esc(L(n.t))}</dd></div>`).join("")}</dl></section>
      ${caps.slice(2).join("")}
      <section class="gal"><div class="wrap gal-head"><div><span class="k">${t("galK")}</span><h2>${t("galT")}</h2></div><div class="gal-nav"><button type="button" data-g="-1" aria-label="${t("ant")}">←</button><button type="button" data-g="1" aria-label="${t("prox")}">→</button></div></div>
        <div class="gal-faixa" id="faixa" tabindex="0" aria-label="${t("galK")}">${e.galeria.map((k) => `<button type="button" data-zoom="${foto(e, k)}" aria-label="${t("ampliar")}">${img(e, k, 'loading="lazy"', "(max-width:900px) 85vw, 640px")}</button>`).join("")}</div>
        <p class="wrap mini">${t("galNota")}</p></section>
      ${rioHTML(e)}
      <section class="inv"><div class="wrap inv-grid">
        <div class="inv-txt"><span class="k">${t("investK")}</span><h2>${esc(L(e.investir.t))}</h2><ul>${e.investir.p.map((p) => `<li>${esc(L(p))}</li>`).join("")}</ul>${cta(e, "receber", "", "btn-real")}</div>
        ${e.fluxo.length ? `<div class="fluxo"><h3>${t("fluxoT")}</h3>${refs.length > 1 ? `<label><span>${t("fluxoU")}</span><select id="fluxoSel">${refs.map((r, i) => `<option value="${r.v}" ${i === ini ? "selected" : ""}>${esc(r.r)} · ${brl(r.v)}</option>`).join("")}</select></label>` : `<p class="fluxo-ref">${esc(refs[0].r)}: <b>${brl(refs[0].v)}</b></p>`}<div id="fluxo"></div><p class="mini">${t("fluxoN", { m: mes })}</p></div>`
        : `<figure class="inv-foto">${img(e, e.galeria[4])}</figure>`}
      </div></section>
      ${e.precoDe && e.fluxo.length ? `<section class="sim"><div class="wrap sim-grid"><div><span class="k">${t("simK")}</span><h2>${t("simT")}</h2><p>${t("simP")}</p><div class="sim-ctl">
        ${[["preco", "simPreco", 500000, 9000000, 10000, e.precoDe], ["diaria", "simDiaria", 200, 4000, 10, e.simDiaria || 800], ["ocup", "simOcup", 20, 95, 5, 60], ["custo", "simCusto", 10, 60, 5, 30]].map(([id, r, a, b, s, v]) => `<label><span>${t(r)}<output id="o-${id}"></output></span><input type="range" id="s-${id}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`).join("")}</div></div>
        <div class="sim-out" aria-live="polite"><div><small>${t("simBruta")}</small><b id="r-bruta"></b></div><div><small>${t("simLiq")}</small><b id="r-liq"></b></div><div class="g"><small>${t("simAno")}</small><b id="r-ano"></b><span id="r-pct"></span></div></div>
        <p class="mini sim-nota">${t("simN")}</p></div></section>` : ""}
      <section class="plantas" id="plantas"><div class="wrap"><span class="k">${t("plK")}</span><h2>${t("plT")}</h2>
        <div class="abas" role="group" aria-label="${t("plK")}">${e.plantas.map((p, i) => `<button type="button" data-pl="${i}" aria-pressed="${!i}">${esc(L(p.nome))}</button>`).join("")}</div>
        <button class="pl-foto" type="button" id="plFoto" aria-label="${t("ampliar")}"><img alt="" id="plImg"></button>
        <div class="tipos">${e.tipos.map((x) => `<div><h3>${esc(L(x.nome))}</h3><span>${x.area}</span><p>${x.preco ? `<small>${t(e.precoTipo === "ref" ? "referencia" : "aPartir")}</small> ${brl(x.preco)}` : t(semPreco(e))}</p><button class="linkish" type="button" data-lead="${e.slug}" data-tipo="${x.id}">${t(vendido(e) ? "avisar" : "plBtn")} →</button></div>`).join("")}</div>
      </div></section>
      <section class="frase">${img(e, e.frase.foto, 'loading="lazy"', "100vw")}<p class="wrap">${esc(L(e.frase.t))}</p></section>
      <section class="esc" id="precos"><div class="wrap esc-grid"><div><span class="k">${t("escK")}</span><h2>${esc(L(e.escassez.t))}</h2><p>${esc(L(e.escassez.p))}</p>${cta(e, "quero", "", "btn-claro")}</div>
        <dl>${e.escassez.itens.map((i) => `<div><dt>${i[0]}</dt><dd>${esc(L(i[1]))}</dd></div>`).join("")}</dl></div>
        ${e.unidades.length ? `<div class="wrap tab"><h3>${t("tabT")}</h3><div class="tab-x"><table class="${e.unidades.length > 7 ? "curta" : ""}" id="tab"><thead><tr><th>${t("tabU")}</th><th>${t("tabTipo")}</th><th>${t("tabA")}</th><th>${t("tabV")}</th><th></th></tr></thead><tbody>${[...e.unidades].sort((a, b) => a[3] - b[3]).map((u) => `<tr><td>${u[0]}</td><td>${esc(tipoNome(u[1]))}</td><td>${u[2] ? area(u[2]) : t("consulta")}</td><td><b>${brl(u[3])}</b></td><td><button class="linkish" type="button" data-lead="${e.slug}" data-tipo="${u[1]}" data-unid="${u[0]}">${t("tabQ")} →</button></td></tr>`).join("")}</tbody></table></div>
          ${e.unidades.length > 7 ? `<button class="btn btn-line" type="button" id="tabMais">${t("tabMais", { n: e.unidades.length })}</button>` : ""}<p class="mini">${t("tabN", { m: mes })}</p></div>` : ""}
      </section>
      <section class="vida"><div class="wrap vida-grid"><div><span class="k">${t("lazK")}</span><ul class="laz">${e.lazer.map((x) => `<li>${esc(L(x))}</li>`).join("")}</ul></div>
        <div><span class="k">${t("locK")}</span><ul class="perto">${e.perto.map((p) => `<li><span>${esc(L(p[0]))}</span><b>${esc(L(p[1]))}</b></li>`).join("")}</ul><p class="end">${esc(e.endereco)}</p><a class="linkish" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.mapa)}" target="_blank" rel="noopener">${t("mapa")} →</a></div></div></section>
      <section class="fim">${img(e, e.fotos.final, 'loading="lazy"', "100vw")}<div class="wrap">${logo(e)}<h2>${esc(L(e.fim.t))}</h2><p>${esc(L(e.fim.p))}</p>${cta(e)}</div></section>
      <section class="outros"><div class="wrap"><h2>${t("outros")}</h2><div class="outros-g">${EMPS.filter((o) => o !== e).map((o) => `<a href="${url(o.slug)}" style="--e:${o.tema.escuro}">${img(o, o.fotos.capa, 'loading="lazy"', "(max-width:900px) 50vw, 25vw")}${logo(o)}<small>${esc(o.bairro)}</small></a>`).join("")}</div>
        <p class="mini">${esc(t("incorpT", { i: lang === "en" ? e.incorporadora.replace(" e ", " and ") : lang === "es" ? e.incorporadora.replace(" e ", " y ") : e.incorporadora, a: L(e.arquitetura) }))} ${esc(L(e.legal))} ${t("legal")}</p></div></section>
      <div class="fixo"><span>${precoTxt(e)}</span>${cta(e)}</div>`;

    // galeria
    const fx = $("#faixa");
    $$("[data-g]").forEach((b) => b.onclick = () => fx.scrollBy({ left: b.dataset.g * fx.clientWidth * .7, behavior: "smooth" }));
    // plantas
    const pl = (i) => { const p = e.plantas[i]; $("#plImg").src = foto(e, p.src); $("#plImg").alt = L(p.nome); $("#plFoto").dataset.zoom = foto(e, p.src); $$("[data-pl]").forEach((b, j) => b.setAttribute("aria-pressed", String(i === j))); };
    $$("[data-pl]").forEach((b) => b.onclick = () => pl(+b.dataset.pl)); pl(0);
    const mais = $("#tabMais"); if (mais) mais.onclick = () => { $("#tab").classList.remove("curta"); mais.remove(); };
    // fluxo de pagamento
    if (e.fluxo.length) {
      const mostra = (v) => { $("#fluxo").innerHTML = `<div class="barra" aria-hidden="true">${e.fluxo.map((p, i) => `<i style="flex:${p.pct};--o:${1 - i * .11}"></i>`).join("")}</div><ul>${e.fluxo.map((p) => `<li><span>${esc(L(p.nome))}</span><small>${nf(p.pct)}%</small><b>${brl(v * p.pct / 100)}</b></li>`).join("")}</ul>`; };
      const s = $("#fluxoSel"); mostra(s ? +s.value : e.precoDe);
      if (s) s.onchange = () => { mostra(+s.value); $("#s-preco").value = s.value; sim(); };
    }
    // simulador
    function sim() {
      const v = (id) => +$("#s-" + id).value, preco = v("preco"), d = v("diaria"), o = v("ocup"), c = v("custo");
      $("#o-preco").textContent = brl(preco); $("#o-diaria").textContent = brl(d); $("#o-ocup").textContent = o + "%"; $("#o-custo").textContent = c + "%";
      const ano = d * 365 * o / 100, liq = ano * (1 - c / 100);
      $("#r-bruta").textContent = brl(ano / 12); $("#r-liq").textContent = brl(liq / 12); $("#r-ano").textContent = brl(liq);
      $("#r-pct").textContent = nf(liq / preco * 100, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "% " + t("simPct");
    }
    if ($(".sim")) { $$(".sim input").forEach((i) => i.oninput = sim); sim(); }
    // ?ver=plantas|precos: links dos anúncios que abrem direto na seção
    const ver = new URLSearchParams(location.search).get("ver"); if (/^(plantas|precos)$/.test(ver)) setTimeout(() => $("#" + ver).scrollIntoView(), 300);
  }

  /* ---------- foto ampliada ---------- */
  const zoom = $("#zoom"); zoom.setAttribute("aria-label", t("ampliar"));
  document.addEventListener("click", (ev) => {
    const z = ev.target.closest("[data-zoom]"); if (z) { $("#zoomImg").src = z.dataset.zoom; zoom.showModal(); return; }
    if (ev.target.closest("#zoom")) return zoom.close();
    const b = ev.target.closest("[data-lead]"); if (b) abrir(emp(b.dataset.lead) || emp(partes[0]), b.dataset.tipo, b.dataset.unid);
  });

  /* ---------- formulário ---------- */
  const modal = $("#leadModal"), form = $("#leadForm"); let ctx = {};
  [["lNome", "nome"], ["lTel", "telefone"], ["lMail", "email"]].forEach(([k, n]) => { $(`label[for=f-${n}]`).textContent = t(k); form[n].placeholder = t(k + "P"); });
  $("label[for=f-tipologia]").textContent = t("lTipo"); $("#leadTitle").textContent = t("lT"); $("#leadIntro").textContent = t("lP"); $("#lOk").textContent = t("lOk"); $("#lSem").textContent = t("lSem"); $("#leadClose").setAttribute("aria-label", t("fechar"));
  [["nome", "eNome"], ["telefone", "eTel"], ["email", "eMail"], ["tipologia", "eTipo"]].forEach(([n, k]) => $("#e-" + n).textContent = t(k));
  // o CRM recebe sempre em português; quem preenche vê no próprio idioma
  function abrir(e, tipo, unid) {
    ctx = { e, unid };
    const ops = e ? e.tipos.map((x) => ({ pt: x.nome.pt, v: L(x.nome) + " · " + x.area, id: x.id })) : TIPOS.filter((x) => EMPS.some((y) => y.tipos.some((z) => z.id === x.id))).map((x) => ({ pt: x.label.pt, v: L(x.label), id: x.id }));
    $("#f-tipologia").innerHTML = `<option value="">${t("lEsc")}</option>` + ops.map((o) => `<option value="${esc(o.pt)}" ${o.id === (tipo || (!e && f.tipo)) ? "selected" : ""}>${esc(o.v)}</option>`).join("") + `<option value="Ainda não decidiu">${t("lNao")}</option>`;
    $("#leadEyebrow").textContent = e ? e.nome + " " + e.assinatura + (unid ? " · " + unid : "") + (vendido(e) ? " · " + t("esperaK") : "") : "JBI Imóveis";
    $("#leadSubmit").textContent = t("lEnviar"); $("#leadSubmit").disabled = false;
    form.hidden = false; $("#leadOk").hidden = true; $$(".err", form).forEach((x) => x.hidden = true);
    const s = ls.get("leadDraft", {}); ["nome", "telefone", "email"].forEach((k) => { if (s[k] && !form[k].value) form[k].value = s[k]; });
    modal.showModal();
  }
  $("#leadClose").onclick = () => modal.close();
  modal.addEventListener("click", (ev) => { if (ev.target === modal) modal.close(); });
  form.telefone.addEventListener("input", (ev) => {
    if (lang !== "pt" || ev.target.value.trim().startsWith("+")) return;
    const d = ev.target.value.replace(/\D/g, ""); if (d.length > 11) return;
    ev.target.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
  });
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const v = (k) => form[k].value.trim(), nome = v("nome"), email = v("email"), dig = v("telefone").replace(/\D/g, "");
    const ruim = { nome: nome.length < 2, telefone: dig.length < (lang === "pt" && !v("telefone").startsWith("+") ? 10 : 8) || dig.length > 15, email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), tipologia: !v("tipologia") };
    Object.keys(ruim).forEach((k) => { $("#e-" + k).hidden = !ruim[k]; form[k].setAttribute("aria-invalid", String(ruim[k])); });
    const p = Object.keys(ruim).find((k) => ruim[k]); if (p) return form[p].focus();
    const e = ctx.e, tipoTela = form.tipologia.selectedOptions[0].textContent.split(" · ")[0];
    const lead = {
      nome, telefone: v("telefone"), email, tipologia: v("tipologia") + (ctx.unid ? " · unidade " + ctx.unid : ""),
      empreendimento: e ? `${e.nome} ${e.assinatura}` : "Portal Lançamentos Zona Sul", empreendimentoSlug: e ? e.slug : "geral",
      busca: vendido(e) ? "Lista de espera (100% vendido)" : e ? "Página do empreendimento" : buscaTxt() || "Página inicial", idioma: { pt: "Português", en: "Inglês", es: "Espanhol" }[lang],
      origem: utm.utm_source ? [utm.utm_source, utm.utm_medium, utm.utm_campaign].filter(Boolean).join(" / ") : "Site",
      utm, pagina: location.href, referrer: document.referrer || "", ...metaIds(), aceiteContato: $("#f-ok").checked
    };
    ls.set("leadDraft", { nome, telefone: lead.telefone, email });
    const btn = $("#leadSubmit"); btn.disabled = true; btn.textContent = t("lEnviando");
    const ok = await Store.add(lead); if (ok) anunciosLead(lead);
    const n = nome.split(/\s+/)[0], decidiu = v("tipologia") !== "Ainda não decidiu";
    const msg = t(vendido(e) ? "waEspera" : "waMsg", { n: nome, e: e ? lead.empreendimento : t("waGeral"), t: decidiu ? tipoTela + (ctx.unid ? " (" + ctx.unid + ")" : "") : t("waOpc") });
    $("#okTitle").textContent = t(ok ? "okT" : "okT2", { n }); $("#okText").textContent = t(ok ? "okP" : "okP2");
    $("#okWa").innerHTML = WA + " " + t("okWa"); $("#okWa").href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`; $("#okNum").textContent = t("okNum");
    form.hidden = true; $("#leadOk").hidden = false; $("#okWa").focus();
  });

  /* ---------- início ---------- */
  const atual = emp(partes[0]);
  moldura(atual ? atual.slug : "");
  if (atual) pagina(atual); else home();
})();
