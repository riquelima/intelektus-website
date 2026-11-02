/* ==========================================================
   JOGO · física, câmera, inimigos, HUD e estados

   O documento é o nível. A câmera é a rolagem da página:
   quando o personagem desce, a página desce junto, e o 3D
   acompanha a rolagem de graça. O que é desenhado na tela é
   o próprio conteúdo da página — em 3D, na frente dele.

   Estados: menu → jogando ⇄ pausado → fim
                     ↓  ↑
                    morto (volta ao checkpoint)
            fora = modo leitura depois de ter jogado
   ========================================================== */
(function () {
  'use strict';
  var M = IQ.mundo, som = IQ.som, cena = IQ.cena3d;
  var Q = IQ.qualidade;

  var main = document.getElementById('mundo');
  var painel = document.getElementById('painel');
  var caixa = document.getElementById('painelCaixa');
  var avisoEl = document.getElementById('aviso');
  var dicaEl = document.getElementById('hudDica');
  var btnSom = document.getElementById('btnSom');
  var btnPausa = document.getElementById('btnPausa');
  var hudVidas = document.getElementById('hudVidas');
  var hudCrono = document.getElementById('hudCrono');
  var hudPontos = document.getElementById('hudPontos');
  var hudFase = document.getElementById('hudFase');
  var hudBits = document.getElementById('hudBits');
  var hudSkills = document.getElementById('hudSkills');
  var hudTrofeus = document.getElementById('hudTrofeus');
  var hudBugs = document.getElementById('hudBugs');
  var hudTrilho = document.getElementById('hudTrilho');
  var hudMarca = document.getElementById('hudMarca');
  var bannerEl = document.getElementById('hudBanner');

  var semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var temToque = window.matchMedia('(pointer: coarse)').matches;
  if (temToque) document.body.classList.add('tem-toque');

  /* o que cada nível de qualidade permite */
  var LIMITES = {
    alto: { dpr: 1.7, partes: 700, cubo: 1 },
    medio: { dpr: 1.3, partes: 350, cubo: 2 },
    baixo: { dpr: 1, partes: 150, cubo: 3 }
  };
  function limite() { return LIMITES[(Q && Q.nivel) || 'alto'] || LIMITES.alto; }

  var W = 0, H = 0, DPR = 1;

  /* constantes de física para o tamanho de desktop (pixel da arte = 3 px).
     No celular tudo é multiplicado por k = esc / 3. */
  var C = {
    grav: 2300, pulo: 800, pulo2: 690, corrida: 350,
    acel: 3000, atrito: 2800, acelAr: 1900,
    quedaMax: 1150, socoVel: 1750, quique: 600, quiqueAlto: 820,
    empurraX: 330, empurraY: 440,
    coyote: 0.1, buffer: 0.13, invuln: 1.3
  };

  var E = {
    modo: 'menu', partida: false, terminou: false, primeira: true,
    entidades: [], t: 0, crono: 0, cronoOn: false,
    pontos: 0, bits: 0, bitsTotal: 0, skills: [], skillsTotal: 0, listaSkills: [],
    trofeus: [], trofeusTotal: 0, bugs: 0, bugsTotal: 0, mortes: 0,
    combo: 0, seqBits: 0, seqBitsT: -9,
    faseMax: 0, faseAtual: 0, checkpoint: 0,
    banner: null, dica: null, flash: 0,
    tremor: 0, tx: 0, ty: 0,
    cam: 0, manualAte: 0, mortoT: 0,
    menuT: 1.2, menuI: 0, pisadoEl: null,
    batidos: new Set(),
    tut: {}
  };

  var p = {
    x: 0, y: 0, w: 30, h: 63, vx: 0, vy: 0, pesAntes: 0,
    chao: null, virado: false, pulosAr: 1, coyote: 0, buffer: 0,
    socando: 0, socoT: 0, invuln: 0, atordoado: 0, vidas: 3,
    sx: 1, sy: 1, giro: 0, ignorar: null, quicando: false,
    animT: 0, passoT: 0, oculto: false, dano: false,
    virado3d: 0
  };

  /* ==========================================================
     UTILIDADES
     ========================================================== */
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function aproximar(v, alvo, d) { return v < alvo ? Math.min(v + d, alvo) : Math.max(v - d, alvo); }
  function dois(n) { return n < 10 ? '0' + n : '' + n; }
  function tempo(s) { var m = Math.floor(s / 60), r = Math.floor(s % 60); return dois(m) + ':' + dois(r); }
  function milhar(n) { return Math.max(0, Math.round(n)).toLocaleString('pt-BR'); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function avisar3d(nome) { if (cena && cena.evento) cena.evento(nome); }

  /* textos flutuantes (o 2D virou 3D, mas o "+25" ainda é útil) */
  function texto(x, y, txt, cor) {
    if (!main) return;
    var el = document.createElement('div');
    el.className = 'flutua';
    el.textContent = txt;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.color = cor || '#f4f5ff';
    document.body.appendChild(el);
    setTimeout(function () {
      el.classList.add('saindo');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 700);
    }, 620);
  }

  /* ==========================================================
     ENTRADA
     ========================================================== */
  var inp = { esq: false, dir: false, pulo: false, baixo: false, ap: { pulo: false, baixo: false } };
  var TECLAS = {
    ArrowLeft: 'esq', KeyA: 'esq', ArrowRight: 'dir', KeyD: 'dir',
    ArrowUp: 'pulo', KeyW: 'pulo', Space: 'pulo', KeyK: 'pulo', KeyZ: 'pulo',
    ArrowDown: 'baixo', KeyS: 'baixo', KeyJ: 'baixo'
  };
  function apertar(a) {
    if (!inp[a] && inp.ap[a] !== undefined) inp.ap[a] = true;
    inp[a] = true;
  }
  function soltar(a) { inp[a] = false; }
  function limparInput() {
    inp.esq = inp.dir = inp.pulo = inp.baixo = false;
    inp.ap.pulo = inp.ap.baixo = false;
    document.querySelectorAll('.toque button.on').forEach(function (b) { b.classList.remove('on'); });
  }
  function emJogo() { return E.modo === 'jogando' || E.modo === 'morto'; }

  window.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (!painel.hidden) {
      if ((e.code === 'Escape' || e.code === 'KeyP') && E.modo === 'pausado') { e.preventDefault(); continuar(); }
      return;
    }
    if (emJogo()) {
      var a = TECLAS[e.code];
      if (a) { e.preventDefault(); if (!e.repeat) apertar(a); return; }
      if (e.code === 'Escape' || e.code === 'KeyP') { e.preventDefault(); pausar(); return; }
      if (e.code === 'KeyM') { alternarSom(); return; }
      return;
    }
    if (e.code === 'Enter' && (E.modo === 'menu' || E.modo === 'fora')) {
      var foco = document.activeElement;
      if (!foco || foco === document.body) { e.preventDefault(); jogar(); }
    }
  });
  window.addEventListener('keyup', function (e) { var a = TECLAS[e.code]; if (a) soltar(a); });
  window.addEventListener('blur', limparInput);

  document.querySelectorAll('[data-tecla]').forEach(function (b) {
    var a = b.dataset.tecla;
    function liga(e) {
      e.preventDefault(); apertar(a); b.classList.add('on');
      try { b.setPointerCapture(e.pointerId); } catch (_) {}
    }
    function desliga() { soltar(a); b.classList.remove('on'); }
    b.addEventListener('pointerdown', liga);
    b.addEventListener('pointerup', desliga);
    b.addEventListener('pointercancel', desliga);
    b.addEventListener('lostpointercapture', desliga);
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  });

  /* rolar com a roda ou o dedo solta a câmera por um instante */
  function soltarCamera() { if (E.modo === 'jogando') E.manualAte = performance.now() + 1400; }
  window.addEventListener('wheel', soltarCamera, { passive: true });
  window.addEventListener('touchmove', function (e) {
    if (!e.target.closest || !e.target.closest('.toque')) soltarCamera();
  }, { passive: true });

  document.addEventListener('visibilitychange', function () { if (document.hidden && E.modo === 'jogando') pausar(); });

  /* ==========================================================
     MEDIDAS
     ========================================================== */
  function ajustarTamanho() { p.w = 10 * M.esc; p.h = 21 * M.esc; }

  function colocarNoPouso(i, caindo) {
    var f = M.fases[i], pl = f && f.pouso;
    if (!pl) return;
    var fr = i === 0 ? 0.3 : 0.5;
    p.x = clamp(pl.x + pl.w * fr - p.w / 2, 0, M.W - p.w);
    p.vx = 0; p.vy = 0;
    if (caindo) { p.y = pl.y - p.h - 160 * M.esc / 3; sairDoChao(); }
    else { p.y = pl.y - p.h; p.chao = pl; }
  }

  function acharPiso(i, x) {
    for (var j = 0; j < M.plats.length; j++) {
      var pl = M.plats[j];
      if (pl.piso === i && x >= pl.x && x <= pl.x + pl.w) return pl;
    }
    return null;
  }

  function prepararEnts() {
    E.entidades.forEach(function (e) {
      if (e.tipo === 'bug') { e.w = 12 * M.esc; e.h = 9 * M.esc; }
      else if (e.tipo === 'glitch') { e.w = 10 * M.esc; e.h = 10 * M.esc; }
    });
  }

  function remedir() {
    var chaoEl = p.chao && p.chao.el, chaoPiso = p.chao ? p.chao.piso : undefined;
    var meio = p.x + p.w / 2, escAntes = M.esc;
    M.medir();
    if (M.esc !== escAntes || !p.h) ajustarTamanho();
    M.posicionar(E.entidades);
    prepararEnts();
    if (cena && cena.medir) cena.medir();
    if (E.modo === 'menu') { colocarNoPouso(0); return; }
    if (p.chao) {
      var novo = chaoEl ? M.porEl.get(chaoEl) : acharPiso(chaoPiso, meio);
      if (novo) { p.chao = novo; p.y = novo.y - p.h; }
      else sairDoChao();
    }
    p.x = clamp(p.x, 0, M.W - p.w);
    montarTrilho();
  }

  var pedido = 0;
  function pedirMedida() {
    if (pedido) return;
    pedido = requestAnimationFrame(function () { pedido = 0; remedir(); });
  }

  function redimensionar() {
    W = window.innerWidth; H = window.innerHeight;
    ajustarTamanho();
    remedir();
  }

  /* ==========================================================
     JOGADOR
     ========================================================== */
  function sairDoChao() {
    p.chao = null;
    if (E.pisadoEl) { E.pisadoEl.classList.remove('pisado'); E.pisadoEl = null; }
  }

  function marcarPisado(pl) {
    if (E.pisadoEl === pl.el) return;
    if (E.pisadoEl) E.pisadoEl.classList.remove('pisado');
    E.pisadoEl = null;
    if (pl.el && pl.cartao) { pl.el.classList.add('pisado'); E.pisadoEl = pl.el; }
  }

  function pular(v, duplo, k) {
    sairDoChao();
    p.vy = -v; p.buffer = 0; p.coyote = 0; p.quicando = false;
    p.sx = 0.78; p.sy = 1.24;
    E.cronoOn = true;
    avisar3d('pulo');
    if (duplo) {
      p.pulosAr--; p.giro = 1;
      som.tocar('pulo2');
      E.tut.pulou2 = true;
    } else {
      som.tocar('pulo');
      E.tut.pulou = true;
    }
  }

  function iniciarSoco() {
    p.socando = 1; p.socoT = 0.15; p.giro = 1;
    som.tocar('socoIni');
  }

  function controlar(dt, k) {
    p.coyote -= dt; p.buffer -= dt;
    if (inp.ap.pulo) { inp.ap.pulo = false; p.buffer = C.buffer; }

    var dir = (inp.dir ? 1 : 0) - (inp.esq ? 1 : 0);
    if (dir) E.cronoOn = true;
    if (p.socando) dir = 0;
    if (p.atordoado > 0) { p.atordoado -= dt; dir = 0; }

    var alvo = dir * C.corrida * k;
    var acel = (p.chao ? (dir ? C.acel : C.atrito) : C.acelAr) * k;
    p.vx = aproximar(p.vx, alvo, acel * dt);
    if (dir) p.virado = dir < 0;

    if (p.buffer > 0 && !p.socando && p.atordoado <= 0) {
      if (p.chao || p.coyote > 0) pular(C.pulo * k, false, k);
      else if (p.pulosAr > 0) pular(C.pulo2 * k, true, k);
    }
    /* soltar o botão cedo corta o pulo */
    if (!inp.pulo && !p.quicando && p.vy < -C.pulo * k * 0.42) p.vy = -C.pulo * k * 0.42;

    if (inp.ap.baixo) {
      inp.ap.baixo = false;
      if (p.chao) {
        if (!p.chao.solido) { p.ignorar = p.chao; sairDoChao(); p.y += 2; p.vy = 80 * k; }
        else dizer('o buraco é ' + ladoDoBuraco(), 1.8);
      } else if (!p.socando) iniciarSoco();
    }
  }

  function ladoDoBuraco() {
    var piso = M.pisos[M.faseDe(p.y + p.h - 4)];
    if (!piso || piso.final) return 'logo ali';
    return (piso.cx < p.x + p.w / 2) ? 'pra esquerda ←' : 'pra direita →';
  }

  function fisica(dt, k) {
    if (p.invuln > 0) p.invuln -= dt;

    if (p.socando === 1) {
      p.socoT -= dt; p.vx = 0; p.vy = 0;
      if (p.socoT <= 0) { p.socando = 2; p.vy = C.socoVel * k; }
    } else {
      p.vy += C.grav * k * dt;
      var max = p.socando === 2 ? C.socoVel * k : C.quedaMax * k;
      if (p.vy > max) p.vy = max;
    }

    p.pesAntes = p.y + p.h;
    p.x += p.vx * dt;
    if (p.x < 0) { p.x = 0; p.vx = 0; }
    else if (p.x > M.W - p.w) { p.x = M.W - p.w; p.vx = 0; }

    if (p.chao) {
      var c = p.chao;
      if (p.x + p.w < c.x + 4 || p.x > c.x + c.w - 4) { sairDoChao(); p.coyote = C.coyote; }
      else { p.y = c.y - p.h; p.vy = 0; }
    }

    if (!p.chao) {
      var cabecaAntes = p.y;
      p.y += p.vy * dt;
      if (p.vy < 0 && E.modo === 'jogando') cabecadas(cabecaAntes, k);
      /* plataformas são de mão única: só colidem caindo e vindo de cima */
      if (p.vy >= 0) {
        var pes = p.y + p.h, alvo = null;
        for (var i = 0; i < M.plats.length; i++) {
          var pl = M.plats[i];
          if (pl.y < p.pesAntes - 0.5) continue;
          if (pl.y > pes) break;
          if (pl === p.ignorar) continue;
          if (p.x + p.w <= pl.x + 4 || p.x >= pl.x + pl.w - 4) continue;
          alvo = pl; break;
        }
        if (alvo) pousar(alvo, k);
      }
      if (p.ignorar && p.pesAntes > p.ignorar.y + 1) p.ignorar = null;
      if (p.y < -400) { p.y = -400; p.vy = Math.max(p.vy, 0); }
    }

    var vol = Math.min(1, dt * 14);
    p.sx += (1 - p.sx) * vol; p.sy += (1 - p.sy) * vol;
    if (p.giro > 0) p.giro = Math.max(0, p.giro - dt * 3.4);

    if (p.chao && Math.abs(p.vx) > 120 * k) {
      p.passoT -= dt;
      if (p.passoT <= 0) { p.passoT = 0.17; som.tocar('passo'); }
    }
    p.animT += dt;
  }

  function cabecadas(antes, k) {
    for (var i = 0; i < M.plats.length; i++) {
      var pl = M.plats[i];
      if (!pl.el || !pl.base || antes < pl.base || p.y >= pl.base) continue;
      if (p.x + p.w <= pl.x + 6 || p.x >= pl.x + pl.w - 6) continue;
      bater(pl, k);
    }
  }

  function bater(pl, k) {
    var cx = p.x + p.w / 2;
    if (IQ.efeitos3d) IQ.efeitos3d.cabecada(pl.el, (cx - pl.x) / pl.w);
    som.tocar('bloco');
    tremer(4);
    avisar3d('pouso');
    p.vy *= 0.82;
    if (pl.letras) ondaLetras(pl, cx);
    if (!E.batidos.has(pl.el)) {
      E.batidos.add(pl.el);
      E.pontos += 25;
      texto(cx, pl.base - 40 * k, '+25', '#22e4e4');
      som.tocar('moeda');
    }
    E.tut.cabecada = true;
  }

  function pousar(pl, k) {
    var v = p.vy;
    p.chao = pl; p.y = pl.y - p.h; p.vy = 0;
    p.pulosAr = 1; p.quicando = false; p.coyote = 0;
    E.combo = 0;
    if (p.socando === 2) { p.socando = 0; impactoSoco(pl, k); }
    else {
      p.socando = 0;
      if (v > 380 * k) {
        p.sx = 1.26; p.sy = 0.76;
        som.tocar('pouso');
        avisar3d('pouso');
      }
    }
    marcarPisado(pl);
    if (pl.el && IQ.efeitos3d && v > 200 * k) IQ.efeitos3d.pouso(pl.el, (p.x + p.w / 2 - pl.x) / pl.w, Math.min(1.6, v / 900));
    if (E.modo !== 'jogando') return;
    if (pl.final) { terminar(); return; }
    if (pl.solido && !E.tut.piso) { E.tut.piso = true; dizer('procura o buraco ' + ladoDoBuraco().replace(/^pra /, ''), 3); }
  }

  function impactoSoco(pl, k) {
    tremer(16);
    som.tocar('soco');
    avisar3d('soco');
    var cx = p.x + p.w / 2, y = pl.y;
    E.entidades.forEach(function (e) {
      if (!e.vivo || e.oculto || e.x === undefined) return;
      var ex = e.x + e.w / 2, ey = e.y + e.h;
      if (e.tipo === 'bug' && Math.abs(ex - cx) < 200 * k && Math.abs(ey - y) < 34 * k) { E.combo++; matarInimigo(e); }
      if (e.tipo === 'glitch' && Math.hypot(ex - cx, e.y + e.h / 2 - y) < 190 * k) { E.combo++; matarInimigo(e); }
    });
    if (IQ.efeitos3d) {
      IQ.efeitos3d.onda(cx, y, 560 * k, 1);
      IQ.efeitos3d.pagina(cx, y, 1);
    }
    p.sx = 1.4; p.sy = 0.66;
    E.tut.soco = true;
  }

  function ondaLetras(pl, cx) {
    pl.letras.forEach(function (L) {
      var d = Math.abs((L.x0 + L.x1) / 2 - cx);
      if (d > 520) return;
      var delay = d * 0.55;
      setTimeout(function () {
        L.el.classList.remove('onda'); void L.el.offsetWidth; L.el.classList.add('onda');
      }, delay * 0.7);
    });
  }

  function machucar(fx, k) {
    p.vidas--; p.invuln = C.invuln; p.atordoado = 0.3; p.dano = true;
    var lado = (p.x + p.w / 2 < fx) ? -1 : 1;
    sairDoChao();
    p.vx = lado * C.empurraX * k; p.vy = -C.empurraY * k;
    p.socando = 0; p.quicando = true; p.giro = 0;
    E.flash = 0.5; E.combo = 0;
    tremer(10);
    som.tocar('dano');
    avisar3d('dano');
    texto(p.x + p.w / 2, p.y - 6, '-1 ♥', '#ff3dae');
    setTimeout(function () { p.dano = false; }, 260);
    if (p.vidas <= 0) morrer(k);
  }

  function morrer(k) {
    E.modo = 'morto'; E.mortoT = 1.9; E.mortes++;
    p.oculto = true; p.vx = 0;
    som.tocar('panico');
    tremer(20);
    banner('KERNEL PANIC', 'voltando ao último checkpoint', 1.9, '#ff3dae');
  }

  function renascer() {
    p.vidas = 3; p.oculto = false; p.invuln = 1.6; p.socando = 0; p.giro = 0; p.atordoado = 0; p.dano = false;
    colocarNoPouso(E.checkpoint, true);
    E.modo = 'jogando';
    limparInput();
  }

  /* ==========================================================
     ENTIDADES
     ========================================================== */
  function atualizarEntidades(dt, k) {
    for (var i = 0; i < E.entidades.length; i++) {
      var e = E.entidades[i];
      if (!e.vivo || e.oculto) continue;
      if (e.tipo === 'bug') {
        var pl = e.plat; if (!pl) continue;
        var span = pl.w - e.w - 8;
        if (span > 4 && E.modo !== 'fim') {
          e.u += e.dir * e.vel * k * dt / span;
          if (e.u >= 1) { e.u = 1; e.dir = -1; }
          else if (e.u <= 0) { e.u = 0; e.dir = 1; }
        }
        e.x = pl.x + 4 + e.u * Math.max(0, span);
        e.y = pl.y - e.h;
      }
      else if (e.tipo === 'glitch') {
        e.x = e.cx + Math.sin(E.t * 0.8 + e.ph) * e.ax - e.w / 2;
        e.y = e.cy + Math.sin(E.t * 1.9 + e.ph * 1.3) * 26 * k - e.h / 2;
      }
    }
  }

  function colisoes(k) {
    var x0 = p.x, x1 = p.x + p.w, y0 = p.y, y1 = p.y + p.h;
    for (var i = 0; i < E.entidades.length; i++) {
      var e = E.entidades[i];
      if (!e.vivo || e.oculto || e.x === undefined) continue;
      if (e.tipo === 'bug' || e.tipo === 'glitch') {
        var m = 3 * k;
        if (x1 > e.x + m && x0 < e.x + e.w - m && y1 > e.y + m && y0 < e.y + e.h - m) {
          var deCima = p.vy > 0 && p.pesAntes <= e.y + e.h * 0.6;
          if (p.socando === 2 || deCima) {
            E.combo++;
            matarInimigo(e);
            if (p.socando !== 2) {
              p.vy = -(inp.pulo ? C.quiqueAlto : C.quique) * k;
              p.quicando = true; p.pulosAr = 1; p.giro = 0;
            }
          } else if (p.invuln <= 0) {
            machucar(e.x + e.w / 2, k);
            if (E.modo !== 'jogando') return;
          }
        }
      } else {
        var r = (e.tipo === 'bit' ? 16 : 26) * k;
        if (e.x > x0 - r && e.x < x1 + r && e.y > y0 - r && e.y < y1 + r) coletar(e, k);
      }
    }
  }

  function matarInimigo(e) {
    e.vivo = false; E.bugs++;
    var mult = Math.max(1, E.combo), pts = 50 * mult;
    E.pontos += pts;
    som.tocar('esmaga', E.combo);
    var cor = e.tipo === 'bug' ? '#ff3dae' : '#7c5cff';
    texto(e.x + e.w / 2, e.y - 4, '+' + pts + (mult > 1 ? '  x' + mult : ''), mult > 1 ? '#ffb020' : '#f4f5ff');
    tremer(5);
    if (mult >= 3) dizer('COMBO x' + mult + '!', 1.2);
    if (cena && cena.evento) cena.evento('coleta');
    atualizarHUD();
  }

  function coletar(e, k) {
    e.vivo = false;
    avisar3d(e.tipo === 'trofeu' ? 'trofeu' : 'coleta');
    switch (e.tipo) {
      case 'bit':
        E.bits++; E.pontos += 10;
        E.seqBits = (E.t - E.seqBitsT < 0.6) ? E.seqBits + 1 : 0;
        E.seqBitsT = E.t;
        som.tocar('bit', E.seqBits);
        break;
      case 'skill':
        E.skills.push(e.nome); E.pontos += 100;
        som.tocar('skill');
        texto(e.x, e.y - 14, '+ ' + e.nome, '#ffb020');
        aviso('Skill nova: ' + e.nome + ' (' + E.skills.length + '/' + E.skillsTotal + ')', 1900);
        break;
      case 'trofeu':
        E.trofeus.push(e.nome); E.pontos += 250;
        som.tocar('trofeu');
        banner('TROFÉU ' + E.trofeus.length + '/' + E.trofeusTotal, e.nome, 2.6, '#7ce38b');
        break;
      case 'cafe':
        if (p.vidas < 3) { p.vidas++; texto(e.x, e.y - 10, '+1 ♥  café', '#ff3dae'); }
        else { E.pontos += 50; texto(e.x, e.y - 10, '+50  café', '#f4f5ff'); }
        som.tocar('cafe');
        break;
    }
    atualizarHUD();
  }

  /* ==========================================================
     FASES, TUTORIAL E FALAS
     ========================================================== */
  function acompanharFase() {
    var f = M.faseDe(p.y + p.h - 2);
    E.faseAtual = f;
    if (f <= E.faseMax) return;
    for (var i = E.faseMax + 1; i <= f; i++) M.fases[i].el.classList.add('fase-ativa');
    E.faseMax = f; E.checkpoint = f;
    banner('FASE ' + f, M.fases[f].nome.toUpperCase(), 2.3);
    som.tocar('fase');
    if (f === 2 && !E.tut.cabecadaAviso && !E.tut.cabecada) {
      E.tut.cabecadaAviso = true;
      setTimeout(function () { dizer('pula por baixo de um cartão!', 3.2); }, 1600);
    }
    if (f === 1 && !E.tut.socoAviso) {
      E.tut.socoAviso = true;
      setTimeout(function () { dizer(temToque ? 'no ar, ▼ = SOCO' : 'no ar, ↓ = SOCO', 3.2); }, 1300);
    }
    atualizarHUD();
  }

  function dizer(texto, dur) { E.dica = { texto: texto, ini: E.t, ate: E.t + dur }; }

  var FALAS_MENU = ['bora jogar?', 'aperta ENTER', 'cuidado com os bugs'];
  if (temToque) FALAS_MENU = ['bora jogar?', 'toca em JOGAR', 'cuidado com os bugs'];

  function banner(titulo, sub, dur, cor) { E.banner = { titulo: titulo, sub: sub, t: 0, dur: dur, cor: cor || '#22e4e4' }; }

  function aviso(txt, ms) {
    if (!avisoEl) return;
    avisoEl.textContent = txt;
    avisoEl.classList.add('on');
    clearTimeout(aviso.t);
    aviso.t = setTimeout(function () { avisoEl.classList.remove('on'); }, ms || 2200);
  }

  function tremer(q) { if (!semMovimento) E.tremor = Math.max(E.tremor, q); }

  function tutorial() {
    var T = E.tut;
    if (!E.primeira || E.faseAtual > 0) return;
    if (!T.andou) {
      if (Math.abs(p.x - E.inicioX) > 60) { T.andou = true; E.dica = null; }
      else if (!E.dica) dizer(temToque ? '◀ ▶ pra andar' : '← → pra andar', 99);
      return;
    }
    if (!T.pulou2) {
      if (!E.dica) dizer(temToque ? '▲ pula, e no ar pula de novo' : 'espaço pula, e no ar pula de novo', 99);
      return;
    }
    if (E.dica && E.dica.ate > E.t + 50) E.dica = null;
    if (!T.bugAviso) {
      for (var i = 0; i < E.entidades.length; i++) {
        var e = E.entidades[i];
        if (e.tipo === 'bug' && e.vivo && !e.oculto && e.x !== undefined &&
            Math.abs(e.x - p.x) < 320 && Math.abs(e.y - p.y) < 160) {
          T.bugAviso = true; dizer('isso é um bug. pisa nele!', 2.6); break;
        }
      }
    }
  }

  /* ==========================================================
     CÂMERA = ROLAGEM DA PÁGINA
     ========================================================== */
  function camera(dt) {
    var maxS = Math.max(0, document.documentElement.scrollHeight - H);
    if (performance.now() < E.manualAte) { E.cam = window.scrollY; return; }
    var alvo = p.y + p.h * 0.5 - H * 0.42;
    if (p.vy > 0 && !p.chao) alvo += Math.min(p.vy * 0.25, H * 0.22);
    alvo = clamp(alvo, 0, maxS);
    E.cam += (alvo - E.cam) * (1 - Math.exp(-dt * 7));
    if (Math.abs(E.cam - window.scrollY) > 0.5) window.scrollTo(0, E.cam);
  }

  function aplicarTremor(dt) {
    if (E.tremor > 0) E.tremor = Math.max(0, E.tremor - dt * 45);
    if (E.tremor > 0.4) { E.tx = (Math.random() - 0.5) * E.tremor; E.ty = (Math.random() - 0.5) * E.tremor; }
    else { E.tx = E.ty = 0; }
    if (IQ.efeitos3d) IQ.efeitos3d.tremor(E.tx, E.ty);
  }

  /* ==========================================================
     LAÇO PRINCIPAL (passo fixo de 1/120 s para a física)
     ========================================================== */
  var PASSO = 1 / 120, acum = 0, antes = performance.now();

  function passo(dt) {
    var k = M.esc / 3;
    E.t += dt;
    if (E.modo === 'jogando' && !p.oculto) {
      if (E.cronoOn) E.crono += dt;
      controlar(dt, k);
    }
    if (E.modo === 'morto') {
      E.mortoT -= dt;
      if (E.mortoT <= 0) renascer();
    } else fisica(dt, k);
    if (E.modo === 'jogando') { colisoes(k); acompanharFase(); tutorial(); }
    atualizarEntidades(dt, k);
  }

  function laco(agora) {
    requestAnimationFrame(laco);
    var dt = Math.min((agora - antes) / 1000, 0.1);
    antes = agora;
    if (document.hidden) return;

    if (E.modo !== 'pausado') {
      acum += dt;
      var n = 0;
      while (acum >= PASSO && n < 12) { passo(PASSO); acum -= PASSO; n++; }
      if (n === 12) acum = 0;

      if (E.banner) { E.banner.t += dt; if (E.banner.t > E.banner.dur) E.banner = null; }
      if (E.dica && E.t > E.dica.ate) E.dica = null;
      if (E.flash > 0) E.flash = Math.max(0, E.flash - dt * 2);

      if (E.modo === 'menu') {
        E.menuT -= dt;
        if (E.menuT <= 0) {
          E.menuT = 3.8;
          if (window.scrollY < H * 0.6) dizer(FALAS_MENU[E.menuI++ % FALAS_MENU.length], 2.6);
        }
      }
      aplicarTremor(dt);
    }
    if (emJogo() || E.modo === 'fim') camera(dt);

    /* ---- HUD ---- */
    if (E.modo === 'pausado') { /* congelado */ }
    else {
      if (dicaEl) {
        if (E.dica && E.modo !== 'menu') {
          dicaEl.textContent = E.dica.texto;
          dicaEl.classList.add('on');
        } else dicaEl.classList.remove('on');
      }
      if (E.banner && bannerEl) {
        bannerEl.innerHTML = '<b style="color:' + E.banner.cor + '">' + E.banner.titulo + '</b><span>' + E.banner.sub + '</span>';
        bannerEl.classList.add('on');
      } else if (bannerEl) bannerEl.classList.remove('on');
    }

    /* ---- 3D ---- */
    if (cena && cena.pronto) {
      cena.definirJogador(p);
      cena.renderizar(dt);
    }
  }

  /* ==========================================================
     HUD
     ========================================================== */
  function montarTrilho() {
    if (!hudTrilho) return;
    hudTrilho.querySelectorAll('.marca-fase').forEach(function (el) { el.remove(); });
    var total = Math.max(1, M.H);
    M.fases.forEach(function (f, i) {
      var el = document.createElement('span');
      el.className = 'marca-fase';
      el.style.top = ((f.top / total) * 100) + '%';
      el.dataset.faseMarca = i;
      hudTrilho.appendChild(el);
    });
  }

  function atualizarHUD() {
    if (hudVidas) {
      hudVidas.innerHTML = '';
      for (var i = 0; i < 3; i++) {
        var h = document.createElement('i');
        if (i >= p.vidas) h.className = 'vazia';
        hudVidas.appendChild(h);
      }
    }
    if (hudCrono) hudCrono.textContent = tempo(E.crono);
    if (hudPontos) hudPontos.textContent = milhar(E.pontos);
    if (hudFase) {
      var f = M.fases[E.faseAtual];
      hudFase.textContent = 'FASE ' + E.faseAtual + (f ? ' · ' + f.nome.toUpperCase() : '');
    }
    if (hudBits) hudBits.innerHTML = '<i>◆</i> ' + E.bits + '/' + E.bitsTotal;
    if (hudSkills) hudSkills.innerHTML = '<i>⬡</i> ' + E.skills.length + '/' + E.skillsTotal;
    if (hudTrofeus) hudTrofeus.innerHTML = '<i>♛</i> ' + E.trofeus.length + '/' + E.trofeusTotal;
    if (hudBugs) hudBugs.innerHTML = '<i>✦</i> ' + E.bugs + '/' + E.bugsTotal;

    if (hudMarca) {
      var total = Math.max(1, M.H);
      var y = clamp((p.y + p.h) / total, 0, 1);
      hudMarca.style.top = (y * 100) + '%';
    }
    if (hudTrilho) {
      hudTrilho.querySelectorAll('.marca-fase').forEach(function (el) {
        el.classList.toggle('ok', +el.dataset.faseMarca <= E.faseMax);
      });
    }
  }

  /* ==========================================================
     ESTADOS: jogar, pausar, sair, fim
     ========================================================== */
  /* popula o mundo com as entidades e conta os coletáveis.
     Chamado no início (para a cena 3D já mostrar tudo na leitura) e
     a cada partida nova (para o placar começar zerado). */
  function povoarMundo() {
    E.entidades = M.criarEntidades();
    M.posicionar(E.entidades);
    prepararEnts();
    E.bitsTotal = 0; E.skillsTotal = 0; E.trofeusTotal = 0; E.bugsTotal = 0; E.listaSkills = [];
    E.entidades.forEach(function (e) {
      if (e.tipo === 'bit' && !e.oculto) E.bitsTotal++;
      if (e.tipo === 'skill') { E.skillsTotal++; E.listaSkills.push(e.nome); }
      if (e.tipo === 'trofeu') E.trofeusTotal++;
      if (e.tipo === 'bug' || e.tipo === 'glitch') E.bugsTotal++;
    });
  }

  function novaPartida() {
    M.fases.forEach(function (f) { f.el.classList.remove('fase-ativa'); });
    povoarMundo();
    E.pontos = 0; E.bits = 0; E.skills = []; E.trofeus = []; E.bugs = 0; E.mortes = 0;
    E.combo = 0; E.crono = 0; E.cronoOn = false; E.terminou = false;
    E.faseMax = 0; E.faseAtual = 0; E.checkpoint = 0;
    E.banner = null; E.dica = null;
    E.batidos = new Set();
    E.tut = E.primeira ? {} : { andou: true, pulou: true, pulou2: true, bugAviso: true, piso: true, socoAviso: true, cabecadaAviso: true };
    p.vidas = 3; p.invuln = 0; p.socando = 0; p.giro = 0; p.oculto = false; p.atordoado = 0; p.dano = false;
    colocarNoPouso(0);
    E.inicioX = p.x;
    E.partida = true;
    montarTrilho();
    atualizarHUD();
  }

  function entrarJogo() {
    document.documentElement.classList.add('jogo');
    document.body.classList.add('modo-jogo');
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    fecharPainel();
    E.modo = 'jogando';
    E.cam = window.scrollY; E.manualAte = 0;
    E.dica = null;
    limparInput();
    atualizarRotulos();
    if (!E.avisouControles) {
      E.avisouControles = true;
      aviso(temToque ? '◀ ▶ anda, ▲ pula, ▼ desce ou soca' : '← → anda, espaço pula, ↓ desce ou soca, P pausa', 4500);
    }
  }

  function jogar() {
    som.ativar();
    if (!E.partida || E.terminou) novaPartida();
    entrarJogo();
  }

  function pausar() {
    if (!emJogo()) return;
    E.modoAntes = E.modo; E.modo = 'pausado';
    limparInput();
    abrirPainel(htmlPausa());
  }

  function continuar() {
    fecharPainel();
    E.modo = E.modoAntes || 'jogando';
    antes = performance.now();
  }

  function sair() {
    fecharPainel();
    E.modo = 'fora';
    document.documentElement.classList.remove('jogo');
    document.body.classList.remove('modo-jogo');
    limparInput();
    E.dica = null;
    atualizarRotulos();
  }

  function reiniciar() {
    fecharPainel();
    E.primeira = false;
    novaPartida();
    entrarJogo();
  }

  function terminar() {
    E.modo = 'fim'; E.terminou = true; E.primeira = false;
    limparInput();
    p.vx = 0;
    som.tocar('fim');
    tremer(8);
    banner('FIM DE JOGO', 'você chegou ao contato', 3.4, '#7ce38b');
    var r = resultado();
    setTimeout(function () {
      if (E.modo !== 'fim') return;
      abrirPainel(htmlFim(r));
    }, 1300);
  }

  function resultado() {
    var t = E.crono;
    var bonus = Math.max(0, Math.round((420 - t) * 5));
    var total = Math.max(0, E.pontos + bonus - E.mortes * 150);
    var todasSkills = E.skills.length === E.skillsTotal, todosTrofeus = E.trofeus.length === E.trofeusTotal;
    var rank = (todasSkills && todosTrofeus && E.mortes === 0) ? 'S'
             : (E.skills.length >= E.skillsTotal - 2 && E.trofeus.length >= 2) ? 'A'
             : (E.skills.length >= E.skillsTotal / 2) ? 'B' : 'C';
    var frases = {
      S: ['Perfeito', 'Pegou todas as skills e troféus sem perder nenhuma vida.'],
      A: ['Muito bom', 'Faltou pouca coisa para pegar tudo.'],
      B: ['Bom', 'Pegou pelo menos metade das skills.'],
      C: ['Dá pra melhorar', 'As skills ficam em cima dos cartões, vale procurar com calma.']
    };
    var recorde = 0, novo = false;
    try {
      recorde = +localStorage.getItem('intelektus.recorde') || 0;
      if (total > recorde) { localStorage.setItem('intelektus.recorde', String(total)); novo = recorde > 0; recorde = total; }
    } catch (e) { recorde = total; }
    return { tempo: t, bonus: bonus, total: total, rank: rank, frase: frases[rank], recorde: recorde, novo: novo };
  }

  function htmlControles() {
    return temToque
      ? '<ul class="controles"><li><kbd>◀</kbd><kbd>▶</kbd> anda</li><li><kbd>▲</kbd> pula, 2× no ar</li><li><kbd>▼</kbd> desce, no ar dá soco</li></ul>'
      : '<ul class="controles"><li><kbd>←</kbd><kbd>→</kbd> anda</li><li><kbd>espaço</kbd> pula, 2× no ar</li><li><kbd>↓</kbd> desce, no ar dá soco</li><li><kbd>P</kbd> pausa</li><li><kbd>M</kbd> som</li></ul>';
  }

  function htmlPausa() {
    var f = M.fases[E.faseAtual];
    return '<p class="kicker">Pausa</p>' +
      '<h2 id="painelTitulo">Jogo pausado</h2>' +
      '<p class="sub">Você está na fase ' + E.faseAtual + (f ? ' (' + f.nome + ')' : '') + ', com ' + milhar(E.pontos) + ' pontos em ' + tempo(E.crono) + '.</p>' +
      htmlControles() +
      '<div class="qualidade" role="group" aria-label="Qualidade gráfica"><span>Qualidade</span>' +
        '<button type="button" data-q="auto">Automática</button>' +
        '<button type="button" data-q="alto">Alta</button>' +
        '<button type="button" data-q="medio">Média</button>' +
        '<button type="button" data-q="baixo">Baixa</button>' +
        '<em class="qualidade-agora"></em>' +
      '</div>' +
      '<div class="painel-botoes">' +
        '<button type="button" class="btn btn-primario" data-p="continuar">▶ Continuar</button>' +
        '<button type="button" class="btn btn-ghost" data-p="reiniciar">↻ Recomeçar</button>' +
        '<button type="button" class="btn btn-ghost" data-p="sair">Sair e ler</button>' +
      '</div>';
  }

  function htmlFim(r) {
    var chips = E.listaSkills.map(function (n) {
      return '<span class="' + (E.skills.indexOf(n) >= 0 ? 'ok' : '') + '">' + n + '</span>';
    }).join('');
    function item(rotulo, valor) { return '<div><dt>' + rotulo + '</dt><dd>' + valor + '</dd></div>'; }
    return '<p class="kicker">Fim de jogo</p>' +
      '<h2 id="painelTitulo">Você chegou ao fim</h2>' +
      '<div class="rank"><span class="rank-letra">' + r.rank + '</span><p><b>' + r.frase[0] + '</b>' + r.frase[1] + '</p></div>' +
      '<dl class="placar">' +
        item('Tempo', tempo(r.tempo)) +
        item('Pontos', milhar(r.total)) +
        item('Bits', E.bits + '/' + E.bitsTotal) +
        item('Bugs esmagados', E.bugs + '/' + E.bugsTotal) +
        item('Skills', E.skills.length + '/' + E.skillsTotal) +
        item('Troféus', E.trofeus.length + '/' + E.trofeusTotal) +
        item('Mortes', E.mortes) +
        item(r.novo ? 'Novo recorde!' : 'Recorde', milhar(r.recorde)) +
      '</dl>' +
      '<div class="chips">' + chips + '</div>' +
      '<p class="sub">Obrigado por jogar! O botão abaixo abre o WhatsApp para falar com a gente.</p>' +
      '<div class="painel-botoes">' +
        '<a class="btn btn-primario" href="https://api.whatsapp.com/send/?phone=557199088651&text=Ol%C3%A1%21%20Acabei%20de%20jogar%20no%20site%20da%20Intelektus%20e%20quero%20falar%20sobre%20um%20projeto.&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer">✉ Falar com a gente</a>' +
        '<button type="button" class="btn btn-ghost" data-p="reiniciar">↻ Jogar de novo</button>' +
        '<button type="button" class="btn btn-ghost" data-p="sair">Ler o site</button>' +
      '</div>';
  }

  var NOME_NIVEL = { alto: 'alta', medio: 'média', baixo: 'baixa' };
  function atualizarQualidade() {
    if (!Q || !caixa) return;
    caixa.querySelectorAll('[data-q]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.q === Q.escolha ? 'true' : 'false');
    });
    var agora = caixa.querySelector('.qualidade-agora');
    if (agora) agora.textContent = Q.escolha === 'auto' ? 'agora: ' + NOME_NIVEL[Q.nivel] : '';
  }

  function abrirPainel(html) {
    if (!caixa || !painel) return;
    caixa.innerHTML = html;
    painel.hidden = false;
    atualizarQualidade();
    var b = caixa.querySelector('button, a');
    if (b) b.focus({ preventScroll: true });
  }

  function fecharPainel() { if (painel) painel.hidden = true; }

  if (caixa) {
    caixa.addEventListener('click', function (e) {
      var bq = e.target.closest('[data-q]');
      if (bq && Q) { Q.escolher(bq.dataset.q); atualizarQualidade(); som.tocar('clique'); return; }
      var b = e.target.closest('[data-p]');
      if (!b) return;
      som.tocar('clique');
      var acao = b.dataset.p;
      if (acao === 'continuar') continuar();
      else if (acao === 'reiniciar') reiniciar();
      else if (acao === 'sair') sair();
    });
  }

  function alternarSom() {
    var mudo = som.alternar();
    if (btnSom) {
      btnSom.setAttribute('aria-pressed', mudo ? 'true' : 'false');
      btnSom.setAttribute('aria-label', mudo ? 'Som desligado' : 'Som ligado');
    }
  }
  if (btnSom) {
    btnSom.setAttribute('aria-pressed', som.mudo ? 'true' : 'false');
    btnSom.addEventListener('click', function () { alternarSom(); btnSom.blur(); });
  }
  if (btnPausa) btnPausa.addEventListener('click', function () { pausar(); });

  function atualizarRotulos() {
    var txt = (E.partida && !E.terminou && E.modo === 'fora') ? '▶ Continuar' : '▶ Jogar';
    document.querySelectorAll('.rotulo-jogar').forEach(function (el) { el.textContent = txt; });
  }

  /* ==========================================================
     INÍCIO
     ========================================================== */
  function iniciar() {
    M.preparar();
    ajustarTamanho();
    redimensionar();
    /* as entidades existem já na leitura: a cena 3D mostra bits,
       skills, troféus e bugs antes de o jogo começar */
    povoarMundo();
    colocarNoPouso(0);
    montarTrilho();
    atualizarHUD();
    window.addEventListener('resize', redimensionar);
    if (Q) Q.aoMudar(function () { redimensionar(); if (E.modo === 'pausado' && painel && !painel.hidden) atualizarQualidade(); });
    window.addEventListener('load', pedirMedida);
    if (window.ResizeObserver) new ResizeObserver(pedirMedida).observe(main);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { pedirMedida(); });
    }
    requestAnimationFrame(laco);
  }

  document.querySelectorAll('[data-acao="jogar"]').forEach(function (b) {
    b.addEventListener('click', function () { jogar(); });
  });

  IQ.jogo = {
    jogar: jogar, pausar: pausar, sair: sair, reiniciar: reiniciar,
    estado: E, jogador: p
  };
  /* o array de entidades é trocado a cada partida: expõe sempre o atual */
  Object.defineProperty(IQ.jogo, 'entidades', { get: function () { return E.entidades; } });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
