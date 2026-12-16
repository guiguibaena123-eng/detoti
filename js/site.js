/* DeToti — site.js
   Monta o conteúdo a partir de data/config.js e cuida do galão 3D. */
(function () {
  "use strict";
  var D = window.DETOTI;
  if (!D) return;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- links e dados ---------------- */
  function linkWhats(msg) { return "https://wa.me/" + D.WHATSAPP + "?text=" + encodeURIComponent(msg || D.MSG_PADRAO); }
  var end = D.ENDERECO;
  var endCompleto = end.rua + ", " + end.bairro + ", " + end.cidade + "/" + end.uf + (end.cep ? ", CEP " + end.cep : "");
  var mapaBusca = end.rua + " - " + end.bairro + ", " + end.cidade + " - " + end.uf;

  if (D.PROTOTIPO) { $(".faixa-prototipo").hidden = false; }
  else { var mr = $("#meta-robots"); if (mr) mr.remove(); }

  $$("[data-whats]").forEach(function (a) {
    if (a.hasAttribute("data-whats-msg")) return;
    a.href = linkWhats(); a.target = "_blank"; a.rel = "noopener";
  });
  $$("[data-fone]").forEach(function (a) { a.href = "tel:+55" + D.TELEFONE; });
  $$("[data-email]").forEach(function (a) { a.href = "mailto:" + D.EMAIL + "?subject=" + encodeURIComponent("Orçamento DeToti"); });
  $$("[data-insta]").forEach(function (a) { a.href = "https://www.instagram.com/" + D.INSTAGRAM + "/"; });
  $$("[data-mapa-link]").forEach(function (a) { a.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapaBusca); });
  var textos = {
    "data-whats-texto": D.WHATSAPP_TEXTO, "data-fone-texto": D.TELEFONE_TEXTO, "data-email-texto": D.EMAIL,
    "data-insta-texto": D.INSTAGRAM, "data-endereco": endCompleto, "data-endereco-curto": endCompleto,
    "data-cnpj": D.CNPJ, "data-desde": D.DESDE, "data-razao": D.RAZAO_SOCIAL
  };
  Object.keys(textos).forEach(function (k) { $$("[" + k + "]").forEach(function (el) { el.textContent = textos[k]; }); });
  $$("[data-ano]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  if (D.HORARIO && $("[data-horario]")) { $("[data-horario]").textContent = D.HORARIO; $("[data-horario-item]").hidden = false; }
  // página inicial ou página de uma linha (limpeza.html…)
  var inicio = !!$(".abertura"), base = inicio ? "" : "index.html";

  /* ---------------- ícones / código de barras ---------------- */
  function usar(id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function barras(svg, semente) {
    var s = String(semente).replace(/\D/g, "") || "2012", x = 0, h = 40, out = "";
    var larg = [1, 2, 1, 3, 1, 1, 2, 4, 1, 2];
    for (var i = 0; i < 46; i++) {
      var d = +s[i % s.length], w = larg[(d + i) % larg.length], vazio = larg[(d * 3 + i) % larg.length];
      out += '<rect x="' + x + '" y="0" width="' + w + '" height="' + h + '"/>';
      x += w + vazio;
    }
    svg.setAttribute("viewBox", "0 0 " + x + " " + h);
    svg.setAttribute("preserveAspectRatio", "none");
    svg.classList.add("barras");
    svg.innerHTML = out;
  }
  function svgBarras(cls, semente) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    el.setAttribute("class", cls || ""); el.setAttribute("aria-hidden", "true");
    barras(el, semente); return el.outerHTML;
  }

  /* ---------------- folha de rótulos ---------------- */
  var folha = $("[data-folha]");
  if (folha) D.LINHAS.forEach(function (l, i) {
    var art = document.createElement("article");
    art.className = "rotulo"; art.id = "linha-" + l.id; art.style.setProperty("--cor", l.cor);
    art.setAttribute("aria-labelledby", "rot-" + l.id);
    art.innerHTML =
      '<div class="rotulo-faixa"><h3 id="rot-' + l.id + '">' + l.nome + '</h3></div>' +
      '<p class="rotulo-indicacao"><b>Indicação</b>' + l.chamada + '</p>' +
      '<div class="rotulo-contem"><b>Contém</b><ul>' + l.itens.map(function (t) {
        return l.pagina && window.DetotiCatalogo ? '<li><a href="' + l.pagina + "#g-" + window.DetotiCatalogo.slug(t) + '">' + t + "</a></li>" : "<li>" + t + "</li>";
      }).join("") + "</ul></div>" +
      '<div class="rotulo-pe"><a class="rotulo-ver" href="' + l.pagina + '"><span>Ver os ' + (l.total || "") + " produtos</span>" + usar("i-seta") + "</a><div class=\"rotulo-pe-marca\"><img src=\"img/logo-compacto.svg\" alt=\"\" width=\"474\" height=\"286\">" + svgBarras("", D.CNPJ + i * 7) + "</div></div>";
    folha.appendChild(art);
  });

  /* ---------------- indicado para ---------------- */
  // ícone de cada público pela primeira palavra (a ordem em config.js pode mudar à vontade)
  var ICONES_PUBLICO = { "Residências": "i-casa", "Empresas": "i-empresa", "Condomínios": "i-predio", "Asilos": "i-asilo", "Escolas": "i-escola", "Entidades": "i-entidade" };
  if ($("[data-publico]")) $("[data-publico]").innerHTML = D.PUBLICO.map(function (p) { return "<li>" + usar(ICONES_PUBLICO[p.split(" ")[0]] || "i-entidade") + "<span>" + p + "</span></li>"; }).join("");

  /* ---------------- lote ---------------- */
  if ($("[data-barras]")) barras($("[data-barras]"), D.CNPJ);

  /* ---------------- chips do pedido ---------------- */
  if ($("[data-pedido-linhas]")) $("[data-pedido-linhas]").innerHTML = D.LINHAS.map(function (l) {
    return '<label class="chip" style="--cor:' + l.cor + '"><input type="checkbox" name="linhas" value="' + l.nome + '"><span>' + l.curto + "</span></label>";
  }).join("");

  /* ---------------- mapa (carrega só quando chega perto) ---------------- */
  var mapa = $("[data-mapa]");
  function carregaMapa() {
    if (mapa.querySelector("iframe")) return;
    var f = document.createElement("iframe");
    f.addEventListener("load", function () { mapa.classList.add("carregado"); });
    f.title = "Mapa: loja da DeToti na " + end.rua;
    f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade";
    f.src = "https://maps.google.com/maps?q=" + encodeURIComponent(mapaBusca) + "&z=16&output=embed";
    mapa.appendChild(f);
  }
  if (!mapa) { /* sem mapa nesta página */ }
  else if ("IntersectionObserver" in window) {
    var om = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { carregaMapa(); om.disconnect(); } }, { rootMargin: "600px" });
    om.observe(mapa);
  } else carregaMapa();

  /* ---------------- formulário → WhatsApp ---------------- */
  var form = $("[data-pedido]");
  var Lista = window.DetotiLista;
  function marcaErro(campo, erro, ruim) {
    campo.setAttribute("aria-invalid", ruim ? "true" : "false");
    if (ruim) campo.setAttribute("aria-describedby", erro.id); else campo.removeAttribute("aria-describedby");
    erro.hidden = !ruim;
  }
  if (form) {
    // itens escolhidos nas páginas de produtos (ou pela busca) aparecem no formulário
    var escolhidos = $("[data-escolhidos]"), campoEsc = $("[data-escolhidos-campo]"), rotLista = $("label[for=p-lista]");
    var temItens = function () { return Lista && Lista.itens().length > 0; };
    var atualizaForm = function () {
      var n = temItens();
      if (campoEsc) campoEsc.hidden = !n;
      if (rotLista) rotLista.innerHTML = n ? 'Outros itens ou observações <span class="opcional">(opcional)</span>' : "Sua lista";
      form.lista.required = !n;
      if (n) {
        marcaErro(form.lista, $("#p-lista-erro"), false);
        Lista.itens().forEach(function (i) {
          var l = D.LINHAS.filter(function (x) { return x.id === i.linha; })[0];
          var c = l && form.querySelector('input[name=linhas][value="' + l.nome + '"]'); if (c) c.checked = true;
        });
      }
      var conta = $("[data-escolhidos-conta]"); if (conta && Lista) conta.textContent = "(" + Lista.total() + ")";
    };
    if (Lista && escolhidos) {
      Lista.monta(escolhidos);
      window.addEventListener("detoti-lista", atualizaForm);
      var limpar = $("[data-limpar-lista]");
      if (limpar) limpar.addEventListener("click", function () { Lista.limpa(); });
    }
    atualizaForm();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nome = form.nome.value.trim(), lista = form.lista.value.trim(), local = form.local.value.trim(), itens = Lista ? Lista.texto() : "";
      marcaErro(form.nome, $("#p-nome-erro"), !nome);
      marcaErro(form.lista, $("#p-lista-erro"), !lista && !itens);
      if (!nome) { form.nome.focus(); return; }
      if (!lista && !itens) { form.lista.focus(); return; }
      var linhas = $$("input[name=linhas]:checked", form).map(function (c) { return c.value; });
      var msg = "Olá, DeToti! Gostaria de um orçamento.\n\nNome: " + nome +
        (local ? "\nLocal: " + local : "") +
        (linhas.length ? "\nLinhas: " + linhas.join(", ") : "") +
        (itens ? "\n\nItens:\n" + itens : "") +
        (lista ? (itens ? "\n\nOutros itens / observações:\n" : "\n\nLista:\n") + lista : "");
      window.open(linkWhats(msg), "_blank", "noopener");
    });
    ["nome", "lista"].forEach(function (n) {
      form[n].addEventListener("input", function () { if (form[n].getAttribute("aria-invalid") === "true" && form[n].value.trim()) marcaErro(form[n], $("#p-" + n + "-erro"), false); });
    });
  }

  /* ---------------- topo ---------------- */
  var topo = $(".topo");
  // botão do topo: escondido na abertura; aparece depois que a pessoa passa do galão
  // e some de novo quando o "Atendimento DeToti" entra na tela (dali até o fim da página)
  var palcoGalao = $(".galao-palco");
  if ("IntersectionObserver" in window && palcoGalao) {
    var passouGalao = false, chegouForm = false, atendimento = $("#titulo-contato");
    var botaoTopo = function () { topo.classList.toggle("com-botao", passouGalao && !chegouForm); };
    new IntersectionObserver(function (es) {
      passouGalao = !es[0].isIntersecting && es[0].boundingClientRect.top < 0;
      botaoTopo();
    }, { rootMargin: "-72px 0px 0px 0px" }).observe(palcoGalao);
    // a área observada vai da base da tela até bem acima da página: o atendimento conta como
    // "chegou" enquanto o título dele estiver acima da base da tela, mesmo num salto direto ao fim
    new IntersectionObserver(function (es) {
      chegouForm = es[0].isIntersecting;
      botaoTopo();
    }, { rootMargin: "100000px 0px 0px 0px" }).observe(atendimento);
  } else if (palcoGalao) topo.classList.add("com-botao");

  /* menu das seções (celular e tablet) */
  var botaoMenu = $(".topo-menu"), menu = $("#menu-secoes");
  function abreMenu(abrir) {
    topo.classList.toggle("menu-aberto", abrir);
    botaoMenu.setAttribute("aria-expanded", abrir ? "true" : "false");
    botaoMenu.setAttribute("aria-label", abrir ? "Fechar o menu" : "Abrir o menu");
  }
  botaoMenu.addEventListener("click", function () { abreMenu(botaoMenu.getAttribute("aria-expanded") !== "true"); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) abreMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && topo.classList.contains("menu-aberto")) { abreMenu(false); botaoMenu.focus(); } });
  document.addEventListener("click", function (e) { if (topo.classList.contains("menu-aberto") && !e.target.closest(".topo")) abreMenu(false); });
  /* lista de produtos que desce ao passar o mouse em "Produtos" (computador com mouse) */
  var navProd = $("[data-nav-produtos]"), menuProd = $("[data-menu-produtos]");
  if (navProd && menuProd) {
    var slug = window.DetotiCatalogo ? window.DetotiCatalogo.slug : function (t) { return t; };
    menuProd.innerHTML = '<div class="mp-grade">' + D.LINHAS.map(function (l) {
      var pg = l.pagina || base + "#linha-" + l.id;
      return '<div class="mp-linha" style="--cor:' + l.cor + '"><a class="mp-nome" href="' + pg + '">' + l.nome + '<span>' + (l.total ? l.total + " produtos" : l.itens.length + " itens") + '</span></a><ul>' +
        l.itens.map(function (it) { return '<li><a href="' + (l.pagina ? l.pagina + "#g-" + slug(it) : pg) + '">' + it + "</a></li>"; }).join("") + "</ul></div>";
    }).join("") + '</div><a class="mp-todas" href="' + base + '#linhas">Ver as quatro linhas no início' + usar("i-seta") + "</a>";
    var linkProd = navProd.querySelector("a"), mouse = window.matchMedia("(min-width: 901px) and (hover: hover)"), tProd = 0;
    var abreProd = function (abrir) {
      clearTimeout(tProd);
      navProd.classList.toggle("aberto", abrir);
      linkProd.setAttribute("aria-expanded", abrir ? "true" : "false");
    };
    navProd.addEventListener("mouseenter", function () { if (mouse.matches) abreProd(true); });
    navProd.addEventListener("mouseleave", function () { if (mouse.matches) tProd = setTimeout(function () { abreProd(false); }, 180); });
    navProd.addEventListener("focusin", function () { if (mouse.matches) abreProd(true); });
    navProd.addEventListener("focusout", function (e) { if (!navProd.contains(e.relatedTarget)) abreProd(false); });
    menuProd.addEventListener("click", function (e) { if (e.target.closest("a")) { abreProd(false); if (document.activeElement) document.activeElement.blur(); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && navProd.classList.contains("aberto")) { abreProd(false); linkProd.focus(); navProd.classList.remove("aberto"); } });
  }

  /* seção atual marcada no menu */
  var navLinks = $$(".topo-nav [data-secao]");
  if ("IntersectionObserver" in window && navLinks.length && inicio) {
    var osec = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute("href") === "#" + e.target.id) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (a) { var s = document.querySelector(a.getAttribute("href")); if (s) osec.observe(s); });
    new IntersectionObserver(function (es) { if (es[0].isIntersecting) navLinks.forEach(function (a) { a.removeAttribute("aria-current"); }); }, { rootMargin: "-45% 0px -50% 0px" }).observe($("#inicio"));
  }

  // sombra do topo: a posição é lida uma vez por quadro, não dentro do evento
  var rolouAntes = false, rolouPedido = false;
  function confereTopo() {
    rolouPedido = false;
    var r = window.scrollY > 8;
    if (r !== rolouAntes) { topo.classList.toggle("rolou", r); rolouAntes = r; }
  }
  /* seta do pé da primeira tela: some quando a pessoa começa a descer */
  var setaEntrada = $("[data-entrada-seta]"), setaPedida = false;
  function confereSeta() { setaPedida = false; setaEntrada.classList.toggle("sumiu", window.scrollY > 40); }
  // nunca em cima dos botões do galão: se cair sobre eles, sobe para logo acima
  function posicionaSeta() {
    // não encosta no parágrafo da abertura nem nos botões do galão: se encostar, desce um pouco
    setaEntrada.style.bottom = "";
    var s = setaEntrada.getBoundingClientRect(), y = window.scrollY, baixo = 0;
    // posição final (sem as animações de entrada, que deslocam com transform)
    function caixa(el) {
      var t = 0, l = 0, e = el;
      while (e) { t += e.offsetTop; l += e.offsetLeft; e = e.offsetParent; }
      return { top: t - y, bottom: t - y + el.offsetHeight, left: l, right: l + el.offsetWidth };
    }
    [".abertura-sub", ".galao-controles"].forEach(function (q) {
      var el = $(q); if (!el) return;
      var c = caixa(el);
      if (s.right > c.left && s.left < c.right && s.bottom > c.top + y && s.top < c.bottom + y) baixo = Math.max(baixo, c.bottom + y - s.top + 10);
    });
    if (baixo) setaEntrada.style.bottom = Math.max(14, innerHeight - s.bottom - baixo) + "px";
  }
  if (setaEntrada) {
    posicionaSeta(); confereSeta();
    window.addEventListener("resize", posicionaSeta);
    // o galão e a fonte terminam de montar depois: confere de novo
    window.addEventListener("load", posicionaSeta);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(posicionaSeta);
    setTimeout(posicionaSeta, 700); setTimeout(posicionaSeta, 1600); setTimeout(posicionaSeta, 3200);
    // o galão e o texto se acomodam depois: recalcula quando algum deles mudar de tamanho
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { requestAnimationFrame(posicionaSeta); });
      [".abertura", ".abertura-texto", ".abertura-sub", ".galao-palco"].forEach(function (q) { if ($(q)) ro.observe($(q)); });
    }
    window.addEventListener("scroll", function () { if (!setaPedida) { setaPedida = true; requestAnimationFrame(confereSeta); } }, { passive: true });
  }

  window.addEventListener("scroll", function () {
    if (!rolouPedido) { rolouPedido = true; requestAnimationFrame(confereTopo); }
  }, { passive: true });

  /* ---------------- dados estruturados (Google) ---------------- */
  var ld = {
    "@context": "https://schema.org", "@type": "Store",
    name: "DeToti Distribuidora de Produtos", legalName: D.RAZAO_SOCIAL, url: D.SITE_URL + "/",
    logo: D.SITE_URL + "/img/logo.svg", telephone: "+55" + D.TELEFONE, email: D.EMAIL,
    foundingDate: D.DESDE, taxID: D.CNPJ,
    address: { "@type": "PostalAddress", streetAddress: end.rua, addressLocality: end.cidade, addressRegion: end.uf, postalCode: end.cep || undefined, addressCountry: "BR" },
    sameAs: ["https://www.instagram.com/" + D.INSTAGRAM + "/"],
    description: "Distribuidora de produtos e equipamentos de limpeza, tratamento de piscina e descartáveis para residências, empresas, condomínios e outros lugares em São Paulo."
  };
  var sc = document.createElement("script"); sc.type = "application/ld+json"; sc.textContent = JSON.stringify(ld); document.head.appendChild(sc);

  /* O galão 3D fica em js/galao.js */
})();
