/* DeToti — páginas de um produto
   produto.html?p=id          → lista das opções (marcas) daquele produto ("Saber mais" do cartão)
   produto.html?p=id&v=marca  → página de uma opção: foto grande, ficha e "Entre em contato" (WhatsApp) */
(function () {
  "use strict";
  var D = window.DETOTI, C = window.DetotiCatalogo, desenho = window.DetotiDesenho;
  var main = document.querySelector("[data-pagina-produto]");
  if (!D || !C || !main) return;

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function svg(i) { return '<svg aria-hidden="true"><use href="#' + i + '"/></svg>'; }
  function dois(n) { return String(n).padStart(2, "0"); }
  function seta() { return svg("i-seta"); }
  function arte(item, l, grande) {
    return item.foto ? '<img src="' + esc(item.foto) + '" alt="' + (grande ? esc(item.nome + (item.marca ? " " + item.marca : "")) : "") + '"' + (grande ? "" : ' loading="lazy"') + ' decoding="async">'
      : (desenho ? desenho(item.emb || item.produto.emb, l.cor) : "");
  }

  var q = new URLSearchParams(location.search), p = C.porId[q.get("p") || ""];
  var nav = document.querySelector(".nav-produtos > a"); if (nav) nav.setAttribute("aria-current", "page");

  if (!p) {
    main.innerHTML = '<div class="produto-pagina"><nav class="trilha" aria-label="Você está em"><a href="index.html">Início</a>' + seta() + '<span aria-current="page">Produto</span></nav>' +
      '<div class="pp-nada"><h1>Produto não encontrado</h1><p>Ele pode ter mudado de nome. Veja as linhas de produtos:</p><nav class="linha-outras">' +
      D.LINHAS.map(function (l) { return '<a href="' + l.pagina + '" style="--cor:' + l.cor + '">' + esc(l.curto) + "</a>"; }).join("") + "</nav></div></div>";
    return;
  }

  var l = p.linha, g = p.grupo, idx = D.LINHAS.indexOf(l);
  var v = p.variacoes.filter(function (x) { return x.id === q.get("v"); })[0];
  var md = document.querySelector('meta[name="description"]');

  // cartão de uma opção (marca) do produto
  function cartaoOpcao(o) {
    return '<article class="produto opcao" style="--cor:' + l.cor + '">' +
      '<a class="produto-arte" href="' + o.pagina + '" tabindex="-1" aria-hidden="true">' + arte(o, l) + "</a>" +
      '<div class="produto-corpo"><p class="opcao-marca">' + esc(o.marca || "Opção") + "</p>" +
        "<h3><a href=\"" + o.pagina + "\">" + esc(o.nome) + "</a></h3>" +
        (o.tam.length ? '<p class="opcao-tam">' + o.tam.map(esc).join(" · ") + "</p>" : "") +
        '<a class="produto-mais" href="' + o.pagina + '" aria-label="Ver ' + esc(o.nome + " " + o.marca) + '"><span>Ver produto</span>' + seta() + "</a></div></article>";
  }

  // mais produtos da linha: primeiro os do mesmo grupo, depois o resto (até 4)
  var mais = g.produtos.filter(function (x) { return x !== p; });
  l.grupos.forEach(function (gg) { if (gg !== g) gg.produtos.forEach(function (x) { if (mais.length < 4) mais.push(x); }); });
  mais = mais.slice(0, 4);
  var secMais = mais.length ? '<section class="pp-mais" aria-labelledby="t-mais"><div class="pp-mais-cabeca"><h2 id="t-mais">Mais de ' + esc(l.curto.toLowerCase()) + "</h2>" +
    '<a href="' + l.pagina + '">Ver os ' + l.total + " produtos" + seta() + '</a></div><div class="grade-produtos">' + mais.map(C.cartao).join("") + "</div></section>" : "";
  var exemplo = p.variacoes.some(function (o) { return o.exemplo; });

  if (!v) {
    /* ---------- lista das opções ---------- */
    document.title = p.nome + " | DeToti";
    if (md) md.setAttribute("content", p.nome + " na DeToti: " + p.variacoes.length + " opções. " + (p.desc || "") + " Peça o orçamento.");
    main.innerHTML =
      '<div class="produto-pagina" style="--cor:' + l.cor + '">' +
      '<nav class="trilha" aria-label="Você está em"><a href="index.html">Início</a>' + seta() + '<a href="index.html#linhas">Produtos</a>' + seta() +
        '<a href="' + l.pagina + '">' + esc(l.nome) + "</a>" + seta() + '<span aria-current="page">' + esc(p.nome) + "</span></nav>" +
      '<header class="op-cabeca">' +
        '<div class="op-arte">' + arte(p, l) + "</div>" +
        '<div class="op-info"><a class="pp-linha" href="' + l.pagina + "#g-" + g.id + '"><span></span>' + esc(l.nome) + " · " + esc(g.nome) + "</a>" +
          "<h1>" + esc(p.nome) + "</h1>" + (p.desc ? '<p class="pp-desc">' + esc(p.desc) + "</p>" : "") +
          '<p class="op-conta"><b>' + p.variacoes.length + "</b> " + (p.variacoes.length > 1 ? "opções" : "opção") + ". Escolha uma para ver os detalhes.</p></div>" +
      "</header>" +
      '<section class="op-lista" aria-label="Opções de ' + esc(p.nome) + '">' +
        '<div class="grade-produtos">' + p.variacoes.map(cartaoOpcao).join("") + "</div>" +
        (exemplo ? '<p class="op-nota">Marcas de exemplo neste protótipo.</p>' : "") + "</section>" +
      secMais + "</div>";
    return;
  }

  /* ---------- página de uma opção ---------- */
  var titulo = v.nome + (v.marca ? " " + v.marca : "");
  document.title = titulo + " | DeToti";
  if (md) md.setAttribute("content", titulo + " na DeToti" + (v.desc ? ": " + v.desc : ".") + " Fale com a gente pelo WhatsApp.");
  var msg = "Olá, DeToti! Gostaria de um orçamento de: " + v.nome + (v.marca ? " (" + v.marca + ")" : "") + (v.tam.length ? ", " + v.tam.join(" / ") : "") + ".";
  var whats = "https://wa.me/" + D.WHATSAPP + "?text=" + encodeURIComponent(msg);
  var outras = p.variacoes.filter(function (o) { return o !== v; });

  main.innerHTML =
    '<div class="produto-pagina" style="--cor:' + l.cor + '">' +
    '<nav class="trilha" aria-label="Você está em"><a href="index.html">Início</a>' + seta() + '<a href="' + l.pagina + '">' + esc(l.nome) + "</a>" + seta() +
      '<a href="' + p.pagina + '">' + esc(p.nome) + "</a>" + seta() + '<span aria-current="page">' + esc(v.marca || "Opção") + "</span></nav>" +
    '<article class="pp">' +
      '<div class="pp-arte' + (v.foto ? " tem-foto" : "") + '">' + arte(v, l, true) +
        '<p class="pp-selo">Linha ' + dois(idx + 1) + " / " + dois(D.LINHAS.length) + "</p></div>" +
      '<div class="pp-info">' +
        // a marca é o nome grande; o produto fica na linha pequena de cima (pedido do dono)
        (v.marca ? '<p class="pp-marca">' + esc(v.nome) + "</p>" : "") +
        '<a class="pp-linha" href="' + l.pagina + "#g-" + g.id + '"><span></span>' + esc(l.nome) + " · " + esc(g.nome) + "</a>" +
        "<h1>" + esc(v.marca || v.nome) + "</h1>" +
        (v.desc ? '<p class="pp-desc">' + esc(v.desc) + "</p>" : "") +
        (v.detalhes ? '<p class="pp-detalhes">' + esc(v.detalhes) + "</p>" : "") +
        '<dl class="pp-ficha">' +
          (v.marca ? "<div><dt>Marca</dt><dd>" + esc(v.marca) + "</dd></div>" : "") +
          (v.tam.length ? "<div><dt>" + (v.tam.length > 1 ? "Tamanhos" : "Tamanho") + "</dt><dd>" + v.tam.map(esc).join(" · ") + "</dd></div>" : "") +
          "<div><dt>Linha</dt><dd>" + esc(l.nome) + "</dd></div><div><dt>Indicação</dt><dd>" + esc(l.chamada) + "</dd></div></dl>" +
        '<div class="pp-contato"><a class="botao botao-whats pp-whats" href="' + whats + '" target="_blank" rel="noopener">' + svg("i-whats") + "Entre em contato</a></div>" +
      "</div>" +
    "</article>" +
    (v.descricao || v.ficha.length ? '<div class="pp-sobre">' +
      (v.descricao ? '<section class="pp-descricao" aria-labelledby="t-descricao"><h2 id="t-descricao">Descrição do produto</h2>' +
        v.descricao.split(/\n\s*\n/).map(function (t) { return "<p>" + esc(t.trim()) + "</p>"; }).join("") +
        (l.id === "limpeza" || l.id === "piscina" ? '<p class="pp-aviso">Siga sempre as instruções de uso e de diluição do rótulo. Não misture produtos.</p>' : "") +
        "</section>" : "") +
      (v.ficha.length ? '<section class="pp-tecnica" aria-labelledby="t-tecnica"><h2 id="t-tecnica">Ficha técnica</h2><dl>' +
        (v.marca ? "<div><dt>Marca</dt><dd>" + esc(v.marca) + "</dd></div>" : "") +
        v.ficha.map(function (r) { return "<div><dt" + (/[a-z][A-Z]/.test(r[0]) ? ' class="sem-caixa"' : "") + ">" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + "</dl>" +
        '<p class="pp-aviso">' + (v.exemplo ? "Dados de referência deste protótipo. " : "") + "A ficha oficial de cada marca acompanha o produto.</p>" +
        "</section>" : "") +
      "</div>" : "") +
    (outras.length ? '<section class="pp-mais" aria-labelledby="t-outras"><div class="pp-mais-cabeca"><h2 id="t-outras">Outras opções de ' + esc(p.nome.toLowerCase()) + "</h2>" +
      '<a href="' + p.pagina + '">Ver as ' + p.variacoes.length + " opções" + seta() + '</a></div><div class="grade-produtos">' + outras.map(cartaoOpcao).join("") + "</div></section>" : "") +
    secMais + "</div>";
})();
