/* DeToti — catálogo e lista do orçamento
   - window.DetotiCatalogo: todos os produtos de data/produtos.js, com id, linha e grupo.
   - window.DetotiLista: a lista que a pessoa monta (fica guardada no navegador e
     vale em todas as páginas); o formulário do início envia tudo pelo WhatsApp. */
(function () {
  "use strict";
  var D = window.DETOTI;
  if (!D) return;

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function svg(id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  var L; // a lista (definida mais abaixo)

  /* ---------- catálogo ---------- */
  function slug(t) { return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  var catalogo = [], porId = {};

  /* variações (marcas) de um produto. Sem "variacoes" em data/produtos.js,
     monta de 2 a 4 marcas de EXEMPLO ("Marca A", "Marca B"…) para o protótipo. */
  function variacoes(prod, lista) {
    if (!lista || !lista.length) {
      var h = 0; prod.id.split("").forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) % 997; });
      var n = 2 + h % 3, t = prod.tam.filter(Boolean);
      lista = [];
      for (var i = 0; i < n; i++) lista.push({ marca: "Marca " + "ABCD"[i], tam: i === 0 || t.length < 2 ? t : [t[(i + h) % t.length]], exemplo: true });
    }
    var usados = {};
    return lista.map(function (v) {
      var vid = slug(v.marca || "opcao") || "opcao", k = 2;
      while (usados[vid]) vid = slug(v.marca || "opcao") + "-" + k++;
      usados[vid] = 1;
      return { id: vid, marca: v.marca || "", fabricante: v.fabricante || v.marca || "", nome: v.nome || prod.nome, tam: (v.tam && v.tam.length ? v.tam : prod.tam).filter(Boolean),
        desc: v.desc || prod.desc, detalhes: v.detalhes || prod.detalhes, descricao: v.descricao || prod.descricao, ficha: v.ficha && v.ficha.length ? v.ficha : prod.ficha, foto: v.foto || prod.foto || "", fotos: v.foto ? [v.foto].concat(v.fotos || []) : (v.fotos || []).slice(), exemplo: !!v.exemplo, produto: prod,
        pagina: "produto.html?p=" + prod.id + "&v=" + vid };
    });
  }
  D.LINHAS.forEach(function (l) {
    l.pagina = l.id + ".html";
    l.grupos = ((D.PRODUTOS || {})[l.id] || []).map(function (g) {
      var gid = slug(g.grupo);
      var grupo = { nome: g.grupo, id: gid, linha: l, produtos: [] };
      (g.produtos || []).forEach(function (p) {
        var id = slug(p.nome), n = 2;
        while (porId[id]) id = slug(p.nome) + "-" + n++;
        var prod = { id: id, nome: p.nome, emb: p.emb, tam: p.tam && p.tam.length ? p.tam : [""], desc: p.desc || "", detalhes: p.detalhes || "", descricao: p.descricao || "", ficha: p.ficha || [], foto: p.foto || "", grupo: grupo, linha: l, pagina: "produto.html?p=" + id };
        prod.variacoes = variacoes(prod, p.variacoes);
        if (!prod.foto) prod.foto = (prod.variacoes.filter(function (v) { return v.foto; })[0] || {}).foto || "";
        porId[id] = prod; grupo.produtos.push(prod); catalogo.push(prod);
      });
      return grupo;
    });
    l.total = l.grupos.reduce(function (s, g) { return s + g.produtos.length; }, 0);
  });
  catalogo.porId = porId;
  // cartão de produto (páginas das linhas e "mais produtos" na página do produto)
  catalogo.cartao = function (p) {
    var arte = p.foto ? '<img src="' + esc(p.foto) + '" alt="" loading="lazy" decoding="async">' : (window.DetotiDesenho ? window.DetotiDesenho(p.emb, p.linha.cor) : "");
    return '<article class="produto" id="p-' + p.id + '" data-produto="' + p.id + '" style="--cor:' + p.linha.cor + '">' +
      '<a class="produto-arte" href="' + p.pagina + '" tabindex="-1" aria-hidden="true">' + arte + "</a>" +
      '<div class="produto-corpo"><h3><a href="' + p.pagina + '">' + esc(p.nome) + "</a></h3>" + (p.desc ? '<p class="produto-desc">' + esc(p.desc) + "</p>" : "") +
      '<p class="produto-opcoes">' + p.variacoes.length + (p.variacoes.length > 1 ? " opções" : " opção") + "</p>" +
      '<a class="produto-mais" href="' + p.pagina + '" aria-label="Saber mais sobre ' + esc(p.nome) + '"><span>Saber mais</span>' + svg("i-seta") + "</a></div></article>";
  };
  // marca nos cartões quantos daquele produto já estão na lista
  catalogo.marcaNaLista = function (raiz) {
    var soma = {};
    L.itens().forEach(function (i) { if (i.id) soma[i.id] = (soma[i.id] || 0) + (i.qtd || 1); });
    raiz.querySelectorAll("[data-produto]").forEach(function (art) {
      var n = soma[art.getAttribute("data-produto")], p = art.querySelector("[data-na-lista]");
      if (p) { p.hidden = !n; if (n) p.innerHTML = svg("i-certo") + "<span>" + n + " na sua lista</span>"; }
      art.classList.toggle("escolhido", !!n);
    });
  };
  catalogo.slug = slug;
  window.DetotiCatalogo = catalogo;

  /* ---------- lista ---------- */
  var CHAVE = "detoti-lista", mem = [];
  function le() {
    try { var v = JSON.parse(localStorage.getItem(CHAVE) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return mem; }
  }
  function grava(l) {
    mem = l;
    try { localStorage.setItem(CHAVE, JSON.stringify(l)); } catch (e) {}
    window.dispatchEvent(new CustomEvent("detoti-lista", { detail: l }));
  }
  function chave(i) { return (i.id || "livre:" + slug(i.nome)) + "|" + (i.tam || ""); }

  L = {
    itens: le,
    total: function () { return le().reduce(function (s, i) { return s + (i.qtd || 1); }, 0); },
    chave: chave,
    // { id?, nome, tam?, qtd?, linha? } — sem id = item escrito pela pessoa
    adiciona: function (item) {
      var l = le(), k = chave(item), achou = l.filter(function (i) { return chave(i) === k; })[0];
      if (achou) achou.qtd = Math.min(999, (achou.qtd || 1) + (item.qtd || 1));
      else l.push({ id: item.id || "", nome: item.nome, tam: item.tam || "", qtd: item.qtd || 1, linha: item.linha || "" });
      grava(l);
      return achou ? "somou" : "novo";
    },
    muda: function (k, qtd) {
      var l = le().map(function (i) { if (chave(i) === k) i.qtd = Math.max(1, Math.min(999, qtd)); return i; });
      grava(l);
    },
    tira: function (k) { grava(le().filter(function (i) { return chave(i) !== k; })); },
    limpa: function () { grava([]); },
    // texto para a mensagem do WhatsApp
    texto: function () {
      return le().map(function (i) { return "- " + (i.qtd || 1) + "x " + i.nome + (i.tam ? " (" + i.tam + ")" : ""); }).join("\n");
    },
    // desenha a lista dentro de um elemento e mantém atualizada
    monta: function (el, opcoes) {
      opcoes = opcoes || {};
      function desenha() {
        var l = le();
        el.classList.toggle("lista-vazia", !l.length);
        if (!l.length) { el.innerHTML = opcoes.vazio || ""; return; }
        el.innerHTML = '<ul class="lista-itens">' + l.map(function (i) {
          var k = esc(chave(i)), cor = "";
          D.LINHAS.forEach(function (x) { if (x.id === i.linha) cor = x.cor; });
          return '<li style="--cor:' + (cor || "var(--corte)") + '" data-k="' + k + '"><span class="li-nome">' + esc(i.nome) +
            (i.tam ? '<small>' + esc(i.tam) + "</small>" : "") + "</span>" +
            '<span class="passo-qtd"><button type="button" data-menos aria-label="Diminuir ' + esc(i.nome) + '">−</button>' +
            '<input type="number" inputmode="numeric" min="1" max="999" value="' + (i.qtd || 1) + '" aria-label="Quantidade de ' + esc(i.nome) + '">' +
            '<button type="button" data-mais aria-label="Aumentar ' + esc(i.nome) + '">+</button></span>' +
            '<button type="button" class="li-tira" data-tira aria-label="Tirar ' + esc(i.nome) + ' da lista">' + svg("i-fechar") + "</button></li>";
        }).join("") + "</ul>";
      }
      el.addEventListener("click", function (e) {
        var li = e.target.closest("[data-k]"); if (!li) return;
        var k = li.getAttribute("data-k"), q = +li.querySelector("input").value || 1;
        if (e.target.closest("[data-tira]")) L.tira(k);
        else if (e.target.closest("[data-mais]")) L.muda(k, q + 1);
        else if (e.target.closest("[data-menos]")) { if (q <= 1) L.tira(k); else L.muda(k, q - 1); }
      });
      el.addEventListener("change", function (e) {
        var li = e.target.closest("[data-k]"); if (li && e.target.matches("input")) L.muda(li.getAttribute("data-k"), +e.target.value || 1);
      });
      window.addEventListener("detoti-lista", desenha);
      window.addEventListener("storage", function (e) { if (e.key === CHAVE) desenha(); });
      desenha();
    }
  };
  window.DetotiLista = L;

  /* ---------- botão "Lista" do topo (só aparece com itens) ---------- */
  function topo() {
    var n = L.total();
    document.querySelectorAll("[data-lista-topo]").forEach(function (a) {
      a.hidden = !n;
      var c = a.querySelector("[data-lista-conta]"); if (c) c.textContent = n;
      a.setAttribute("aria-label", "Minha lista de orçamento: " + n + (n === 1 ? " item" : " itens"));
    });
  }
  window.addEventListener("detoti-lista", function () {
    topo();
    document.querySelectorAll("[data-lista-topo]").forEach(function (a) { a.classList.remove("pulou"); void a.offsetWidth; a.classList.add("pulou"); });
  });
  window.addEventListener("storage", function (e) { if (e.key === CHAVE) topo(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", topo); else topo();
})();
