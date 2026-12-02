/* Comportamento do molde nuvem-loja na página vestida (02/11/2026): o acordeão de recursos da Nuvemshop (um passo
   aberto por vez, o palco troca o print pelo data-tela; a referência movia isso pela rolagem, aqui é clique e
   teclado), o "Ver mais perguntas (+N)" com N contado, a reserva do <details name> (abrir uma pergunta fecha a
   outra), o índice do artigo aceso pela rolagem e o revelar ao entrar.
   Sem dependência; respeita "menos movimento"; sem JS, todo o conteúdo continua à vista. */
(function () {
  var raiz = document.querySelector('.mx-nuvem-loja.mx-vestido');
  if (!raiz) return;
  var menos = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- recursos: acordeão + palco ---------- */
  raiz.querySelectorAll('.mx-acordeao').forEach(function (sec) {
    var passos = [].slice.call(sec.querySelectorAll('.js-hp-storefront-step'));
    var prints = [].slice.call(sec.querySelectorAll('.mx-print'));
    if (!passos.length) return;
    var botoes = passos.map(function (p) { return p.querySelector('.mx-passo'); });
    var telaAtual = '0';
    function ir(i, foco) {
      passos.forEach(function (p, k) {
        var on = k === i;
        p.classList.toggle('is-active', on);
        if (botoes[k]) botoes[k].setAttribute('aria-expanded', on ? 'true' : 'false');
      });
      /* passo sem print próprio mantém o print que já está no palco */
      var t = passos[i].getAttribute('data-tela');
      if (t != null && t !== telaAtual) {
        telaAtual = t;
        prints.forEach(function (im) { im.classList.toggle('is-on', im.getAttribute('data-tela') === t); });
      }
      if (foco && botoes[i]) botoes[i].focus();
    }
    botoes.forEach(function (b, k) {
      if (!b) return;
      b.addEventListener('click', function () { ir(k); });
      b.addEventListener('keydown', function (ev) {
        var n = botoes.length;
        if (ev.key === 'ArrowDown') { ev.preventDefault(); ir((k + 1) % n, true); }
        else if (ev.key === 'ArrowUp') { ev.preventDefault(); ir((k - 1 + n) % n, true); }
        else if (ev.key === 'Home') { ev.preventDefault(); ir(0, true); }
        else if (ev.key === 'End') { ev.preventDefault(); ir(n - 1, true); }
      });
    });
    var ini = passos.findIndex(function (p) { return p.classList.contains('is-active'); });
    ir(ini < 0 ? 0 : ini);
  });

  /* ---------- FAQ: ver mais (+N contado) e um aberto por vez ---------- */
  raiz.querySelectorAll('.mx-faq').forEach(function (sec) {
    var botao = sec.querySelector('.mx-faq-mais');
    if (botao) {
      var extras = sec.querySelectorAll('.mx-faq-extra');
      if (!extras.length) botao.remove();
      else {
        botao.textContent = 'Ver mais perguntas (+' + extras.length + ')';
        botao.addEventListener('click', function () {
          sec.classList.add('mx-faq-aberto');
          botao.setAttribute('aria-expanded', 'true');
          var primeira = extras[0].querySelector('summary');
          botao.remove();
          if (primeira) primeira.focus();
        });
      }
    }
    var itens = [].slice.call(sec.querySelectorAll('details'));
    itens.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open) return;
        itens.forEach(function (o) { if (o !== d && o.open) o.open = false; });
      });
    });
    /* link direto para uma pergunta escondida abre as extras */
    function pelaAncora() {
      var h = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (h && sec.contains(h) && h.closest('.mx-faq-extra')) { sec.classList.add('mx-faq-aberto'); if (botao && botao.parentNode) botao.remove(); }
    }
    pelaAncora();
    window.addEventListener('hashchange', pelaAncora);
  });

  /* ---------- índice do artigo aceso pela rolagem ---------- */
  var toc = raiz.querySelector('.mx-toc');
  if (toc) {
    var links = [].slice.call(toc.querySelectorAll('a[href^="#"]'));
    var alvos = links.map(function (a) { return document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))); });
    var pedido = false;
    function acender() {
      pedido = false;
      var meio = window.innerHeight / 2, ativo = -1;
      alvos.forEach(function (al, k) { if (al && al.getBoundingClientRect().top <= meio) ativo = k; });
      links.forEach(function (a, k) {
        var on = k === ativo;
        a.classList.toggle('mx-aceso', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(acender); } }, { passive: true });
    acender();
  }

  /* ---------- revelar ao entrar (só depois do script: sem JS tudo aparece) ---------- */
  if ('IntersectionObserver' in window) {
    var grupos = [
      '.mx-acordeao .wg-hp-storefront-header', '.mx-acordeao .mx-palco',
      '.mx-artigo .mx-toc', '.mx-artigo .vxp-artigo',
      '.wg-hp-next-card', '.wg-hp-next-feature',
      '.mx-faq .wg-hp-storefront-header', '.mx-faq .question-wrapper',
      '.wg-hp-lumi-inner', '.wg-hp-lumi-media',
      '.wg-hp-features-header', '.feature-card',
      '.pre-footer-header', '.pre-footer-video-container'
    ];
    var els = [].slice.call(raiz.querySelectorAll(grupos.join(',')));
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('mx-visto'); obs.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el, i) {
      /* o que já está na tela na carga não pisca */
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) return;
      el.classList.add('mx-revelar');
      el.style.setProperty('--i', String(i % 6));
      obs.observe(el);
    });
    raiz.classList.add('mx-js');
  }
})();
