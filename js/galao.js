/* DeToti — galão 3D desenhado em canvas.
   Um único quadro de desenho: ~100 polígonos simples por quadro, redesenhados
   só quando o galão se mexe. Os rótulos são pintados uma vez numa imagem
   (textura) e "colados" na face em tiras finas para dar a perspectiva. */
(function () {
  "use strict";
  var D = window.DETOTI;
  var cena = document.querySelector("[data-galao]");
  var abasEl = document.querySelector("[data-abas]");
  if (!D || !cena || !abasEl) return;

  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var N = D.LINHAS.length;
  var RAD = Math.PI / 180;
  var P = 1500;                 // distância da câmera (perspectiva)
  var TILT = -17 * RAD;         // câmera um pouco acima
  var LUZ = normal3([Math.sin(-38 * RAD), -.38, Math.cos(-38 * RAD)]); // frente-esquerda, de cima
  var MEIO = normal3([LUZ[0], LUZ[1], LUZ[2] + 1]);                      // para o brilho
  var ESCURO = [10, 40, 52];
  var COR = { corpo: [238, 243, 245], ombro: [242, 246, 248], topo: [235, 241, 243], gargalo: [224, 231, 234], tampa: [0, 148, 187], tampaTopo: [12, 138, 172] };

  var canvas = document.createElement("canvas");
  canvas.className = "galao-canvas";
  canvas.setAttribute("aria-hidden", "true");
  cena.appendChild(canvas);
  var ctx = canvas.getContext("2d");

  var rot = 0, vel = 0, alvo = 0, animando = false, ativo = -1, precisa = true;
  var G = null;          // geometria montada para o tamanho atual
  var texturas = [];     // uma por linha

  function normal3(v) { var m = Math.hypot(v[0], v[1], v[2]); return [v[0] / m, v[1] / m, v[2] / m]; }
  function misturaCor(base, s, b) {
    return "rgb(" + [0, 1, 2].map(function (k) { var v = base[k] + (ESCURO[k] - base[k]) * s; return Math.round(v + (255 - v) * b); }).join(",") + ")";
  }

  /* ---------------- abas ---------------- */
  D.LINHAS.forEach(function (l, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "galao-aba"; b.style.setProperty("--cor", l.cor);
    b.textContent = l.curto; b.setAttribute("aria-pressed", "false");
    b.setAttribute("aria-label", "Mostrar " + l.nome + " no galão");
    b.addEventListener("click", function () { para(); vaiPara(i); });
    abasEl.appendChild(b);
  });
  var abas = Array.prototype.slice.call(abasEl.querySelectorAll(".galao-aba"));

  /* marca escura que desliza até a aba ativa */
  var marca = document.createElement("span");
  marca.className = "galao-abas-marca"; marca.setAttribute("aria-hidden", "true");
  abasEl.insertBefore(marca, abasEl.firstChild);
  function posMarca() {
    var b = abas[ativo < 0 ? 0 : ativo];
    if (!b || !b.offsetWidth) return;
    marca.style.width = b.offsetWidth + "px"; marca.style.height = b.offsetHeight + "px";
    marca.style.transform = "translate(" + b.offsetLeft + "px," + b.offsetTop + "px)";
    if (!marca.classList.contains("pronta")) requestAnimationFrame(function () { marca.classList.add("pronta"); });
  }
  if ("ResizeObserver" in window) new ResizeObserver(posMarca).observe(abasEl);
  else window.addEventListener("resize", posMarca);

  /* ---------------- geometria ---------------- */
  function monta() {
    var w = cena.clientWidth, h = cena.clientHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    var S = w / 1.7, H = S * 1.2, r = S * .12, hv = S * .13, kk = .64;
    var g = { w: w, h: h, dpr: dpr, S: S, H: H, ox: w / 2, oy: h * .3, gx: w / 2, gy: S * .44 + H / 2, faces: [] };

    // contorno do corpo (quadrado de cantos redondos), no sentido horário visto de cima
    var anel = [], meio = S / 2 - r, nc = 7;
    for (var k = 0; k < 4; k++) {
      var th = k * 90 * RAD, s = Math.sin(th), c = Math.cos(th);
      // face reta: do canto anterior ao próximo, ao longo da tangente (cos, -sin)
      var fx = (S / 2) * s, fz = (S / 2) * c;
      anel.push({ x: fx - meio * c, z: fz + meio * s, face: k, ini: true });
      anel.push({ x: fx + meio * c, z: fz - meio * s, face: k, fim: true });
      var cx = meio * (s + c), cz = meio * (c - s);
      for (var j = 1; j < nc; j++) {
        var f = th + (j / nc) * 90 * RAD;
        anel.push({ x: cx + r * Math.sin(f), z: cz + r * Math.cos(f) });
      }
    }
    g.anel = anel; g.kk = kk; g.hv = hv;

    // peças: quads com 4 vértices 3D, cor base, força da sombra, brilho
    var pecas = [];
    var yT = -H / 2, yB = H / 2, yO = -H / 2 - hv;
    for (var i = 0; i < anel.length; i++) {
      var a = anel[i], b = anel[(i + 1) % anel.length];
      var faceIdx = (a.ini && b.fim) ? a.face : -1;
      pecas.push({ v: [[a.x, yT, a.z], [b.x, yT, b.z], [b.x, yB, b.z], [a.x, yB, a.z]], base: COR.corpo, forca: .42, brilho: faceIdx < 0 ? .45 : .12, face: faceIdx });
      // ombro
      pecas.push({ v: [[a.x * kk, yO, a.z * kk], [b.x * kk, yO, b.z * kk], [b.x, yT, b.z], [a.x, yT, a.z]], base: COR.ombro, forca: .26, brilho: .25 });
    }
    // tampo (polígono do anel menor)
    g.topo = anel.map(function (p) { return [p.x * kk, yO, p.z * kk]; });
    // gargalo e tampa
    function cilindro(R, y1, y2, n, base, brilho) {
      for (var i = 0; i < n; i++) {
        var a1 = i / n * 2 * Math.PI, a2 = (i + 1) / n * 2 * Math.PI;
        pecas.push({ v: [[R * Math.sin(a1), y1, R * Math.cos(a1)], [R * Math.sin(a2), y1, R * Math.cos(a2)], [R * Math.sin(a2), y2, R * Math.cos(a2)], [R * Math.sin(a1), y2, R * Math.cos(a1)]], base: base, forca: .45, brilho: brilho, grupo: base === COR.tampa ? 2 : 1 });
      }
    }
    var Rg = S * .15, hg = S * .07, Rt = S * .185, ht = S * .13;
    g.aro = { R: Rg * 1.35, y: yO };
    cilindro(Rg, yO - hg, yO, 20, COR.gargalo, .5);
    cilindro(Rt, yO - hg - ht, yO - hg, 28, COR.tampa, .55);
    g.tampaTopo = { R: Rt, y: yO - hg - ht };
    g.pecas = pecas;
    // rótulo: faixa mais baixa da face (resumido: nome, frase curta e rodapé; os detalhes ficam abaixo do galão)
    var larg = S - 2 * r;
    g.rot = { x0: -larg / 2 + larg * .055, x1: larg / 2 - larg * .055, y0: yT + H * .15, y1: yB - H * .08 };
    G = g;
    criaTexturas();
    precisa = true; desenha();
  }

  /* ---------------- texturas dos rótulos ---------------- */
  var logo = new Image(); logo.src = "img/logo-compacto.svg";
  logo.onload = function () { if (G) { criaTexturas(); precisa = true; desenha(); } };
  function caminhoIcone(id) {
    var s = document.getElementById(id); if (!s) return [];
    return Array.prototype.map.call(s.querySelectorAll("path,circle,rect"), function (el) {
      if (el.tagName === "path") return { p: new Path2D(el.getAttribute("d")), fill: el.getAttribute("fill") === "currentColor" };
      if (el.tagName === "circle") { var p = new Path2D(); p.arc(+el.getAttribute("cx"), +el.getAttribute("cy"), +el.getAttribute("r"), 0, 7); return { p: p }; }
      var q = new Path2D(); q.rect(+el.getAttribute("x"), +el.getAttribute("y"), +el.getAttribute("width"), +el.getAttribute("height")); return { p: q };
    });
  }
  var PICTOS = { limpeza: ["i-luva", "i-vento", "i-gota"], piscina: ["i-gota", "i-luva", "i-vento"], descartaveis: ["i-gota", "i-luva"], equipamentos: ["i-luva", "i-vento"] };
  function quebra(c, texto, largura) {
    var palavras = texto.split(" "), linhas = [], atual = "";
    palavras.forEach(function (p) { var t = atual ? atual + " " + p : p; if (c.measureText(t).width > largura && atual) { linhas.push(atual); atual = p; } else atual = t; });
    if (atual) linhas.push(atual); return linhas;
  }
  function criaTexturas() {
    var g = G, escala = g.dpr * 1.35;
    var LW = Math.round((g.rot.x1 - g.rot.x0) * escala), LH = Math.round((g.rot.y1 - g.rot.y0) * escala);
    var u = LW / 100;
    texturas = D.LINHAS.map(function (l, idx) {
      var t = document.createElement("canvas"); t.width = LW; t.height = LH;
      var c = t.getContext("2d");
      c.fillStyle = "#fff"; c.fillRect(0, 0, LW, LH);
      c.textBaseline = "alphabetic";
      // topo: logo + "distribuidora de produtos"
      if (logo.complete && logo.naturalWidth) c.drawImage(logo, 7 * u, 6 * u, 16 * u * 474 / 286, 16 * u);
      c.fillStyle = "#475A64"; c.font = "700 " + 4.3 * u + "px 'Sofia Sans', sans-serif"; c.textAlign = "right";
      if ("letterSpacing" in c) c.letterSpacing = (4.3 * u * .08) + "px";
      c.fillText("DISTRIBUIDORA", 93 * u, 13 * u); c.fillText("DE PRODUTOS", 93 * u, 18 * u);
      if ("letterSpacing" in c) c.letterSpacing = "0px";
      c.textAlign = "left";
      // faixa colorida com o nome
      var y = 26.5 * u;
      // nome da linha numa linha só: diminui a letra até caber na largura do rótulo
      var tamNome = 11.2 * u, nomeTxt = l.nome.toUpperCase();
      c.font = "900 " + tamNome + "px 'Fredoka', Arial, sans-serif";
      var largNome = c.measureText(nomeTxt).width;
      if (largNome > 86 * u) { tamNome *= 86 * u / largNome; c.font = "900 " + tamNome + "px 'Fredoka', Arial, sans-serif"; }
      var nomes = [nomeTxt], lh = tamNome * .98;
      var hFaixa = nomes.length * lh + 5.8 * u;
      c.fillStyle = l.cor; c.fillRect(0, y, LW, hFaixa);
      c.fillStyle = "#1C2B33";
      nomes.forEach(function (n, i) { c.fillText(n, 7 * u, y + 3.2 * u + lh * (i + 1) - lh * .12); });
      y += hFaixa + 4.5 * u;
      // resumo: uma frase curta (a lista completa fica na seção logo abaixo)
      c.font = "500 " + 6.6 * u + "px 'Sofia Sans', sans-serif"; c.fillStyle = "#33454F";
      quebra(c, l.resumo || l.chamada, 84 * u).slice(0, 3).forEach(function (linha) { y += 6.6 * u * 1.28; c.fillText(linha, 7 * u, y - 1.2 * u); });
      // rodapé: "linha 1 de 4", pictogramas e código de barras
      var yp = LH - 16 * u;
      // destaques: etiquetas com contorno, centradas no espaço entre a frase e o rodapé
      var dst = l.destaques || [], hE = 7.8 * u, fE = 4.3 * u, topoL = yp - 9.5 * u;
      if (dst.length) {
        c.font = "700 " + fE + "px 'Sofia Sans', sans-serif";
        var linhasE = [[]], larguraL = 0;
        dst.forEach(function (d) {
          var w = c.measureText(d).width + 7.6 * u;
          if (larguraL + w > 86 * u && linhasE[linhasE.length - 1].length) { linhasE.push([]); larguraL = 0; }
          linhasE[linhasE.length - 1].push([d, w]); larguraL += w + 2.2 * u;
        });
        var altE = linhasE.length * hE + (linhasE.length - 1) * 2.2 * u, livre = topoL - y;
        if (altE <= livre) {
          var ye = y + (livre - altE) / 2;
          c.lineWidth = .45 * u;
          linhasE.forEach(function (lin) {
            var xe = 7 * u;
            lin.forEach(function (it) {
              c.fillStyle = "#F3F6F7"; c.strokeStyle = "#B9C4CA";
              c.beginPath(); if (c.roundRect) c.roundRect(xe, ye, it[1], hE, hE / 2); else c.rect(xe, ye, it[1], hE);
              c.fill(); c.stroke();
              c.fillStyle = l.cor; c.beginPath(); c.arc(xe + 3.1 * u, ye + hE / 2, 1.1 * u, 0, 7); c.fill();
              c.fillStyle = "#1C2B33"; c.fillText(it[0], xe + 5.2 * u, ye + hE / 2 + fE * .36);
              xe += it[1] + 2.2 * u;
            });
            ye += hE + 2.2 * u;
          });
        }
      }
      c.font = "700 " + 4.3 * u + "px 'Sofia Sans', sans-serif"; c.fillStyle = "#475A64";
      if ("letterSpacing" in c) c.letterSpacing = (4.3 * u * .1) + "px";
      c.fillText("LINHA " + String(idx + 1).padStart(2, "0") + " / " + String(N).padStart(2, "0"), 7 * u, yp - 4 * u);
      if ("letterSpacing" in c) c.letterSpacing = "0px";
      c.fillStyle = l.cor; c.fillRect(7 * u, yp - 2.2 * u, 10 * u, .9 * u);
      c.fillStyle = "#1C2B33"; c.strokeStyle = "#1C2B33";
      c.fillRect(7 * u, yp, 86 * u, .5 * u);
      (PICTOS[l.id] || []).forEach(function (id, i) {
        var x = 7 * u + i * 9.5 * u, yy = yp + 4 * u, lado = 7.5 * u;
        c.lineWidth = .45 * u; c.strokeRect(x, yy, lado, lado);
        c.save(); c.translate(x + .9 * u, yy + .9 * u); var k = (lado - 1.8 * u) / 24; c.scale(k, k);
        c.lineWidth = 1.6; c.lineCap = "round"; c.lineJoin = "round";
        caminhoIcone(id).forEach(function (pp) { if (pp.fill) c.fill(pp.p); else c.stroke(pp.p); });
        c.restore();
      });
      var semente = (D.CNPJ + idx).replace(/\D/g, ""), larg = [1, 2, 1, 3, 1, 1, 2, 4, 1, 2], x = 0, barras = [];
      for (var i = 0; i < 46; i++) { var d = +semente[i % semente.length], w = larg[(d + i) % larg.length]; barras.push([x, w]); x += w + larg[(d * 3 + i) % larg.length]; }
      var kx = 30 * u / x;
      barras.forEach(function (bb) { c.fillRect(63 * u + bb[0] * kx, yp + 4.5 * u, bb[1] * kx, 7 * u); });
      return t;
    });
  }

  /* ---------------- projeção ---------------- */
  var cR = 1, sR = 0, cT = Math.cos(TILT), sT = Math.sin(TILT);
  function vista(p) { // gira o objeto e inclina a câmera
    var x = p[0] * cR + p[2] * sR, z = -p[0] * sR + p[2] * cR, y = p[1];
    return [x, y * cT - z * sT, y * sT + z * cT];
  }
  function tela(v) {
    var X = G.gx + v[0], Y = G.gy + v[1], k = P / (P - v[2]);
    return [G.ox + (X - G.ox) * k, G.oy + (Y - G.oy) * k];
  }
  function normalDe(a, b, c) { // (b-a) x (c-a)
    var u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    return normal3([u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]);
  }
  function luzDe(n, forca, brilho) {
    var lam = Math.max(0, n[0] * LUZ[0] + n[1] * LUZ[1] + n[2] * LUZ[2]);
    var e = Math.max(0, n[0] * MEIO[0] + n[1] * MEIO[1] + n[2] * MEIO[2]);
    return { s: forca * (1 - lam), b: Math.pow(e, 30) * brilho };
  }
  function poligono(pts) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); }

  /* ---------------- desenho ---------------- */
  function desenha() {
    if (!G || !precisa) return;
    precisa = false;
    var g = G;
    cR = Math.cos(-rot * RAD); sR = Math.sin(-rot * RAD);
    ctx.setTransform(g.dpr, 0, 0, g.dpr, 0, 0);
    ctx.clearRect(0, 0, g.w, g.h);
    ctx.lineJoin = "round";

    // corpo e ombro: só o que está de frente, do fundo para a frente
    var vis = [];
    for (var i = 0; i < g.pecas.length; i++) {
      var pc = g.pecas[i];
      var vv = pc.v.map(vista);
      var n = normalDe(vv[0], vv[1], vv[3]);
      var cx = (vv[0][0] + vv[2][0]) / 2, cy = (vv[0][1] + vv[2][1]) / 2, cz = (vv[0][2] + vv[2][2]) / 2;
      var cam = [g.ox - g.gx - cx, g.oy - g.gy - cy, P - cz];
      if (n[0] * cam[0] + n[1] * cam[1] + n[2] * cam[2] <= 0) continue;
      vis.push({ pc: pc, vv: vv, n: n, z: cz + (pc.grupo || 0) * 1e4 });
    }
    // tampo antes de gargalo/tampa
    vis.sort(function (a, b) { return a.z - b.z; });
    var corpoVis = vis.filter(function (o) { return !o.pc.grupo; });
    var resto = vis.filter(function (o) { return o.pc.grupo; });
    corpoVis.forEach(pintaPeca);
    // tampo
    var topoV = g.topo.map(vista), lt = luzDe(vista([0, -1, 0]), .2, .1);
    ctx.fillStyle = ctx.strokeStyle = misturaCor(COR.topo, Math.max(0, lt.s), lt.b);
    poligono(topoV.map(tela)); ctx.fill(); ctx.lineWidth = 1; ctx.stroke();
    // aro sob o gargalo
    elipse(g.aro.R, g.aro.y, "rgb(220,229,232)");
    resto.forEach(pintaPeca);
    elipse(g.tampaTopo.R, g.tampaTopo.y, misturaCor(COR.tampaTopo, .05, .08));

    var idx = ((Math.round(rot / 90) % N) + N) % N;
    if (idx !== ativo) { ativo = idx; abas.forEach(function (b, i) { b.setAttribute("aria-pressed", i === idx ? "true" : "false"); }); posMarca(); }
  }
  function elipse(R, y, cor) {
    var pts = []; for (var i = 0; i < 32; i++) { var a = i / 32 * 2 * Math.PI; pts.push(tela(vista([R * Math.sin(a), y, R * Math.cos(a)]))); }
    ctx.fillStyle = cor; poligono(pts); ctx.fill();
  }
  function pintaPeca(o) {
    var L = luzDe(o.n, o.pc.forca, o.pc.brilho), cor = misturaCor(o.pc.base, L.s, L.b);
    var pts = o.vv.map(tela);
    ctx.fillStyle = cor; ctx.strokeStyle = cor; ctx.lineWidth = 1;
    poligono(pts); ctx.fill(); ctx.stroke(); // o contorno da mesma cor esconde frestas
    if (o.pc.face >= 0) pintaRotulo(o.pc.face, L.s * .55);
  }
  function pintaRotulo(face, sombra) {
    var t = texturas[face % N]; if (!t) return;
    var g = G, R = g.rot, th = face * 90 * RAD, s = Math.sin(th), c = Math.cos(th), d = g.S / 2;
    var tiras = 14, tw = t.width / tiras;
    function ponto(xl, y) { return tela(vista([d * s + xl * c, y, d * c - xl * s])); }
    for (var i = 0; i < tiras; i++) {
      var xa = R.x0 + (R.x1 - R.x0) * i / tiras, xb = R.x0 + (R.x1 - R.x0) * (i + 1) / tiras;
      var a = ponto(xa, R.y0), b = ponto(xb, R.y0), e = ponto(xa, R.y1);
      ctx.save();
      // pequena sobreposição entre tiras para não aparecer emenda
      ctx.setTransform(g.dpr * (b[0] - a[0]) / tw, g.dpr * (b[1] - a[1]) / tw, g.dpr * (e[0] - a[0]) / t.height, g.dpr * (e[1] - a[1]) / t.height, g.dpr * a[0], g.dpr * a[1]);
      ctx.drawImage(t, i * tw, 0, tw + .6, t.height, 0, 0, tw + .6, t.height);
      ctx.restore();
    }
    if (sombra > .005) {
      var cantos = [ponto(R.x0, R.y0), ponto(R.x1, R.y0), ponto(R.x1, R.y1), ponto(R.x0, R.y1)];
      ctx.fillStyle = "rgba(10,40,52," + sombra.toFixed(3) + ")"; poligono(cantos); ctx.fill();
    }
  }

  /* ---------------- movimento ---------------- */
  var ultimo = 0;
  function quadro(t) {
    var dt = Math.min(.05, (t - (ultimo || t)) / 1000); ultimo = t;
    var k = 90, cc = 2 * Math.sqrt(k) * .92;
    vel += ((alvo - rot) * k - vel * cc) * dt;
    rot += vel * dt;
    if (Math.abs(alvo - rot) < .02 && Math.abs(vel) < .02) { rot = alvo; vel = 0; animando = false; ultimo = 0; }
    precisa = true; desenha();
    if (animando) requestAnimationFrame(quadro);
  }
  function anima() { if (reduz) { rot = alvo; vel = 0; precisa = true; desenha(); return; } if (!animando) { animando = true; requestAnimationFrame(quadro); } }
  function vaiPara(i) {
    var atual = Math.round(alvo / 90), base = ((atual % N) + N) % N, dif = i - base;
    if (dif > N / 2) dif -= N; if (dif < -N / 2) dif += N;
    alvo = (atual + dif) * 90; anima();
  }
  function gira(d) { alvo = (Math.round(alvo / 90) + d) * 90; anima(); }
  Array.prototype.forEach.call(document.querySelectorAll("[data-girar]"), function (b) { b.addEventListener("click", function () { para(); gira(+b.dataset.girar); }); });
  abasEl.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault(); para(); gira(e.key === "ArrowRight" ? 1 : -1);
      abas[(((Math.round(alvo / 90)) % N) + N) % N].focus();
    }
  });

  // arrastar (o desenho acontece no próximo quadro, não a cada evento)
  var arr = null, pedido = false;
  function pedeQuadro() { if (!pedido) { pedido = true; requestAnimationFrame(function () { pedido = false; precisa = true; desenha(); }); } }
  cena.addEventListener("pointerdown", function (e) {
    if (e.button !== 0) return;
    arr = { x: e.clientX, y: e.clientY, rot: rot, mexeu: false, ultX: e.clientX, ultT: performance.now(), v: 0 };
    para();
  });
  window.addEventListener("pointermove", function (e) {
    if (!arr) return;
    var dx = e.clientX - arr.x;
    if (!arr.mexeu) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(e.clientY - arr.y) > Math.abs(dx)) { arr = null; return; } // rolagem vertical no celular
      arr.mexeu = true; cena.classList.add("arrastando"); animando = false;
      try { cena.setPointerCapture(e.pointerId); } catch (err) {}
    }
    var now = performance.now();
    arr.v = (e.clientX - arr.ultX) / Math.max(1, now - arr.ultT); arr.ultX = e.clientX; arr.ultT = now;
    rot = arr.rot - dx * (90 / ((G ? G.S : 300) * 1.1)); alvo = rot; vel = 0; pedeQuadro();
  }, { passive: true });
  function solta() {
    if (!arr) return;
    var a = arr; arr = null; cena.classList.remove("arrastando");
    if (!a.mexeu) { // toque simples: leva ao rótulo da linha
      var l = D.LINHAS[ativo], alvoEl = l && document.getElementById("linha-" + l.id);
      if (alvoEl) {
        alvoEl.scrollIntoView({ behavior: reduz ? "auto" : "smooth", block: "center" });
        alvoEl.classList.remove("destaque"); void alvoEl.offsetWidth; alvoEl.classList.add("destaque");
      }
      return;
    }
    alvo = Math.round((rot - a.v * 160) / 90) * 90;
    if (alvo > rot + 90) alvo -= 90; if (alvo < rot - 90) alvo += 90;
    alvo = Math.round(alvo / 90) * 90;
    vel = -a.v * 600; anima();
  }
  window.addEventListener("pointerup", solta);
  window.addEventListener("pointercancel", solta);

  // giro automático até a primeira interação (pausa fora da tela)
  var auto = null, visivel = true, mexido = false;
  function para() { mexido = true; clearInterval(auto); auto = null; }
  function liga() { if (reduz || mexido || auto) return; auto = setInterval(function () { if (visivel && !document.hidden) gira(1); }, 4200); }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visivel = es[0].isIntersecting; }).observe(cena);

  var larguraAntes = 0, tmr;
  function remonta() { var w = cena.clientWidth; if (!w || Math.abs(w - larguraAntes) < 1) return; larguraAntes = w; monta(); }
  window.addEventListener("resize", function () { clearTimeout(tmr); tmr = setTimeout(remonta, 150); });
  function inicia() { remonta(); liga(); }
  var fontes = document.fonts ? Promise.all([
    document.fonts.load("900 20px 'Fredoka'"),
    document.fonts.load("400 20px 'Sofia Sans'"), document.fonts.load("700 20px 'Sofia Sans'")
  ]) : Promise.resolve();
  fontes.then(inicia, inicia);
})();
