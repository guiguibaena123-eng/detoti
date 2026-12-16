/* DeToti — desenhos das embalagens e equipamentos (até ter fotos reais)
   window.DetotiDesenho(tipo, cor) devolve um <svg> de 120×120 em traço grafite,
   com o plástico branco, a tampa azul do logo e o rótulo na cor da linha. */
(function () {
  "use strict";
  var T = "#1C2B33", W = "#FFFFFF", B = "#0094BB", G = "#E4ECEE", M = "#C9D3D8";

  function sombra(l, r) { return '<ellipse cx="' + (l + r) / 2 + '" cy="108" rx="' + (r - l) / 2 + '" ry="4" fill="' + T + '" opacity=".08" stroke="none"/>'; }
  function faixa(x, y, w, h, cor) { // rótulo com 2 linhas de "texto"
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + cor + '"/>' +
      '<path d="M' + (x + 6) + " " + (y + h * .42) + "h" + (w * .55) + "M" + (x + 6) + " " + (y + h * .7) + "h" + (w * .35) + '" stroke-width="2" opacity=".55"/>';
  }

  var D = {
    frasco: function (c) {
      return sombra(38, 82) +
        '<path d="M52 20h16v10l8 8v62a6 6 0 0 1-6 6H50a6 6 0 0 1-6-6V38l8-8z" fill="' + W + '"/>' +
        '<rect x="50" y="10" width="20" height="11" rx="2" fill="' + B + '"/>' + faixa(44, 56, 32, 28, c) +
        '<path d="M44 38h32" opacity=".25"/>';
    },
    borrifador: function (c) {
      return sombra(40, 84) +
        '<path d="M53 40h14v6l7 8v46a6 6 0 0 1-6 6H52a6 6 0 0 1-6-6V54l7-8z" fill="' + W + '"/>' +
        '<path d="M50 40V30c0-6 4-10 12-10h14l4 6h-8l-2 4v10z" fill="' + B + '"/>' +
        '<path d="M66 30l-6 14" stroke-width="2.4"/><path d="M80 26h6"/>' + faixa(46, 64, 28, 26, c);
    },
    galao: function (c) {
      return sombra(26, 96) +
        '<path d="M34 32h22l6-6h20a8 8 0 0 1 8 8v66a6 6 0 0 1-6 6H34a6 6 0 0 1-6-6V38a6 6 0 0 1 6-6z" fill="' + W + '"/>' +
        '<path d="M66 26v-6h14a6 6 0 0 1 6 6v8" fill="none"/><path d="M70 30v-4h10v8" fill="none" opacity=".4"/>' +
        '<rect x="36" y="20" width="14" height="12" rx="2" fill="' + B + '"/>' + faixa(28, 52, 62, 34, c);
    },
    balde: function (c) {
      return sombra(30, 90) +
        '<path d="M34 34c0-12 52-12 52 0" fill="none"/>' +
        '<path d="M30 40h60l-6 62a4 4 0 0 1-4 4H40a4 4 0 0 1-4-4z" fill="' + W + '"/>' +
        '<rect x="26" y="32" width="68" height="10" rx="3" fill="' + B + '"/>' + faixa(33, 56, 54, 30, c);
    },
    pote: function (c) {
      return sombra(32, 88) +
        '<rect x="34" y="50" width="52" height="54" rx="6" fill="' + W + '"/>' +
        '<rect x="30" y="38" width="60" height="14" rx="3" fill="' + B + '"/>' + faixa(34, 62, 52, 28, c);
    },
    saco: function (c) {
      return sombra(28, 92) +
        '<path d="M34 28c8 4 44 4 52 0l4 72c-14 6-46 6-60 0z" fill="' + W + '"/>' +
        '<path d="M34 28l-2-8c10 3 46 3 56 0l-2 8" fill="' + W + '"/>' + faixa(33, 50, 54, 32, c) +
        '<path d="M44 92c6 1 26 1 32 0" opacity=".3"/>';
    },
    fardo: function (c) {
      return sombra(20, 100) +
        '<rect x="22" y="34" width="76" height="70" rx="10" fill="' + W + '"/>' +
        '<circle cx="42" cy="54" r="11" fill="' + G + '"/><circle cx="42" cy="54" r="3.5" fill="' + W + '"/>' +
        '<circle cx="78" cy="54" r="11" fill="' + G + '"/><circle cx="78" cy="54" r="3.5" fill="' + W + '"/>' +
        '<circle cx="60" cy="54" r="11" fill="' + G + '"/><circle cx="60" cy="54" r="3.5" fill="' + W + '"/>' +
        faixa(22, 74, 76, 20, c) + '<path d="M50 34c0-8 20-8 20 0" fill="none"/>';
    },
    caixa: function (c) {
      return sombra(20, 100) +
        '<path d="M24 46l30-12 42 10-30 14z" fill="' + G + '"/>' +
        '<path d="M24 46l42 12v46L24 92z" fill="' + W + '"/>' +
        '<path d="M66 58l30-14v46l-30 14z" fill="' + M + '"/>' +
        '<path d="M28 64l34 10v16l-34-10z" fill="' + c + '"/><path d="M48 52l16-6" opacity=".5"/>';
    },
    pacote: function (c) { // pilha de copos no saquinho
      return sombra(38, 82) +
        '<path d="M42 22h36l-4 82H46z" fill="' + W + '"/>' +
        '<path d="M42 22h36M43 34h34M44 46h32" opacity=".45"/>' + faixa(45, 62, 30, 24, c) +
        '<path d="M40 18h40v6H40z" fill="' + G + '"/>';
    },
    prato: function (c) {
      return sombra(18, 102) +
        '<ellipse cx="60" cy="88" rx="42" ry="12" fill="' + W + '"/><ellipse cx="60" cy="80" rx="42" ry="12" fill="' + W + '"/>' +
        '<ellipse cx="60" cy="72" rx="42" ry="12" fill="' + W + '"/><ellipse cx="60" cy="72" rx="26" ry="6.5" fill="' + G + '"/>' +
        '<rect x="50" y="94" width="20" height="8" fill="' + c + '"/>';
    },
    talher: function (c) {
      return sombra(34, 86) +
        '<path d="M44 18v24a6 6 0 0 0 4 6v54a3 3 0 0 0 6 0V48a6 6 0 0 0 4-6V18M51 18v20" fill="' + W + '"/>' +
        '<path d="M72 18c10 6 10 30 2 36v48a3 3 0 0 1-6 0V18z" fill="' + W + '"/><rect x="47" y="70" width="10" height="14" fill="' + c + '" stroke="none"/><rect x="67" y="70" width="10" height="14" fill="' + c + '" stroke="none"/>';
    },
    luva: function (c) {
      return sombra(34, 86) +
        '<path d="M44 104V62l-8-14a5 5 0 0 1 8-5l6 9V22a4 4 0 0 1 8 0v24-28a4 4 0 0 1 8 0v28-24a4 4 0 0 1 8 0v26-18a4 4 0 0 1 8 0v42c0 10-4 16-10 20v12z" fill="' + c + '"/>' +
        '<path d="M44 94h36" opacity=".4"/>';
    },
    touca: function (c) {
      return sombra(18, 102) +
        '<path d="M22 78c0-30 18-46 38-46s38 16 38 46" fill="' + W + '"/>' +
        '<path d="M20 78c8 6 16-4 20 2s12-4 20 0 12-6 20 0 12-4 20-2v8H20z" fill="' + c + '"/>' +
        '<path d="M42 50c8-6 28-6 36 0" opacity=".3"/>';
    },
    avental: function (c) {
      return sombra(30, 90) +
        '<path d="M46 16c0 8 6 12 14 12s14-4 14-12" fill="none"/>' +
        '<path d="M44 24h32l4 24 12-2-4 58H32l-4-58 12 2z" fill="' + W + '"/>' +
        '<path d="M28 48h-10M92 48h10"/>' + '<rect x="46" y="62" width="28" height="18" rx="2" fill="' + c + '"/>';
    },
    marmitex: function (c) {
      return sombra(18, 102) +
        '<path d="M22 60h76l-8 38H30z" fill="' + G + '"/><path d="M26 66h68M30 76h60M33 86h54" opacity=".35"/>' +
        '<path d="M16 52h88v8H16z" fill="' + W + '"/><rect x="44" y="40" width="32" height="12" fill="' + c + '"/>';
    },
    spray: function (c) {
      return sombra(40, 80) +
        '<rect x="44" y="36" width="32" height="70" rx="5" fill="' + W + '"/>' +
        '<path d="M46 36c0-8 28-8 28 0" fill="' + G + '"/><rect x="54" y="18" width="12" height="12" rx="2" fill="' + B + '"/><path d="M60 30v-2"/>' +
        faixa(44, 56, 32, 34, c);
    },
    escova: function (c) {
      return sombra(14, 106) +
        '<path d="M60 14v42" stroke-width="6.5"/><path d="M60 14v42" stroke-width="2.8" stroke="' + M + '"/>' +
        '<rect x="16" y="54" width="88" height="16" rx="6" fill="' + c + '"/>' +
        '<path d="M22 70v14M30 70v14M38 70v14M46 70v14M54 70v14M62 70v14M70 70v14M78 70v14M86 70v14M94 70v14M100 70v12" stroke-width="2.2"/>';
    },
    peneira: function (c) {
      return sombra(20, 100) +
        '<path d="M60 12v34" stroke-width="6.5"/><path d="M60 12v34" stroke-width="2.8" stroke="' + M + '"/>' +
        '<path d="M22 46h76v14c0 22-16 40-38 40S22 82 22 60z" fill="' + W + '"/>' +
        '<path d="M30 52l50 40M44 48l48 38M58 48l36 28M28 64l36 32M22 48h76" opacity=".3"/><rect x="18" y="42" width="84" height="8" rx="3" fill="' + c + '"/>';
    },
    aspirador: function (c) {
      return sombra(12, 108) +
        '<path d="M60 46C60 26 76 18 98 14" fill="none" stroke-width="8.5"/><path d="M60 46C60 26 76 18 98 14" fill="none" stroke-width="4.6" stroke="' + M + '"/>' +
        '<path d="M24 92h72l-6-34H30z" fill="' + c + '"/><path d="M54 58V46h12v12" fill="' + W + '"/>' +
        '<circle cx="34" cy="98" r="6" fill="' + W + '"/><circle cx="86" cy="98" r="6" fill="' + W + '"/>';
    },
    cabo: function (c) {
      return sombra(30, 90) +
        '<path d="M28 102L92 18" stroke-width="8.5"/><path d="M28 102L92 18" stroke-width="4.6" stroke="' + M + '"/>' +
        '<path d="M58 62l8 6" stroke-width="9" stroke="' + c + '"/><circle cx="92" cy="18" r="4" fill="' + W + '"/>';
    },
    lixeira: function (c) {
      return sombra(28, 92) +
        '<path d="M34 38h52l-6 64a4 4 0 0 1-4 4H44a4 4 0 0 1-4-4z" fill="' + c + '"/>' +
        '<path d="M30 30h60a4 4 0 0 1 0 8H30a4 4 0 0 1 0-8z" fill="' + W + '"/><path d="M52 30v-4h16v4" fill="none"/>' +
        '<path d="M46 50v44M60 50v44M74 50v44" opacity=".3"/><rect x="50" y="100" width="20" height="8" rx="2" fill="' + W + '"/>';
    },
    conteiner: function (c) {
      return sombra(16, 104) +
        '<path d="M26 36h68l-4 60H30z" fill="' + c + '"/>' +
        '<path d="M22 28h76l2 10H20z" fill="' + W + '"/><path d="M94 30l10-6v20" fill="none"/>' +
        '<path d="M36 50h48" opacity=".35"/><circle cx="36" cy="100" r="7" fill="' + W + '"/><circle cx="84" cy="100" r="7" fill="' + W + '"/>';
    },
    rodo: function (c) {
      return sombra(18, 102) +
        '<path d="M60 12v74" stroke-width="6.5"/><path d="M60 12v74" stroke-width="2.8" stroke="' + M + '"/>' +
        '<rect x="20" y="84" width="80" height="10" rx="3" fill="' + c + '"/><rect x="20" y="94" width="80" height="8" rx="2" fill="' + T + '" opacity=".85"/>';
    },
    vassoura: function (c) {
      return sombra(20, 100) +
        '<path d="M60 10v66" stroke-width="6.5"/><path d="M60 10v66" stroke-width="2.8" stroke="' + M + '"/>' +
        '<rect x="24" y="74" width="72" height="12" rx="4" fill="' + c + '"/>' +
        '<path d="M28 86v18M34 86v18M40 86v18M46 86v18M52 86v18M58 86v18M64 86v18M70 86v18M76 86v18M82 86v18M88 86v18M93 86v16" stroke-width="2"/>';
    },
    pa: function (c) {
      return sombra(26, 94) +
        '<path d="M64 10v62" stroke-width="6.5"/><path d="M64 10v62" stroke-width="2.8" stroke="' + M + '"/>' +
        '<path d="M30 70h66l-4 30a4 4 0 0 1-4 4H38a4 4 0 0 1-4-4z" fill="' + c + '"/><path d="M30 70l-4 34h12" fill="none"/>';
    },
    mop: function (c) {
      return sombra(22, 98) +
        '<path d="M60 10v58" stroke-width="6.5"/><path d="M60 10v58" stroke-width="2.8" stroke="' + M + '"/>' +
        '<rect x="40" y="64" width="40" height="10" rx="3" fill="' + c + '"/>' +
        '<path d="M44 74c-6 10-10 22-16 30M50 74c-2 10-6 22-8 30M56 74c0 10 0 22-2 30M64 74c0 10 2 22 4 30M70 74c2 10 6 22 10 30M76 74c6 10 10 20 16 28" fill="none" stroke-width="3"/>';
    },
    espremedor: function (c) {
      return sombra(18, 102) +
        '<path d="M24 50h72l-6 46H30z" fill="' + c + '"/>' +
        '<path d="M56 50V26h22v24" fill="' + W + '"/><path d="M78 30h14l4 4" fill="none"/>' +
        '<path d="M30 62h60" opacity=".35"/><circle cx="32" cy="100" r="6" fill="' + W + '"/><circle cx="88" cy="100" r="6" fill="' + W + '"/>';
    },
    carrinho: function (c) {
      return sombra(14, 106) +
        '<path d="M20 30h80v8H20zM24 38v58M96 38v58M24 66h72" fill="' + W + '"/>' +
        '<path d="M28 42h26v22H28z" fill="' + c + '"/><path d="M60 40h32l-2 52H62z" fill="' + T + '" opacity=".85"/>' +
        '<rect x="30" y="72" width="22" height="20" rx="2" fill="' + B + '"/>' +
        '<circle cx="28" cy="100" r="6" fill="' + W + '"/><circle cx="92" cy="100" r="6" fill="' + W + '"/>';
    },
    placa: function (c) {
      return sombra(26, 94) +
        '<path d="M60 14L30 104M60 14l30 90" fill="none"/>' +
        '<path d="M60 14l-26 78h52z" fill="' + c + '"/>' +
        '<path d="M60 42l-14 34h28z" fill="' + W + '"/><path d="M60 52v12M60 70v1" stroke-width="3"/>';
    },
    dispenser: function (c) {
      return sombra(30, 90) +
        '<rect x="30" y="18" width="60" height="80" rx="8" fill="' + W + '"/>' +
        '<rect x="30" y="18" width="60" height="22" rx="8" fill="' + c + '"/><path d="M42 84h36" stroke-width="4"/>' +
        '<path d="M48 98v8M72 98v8" opacity=".4"/><circle cx="60" cy="60" r="6" fill="' + G + '"/>';
    },
    pano: function (c) {
      return sombra(18, 102) +
        '<path d="M22 46l38-14 38 14-38 14z" fill="' + W + '"/><path d="M22 46v44l38 14V60z" fill="' + W + '"/><path d="M60 60v44l38-14V46z" fill="' + G + '"/>' +
        '<path d="M30 58l22 8M30 70l22 8M30 82l22 8" stroke="' + c + '" stroke-width="3.5"/>';
    },
    esponja: function (c) {
      return sombra(20, 100) +
        '<rect x="22" y="48" width="76" height="30" rx="8" fill="#F5C842"/>' +
        '<rect x="22" y="76" width="76" height="16" rx="5" fill="' + c + '"/><path d="M30 56h4M44 62h4M60 54h4M76 62h4M88 56h3M38 68h3M68 68h3" stroke-width="2.6"/>';
    }
  };

  window.DetotiDesenho = function (tipo, cor) {
    var f = D[tipo] || D.caixa;
    return '<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="' + T + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">' + f(cor || B) + "</svg>";
  };
})();
