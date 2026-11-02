/* ==========================================================
   SITE · comportamento fora do jogo
   Barra de progresso da leitura, seção ativa na nav, número
   gigante de fase e revelação dos blocos ao rolar.
   ========================================================== */
(function () {
  'use strict';
  var semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- número gigante da fase ---------- */
  document.querySelectorAll('section[data-fase]').forEach(function (el) {
    var i = +el.dataset.fase || 0;
    var n = document.createElement('span');
    n.className = 'fase-num';
    n.setAttribute('aria-hidden', 'true');
    n.textContent = String(i).padStart(2, '0');
    el.appendChild(n);
  });

  /* ---------- nav: progresso e seção atual ---------- */
  var barra = document.getElementById('progresso');
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var secoes = links.map(function (a) {
    var href = a.getAttribute('href') || '';
    return href.charAt(0) === '#' ? document.querySelector(href) : null;
  });
  var agendado = false;

  function aoRolar() {
    agendado = false;
    var y = window.scrollY, alt = document.documentElement.scrollHeight - window.innerHeight;
    if (barra) barra.style.width = (alt > 0 ? (y / alt) * 100 : 0) + '%';
    var atual = -1;
    for (var i = 0; i < secoes.length; i++) {
      if (secoes[i] && secoes[i].getBoundingClientRect().top <= window.innerHeight * 0.35) atual = i;
    }
    links.forEach(function (a, i) { a.classList.toggle('ativo', i === atual); });
  }
  window.addEventListener('scroll', function () {
    if (!agendado) { agendado = true; requestAnimationFrame(aoRolar); }
  }, { passive: true });
  aoRolar();

  /* ---------- revelação ao rolar ---------- */
  var alvos = document.querySelectorAll(
    '.fase .kicker, .fase h2, .fase .txt, .lead, .hero-acoes, .hero-stats, .hero-nota, ' +
    '.cartao, .passo, .stack-cartao, .setores li, .contato-item, .rodape-linha, .hero .kicker'
  );
  if (semMovimento || !('IntersectionObserver' in window)) {
    alvos.forEach(function (el) { el.classList.add('dentro'); });
  } else {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('dentro');
        obs.unobserve(e.target);
        if (IQ.efeitos3d && e.target.classList.contains('cartao')) IQ.efeitos3d.entrar(e.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    alvos.forEach(function (el) { el.classList.add('rev'); obs.observe(el); });
  }
})();
