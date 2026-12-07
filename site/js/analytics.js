/* ============================================================
   VisionX — camada de medicao
   ------------------------------------------------------------
   O site nao tinha NENHUMA medicao: nem analytics, nem pixel.
   Sem isso nao da para saber de onde vem visita, qual servico
   e procurado, nem se o formulario de contato converte.

   Este arquivo nao escolhe fornecedor. Ele:
     1. empurra todo evento para window.dataLayer (padrao GTM);
     2. repassa para gtag() quando o GA4 estiver presente;
     3. carrega o gtag.js sozinho quando GA4_ID for preenchido.

   ATIVO desde 08/09/2026: propriedade "VisionX" (properties/553096510),
   fluxo de dados web "visionxma.com", ID de metrica preenchido abaixo.
   Propriedade separada da do FroX de proposito — sao negocios diferentes
   e um relatorio nao pode contaminar o outro.

   Se algum dia precisar desligar a medicao, basta esvaziar GA4_ID:
   sem ele o arquivo nao faz requisicao nem cria cookie.

   Regra deste arquivo: medicao nunca pode quebrar a pagina.
   Tudo roda dentro de try/catch.
   ============================================================ */
(function () {
  'use strict';

  var GA4_ID = 'G-WLDYLZDEKX';   /* propriedade "VisionX" (553096510), fluxo visionxma.com */
  var GTM_ID = '';   /* container do GTM, se um dia usarem */

  /* Dominios onde a medicao vale. Fora deles nada e carregado —
     evita poluir o relatorio com localhost e preview de deploy. */
  var DOMINIOS = ['visionxma.com', 'www.visionxma.com'];

  try {
    var host = location.hostname;
    var valido = DOMINIOS.some(function (d) { return host === d; });

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.vxTrack = function (evento, dados) {
      try { window.dataLayer.push(Object.assign({ event: evento }, dados || {})); } catch (e) {}
      try { if (window.gtag) window.gtag('event', evento, dados || {}); } catch (e) {}
    };

    if (!valido) return;

    /* Medicao SEMPRE (ordem do Victor, 07/12/2026: aviso de cookies fora do site,
       "nao ajuda em nada"): estatistica e publicidade ligadas por padrao, base legal
       legitimo interesse, sem nenhum aviso na tela. Unica excecao: quem usou o botao
       "Recusar a medicao" da pagina /privacidade/ (vx-cookie-consent = rejected) fica
       com tudo negado e sem Clarity. */
    var recusou = false;
    try { recusou = localStorage.getItem('vx-cookie-consent') === 'rejected'; } catch (e) {}
    var estado = recusou ? 'denied' : 'granted';
    gtag('consent', 'default', {
      ad_storage: estado, ad_user_data: estado, ad_personalization: estado, analytics_storage: estado
    });

    if (GA4_ID) {
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
      document.head.appendChild(s);
      window.gtag = gtag;
      gtag('js', new Date());
      gtag('config', GA4_ID);
    }

    /* Mapa de cliques e de rolagem: Microsoft Clarity, projeto "VisionX — site"
       (07/12/2026, conta visionxma@gmail.com). Carrega SEMPRE (legitimo interesse),
       salvo quem recusou em /privacidade/. */
    var CLARITY_ID = 'zpfejrb91h';
    var clarityLigado = false;
    function ligarClarity() {
      try {
        if (!CLARITY_ID || clarityLigado) return;
        clarityLigado = true;
        (function (c, l, a, r, i, t, y) {
          c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
          t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
          y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
        })(window, document, 'clarity', 'script', CLARITY_ID);
      } catch (e) {}
    }
    /* Recusa guardada: botao "Recusar a medicao" da pagina de privacidade
       (data-vx-recusar) ou link #cookies. Nega os 4 consentimentos e o Clarity. */
    function recusarMedicao() {
      try { localStorage.setItem('vx-cookie-consent', 'rejected'); } catch (e) {}
      try { gtag('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' }); } catch (e) {}
      try { if (typeof window.clarity === 'function') window.clarity('consent', false); } catch (e) {}
    }
    window.vxRecusarMedicao = recusarMedicao;
    document.addEventListener('click', function (ev) {
      try {
        var el = ev.target && ev.target.closest ? ev.target.closest('[data-vx-recusar], a[href$="#cookies"]') : null;
        if (!el) return;
        ev.preventDefault();
        recusarMedicao();
        var msg = document.querySelector('[data-vx-recusar-msg]');
        if (msg) msg.hidden = false;
        el.setAttribute('aria-pressed', 'true');
        if (el.hasAttribute('data-vx-recusa-rodape')) rotuloRecusaRodape(el, true);
      } catch (e) {}
    });
    /* Link discreto "Recusar medicao" no rodape de toda pagina (07/12/2026):
       a recusa nao pode ficar so em /privacidade/. Chama a mesma recusarMedicao()
       pelo clique acima (data-vx-recusar). Alvo de toque com 44px de altura. */
    function rotuloRecusaRodape(el, recusada) {
      var t = el.querySelector('.text-sm') || el;
      t.textContent = recusada ? 'Medição recusada' : 'Recusar medição';
      el.setAttribute('aria-disabled', recusada ? 'true' : 'false');
    }
    function montarRecusaRodape() {
      try {
        if (document.querySelector('[data-vx-recusar],a[href$="#cookies"]')) return;
        var rodape = document.querySelector('footer');
        if (!rodape) return;
        var st = document.createElement('style');
        st.textContent = '.vx-recusa-rodape{display:inline-flex;align-items:center;min-height:44px;padding:0 .25rem;font-size:.875rem;color:inherit;opacity:.75;text-decoration:underline;text-underline-offset:3px;cursor:pointer}' +
          '.vx-recusa-rodape:hover,.vx-recusa-rodape:focus-visible{opacity:1}.vx-recusa-rodape[aria-disabled=true]{opacity:.6;text-decoration:none;cursor:default}' +
          '.vx-recusa-linha{display:flex;justify-content:center;max-width:100%;padding:0 1rem .5rem}';
        document.head.appendChild(st);
        var a = document.createElement('a');
        a.href = '#cookies';
        a.setAttribute('data-vx-recusar', '');
        a.setAttribute('data-vx-recusa-rodape', '');
        a.className = 'vx-recusa-rodape';
        var d = document.createElement('div');
        d.className = 'text-sm';
        a.appendChild(d);
        rotuloRecusaRodape(a, recusou);
        /* Linha propria, centralizada, no fim do rodape: dentro da fileira de links
           legais ela espremia (65px em 360) e ficava sob os botoes flutuantes. */
        var linha = document.createElement('div');
        linha.className = 'vx-recusa-linha';
        linha.appendChild(a);
        rodape.appendChild(linha);
      } catch (e) {}
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montarRecusaRodape);
    else montarRecusaRodape();
    if (!recusou) ligarClarity();

    if (GTM_ID) {
      var g = document.createElement('script');
      g.async = true;
      g.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
      document.head.appendChild(g);
    }

    /* Eventos que respondem as perguntas do negocio: qual servico
       interessa, e quem tentou falar com a gente. */
    document.addEventListener('click', function (ev) {
      try {
        var a = ev.target && ev.target.closest ? ev.target.closest('a') : null;
        if (!a || !a.href) return;

        if (/wa\.me|whatsapp/i.test(a.href)) {
          window.vxTrack('clique_whatsapp', { destino: a.href });
        } else if (/^mailto:/i.test(a.href)) {
          window.vxTrack('clique_email', { destino: a.href });
        } else if (/\/servicos\//.test(a.href)) {
          window.vxTrack('clique_servico', { servico: a.getAttribute('href') });
        } else if (/\/contact\//.test(a.href)) {
          window.vxTrack('clique_contato', {});
        }
      } catch (e) {}
    }, true);

    document.addEventListener('submit', function (ev) {
      try {
        var f = ev.target;
        if (f && f.tagName === 'FORM') {
          window.vxTrack('envio_formulario', { formulario: f.getAttribute('id') || f.getAttribute('name') || 'sem-nome' });
        }
      } catch (e) {}
    }, true);
  } catch (e) { /* medicao nunca quebra a pagina */ }
})();
