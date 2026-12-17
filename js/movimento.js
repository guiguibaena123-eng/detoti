/* DeToti — movimento.js
   Vida ao rolar a página, sem pesar:
   - rolagem macia no computador (roda do mouse e touchpad);
   - cada parte entra com um movimento próprio do "rótulo" (faixa que cola,
     título que sobe da máscara, ícone que se desenha, código de barras escaneado);
   - galão com leve profundidade e linha de leitura no topo.
   Tudo usa só transform, opacity e clip-path, num único laço de quadros.
   Quem pede menos movimento no sistema vê tudo parado e no lugar. */
(function () {
  "use strict";
  var raiz = document.documentElement;
  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduz || !("IntersectionObserver" in window)) { raiz.classList.add("sem-anima"); return; }

  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  /* ---------------- quem entra e como ---------------- */
  function marca(sel, tipo, passo) {
    $$(sel).forEach(function (el, i) {
      el.setAttribute("data-anima", tipo);
      if (passo != null) el.style.setProperty("--i", typeof passo === "function" ? passo(el, i) : i * passo);
    });
  }
  function noPai(el) { return Array.prototype.indexOf.call(el.parentNode.children, el); }

  // abertura (entra ao carregar)
  marca(".abertura h1", "titulo");
  marca(".abertura-sub", "subir", function (el, i) { return 2 + i; });
  marca(".galao-palco", "galao");

  // cabeças de seção
  marca(".secao-cabeca h2, .como-cabeca h2, .sobre-texto h2, .contato-sac h2", "titulo");
  marca(".secao-cabeca p, .como-cabeca p", "subir", function () { return 2; });

  // rótulos: o rótulo sobe, a faixa cola, os itens entram um a um
  marca(".folha-rotulos .rotulo", "subir", function (el, i) { return i % 2 * 1.5; });
  marca(".rotulo-faixa", "faixa", function (el) { return noPai(el.parentNode) % 2 * 1.5 + 1; });
  marca(".rotulo-indicacao, .rotulo-contem > b", "subir", function (el) { return noPai(el.closest(".rotulo")) % 2 * 1.5 + 3; });
  marca(".rotulo-contem li", "item", function (el) { return noPai(el.closest(".rotulo")) % 2 * 1.5 + 4 + noPai(el) * .6; });
  marca(".rotulo-pe", "subir", function (el) { return noPai(el.closest(".rotulo")) % 2 * 1.5 + 5; });

  // modo de usar
  marca(".como-rotulo", "subir");
  marca(".passos li", "passo", function (el, i) { return 2 + i * 2; });

  // indicado para
  marca(".indicado-faixa", "subir");
  marca(".indicado h2", "faixa", function () { return 1; });
  marca(".indicado-lista li", "pop", function (el, i) { return 2 + i; });

  // sobre e lote
  marca(".sobre-texto p", "subir", function (el, i) { return 2 + i; });
  marca(".lote", "subir", function () { return 2; });
  marca(".lote dl > div", "item", function (el, i) { return 4 + i; });
  marca(".lote-barras", "varrer", function () { return 6; });

  // atendimento e pedido
  marca(".sac-lista li:not([hidden])", "deslizar", function (el, i) { return 2 + i; });
  marca(".mapa-cartao", "subir", function () { return 4; });
  marca(".pedido", "subir", function () { return 1; });
  marca(".pedido h3", "faixa", function () { return 3; });

  // rodapé
  marca(".rodape-dentro > *", "subir", function (el, i) { return i; });

  /* ---------------- revelar ao entrar na tela ---------------- */
  var alvos = $$("[data-anima]");
  var altura = window.innerHeight;
  // o que já ficou para trás (ao recarregar no meio da página) aparece sem animar
  alvos.forEach(function (el) {
    if (el.getBoundingClientRect().bottom < 0) { el.classList.add("visto"); }
  });
  raiz.classList.add("anima");
  /* As entradas usam Web Animations (el.animate) só com transform e opacidade:
     a placa de vídeo roda sozinha, sem recalcular estilos a cada quadro
     (com transições de CSS o navegador refazia o estilo de ~100 peças por quadro). */
  var CURVA = "cubic-bezier(.16, 1, .3, 1)";
  var TIPOS = {
    subir:    { q: [{ opacity: 0, transform: "translateY(32px)" }, { opacity: 1, transform: "none" }], d: 1000 },
    titulo:   { q: [{ opacity: 0, transform: "translateY(.55em)" }, { opacity: 1, transform: "none" }], d: 1250 },
    item:     { q: [{ opacity: 0, transform: "translateX(-12px)" }, { opacity: 1, transform: "none" }], d: 850 },
    deslizar: { q: [{ opacity: 0, transform: "translateX(-24px)" }, { opacity: 1, transform: "none" }], d: 950 },
    pop:      { q: [{ opacity: 0, transform: "translateY(14px) scale(.9)" }, { opacity: 1, transform: "none" }], d: 900 },
    passo:    { q: [{ opacity: 0, transform: "translateY(22px)" }, { opacity: 1, transform: "none" }], d: 1000 },
    galao:    { q: [{ opacity: 0, transform: "translateY(48px) scale(.96)" }, { opacity: 1, transform: "none" }], d: 1500, extra: 150 },
    // película da cor do papel que se recolhe por cima da faixa
    faixa:    { q: [{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], d: 1150, pseudo: "::after" },
    // código de barras escaneado (peça pequena)
    varrer:   { q: [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], d: 1500 }
  };
  var temAnimate = typeof Element.prototype.animate === "function";
  function revela(el) {
    var tipo = TIPOS[el.getAttribute("data-anima")];
    var atraso = (parseFloat(el.style.getPropertyValue("--i")) || 0) * 70 + (tipo && tipo.extra || 0);
    el.classList.add("visto");
    if (!tipo || !temAnimate) return;
    var op = { duration: tipo.d, delay: atraso, easing: CURVA, fill: "backwards" };
    if (tipo.pseudo) op.pseudoElement = tipo.pseudo;
    try { el.animate(tipo.q, op); } catch (err) { /* navegador sem suporte: aparece direto */ }
    // ícones dos passos se desenham
    if (el.getAttribute("data-anima") === "passo") {
      var ic = el.querySelector("svg");
      if (ic) ic.animate([{ strokeDashoffset: 240 }, { strokeDashoffset: 0 }], { duration: 1900, delay: atraso + 250, easing: CURVA, fill: "backwards" });
    }
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      revela(e.target);
    });
  }, { rootMargin: "0px 0px -9% 0px", threshold: 0 });
  alvos.forEach(function (el) { if (!el.classList.contains("visto")) io.observe(el); });

  /* ---------------- rolagem macia (só com mouse ou touchpad) ---------------- */
  var finoEMouse = window.matchMedia("(pointer: fine)").matches;
  // rolagem macia só em computador com folga: com poucos núcleos fica a rolagem normal,
  // e se os quadros ficarem lentos ela se desliga sozinha (nunca fica pior que o normal)
  var macio = finoEMouse && !(navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  var mediaQuadro = 1 / 60, quadrosLentos = 0, tmrParou = 0;
  var alvoY = window.scrollY, atualY = window.scrollY, rolando = false, ultimoSet = -1, tAnt = 0;
  var TAU = 0.13; // segundos: quanto maior, mais "macio"
  // altura rolável guardada (ler scrollHeight a cada quadro custa caro)
  var maxCache = 0;
  function medeMax() { maxCache = Math.max(0, document.documentElement.scrollHeight - window.innerHeight); }
  function maxY() { return maxCache; }
  medeMax();
  if ("ResizeObserver" in window) new ResizeObserver(function () { medeMax(); }).observe(document.body);
  // a página só tem um tipo de área com rolagem própria (a caixa "Sua lista");
  // checar por seletor evita recalcular estilos a cada giro da roda
  function rolavel(el) {
    var t = el && el.closest ? el.closest("textarea, select, [data-rola]") : null;
    return !!(t && t.scrollHeight > t.clientHeight);
  }
  if (finoEMouse) {
    window.addEventListener("wheel", function (e) {
      if (!macio || e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY) || rolavel(e.target)) return;
      e.preventDefault();
      var d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
      if (!rolando) { alvoY = atualY; }
      alvoY = Math.min(maxY(), Math.max(0, alvoY + d));
      if (!rolando) { rolando = true; tAnt = performance.now(); raiz.classList.add("rolando"); pede(); }
    }, { passive: false });
  }

  /* ---------------- profundidade do galão e linha de leitura ---------------- */
  // usa a propriedade "translate" (separada de "transform"), para somar com a entrada do galão
  var palco = document.querySelector(".galao-palco");
  var textoAbertura = document.querySelector(".abertura-texto");
  var lado = window.matchMedia("(min-width: 901px)");
  var progresso = document.createElement("div");
  progresso.className = "progresso"; progresso.setAttribute("aria-hidden", "true");
  var topo = document.querySelector(".topo");
  if (topo) topo.appendChild(progresso);

  var pedido = false, ultimoP = "";
  function pede() { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } }
  // tudo o que lê ou mexe na rolagem acontece aqui, uma vez por quadro
  // (ler a posição dentro do evento "scroll" obrigava o navegador a recalcular estilos)
  function quadro(t) {
    pedido = false;
    var y = window.scrollY;
    // rolagem que não veio daqui (teclado, barra, link do menu): para e acompanha
    if (rolando && ultimoSet >= 0 && Math.abs(y - ultimoSet) > 3) rolando = false;
    if (rolando) {
      var dtReal = (t - tAnt) / 1000, dt = Math.min(.05, dtReal); tAnt = t;
      // proteção: se os quadros ficam lentos por muito tempo, volta para a rolagem normal
      if (dtReal > 0 && dtReal < .5) {
        mediaQuadro += (dtReal - mediaQuadro) * .1;
        quadrosLentos = mediaQuadro > .03 ? quadrosLentos + 1 : 0;
        if (quadrosLentos > 20) macio = false;
      }
      atualY += (alvoY - atualY) * (1 - Math.exp(-dt / TAU));
      if (Math.abs(alvoY - atualY) < .4 || !macio) { atualY = alvoY; rolando = false; }
      ultimoSet = Math.round(atualY);
      window.scrollTo({ top: atualY, left: 0, behavior: "instant" });
      y = atualY;
    } else { alvoY = atualY = y; ultimoSet = -1; }
    if (!rolando && raiz.classList.contains("rolando")) {
      clearTimeout(tmrParou);
      tmrParou = setTimeout(function () { if (!rolando) raiz.classList.remove("rolando"); }, 120);
    }
    var m = maxY();
    var px = (m ? y / m : 0).toFixed(4);
    if (px !== ultimoP) { progresso.style.transform = "scaleX(" + px + ")"; ultimoP = px; }
    // só quando o galão fica AO LADO do texto (computador): empilhado (celular/tablet),
    // descer o galão jogava as abas por cima do texto logo abaixo
    if (lado.matches) {
      if (y < altura * 1.2) {
        if (palco) palco.style.translate = "0 " + (y * .1).toFixed(1) + "px";
        if (textoAbertura) textoAbertura.style.translate = "0 " + (y * .04).toFixed(1) + "px";
      }
    } else if (palco && palco.style.translate) {
      palco.style.translate = "";
      if (textoAbertura) textoAbertura.style.translate = "";
    }
    if (rolando) pede();
  }
  window.addEventListener("scroll", pede, { passive: true });
  window.addEventListener("resize", function () { altura = window.innerHeight; medeMax(); pede(); });
  pede();
})();
