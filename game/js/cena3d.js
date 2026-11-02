/* ==========================================================
   CENA 3D · o mundo em WebGL

   Tudo aqui é construído com geometria e texturas pintadas
   em canvas — nenhum arquivo de modelo, nenhum arquivo de
   imagem. O que existe:

     · o PERSONAGEM: um robô articulado, feito de caixas
       arredondadas, com visor, antena, mochila-propulsor e
       painel no peito. Ele tem esqueleto de verdade (grupos
       aninhados) e uma máquina de poses que gera corrida,
       salto, queda, soco e dano sem um único keyframe.

     · as PEÇAS DE FASE: um objeto grande por fase, que sobe
       do fundo quando a fase chega e tinge o ambiente.

     · as ENTIDADES: bits, chips de skill com o nome escrito,
       troféus, café, bugs e glitches — tudo em geometria.

   DUAS CÂMERAS, DOIS CONTEXTOS:
     · #cena3d (z-index 0)  → o mundo: peças de fase, poeira.
       Fica ATRÁS do texto da página.
     · #jogo   (z-index 40) → o personagem e as entidades.
       Fica NA FRENTE do texto.
   As duas compartilham a mesma matemática de câmera, então
   o 3D e o 2D ficam perfeitamente alinhados.

   Sistema de coordenadas: o documento é o nível. Uma posição
   do documento (px) vira (x, -y) no mundo, e a câmera fica no
   centro da faixa visível da página. Como o jogo rola a própria
   página, a câmera 3D acompanha a rolagem de graça.
   ========================================================== */
window.IQ = window.IQ || {};

IQ.cena3d = (function () {
  'use strict';

  var T = window.THREE;
  var Q = IQ.qualidade;
  if (!T) return { pronto: false };

  var cvFundo = document.getElementById('cena3d');
  var cvFrente = document.getElementById('jogo');
  if (!cvFundo || !cvFrente) return { pronto: false };

  var semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- paleta ---------------- */
  var COR = {
    violeta: 0x7c5cff,
    ciano: 0x22e4e4,
    magenta: 0xff3dae,
    ambar: 0xffb020,
    lima: 0x7ce38b,
    grafite: 0x1b1f3d,
    grafite2: 0x2b3157,
    claro: 0xf4f5ff
  };
  var CORES_FASE = [COR.violeta, COR.ciano, COR.magenta, COR.ambar, COR.lima, COR.violeta, COR.ciano, COR.magenta, COR.ambar];

  var W = 0, H = 0, DPR = 1, D = 1200;
  /* o robô é modelado em unidades de mundo: 94 de altura, com a planta
     dos pés em -6.75. A escala liga o modelo à caixa de colisão 2D. */
  var MODEL_ALT = 94, MODEL_PE = -6.75;
  var renderFundo = null, renderFrente = null;
  var cenaFundo = null, cenaFrente = null, camera = null;
  var luzesFundo = {}, luzesFrente = {};
  var grupoProps = null, grupoPart = null, grupoHeroi = null, grupoEnt = null;
  var pronto = false;
  var jogador = null;
  var tempo = 0;
  var scrollAnterior = 0;
  var flash = 0;
  var tremor = { amp: 0 };
  var tomAtual = { cor: [255, 255, 255], forca: 0 };
  var faseAtual = 0;

  /* ==========================================================
     UTILIDADES
     ========================================================== */
  function rgbDe(cor) {
    var c = new T.Color(cor);
    return Math.round(c.r * 255) + ',' + Math.round(c.g * 255) + ',' + Math.round(c.b * 255);
  }

  /* caixa com cantos realmente arredondados: parte de um cubo
     subdividido e empurra cada vértice para a superfície arredondada */
  function caixaArred(w, h, d, r, seg) {
    seg = seg || 4;
    /* o raio não pode passar da metade da menor dimensão: sem isso uma
       placa de 6px de espessura com raio 5 degenera numa esfera */
    r = Math.min(r, Math.min(w, h, d) * 0.49);
    var g = new T.BoxGeometry(w, h, d, seg, seg, seg);
    var pos = g.attributes.position;
    var half = [w / 2, h / 2, d / 2];
    var inner = [
      Math.max(0.0001, half[0] - r),
      Math.max(0.0001, half[1] - r),
      Math.max(0.0001, half[2] - r)
    ];
    var v = new T.Vector3(), c = new T.Vector3(), dir = new T.Vector3();
    for (var i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      c.set(
        Math.min(Math.abs(v.x), inner[0]) * (v.x < 0 ? -1 : 1),
        Math.min(Math.abs(v.y), inner[1]) * (v.y < 0 ? -1 : 1),
        Math.min(Math.abs(v.z), inner[2]) * (v.z < 0 ? -1 : 1)
      );
      dir.set(v.x - c.x, v.y - c.y, v.z - c.z);
      if (dir.lengthSq() > 1e-9) dir.normalize();
      pos.setXYZ(i, c.x + dir.x * r, c.y + dir.y * r, c.z + dir.z * r);
    }
    g.computeVertexNormals();
    return g;
  }

  function mat(cor, o) {
    o = o || {};
    return new T.MeshStandardMaterial({
      color: cor,
      roughness: o.rough !== undefined ? o.rough : 0.42,
      metalness: o.metal !== undefined ? o.metal : 0.25,
      emissive: o.emissive !== undefined ? o.emissive : 0x000000,
      emissiveIntensity: o.ei !== undefined ? o.ei : 1,
      transparent: !!o.transparente,
      opacity: o.opacity !== undefined ? o.opacity : 1,
      depthWrite: o.depthWrite !== undefined ? o.depthWrite : true
    });
  }

  /* texto desenhado num canvas vira textura */
  function texturaTexto(texto, o) {
    o = o || {};
    var fs = o.fs || 44, pad = o.pad || 18;
    var fonte = (o.fonte || '600 ') + fs + 'px "Geist Mono", ui-monospace, monospace';
    var probe = document.createElement('canvas').getContext('2d');
    probe.font = fonte;
    var larg = Math.ceil(probe.measureText(texto).width) + pad * 2;
    var alt = fs + pad * 2;
    var c = document.createElement('canvas');
    c.width = Math.max(2, larg); c.height = Math.max(2, alt);
    var ctx = c.getContext('2d');
    ctx.font = fonte;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (o.fundo) { ctx.fillStyle = o.fundo; ctx.fillRect(0, 0, c.width, c.height); }
    ctx.shadowColor = o.brilho || 'transparent';
    ctx.shadowBlur = o.brilho ? fs * 0.45 : 0;
    ctx.fillStyle = o.cor || '#ffffff';
    ctx.fillText(texto, c.width / 2, c.height / 2 + 1);
    var t = new T.CanvasTexture(c);
    t.encoding = T.sRGBEncoding;
    var aniso = renderFundo ? renderFundo.capabilities.getMaxAnisotropy() : 1;
    t.anisotropy = aniso;
    return { textura: t, largura: c.width, altura: c.height };
  }

  /* disco de brilho radial, para halos e luzes */
  function texturaHalo(cor, dureza) {
    var s = 128;
    var c = document.createElement('canvas');
    c.width = c.height = s;
    var ctx = c.getContext('2d');
    var gr = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    gr.addColorStop(0, 'rgba(' + cor + ',.85)');
    gr.addColorStop(0.35, 'rgba(' + cor + ',' + (dureza || 0.3) + ')');
    gr.addColorStop(1, 'rgba(' + cor + ',0)');
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, s, s);
    var t = new T.CanvasTexture(c);
    t.encoding = T.sRGBEncoding;
    return t;
  }

  function texturaSombra() {
    var s = 128;
    var c = document.createElement('canvas');
    c.width = c.height = s;
    var ctx = c.getContext('2d');
    var gr = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    gr.addColorStop(0, 'rgba(3,4,12,.5)');
    gr.addColorStop(0.5, 'rgba(3,4,12,.22)');
    gr.addColorStop(1, 'rgba(3,4,12,0)');
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, s, s);
    return new T.CanvasTexture(c);
  }

  function spriteHalo(cor, dureza, tam) {
    var s = new T.Sprite(new T.SpriteMaterial({
      map: texturaHalo(cor, dureza), transparent: true,
      blending: T.AdditiveBlending, depthWrite: false
    }));
    s.scale.set(tam, tam, 1);
    return s;
  }

  /* ==========================================================
     PERSONAGEM · robô articulado
     ========================================================== */
  var heroi = { raiz: null, partes: {} };

  function construirHeroi() {
    var raiz = new T.Group();
    heroi.raiz = raiz;

    var mCorpo = mat(COR.violeta, { rough: 0.38, metal: 0.35 });
    var mEscuro = mat(COR.grafite2, { rough: 0.55, metal: 0.4 });
    var mArticul = mat(COR.grafite, { rough: 0.6, metal: 0.3 });
    var mVisor = mat(0x0b1024, { rough: 0.12, metal: 0.85 });
    var mOlho = mat(COR.ciano, { emissive: COR.ciano, ei: 3.2, rough: 0.3, metal: 0 });
    var mPeito = mat(COR.magenta, { emissive: COR.magenta, ei: 2.4, rough: 0.35, metal: 0.1 });
    var mDetalhe = mat(COR.ambar, { emissive: COR.ambar, ei: 1.1, rough: 0.4, metal: 0.2 });
    var mClaro = mat(COR.claro, { rough: 0.45, metal: 0.1 });

    /* ── quadril ── */
    var quad = new T.Group();
    quad.position.y = 42;
    raiz.add(quad);
    heroi.partes.quad = quad;

    /* ── tronco ── */
    var tronco = new T.Group();
    quad.add(tronco);
    heroi.partes.tronco = tronco;

    var peito = new T.Mesh(caixaArred(30, 32, 21, 7, 4), mCorpo);
    tronco.add(peito);

    var cinto = new T.Mesh(caixaArred(31, 7, 22, 3, 3), mEscuro);
    cinto.position.y = -13;
    tronco.add(cinto);

    var ombro = new T.Mesh(caixaArred(34, 8, 23, 4, 3), mEscuro);
    ombro.position.y = 13;
    tronco.add(ombro);

    var nucleo = new T.Mesh(new T.IcosahedronGeometry(5.4, 1), mPeito);
    nucleo.position.set(0, 1, 11);
    tronco.add(nucleo);
    heroi.partes.nucleo = nucleo;

    var aro = new T.Mesh(new T.TorusGeometry(7.4, 1.1, 8, 24), mDetalhe);
    aro.position.set(0, 1, 10.6);
    tronco.add(aro);
    heroi.partes.aro = aro;

    /* ── mochila-propulsor ── */
    var mochila = new T.Group();
    mochila.position.set(0, 2, -13);
    tronco.add(mochila);
    mochila.add(new T.Mesh(caixaArred(22, 26, 12, 5, 3), mEscuro));
    var bocal = new T.Mesh(new T.CylinderGeometry(5.4, 6.6, 7, 14), mArticul);
    bocal.rotation.x = Math.PI / 2;
    bocal.position.set(0, -8, 2);
    mochila.add(bocal);
    var chama = new T.Mesh(new T.ConeGeometry(5.6, 22, 14),
      mat(COR.ciano, { emissive: COR.ciano, ei: 2.6, rough: 1, metal: 0, transparente: true, opacity: 0.85 }));
    chama.rotation.x = Math.PI;
    chama.position.set(0, -20, 2);
    mochila.add(chama);
    heroi.partes.chama = chama;

    /* ── cabeça ── */
    var cabeca = new T.Group();
    cabeca.position.y = 20;
    tronco.add(cabeca);
    heroi.partes.cabeca = cabeca;

    cabeca.add(new T.Mesh(caixaArred(25, 23, 22, 8, 4), mClaro));

    var visor = new T.Mesh(caixaArred(19, 10, 3.4, 3, 3), mVisor);
    visor.position.set(0, 1.5, 10.2);
    cabeca.add(visor);
    heroi.partes.visor = visor;

    var olhoE = new T.Mesh(new T.SphereGeometry(2.5, 12, 10), mOlho);
    olhoE.position.set(-4.6, 1.6, 11.6);
    cabeca.add(olhoE);
    var olhoD = new T.Mesh(new T.SphereGeometry(2.5, 12, 10), mOlho);
    olhoD.position.set(4.6, 1.6, 11.6);
    cabeca.add(olhoD);
    heroi.partes.olhos = [olhoE, olhoD];

    var haste = new T.Mesh(new T.CylinderGeometry(0.9, 1.1, 11, 8), mArticul);
    haste.position.set(0, 15.5, -1);
    cabeca.add(haste);
    var bulbo = new T.Mesh(new T.SphereGeometry(3, 14, 12),
      mat(COR.magenta, { emissive: COR.magenta, ei: 2.8, rough: 0.3, metal: 0.1 }));
    bulbo.position.set(0, 22, -1);
    cabeca.add(bulbo);
    heroi.partes.bulbo = bulbo;

    [-1, 1].forEach(function (s) {
      var orelha = new T.Mesh(caixaArred(3.4, 9, 8, 1.6, 3), mEscuro);
      orelha.position.set(s * 12.4, 1, 0);
      cabeca.add(orelha);
    });

    /* ── braços ── */
    function braco(lado) {
      var g = new T.Group();
      g.position.set(lado * 16.5, 11, 0);
      tronco.add(g);
      var sup = new T.Mesh(caixaArred(8.5, 15, 8.5, 3.4, 3), mCorpo);
      sup.position.y = -7.5;
      g.add(sup);
      g.add(new T.Mesh(new T.SphereGeometry(4.4, 12, 10), mArticul));
      var ante = new T.Group();
      ante.position.y = -15;
      g.add(ante);
      var inf = new T.Mesh(caixaArred(7.4, 14, 7.4, 3, 3), mEscuro);
      inf.position.y = -7;
      ante.add(inf);
      ante.add(new T.Mesh(new T.SphereGeometry(3.6, 12, 10), mArticul));
      var mao = new T.Group();
      mao.position.y = -14;
      ante.add(mao);
      mao.add(new T.Mesh(caixaArred(9, 8.5, 9, 3.4, 3), mClaro));
      var luzMao = new T.Mesh(new T.SphereGeometry(1.8, 10, 8), mOlho);
      luzMao.position.z = 4.4;
      mao.add(luzMao);
      return { ombro: g, ante: ante, mao: mao };
    }
    heroi.partes.bracoE = braco(-1);
    heroi.partes.bracoD = braco(1);

    /* ── pernas ── */
    function perna(lado) {
      var g = new T.Group();
      g.position.set(lado * 7.4, -14, 0);
      quad.add(g);
      var coxa = new T.Mesh(caixaArred(9.5, 16, 9.5, 3.6, 3), mCorpo);
      coxa.position.y = -8;
      g.add(coxa);
      g.add(new T.Mesh(new T.SphereGeometry(4.2, 12, 10), mArticul));
      var canela = new T.Group();
      canela.position.y = -16;
      g.add(canela);
      var meshCanela = new T.Mesh(caixaArred(8.2, 15, 8.2, 3, 3), mEscuro);
      meshCanela.position.y = -7.5;
      canela.add(meshCanela);
      canela.add(new T.Mesh(new T.SphereGeometry(3.4, 12, 10), mArticul));
      var pe = new T.Mesh(caixaArred(11, 6.5, 15, 2.6, 3), mClaro);
      pe.position.set(0, -15.5, 2.6);
      canela.add(pe);
      return { quadril: g, canela: canela, pe: pe };
    }
    heroi.partes.pernaE = perna(-1);
    heroi.partes.pernaD = perna(1);

    /* luz de acompanhamento + halo */
    var luz = new T.PointLight(COR.ciano, 0, 190, 2);
    luz.position.set(0, 40, 30);
    raiz.add(luz);
    heroi.partes.luz = luz;

    var halo = spriteHalo('124,92,255', 0.34, 150);
    halo.position.y = 46;
    raiz.add(halo);
    heroi.partes.halo = halo;

    /* a sombra é uma mancha achatada NO PLANO DA TELA (XY), de frente
       para a câmera: um plano no chão (XZ) ficaria de fio e sumiria */
    var sombra = new T.Mesh(new T.PlaneGeometry(46, 18), new T.MeshBasicMaterial({
      map: texturaSombra(), transparent: true, depthWrite: false, opacity: 0.85
    }));
    sombra.position.set(0, MODEL_PE + 1.5, 2);
    /* desenha ANTES do corpo: o robô cobre a mancha onde o alcança */
    sombra.renderOrder = -1;
    sombra.renderOrder = 2;
    raiz.add(sombra);
    heroi.partes.sombra = sombra;

    grupoHeroi.add(raiz);
    return heroi;
  }

  /* ==========================================================
     PEÇAS DE FASE
     ========================================================== */
  var pecas = [];

  function nucleo(cor) {
    var g = new T.Group();
    g.add(new T.Mesh(new T.IcosahedronGeometry(62, 1),
      mat(cor, { rough: 0.3, metal: 0.55, transparente: true, opacity: 0.92 })));
    var aresta = new T.LineSegments(new T.EdgesGeometry(new T.IcosahedronGeometry(63, 1)),
      new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 }));
    g.add(aresta);
    g.add(new T.Mesh(new T.IcosahedronGeometry(26, 1),
      mat(cor, { emissive: cor, ei: 2.2, rough: 0.2, metal: 0.1 })));
    g.add(spriteHalo(rgbDe(cor), 0.3, 300));
    var anel1 = new T.Mesh(new T.TorusGeometry(92, 2.4, 8, 64), mat(0xffffff, { emissive: cor, ei: 1.5, rough: 0.4, metal: 0.4 }));
    anel1.rotation.x = Math.PI / 2.4;
    g.add(anel1);
    var anel2 = new T.Mesh(new T.TorusGeometry(118, 1.6, 8, 64), mat(0xffffff, { emissive: cor, ei: 1.1, rough: 0.4, metal: 0.4 }));
    anel2.rotation.set(Math.PI / 1.7, 0.4, 0);
    g.add(anel2);
    g.userData.rot = [anel1, anel2];
    return g;
  }

  function pilhas(cor) {
    var g = new T.Group();
    var cores = [cor, COR.ciano, COR.magenta, COR.ambar, COR.lima];
    var lista = [];
    for (var i = 0; i < 5; i++) {
      var peca = new T.Group();
      peca.add(new T.Mesh(caixaArred(140 - i * 8, 11, 86 - i * 5, 4, 3),
        mat(COR.grafite, { rough: 0.32, metal: 0.5, transparente: true, opacity: 0.86 })));
      var luz = new T.Mesh(new T.BoxGeometry(140 - i * 8, 1.4, 1.6), mat(cores[i], { emissive: cores[i], ei: 2.4, rough: 0.4, metal: 0 }));
      luz.position.set(0, 5.6, 43 - i * 2.5);
      peca.add(luz);
      var luz2 = new T.Mesh(luz.geometry, luz.material);
      luz2.position.set(0, 5.6, -(43 - i * 2.5));
      peca.add(luz2);
      for (var j = 0; j < 4; j++) {
        var paraf = new T.Mesh(new T.CylinderGeometry(1.7, 1.7, 2.4, 10), mat(COR.claro, { rough: 0.4, metal: 0.6 }));
        paraf.rotation.x = Math.PI / 2;
        paraf.position.set((j % 2 ? 1 : -1) * (58 - i * 3), (j < 2 ? 1 : -1) * 3.4, 43 - i * 2.5);
        peca.add(paraf);
      }
      peca.position.y = -i * 26;
      peca.userData.base = -i * 26;
      g.add(peca);
      lista.push(peca);
    }
    g.userData.pecas = lista;
    return g;
  }

  function porticos(cor) {
    var g = new T.Group();
    var rot = [];
    for (var i = 0; i < 3; i++) {
      var anel = new T.Mesh(new T.TorusGeometry(80 + i * 34, 2.6, 10, 72),
        mat(0xffffff, { emissive: cor, ei: 1.6, rough: 0.35, metal: 0.45 }));
      anel.rotation.set(Math.PI / 2 + i * 0.5, i * 0.8, 0);
      g.add(anel);
      rot.push(anel);
    }
    g.add(new T.Mesh(new T.SphereGeometry(30, 24, 18),
      mat(cor, { emissive: cor, ei: 1.9, rough: 0.25, metal: 0.2, transparente: true, opacity: 0.9 })));
    g.add(spriteHalo(rgbDe(cor), 0.28, 280));
    for (var j = 0; j < 6; j++) {
      var a = (j / 6) * Math.PI * 2;
      var pil = new T.Mesh(new T.CylinderGeometry(5, 7, 150, 12),
        mat(COR.grafite, { rough: 0.4, metal: 0.5, transparente: true, opacity: 0.8 }));
      pil.position.set(Math.cos(a) * 150, -40, Math.sin(a) * 150);
      g.add(pil);
      var topo = new T.Mesh(new T.SphereGeometry(7, 14, 12), mat(cor, { emissive: cor, ei: 2.2, rough: 0.3, metal: 0.1 }));
      topo.position.set(Math.cos(a) * 150, 38, Math.sin(a) * 150);
      g.add(topo);
    }
    g.userData.rot = rot;
    return g;
  }

  function telas(cor) {
    var g = new T.Group();
    var rot = [];
    for (var i = 0; i < 7; i++) {
      var a = (i / 7) * Math.PI * 2;
      var r = 118;
      var painel = new T.Group();
      painel.add(new T.Mesh(caixaArred(86, 60, 6, 5, 3),
        mat(COR.grafite, { rough: 0.3, metal: 0.5, transparente: true, opacity: 0.9 })));
      var brilho = new T.Mesh(new T.PlaneGeometry(78, 52), new T.MeshBasicMaterial({
        map: texturaInterface(i, cor), transparent: true, opacity: 0.92, depthWrite: false
      }));
      brilho.position.z = 3.2;
      painel.add(brilho);
      painel.position.set(Math.cos(a) * r, Math.sin(a * 1.7) * 46, Math.sin(a) * r);
      painel.lookAt(0, painel.position.y * 0.4, 0);
      g.add(painel);
      rot.push(painel);
    }
    g.userData.rot = rot;
    return g;
  }

  /* constelação: esferas de vidro espalhadas em hélice, ligadas por
     um fio de luz. Espalhadas para não virar um borbulhão. */
  function orbes(cor) {
    var g = new T.Group();
    var rot = [];
    var N = 11;
    for (var i = 0; i < N; i++) {
      var t = i / N;
      var a = i * 2.399963;               // ângulo áureo: espalha sem repetir
      var rr = 150 + Math.sin(t * Math.PI * 3) * 46;
      var c = CORES_FASE[i % CORES_FASE.length];
      var tam = 11 + (i % 3) * 6;
      var o = new T.Mesh(new T.SphereGeometry(tam, 22, 18),
        mat(c, { emissive: c, ei: 0.55, rough: 0.18, metal: 0.42, transparente: true, opacity: 0.9 }));
      o.position.set(Math.cos(a) * rr, (t - 0.5) * 230, Math.sin(a) * rr * 0.7);
      g.add(o);
      var halo = spriteHalo(rgbDe(c), 0.16, tam * 3.4);
      halo.position.copy(o.position);
      g.add(halo);
      rot.push(o);
      /* fio de luz ligando esferas vizinhas */
      if (i > 0) {
        var p0 = rot[i - 1].position;
        var geo = new T.BufferGeometry().setFromPoints([p0.clone(), o.position.clone()]);
        g.add(new T.Line(geo, new T.LineBasicMaterial({
          color: cor, transparent: true, opacity: 0.28
        })));
      }
    }
    g.add(new T.Mesh(new T.IcosahedronGeometry(30, 1),
      mat(cor, { emissive: cor, ei: 1.6, rough: 0.25, metal: 0.2 })));
    g.userData.rot = rot;
    return g;
  }

  /* mini interface pintada num canvas, para os painéis */
  function texturaInterface(semente, cor) {
    var w = 312, h = 208;
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#0b0e20';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.07)';
    ctx.fillRect(0, 0, w, 26);
    var rgb = rgbDe(cor);
    ctx.fillStyle = 'rgba(' + rgb + ',.9)';
    ctx.fillRect(12, 9, 46, 8);
    for (var i = 0; i < 5; i++) {
      var alt = 24 + ((semente * 37 + i * 53) % 90);
      ctx.fillStyle = i === 2 ? 'rgba(' + rgb + ',.85)' : 'rgba(255,255,255,.16)';
      ctx.fillRect(14 + i * 30, h - 22 - alt, 18, alt);
    }
    ctx.fillStyle = 'rgba(255,255,255,.11)';
    for (var j = 0; j < 4; j++) {
      ctx.fillRect(178, 44 + j * 26, 100 - ((semente * 17 + j * 29) % 46), 7);
    }
    var t = new T.CanvasTexture(c);
    t.encoding = T.sRGBEncoding;
    return t;
  }

  /* ==========================================================
     ENTIDADES
     ========================================================== */
  var meshesEnt = [];
  var entArrayAtual = null;

  function construirEntidade(e) {
    var g = new T.Group();

    if (e.tipo === 'bit') {
      var cor = e.g ? COR.ciano : COR.violeta;
      var m = new T.Mesh(new T.OctahedronGeometry(7, 0), mat(cor, { emissive: cor, ei: 2.4, rough: 0.2, metal: 0.2 }));
      g.add(m);
      g.add(spriteHalo(rgbDe(cor), 0.26, 40));
      g.userData.giro = m;
    }
    else if (e.tipo === 'skill') {
      /* a skill é um selo hexagonal. O NOME fica no DOM (o cartão já lista
         as tecnologias): aqui só o objeto 3D, pequeno, pousado na borda —
         um texto 3D gigante cobriria o conteúdo da página. */
      var chip = new T.Mesh(new T.CylinderGeometry(9, 9, 4, 6), mat(COR.ambar, { emissive: COR.ambar, ei: 1.5, rough: 0.35, metal: 0.3 }));
      chip.rotation.x = Math.PI / 2;
      g.add(chip);
      var aro = new T.Mesh(new T.TorusGeometry(11, 1, 8, 6), mat(0xffffff, { emissive: COR.ambar, ei: 2.4, rough: 0.3, metal: 0 }));
      g.add(aro);
      var nucleoSkill = new T.Mesh(new T.OctahedronGeometry(3.6, 0), mat(0xffffff, { emissive: 0xffffff, ei: 2.6, rough: 0.2, metal: 0 }));
      nucleoSkill.position.z = 3;
      g.add(nucleoSkill);
      g.add(spriteHalo(rgbDe(COR.ambar), 0.24, 30));
    }
    else if (e.tipo === 'trofeu') {
      g.add(new T.Mesh(new T.CylinderGeometry(13, 16, 6, 16), mat(COR.grafite, { rough: 0.35, metal: 0.6 })));
      var haste = new T.Mesh(new T.CylinderGeometry(3.4, 4.4, 16, 12), mat(COR.ambar, { emissive: COR.ambar, ei: 0.7, rough: 0.28, metal: 0.75 }));
      haste.position.y = 11;
      g.add(haste);
      var copa = new T.Mesh(new T.IcosahedronGeometry(11, 0), mat(COR.ambar, { emissive: COR.ambar, ei: 1.8, rough: 0.22, metal: 0.8 }));
      copa.position.y = 24;
      g.add(copa);
      var haloT = spriteHalo(rgbDe(COR.ambar), 0.24, 84);
      haloT.position.y = 24;
      g.add(haloT);
      g.userData.giro = copa;
    }
    else if (e.tipo === 'cafe') {
      g.add(new T.Mesh(new T.CylinderGeometry(9, 7.5, 16, 16), mat(COR.claro, { rough: 0.4, metal: 0.05 })));
      var cafe = new T.Mesh(new T.CylinderGeometry(8.2, 8.2, 1.4, 16), mat(0x4a2d18, { rough: 0.6, metal: 0 }));
      cafe.position.y = 8;
      g.add(cafe);
      var alca = new T.Mesh(new T.TorusGeometry(5.4, 1.5, 8, 18), mat(COR.claro, { rough: 0.4, metal: 0.05 }));
      alca.position.set(9.5, 0, 0);
      alca.rotation.y = Math.PI / 2;
      g.add(alca);
      var vapor = spriteHalo('255,255,255', 0.14, 26);
      vapor.position.y = 14;
      g.add(vapor);
      g.userData.vapor = vapor;
    }
    else if (e.tipo === 'bug') {
      g.add(new T.Mesh(caixaArred(22, 15, 16, 5, 3), mat(COR.magenta, { emissive: COR.magenta, ei: 0.5, rough: 0.4, metal: 0.2 })));
      var dorso = new T.Mesh(caixaArred(13, 7, 9, 3, 3), mat(0x8c1f52, { rough: 0.5, metal: 0.2 }));
      dorso.position.y = 7;
      g.add(dorso);
      var olho1 = new T.Mesh(new T.SphereGeometry(2.6, 10, 8), mat(COR.claro, { emissive: COR.claro, ei: 1.4, rough: 0.3, metal: 0 }));
      olho1.position.set(-5, 2, 8.4);
      g.add(olho1);
      var olho2 = new T.Mesh(olho1.geometry, olho1.material);
      olho2.position.set(5, 2, 8.4);
      g.add(olho2);
      var antena = new T.Mesh(new T.CylinderGeometry(0.8, 1, 9, 6), mat(COR.grafite, { rough: 0.6, metal: 0.3 }));
      antena.position.set(0, 12, -2);
      g.add(antena);
      var luzBug = new T.Mesh(new T.SphereGeometry(2.2, 10, 8), mat(COR.ambar, { emissive: COR.ambar, ei: 2.4, rough: 0.3, metal: 0 }));
      luzBug.position.set(0, 17, -2);
      g.add(luzBug);
      g.userData.giro = luzBug;
      var pernas = [];
      for (var i = 0; i < 4; i++) {
        var perna = new T.Mesh(new T.CylinderGeometry(1.4, 1.4, 9, 6), mat(COR.grafite, { rough: 0.6, metal: 0.3 }));
        perna.position.set((i % 2 ? 1 : -1) * 9, -6, (i < 2 ? -1 : 1) * 6);
        perna.rotation.z = (i % 2 ? 1 : -1) * 0.6;
        g.add(perna);
        pernas.push(perna);
      }
      g.userData.pernas = pernas;
    }
    else if (e.tipo === 'glitch') {
      var fatias = [];
      for (var f = 0; f < 7; f++) {
        var cc = f % 2 ? COR.ciano : COR.magenta;
        var fatia = new T.Mesh(new T.BoxGeometry(24, 5, 18),
          mat(cc, { emissive: cc, ei: 1.5, rough: 0.3, metal: 0.1, transparente: true, opacity: 0.85 }));
        fatia.position.y = -14 + f * 4.6;
        g.add(fatia);
        fatias.push(fatia);
      }
      g.userData.fatias = fatias;
    }
    return g;
  }

  function sincronizarEntidades(ents) {
    for (var i = meshesEnt.length - 1; i >= 0; i--) {
      var m = meshesEnt[i];
      if (!m.ent || !m.ent.vivo) {
        grupoEnt.remove(m.obj);
        meshesEnt.splice(i, 1);
      }
    }
    ents.forEach(function (e) {
      if (e._mesh) return;
      var obj = construirEntidade(e);
      grupoEnt.add(obj);
      e._mesh = obj;
      meshesEnt.push({ ent: e, obj: obj });
    });
  }

  /* ==========================================================
     PARTÍCULAS DE POEIRA
     ========================================================== */
  var particulas = null;

  function construirParticulas(n) {
    if (particulas) {
      grupoPart.remove(particulas);
      particulas.geometry.dispose();
      particulas.material.dispose();
    }
    var pos = new Float32Array(n * 3);
    var cor = new Float32Array(n * 3);
    var dados = [];
    for (var i = 0; i < n; i++) {
      var camada = i % 3;
      dados.push({
        x: Math.random() * 2400 - 1200,
        sy: Math.random() * (window.innerHeight + 200),
        z: -240 - camada * 190,
        camada: camada,
        vel: 14 + camada * 26 + Math.random() * 16
      });
    }
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(pos, 3));
    g.setAttribute('color', new T.BufferAttribute(cor, 3));
    var m = new T.PointsMaterial({
      size: 3.4, sizeAttenuation: true, transparent: true, opacity: 0.7,
      vertexColors: true, depthWrite: false, blending: T.AdditiveBlending
    });
    particulas = new T.Points(g, m);
    particulas.frustumCulled = false;
    particulas.userData.dados = dados;
    grupoPart.add(particulas);
  }

  /* ==========================================================
     MONTAGEM
     ========================================================== */
  function montar() {
    try {
      renderFundo = new T.WebGLRenderer({
        canvas: cvFundo, alpha: true, antialias: true, powerPreference: 'high-performance'
      });
      renderFrente = new T.WebGLRenderer({
        canvas: cvFrente, alpha: true, antialias: true, powerPreference: 'high-performance'
      });
    } catch (e) { return false; }
    if (!renderFundo.getContext() || !renderFrente.getContext()) return false;

    [renderFundo, renderFrente].forEach(function (r) {
      r.setClearColor(0x000000, 0);
      r.outputEncoding = T.sRGBEncoding;
      r.toneMapping = T.ACESFilmicToneMapping;
      r.toneMappingExposure = 1.16;
    });

    /* névoa bem leve: as peças de fase ficam a ~1400 unidades da câmera
       e uma névoa densa as apagava por completo */
    cenaFundo = new T.Scene();
    cenaFundo.fog = new T.FogExp2(0x070a1a, 0.00016);
    cenaFrente = new T.Scene();

    camera = new T.PerspectiveCamera(38, 1, 1, 3000);
    camera.position.set(0, 0, D);

    /* luzes do mundo (atrás do texto) */
    luzesFundo.hemi = new T.HemisphereLight(0x8ea0ff, 0x1a0f2e, 0.6);
    cenaFundo.add(luzesFundo.hemi);
    luzesFundo.chave = new T.DirectionalLight(0xffffff, 1.05);
    luzesFundo.chave.position.set(-420, 620, 700);
    cenaFundo.add(luzesFundo.chave);
    luzesFundo.contra = new T.DirectionalLight(0x7c5cff, 0.75);
    luzesFundo.contra.position.set(520, -260, -420);
    cenaFundo.add(luzesFundo.contra);
    luzesFundo.rim = new T.DirectionalLight(0x22e4e4, 0.9);
    luzesFundo.rim.position.set(300, 180, -600);
    cenaFundo.add(luzesFundo.rim);
    luzesFundo.ambiente = new T.AmbientLight(0x4a4f8a, 0.45);
    cenaFundo.add(luzesFundo.ambiente);
    luzesFundo.fase = new T.PointLight(0xffffff, 0, 1600, 2);
    cenaFundo.add(luzesFundo.fase);

    /* luzes do personagem (na frente do texto) */
    luzesFrente.hemi = new T.HemisphereLight(0xa8b6ff, 0x2a1a44, 0.85);
    cenaFrente.add(luzesFrente.hemi);
    luzesFrente.chave = new T.DirectionalLight(0xffffff, 1.35);
    luzesFrente.chave.position.set(-380, 520, 760);
    cenaFrente.add(luzesFrente.chave);
    luzesFrente.rim = new T.DirectionalLight(0x22e4e4, 1.15);
    luzesFrente.rim.position.set(340, 220, -420);
    cenaFrente.add(luzesFrente.rim);
    luzesFrente.ambiente = new T.AmbientLight(0x5b62a8, 0.62);
    cenaFrente.add(luzesFrente.ambiente);

    grupoProps = new T.Group();
    grupoPart = new T.Group();
    grupoHeroi = new T.Group();
    grupoEnt = new T.Group();
    cenaFundo.add(grupoProps, grupoPart);
    cenaFrente.add(grupoHeroi, grupoEnt);

    construirHeroi();
    construirParticulas(420);

    pronto = true;
    return true;
  }

  function redimensionar() {
    if (!pronto) return;
    W = window.innerWidth;
    H = window.innerHeight;
    var nivel = Q ? Q.nivel : 'alto';
    var maxDpr = nivel === 'alto' ? 1.7 : (nivel === 'medio' ? 1.3 : 1);
    DPR = Math.min(window.devicePixelRatio || 1, maxDpr);
    [renderFundo, renderFrente].forEach(function (r) {
      r.setPixelRatio(DPR);
      r.setSize(W, H, false);
    });
    camera.aspect = W / H;
    /* distância escolhida para que 1 unidade do mundo = 1 pixel na tela */
    D = (H / 2) / Math.tan((camera.fov * Math.PI / 180) / 2);
    camera.updateProjectionMatrix();
  }

  /* ==========================================================
     PEÇAS POR FASE
     ========================================================== */
  function construirPecas() {
    var fases = (IQ.mundo && IQ.mundo.fases) || [];
    pecas.forEach(function (p) { grupoProps.remove(p.obj); });
    pecas = [];
    fases.forEach(function (f, i) {
      var cor = CORES_FASE[i % CORES_FASE.length];
      var obj, tipo = i % 5;
      if (tipo === 0) obj = nucleo(cor);
      else if (tipo === 1) obj = pilhas(cor);
      else if (tipo === 2) obj = porticos(cor);
      else if (tipo === 3) obj = telas(cor);
      else obj = orbes(cor);
      var x = f.lado === 'esq' ? W * 0.24 : W * 0.76;
      obj.position.set(x, -(f.top + (f.bottom - f.top) * 0.42), -120);
      obj.scale.setScalar(0.001);
      grupoProps.add(obj);
      pecas.push({ fase: i, obj: obj, sub: 0, base: obj.position.y, cor: cor });
    });
  }

  function medir() {
    if (!pronto) return;
    construirPecas();
  }

  /* ==========================================================
     MÁQUINA DE POSES
     ========================================================== */
  var anim = { t: 0, ciclo: 0, alvo: 'parado', olho: 2 };

  function escolherPose(p) {
    if (!p) return 'parado';
    if (p.dano) return 'dano';
    if (p.socando) return 'soco';
    if (!p.chao) return p.vy < 0 ? 'pulo' : 'cair';
    if (Math.abs(p.vx) > 30) return 'correr';
    return 'parado';
  }

  function animarHeroi(dt, p) {
    if (!heroi.raiz) return;
    var P = heroi.partes;
    anim.t += dt;
    var t = anim.t;

    var pose = escolherPose(p);
    if (pose !== anim.alvo) anim.alvo = pose;

    var c = anim.ciclo;
    var quadX = 0, quadY = 0, troncoX = 0, troncoY = 0;
    var cabecaX = 0, cabecaY = 0;
    var bEx = 0, bDx = 0, bEz = 0, bDz = 0, aEx = 0, aDx = 0;
    var qEx = 0, qDx = 0, cEx = 0, cDx = 0, pEy = 0, pDy = 0;

    if (pose === 'correr') {
      c += dt * 12;
      var s = Math.sin(c), s2 = Math.sin(c + Math.PI);
      qEx = s * 0.95; qDx = s2 * 0.95;
      cEx = -Math.max(0, Math.sin(c + 0.7)) * 1.15;
      cDx = -Math.max(0, Math.sin(c + Math.PI + 0.7)) * 1.15;
      pEy = Math.max(0, s) * 0.5; pDy = Math.max(0, s2) * 0.5;
      bEx = s2 * 0.85; bDx = s * 0.85;
      aEx = -0.5 - Math.max(0, s2) * 0.5;
      aDx = -0.5 - Math.max(0, s) * 0.5;
      troncoX = 0.16;
      quadY = Math.abs(Math.sin(c)) * 2.6 - 1.2;
      cabecaX = -0.12;
      bEz = 0.16; bDz = -0.16;
    }
    else if (pose === 'pulo') {
      qEx = 0.7; qDx = -0.35; cEx = -1.1; cDx = -0.5;
      bEx = -1.5; bDx = -1.1; aEx = -0.5; aDx = -0.3;
      troncoX = -0.12;
    }
    else if (pose === 'cair') {
      qEx = 0.25; qDx = -0.55; cEx = -0.35; cDx = -0.25;
      bEx = -2.1; bDx = -1.9; aEx = -0.25; aDx = -0.2;
      troncoX = 0.1; bEz = 0.5; bDz = -0.5;
    }
    else if (pose === 'soco') {
      bDx = -2.5; aDx = -0.15; bEx = 0.5;
      troncoX = 0.22; quadY = 2; bDz = -0.25;
    }
    else if (pose === 'dano') {
      troncoX = -0.32;
      bEx = -1.9; bDx = -1.9; aEx = -0.7; aDx = -0.7;
      bEz = 0.6; bDz = -0.6; quadY = -1;
    }
    else {
      var resp = Math.sin(t * 1.9);
      quadY = resp * 1.2;
      troncoX = resp * 0.025;
      cabecaY = Math.sin(t * 0.7) * 5.5;
      cabecaX = Math.sin(t * 0.51) * 3;
      bEx = 0.06 + resp * 0.05; bDx = 0.06 - resp * 0.05;
      bEz = 0.1; bDz = -0.1;
      aEx = -0.18; aDx = -0.18;
    }

    function suav(campo, obj, valor, taxa) {
      obj[campo] += (valor - obj[campo]) * Math.min(1, dt * taxa);
    }

    suav('rotation.x', P.quad, quadX, 14);
    P.quad.position.y += (42 + quadY - P.quad.position.y) * Math.min(1, dt * 18);
    suav('rotation.x', P.tronco, troncoX, 14);
    suav('rotation.y', P.tronco, troncoY, 10);
    suav('rotation.y', P.cabeca, cabecaY, 9);
    suav('rotation.x', P.cabeca, cabecaX, 9);
    suav('rotation.x', P.bracoE.ombro, bEx, 16);
    suav('rotation.x', P.bracoD.ombro, bDx, 16);
    suav('rotation.z', P.bracoE.ombro, bEz, 16);
    suav('rotation.z', P.bracoD.ombro, bDz, 16);
    suav('rotation.x', P.bracoE.ante, aEx, 16);
    suav('rotation.x', P.bracoD.ante, aDx, 16);
    suav('rotation.x', P.pernaE.quadril, qEx, 17);
    suav('rotation.x', P.pernaD.quadril, qDx, 17);
    suav('rotation.x', P.pernaE.canela, cEx, 17);
    suav('rotation.x', P.pernaD.canela, cDx, 17);
    suav('rotation.x', P.pernaE.pe, pEy, 17);
    suav('rotation.x', P.pernaD.pe, pDy, 17);

    /* squash & stretch vindo da física */
    var ex = 1, ey = 1;
    if (p && p.sx !== undefined) { ex = p.sx; ey = p.sy; }
    P.quad.scale.x += (ex - P.quad.scale.x) * Math.min(1, dt * 16);
    P.quad.scale.y += (ey - P.quad.scale.y) * Math.min(1, dt * 16);

    /* piscada */
    anim.olho -= dt;
    if (anim.olho < 0) anim.olho = 2.4 + Math.random() * 3.4;
    var fech = anim.olho < 0.12 ? 0.15 : 1;
    P.olhos[0].scale.y += (fech - P.olhos[0].scale.y) * Math.min(1, dt * 26);
    P.olhos[1].scale.y = P.olhos[0].scale.y;

    /* núcleo, aro e bulbo pulsam */
    P.nucleo.scale.setScalar(1 + Math.sin(t * 3.4) * 0.08);
    P.aro.rotation.z += dt * 0.8;
    P.bulbo.material.emissiveIntensity = 2.4 + Math.sin(t * 5) * 0.7;

    /* propulsor */
    var forca = 0;
    if (p && !p.chao && p.vy < -120) forca = Math.min(1, (-p.vy) / 700);
    P.chama.scale.y += (0.15 + forca * 1.5 - P.chama.scale.y) * Math.min(1, dt * 12);
    P.chama.material.opacity = 0.25 + forca * 0.7;
    P.chama.visible = forca > 0.02;

    var haloE = 1 + Math.sin(t * 2.2) * 0.06;
    P.halo.scale.set(150 * haloE, 150 * haloE, 1);
    P.luz.intensity = 1.1 + Math.sin(t * 3.1) * 0.3;
  }

  /* ==========================================================
     RENDER
     ========================================================== */
  function renderizar(dt) {
    if (!pronto) return;
    tempo += dt;

    var scroll = window.scrollY || 0;

    /* câmera: centro da faixa visível da página.
       O mundo usa y = -documento: no mundo o +Y é PARA CIMA (eixo do
       three.js) e o documento cresce para baixo. Com a câmera em
       -(scroll + H/2), um ponto de documento y cai na tela em y - scroll
       — exatamente onde o CSS põe o texto. */
    camera.position.x = W / 2;
    camera.position.y = -(scroll + H / 2);
    camera.position.z = D;
    camera.lookAt(camera.position.x, camera.position.y, 0);
    if (tremor.amp > 0.01) {
      camera.position.x += (Math.random() - 0.5) * tremor.amp;
      camera.position.y += (Math.random() - 0.5) * tremor.amp;
      tremor.amp *= Math.pow(0.02, dt);
    }

    /* ---- personagem ---- */
    if (jogador && heroi.raiz) {
      var p = jogador;
      var afunda = (p.chao && p.chao.afunda) || 0;
      if (p.chao && p.chao.el && IQ.efeitos3d) afunda += IQ.efeitos3d.deslocamento(p.chao.el, p.x + p.w / 2, p.chao);
      var escHeroi = p.h / MODEL_ALT;
      heroi.raiz.scale.setScalar(escHeroi);
      /* a planta dos pés do modelo (MODEL_PE) pousa sobre a plataforma */
      heroi.raiz.position.set(p.x + p.w / 2, -(p.y + p.h + afunda) - MODEL_PE * escHeroi, 0);
      var alvoRot = p.virado ? Math.PI : 0;
      heroi.raiz.rotation.y += (alvoRot - heroi.raiz.rotation.y) * Math.min(1, dt * 12);
      var grounded = p.chao ? 1 : 0.35;
      heroi.partes.sombra.material.opacity = 0.85 * grounded;
      heroi.partes.sombra.scale.setScalar(p.chao ? 1 : 0.8);
      animarHeroi(dt, p);
    }

    /* ---- peças de fase ---- */
    if (IQ.mundo && IQ.mundo.fases && IQ.mundo.fases.length) {
      faseAtual = IQ.mundo.faseDe(scroll + H * 0.4);
    }
    pecas.forEach(function (peca) {
      var sub = Math.abs(peca.fase - faseAtual) <= 1 ? 1 : 0;
      peca.sub += (sub - peca.sub) * Math.min(1, dt * 2.4);
      peca.obj.scale.setScalar(Math.max(0.001, peca.sub * (0.6 + 0.4 * peca.sub)));
      peca.obj.position.y = peca.base - (1 - peca.sub) * 420;
      peca.obj.rotation.y += dt * (0.12 + peca.fase * 0.01);
      if (peca.obj.userData.rot) {
        peca.obj.userData.rot.forEach(function (r, i) {
          r.rotation.z += dt * (0.16 + i * 0.09) * (i % 2 ? -1 : 1);
          r.rotation.x += dt * 0.06;
        });
      }
      if (peca.obj.userData.pecas) {
        peca.obj.userData.pecas.forEach(function (pp, i) {
          pp.position.y = pp.userData.base + Math.sin(tempo * 0.8 + i * 1.1) * 5;
        });
      }
    });

    /* luz e tom da fase */
    var corFase = CORES_FASE[faseAtual % CORES_FASE.length];
    var cf = new T.Color(corFase);
    var forca = 0.55;
    tomAtual = { cor: [cf.r * 255, cf.g * 255, cf.b * 255], forca: forca };
    luzesFundo.fase.color.copy(cf);
    luzesFundo.fase.intensity = 1.6 * forca;
    luzesFundo.fase.position.set(W * 0.5, -(scroll + H * 0.45), 200);

    /* ---- entidades ---- */
    var ents = IQ.jogo && IQ.jogo.entidades;
    if (ents && ents !== entArrayAtual) {
      /* partida nova: o array foi trocado, as malhas antigas saem */
      entArrayAtual = ents;
      grupoEnt.children.slice().forEach(function (c) { grupoEnt.remove(c); });
      meshesEnt.length = 0;
    }
    if (ents) sincronizarEntidades(ents);
    meshesEnt.forEach(function (m, i) {
      var e = m.ent;
      if (!e.vivo || e.oculto || e.x === undefined) { m.obj.visible = false; return; }
      m.obj.visible = true;
      var bob = Math.sin(tempo * 2.4 + i * 1.7) * 5;
      m.obj.position.set(e.x, -e.y + bob, 0);

      if (e.tipo === 'bug') {
        m.obj.rotation.y = e.dir < 0 ? Math.PI : 0;
        if (m.obj.userData.pernas) {
          m.obj.userData.pernas.forEach(function (pe, j) {
            pe.rotation.x = Math.sin(tempo * 14 + j * 1.6) * 0.6;
          });
        }
        m.obj.rotation.z = Math.sin(tempo * 14) * 0.05;
      }
      else if (e.tipo === 'glitch') {
        if (m.obj.userData.fatias) {
          m.obj.userData.fatias.forEach(function (fa) {
            fa.position.x = (Math.random() < 0.14 ? (Math.random() - 0.5) * 14 : 0);
            fa.position.z = (Math.random() < 0.2 ? (Math.random() - 0.5) * 8 : 0);
          });
        }
        m.obj.rotation.y += dt * 1.4;
      }
      else if (e.tipo === 'skill') {
        m.obj.rotation.y += dt * 0.9;
        m.obj.rotation.z = Math.sin(tempo * 1.6 + i) * 0.14;
      }
      else if (e.tipo === 'trofeu') {
        m.obj.rotation.y += dt * 1.1;
        if (m.obj.userData.giro) m.obj.userData.giro.rotation.y += dt * 2.2;
      }
      else if (e.tipo === 'cafe') {
        if (m.obj.userData.vapor) {
          var f = (tempo * 0.7 + i * 0.5) % 1;
          m.obj.userData.vapor.position.y = 14 + f * 16;
          m.obj.userData.vapor.material.opacity = (1 - f) * 0.5;
          m.obj.userData.vapor.scale.setScalar(14 + f * 16);
        }
      }
      else if (e.tipo === 'bit') {
        if (m.obj.userData.giro) {
          m.obj.userData.giro.rotation.y += dt * 2.6;
          m.obj.userData.giro.rotation.x += dt * 1.4;
        }
      }
    });

    /* ---- poeira ----
       Cada grão tem posição de TELA (sy). Ao rolar, ele sobe a f×a
       velocidade da página (paralaxe por camada) e deriva para cima. */
    if (particulas) {
      var pos = particulas.geometry.attributes.position;
      var cor = particulas.geometry.attributes.color;
      var dados = particulas.userData.dados;
      var lc = new T.Color(corFase);
      var dScroll = scroll - scrollAnterior;
      scrollAnterior = scroll;
      for (var i = 0; i < dados.length; i++) {
        var q = dados[i];
        var f = 0.14 + q.camada * 0.21;
        q.sy -= dScroll * f + q.vel * dt;
        if (q.sy < -100) { q.sy += H + 200; q.x = Math.random() * 2400 - 1200; }
        if (q.sy > H + 100) q.sy -= H + 200;
        pos.setXYZ(i, q.x, -scroll - q.sy, q.z);
        var k = 0.35 + q.camada * 0.3;
        cor.setXYZ(i, lc.r * k, lc.g * k, lc.b * k);
      }
      pos.needsUpdate = true;
      cor.needsUpdate = true;
    }

    /* ---- flash de dano ---- */
    if (flash > 0.01) {
      luzesFrente.ambiente.color.setRGB(1, 0.55, 0.75);
      luzesFrente.ambiente.intensity = 0.62 + flash * 1.6;
    } else {
      luzesFrente.ambiente.color.setHex(0x5b62a8);
      luzesFrente.ambiente.intensity = 0.62;
    }
    flash = Math.max(0, flash - dt * 2.2);

    renderFundo.render(cenaFundo, camera);
    renderFrente.render(cenaFrente, camera);
  }

  /* ==========================================================
     API
     ========================================================== */
  function evento(nome) {
    if (nome === 'dano') { flash = 0.5; tremor.amp = 14; }
    else if (nome === 'soco') tremor.amp = 8;
    else if (nome === 'pulo') tremor.amp = 2;
    else if (nome === 'pouso') tremor.amp = 3;
    else if (nome === 'coleta') tremor.amp = 1.5;
    else if (nome === 'trofeu') tremor.amp = 4;
  }

  function definirJogador(p) { jogador = p; }

  function iniciar() {
    if (!montar()) return;
    redimensionar();
    /* se o mundo já foi medido, monta já as peças de fase */
    if (IQ.mundo && IQ.mundo.fases && IQ.mundo.fases.length) construirPecas();
    window.addEventListener('resize', redimensionar);
    if (Q) Q.aoMudar(redimensionar);
  }

  if (document.readyState === 'complete') iniciar();
  else window.addEventListener('DOMContentLoaded', iniciar);

  return {
    get pronto() { return pronto; },
    iniciar: iniciar,
    renderizar: renderizar,
    medir: medir,
    evento: evento,
    definirJogador: definirJogador,
    tom: function () { return tomAtual; }
  };
})();
