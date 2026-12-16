/* DeToti — página de uma linha de produtos (limpeza.html, piscina.html…)
   Tudo vem de data/config.js (linha) e data/produtos.js (produtos). */
(function () {
  "use strict";
  var D = window.DETOTI, C = window.DetotiCatalogo, L = window.DetotiLista, desenho = window.DetotiDesenho;
  var main = document.querySelector("[data-pagina-linha]");
  if (!D || !C || !L || !main) return;
  var id = main.getAttribute("data-pagina-linha"), idx = -1, linha = null;
  D.LINHAS.forEach(function (l, i) { if (l.id === id) { linha = l; idx = i; } });
  if (!linha) return;

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function svg(i) { return '<svg aria-hidden="true"><use href="#' + i + '"/></svg>'; }
  function dois(n) { return String(n).padStart(2, "0"); }

  /* ---------- cartão de produto (js/lista.js) ---------- */
  var cartao = C.cartao;

  /* ---------- página ---------- */
  var outras = D.LINHAS.map(function (l, i) {
    return '<a href="' + l.pagina + '" style="--cor:' + l.cor + '"' + (l === linha ? ' aria-current="page"' : "") + "><small>" + dois(i + 1) + "</small>" + esc(l.curto) + "</a>";
  }).join("");
  var grupos = linha.grupos.filter(function (g) { return g.produtos.length; });

  main.innerHTML =
    '<div class="linha-pagina" style="--cor:' + linha.cor + '">' +
    '<nav class="trilha" aria-label="Você está em"><a href="index.html">Início</a>' + svg("i-seta") + '<a href="index.html#linhas">Produtos</a>' + svg("i-seta") + '<span aria-current="page">' + esc(linha.nome) + "</span></nav>" +
    '<header class="linha-cabeca">' +
      '<div class="linha-faixa"><p class="linha-num">Linha ' + dois(idx + 1) + " / " + dois(D.LINHAS.length) + "</p><h1>" + esc(linha.nome) + "</h1></div>" +
      '<div class="linha-info"><p class="linha-chamada">' + esc(linha.chamada) + '</p><p class="linha-conta"><b>' + linha.total + "</b> produtos em <b>" + grupos.length + '</b> grupos</p></div>' +
      '<nav class="linha-outras" aria-labelledby="t-outras-linhas"><p id="t-outras-linhas">Ver outra linha</p><div>' + outras + "</div></nav>" +
    "</header>" +
    '<nav class="linha-grupos" aria-labelledby="t-ir-para"><p id="t-ir-para">Ir para <span>' + grupos.length + " grupos</span></p><ul>" + grupos.map(function (g, i) {
      return '<li><a href="#g-' + g.id + '"><small>' + dois(i + 1) + "</small><b>" + esc(g.nome) + "</b><span>" + g.produtos.length + (g.produtos.length > 1 ? " itens" : " item") + "</span>" + svg("i-seta") + "</a></li>";
    }).join("") + "</ul></nav>" +
    grupos.map(function (g, i) {
      return '<section class="grupo" id="g-' + g.id + '" aria-labelledby="gt-' + g.id + '"><h2 id="gt-' + g.id + '"><span>' + dois(i + 1) + "</span>" + esc(g.nome) + "</h2>" +
        '<div class="grade-produtos">' + g.produtos.map(cartao).join("") + "</div></section>";
    }).join("") +
    '<nav class="linha-proximas" aria-label="Outras linhas">' + D.LINHAS.filter(function (l) { return l !== linha; }).map(function (l) {
      return '<a href="' + l.pagina + '" style="--cor:' + l.cor + '"><span>' + esc(l.nome) + "</span><small>" + l.total + " produtos</small>" + svg("i-seta") + "</a>";
    }).join("") + "</nav>" +
    "</div>";

  /* "Produtos" marcado no menu */
  var nav = document.querySelector(".nav-produtos > a"); if (nav) nav.setAttribute("aria-current", "page");

  /* ---------- chegou por um link de produto (busca): destaca o cartão ---------- */
  function destaca() {
    var h = decodeURIComponent(location.hash.slice(1)); if (!/^p-/.test(h)) return;
    var art = document.getElementById(h); if (!art) return;
    art.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    art.classList.remove("achado"); void art.offsetWidth; art.classList.add("achado");
    setTimeout(function () { art.classList.remove("achado"); }, 2600);
  }
  window.addEventListener("hashchange", destaca);
  if (location.hash) setTimeout(destaca, 60);
})();
