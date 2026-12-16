/* DeToti — busca de produtos (lupa do topo)
   Procura nos produtos de data/produtos.js (nome, grupo e linha), sem ligar
   para acento, maiúscula ou plural. Cada resultado leva ao produto na página
   da linha ou entra direto na lista do orçamento (js/lista.js). */
(function () {
  "use strict";
  var D = window.DETOTI;
  var topo = document.querySelector(".topo"), caixa = document.querySelector("[data-busca]");
  if (!D || !topo || !caixa) return;
  var lupa = document.querySelector(".nav-lupa"), campo = caixa.querySelector("input"),
      corpo = caixa.querySelector("[data-busca-corpo]"), aviso = caixa.querySelector("[data-busca-aviso]"),
      form = document.querySelector("[data-pedido]"), Lista = window.DetotiLista, C = window.DetotiCatalogo || [];
  var paginaLinha = (document.querySelector("[data-pagina-linha]") || { getAttribute: function () { return ""; } }).getAttribute("data-pagina-linha");

  /* ---------- texto ---------- */
  function sem(t) { return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  // singular simples: "sacos" → "saco", "descartáveis" → "descartavel", "algicidas" → "algicida"
  function raiz(p) {
    if (/(oes|aes|aos)$/.test(p)) return p.slice(0, -3) + "ao";
    if (/eis$/.test(p) && p.length > 4) return p.slice(0, -3) + "el";
    if (/s$/.test(p) && p.length > 3) return p.slice(0, -1);
    return p;
  }
  var VAZIAS = { de: 1, da: 1, do: 1, das: 1, dos: 1, e: 1, a: 1, o: 1, para: 1, pra: 1, com: 1, em: 1 };
  function palavras(t) { return sem(t).split(/[^a-z0-9%]+/).filter(Boolean); }
  // palavras que o cliente usa e que não estão escritas nos itens
  var PARECIDAS = {
    sabao: "sabonete detergente", esfregao: "mop", balde: "mop balde", pano: "pano", chao: "piso pano",
    vassoura: "vassoura", lixo: "lixo lixeira", gel: "alcool", papelao: "embalagem", marmita: "marmitex",
    luva: "luva", sanitaria: "agua sanitaria", candida: "agua sanitaria", piscina: "piscina", cera: "cera",
    odorizador: "odorizador aromatizante", perfume: "aromatizante desinfetante perfumado", cheiro: "aromatizante perfumado"
  };

  /* ---------- índice ---------- */
  var INDICE = C.map(function (p) {
    return { texto: p.nome, produto: p, linha: p.linha, proprias: palavras(p.nome).map(raiz), doGrupo: palavras(p.grupo.nome).map(raiz), daLinha: palavras(p.linha.nome + " " + p.linha.curto).map(raiz) };
  });

  function confere(lista, r) { for (var i = 0; i < lista.length; i++) if (lista[i].indexOf(r) === 0) return true; return false; }
  // quando nada tem todas as palavras: produtos com pelo menos uma delas
  function parecidos(q) {
    var termos = palavras(q).filter(function (p) { return !VAZIAS[p] && p.length > 2; }).map(raiz);
    return INDICE.filter(function (e) { return termos.some(function (r) { return confere(e.proprias, r) || confere(e.doGrupo, r); }); });
  }
  function procura(q) {
    var termos = palavras(q).filter(function (p) { return !VAZIAS[p]; });
    if (!termos.length) return [];
    var achados = [];
    INDICE.forEach(function (e) {
      var nota = 0;
      for (var i = 0; i < termos.length; i++) {
        var r = raiz(termos[i]), extra = PARECIDAS[termos[i]] || PARECIDAS[r];
        if (confere(e.proprias, r)) nota += 3;
        else if (confere(e.doGrupo, r)) nota += 2;
        else if (extra && palavras(extra).map(raiz).some(function (x) { return confere(e.proprias, x) || confere(e.doGrupo, x); })) nota += 2;
        else if (confere(e.daLinha, r)) nota += 1;
        else return; // todas as palavras precisam aparecer
      }
      achados.push({ e: e, nota: nota });
    });
    return achados.sort(function (a, b) { return b.nota - a.nota; }).map(function (a) { return a.e; });
  }

  // destaca as partes digitadas no nome do produto
  function marca(texto, q) {
    var termos = palavras(q).filter(function (p) { return !VAZIAS[p]; }).map(raiz).filter(function (r) { return r.length > 1; });
    var base = sem(texto), saida = "", i = 0;
    while (i < texto.length) {
      var achou = 0;
      if (i === 0 || /[^a-z0-9]/.test(base[i - 1])) termos.forEach(function (r) { if (base.substr(i, r.length) === r && r.length > achou) achou = r.length; });
      if (achou) { saida += "<mark>" + esc(texto.substr(i, achou)) + "</mark>"; i += achou; }
      else { saida += esc(texto[i]); i++; }
    }
    return saida;
  }
  function esc(t) { return t.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function svg(id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; }

  /* ---------- desenho ---------- */
  var sugestoes = [];
  D.LINHAS.forEach(function (l) { (l.destaques || []).forEach(function (d) { if (sugestoes.indexOf(d) < 0) sugestoes.push(d); }); });

  var achadosAgora = [];
  function desenha() {
    var q = campo.value.trim();
    if (!q) {
      achadosAgora = [];
      corpo.innerHTML = '<p class="busca-titulo">Mais procurados</p><div class="busca-sugestoes">' +
        sugestoes.map(function (s) { return '<button type="button" data-sugestao="' + esc(s) + '">' + esc(s) + "</button>"; }).join("") +
        '</div><p class="busca-titulo">Por linha</p><div class="busca-sugestoes">' +
        D.LINHAS.map(function (l) { return '<a class="busca-linha" style="--cor:' + l.cor + '" href="' + l.pagina + '">' + esc(l.curto) + "<small>" + l.total + "</small></a>"; }).join("") + "</div>";
      return;
    }
    achadosAgora = procura(q);
    if (!achadosAgora.length) {
      achadosAgora = parecidos(q);
      corpo.innerHTML = '<div class="busca-nada"><p><b>Não encontramos “' + esc(q) + '” na nossa lista.</b> Inclua no seu pedido de orçamento que a DeToti procura para você.</p>' +
        '<button type="button" class="busca-incluir" data-incluir>' + svg("i-mais") + "Incluir “" + esc(q) + "” no meu pedido</button></div>" +
        (achadosAgora.length ? '<p class="busca-titulo">Parecidos</p>' + listaHTML(q) : "");
      return;
    }
    corpo.innerHTML = '<p class="busca-titulo">' + achadosAgora.length + (achadosAgora.length === 1 ? " produto" : " produtos") + "</p>" + listaHTML(q);
  }
  function listaHTML(q) {
    return '<ul class="busca-lista" id="busca-lista">' + achadosAgora.map(function (e, i) {
        var p = e.produto;
        return '<li style="--cor:' + e.linha.cor + '"><a class="bo-ir" href="' + p.pagina + '" data-i="' + i + '"><span class="bo-nome">' + marca(e.texto, q) +
          "<small>" + esc(p.grupo.nome) + '</small></span><span class="bo-linha">' + esc(e.linha.curto) + "</span>" +
          '<span class="bo-mais">Saber mais' + svg("i-seta") + "</span></a></li>";
      }).join("") + "</ul>";
  }

  /* ---------- pedido ---------- */
  // tudo vai para a lista do orçamento (vale em todas as páginas)
  function poeNoPedido(produto, textoLivre) {
    if (!Lista) return;
    var nome = produto ? produto.nome : textoLivre;
    var r = Lista.adiciona(produto ? { id: produto.id, nome: produto.nome, tam: produto.tam[0], linha: produto.linha.id } : { nome: textoLivre });
    var onde = form ? "#pedido" : (document.getElementById("sua-lista") ? "#sua-lista" : "index.html#pedido");
    aviso.innerHTML = svg("i-certo") + "<span>“" + esc(nome) + (r === "somou" ? "” ganhou +1" : "” entrou") + ' na sua lista de orçamento.</span><a href="' + onde + '" data-ver-pedido>Ver minha lista</a>';
    aviso.hidden = false;
  }

  /* ---------- abrir e fechar ---------- */
  function abre() {
    if (topo.classList.contains("buscando")) { campo.focus(); return; }
    topo.classList.remove("menu-aberto");
    var bm = document.querySelector(".topo-menu"); if (bm) bm.setAttribute("aria-expanded", "false");
    caixa.hidden = false; aviso.hidden = true;
    desenha();
    requestAnimationFrame(function () { topo.classList.add("buscando"); });
    lupa.setAttribute("aria-expanded", "true");
    campo.focus({ preventScroll: true });
  }
  function fecha(devolveFoco) {
    if (!topo.classList.contains("buscando")) return;
    topo.classList.remove("buscando");
    lupa.setAttribute("aria-expanded", "false");
    setTimeout(function () { if (!topo.classList.contains("buscando")) caixa.hidden = true; }, 260);
    if (devolveFoco) lupa.focus({ preventScroll: true });
  }
  function vaiPara(alvo, foco) {
    fecha(false);
    if (!alvo) return;
    alvo.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    if (foco) setTimeout(function () { foco.focus({ preventScroll: true }); }, 500);
  }

  lupa.setAttribute("role", "button");
  lupa.setAttribute("aria-expanded", "false");
  lupa.setAttribute("aria-controls", "busca");
  lupa.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); topo.classList.contains("buscando") ? fecha(true) : abre(); });

  campo.addEventListener("input", function () { aviso.hidden = true; desenha(); });
  caixa.querySelector("[data-busca-fechar]").addEventListener("click", function () { fecha(true); });

  caixa.addEventListener("click", function (e) {
    var s = e.target.closest("[data-sugestao]");
    if (s) { campo.value = s.getAttribute("data-sugestao"); desenha(); campo.focus(); return; }
    if (e.target.closest("[data-incluir]")) { poeNoPedido(null, campo.value.trim()); return; }
    var ver = e.target.closest("[data-ver-pedido]");
    if (ver && ver.getAttribute("href").charAt(0) === "#") { e.preventDefault(); var alvo = document.querySelector(ver.getAttribute("href")); vaiPara(alvo); return; }
    if (e.target.closest(".busca-linha")) { fecha(false); return; }
    if (e.target.closest(".bo-ir")) fecha(false);
  });

  // setas do teclado andam pelos resultados; Esc fecha
  caixa.addEventListener("keydown", function (e) {
    var links = [].slice.call(caixa.querySelectorAll(".bo-ir, [data-sugestao], .busca-linha, [data-incluir]"));
    var i = links.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); (links[i + 1] || links[0] || campo).focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); (i <= 0 ? campo : links[i - 1]).focus(); }
    else if (e.key === "Enter" && document.activeElement === campo) { e.preventDefault(); var p = caixa.querySelector(".bo-ir, [data-incluir]"); if (p) p.click(); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); fecha(true); }
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".topo")) fecha(false); });
  // "/" abre a busca de qualquer lugar (menos quando já está escrevendo)
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && !/input|textarea|select/i.test((document.activeElement || {}).tagName || "")) { e.preventDefault(); abre(); }
  });
})();
