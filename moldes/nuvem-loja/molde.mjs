// Molde nuvem-loja: o corpo da página inicial da Nuvemshop (www.nuvemshop.com.br), clonado pela captura renderizada
// em 02/11/2026. As mesmas peças montam as duas versões:
//   modo 'origem'  → textos, ícones e mídias da própria referência (origem.json): é o que a prova compara com a captura;
//   modo produto   → o conteúdo da página do produto da VisionX (ctx de gerador/paginas-produto.mjs), sem tirar nada.
// A marcação é a da referência (classes wg-hp-*, Bootstrap), e o CSS escopado dela (molde.css) faz o tamanho, o espaço
// e a composição. A roupa do produto (cores, ênfase, hero de tela inteira, grades do celular) mora em acabamento.css.
import { icone } from '../_icones.mjs';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// print de 1440px ganha a versão de 800px (<nome>-800.webp, ao lado) quando ela existe
const SITE = fileURLToPath(new URL('../../site', import.meta.url));
const fontes = (src, sizes) => {
  const menor = String(src || '').replace(/\.webp$/, '-800.webp');
  return menor !== src && src.startsWith('/') && existsSync(SITE + menor) ? ` srcset="${menor} 800w, ${src} 1440w" sizes="${sizes}"` : '';
};

export const meta = {
  id: 'nuvem-loja',
  referencia: 'https://www.nuvemshop.com.br/',
  captura: '~/.jarvis/visionx/clones/capturas/nuvemshop',
  // o menu da referência fica sobre a hero (seção 0, omitida): nenhuma seção comparada traz o topo do chassi
  topoDoChassi: { 1440: 0, 390: 0 },
  secoes: [
    { idx: 0, tipo: 'hero em vídeo + faixa de marcas', omitida: 'hero montada por script (texto e vídeo em position:fixed fora da seção, quadro depende do instante), aviso de cookies por cima e faixa "+180 mil marcas" com fotos e logos de lojas clientes reais; no produto a hero é refeita na mesma composição com o print real' },
    { idx: 1, tipo: 'bento de 4 cartões com foto (trilho no celular)' },
    { idx: 2, tipo: 'acordeão de passos + palco com a loja de demonstração' },
    { idx: 3, tipo: 'vitrine de lojas', omitida: 'vitrine de lojas reais de clientes da referência' },
    { idx: 4, tipo: 'faixa escura centrada com mídia (IA)' },
    { idx: 5, tipo: 'painéis presos na rolagem', omitida: 'painéis presos pela rolagem com o texto em opacidade 0 dirigido por script e 2 de 4 fundos em vídeo; a captura não tem um estado fixo' },
    { idx: 6, tipo: 'cartão dividido + fileira de 5 diferenciais' },
    { idx: 7, tipo: 'grade de números e foto', omitida: 'números de mercado da referência (+720 apps, +2.000 especialistas) e foto de pessoa; a captura de 1440 desta seção saiu em branco' },
    { idx: 8, tipo: 'planos', omitida: 'preços dos planos da referência; o HotelGestão não publica preço nesta página' },
    { idx: 9, tipo: 'chamada final com mídia larga' },
  ],
};

const ANIM = ' style="transform: translateY(var(--motion-translateY)); opacity: 1; --motion-translateY: 0px;"';
const SETA = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SETA_FAQ = '<svg class="mx-faq-seta" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

const e = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sec = (D, idx) => (D.origem ? ` data-mx-secao="${idx}"` : '');
const idDe = (b) => (b && b.id ? ` id="${b.id}"` : '');
const alvo = (l) => (l.externo ? ' target="_blank" rel="noopener"' : '') + (l.rel ? ` rel="${l.rel}"` : '') + (l.target ? ` target="${l.target}"` : '');
// botão: na referência alguns são <button> (abrem formulário); no produto todo botão é link de verdade, com a mesma classe
const botao = (b, classe) => (b.href
  ? `<a role="button" class="btn ${classe}" href="${e(b.href)}"${alvo(b)}>${e(b.texto)}</a>`
  : `<button type="button" class="btn ${classe}">${e(b.texto)}</button>`);

// ---------- hero (só no produto: a da referência é montada por script) ----------
function hero(D) {
  const h = D.hero;
  return `<section class="wg-hp mx-hero" aria-labelledby="mx-hero-titulo">${h.midia}<div class="mx-hero-veu" aria-hidden="true"></div>`
    + `<div class="container mx-hero-conteudo">${h.antes}`
    + `<h1 id="mx-hero-titulo" class="mx-hero-titulo">${e(h.h1)}</h1>`
    + `<p class="mx-hero-lede">${e(h.lede)}</p>${h.oferta ? `<p class="vxp-oferta mx-oferta">${e(h.oferta)}</p>` : ''}`
    + `<div class="d-flex flex-wrap gap-2 mx-hero-botoes">${botao(h.cta, 'section-btn btn-lg btn-primary on-dark')}${botao(h.link2, 'section-btn btn-lg btn-primary inverse')}</div>`
    + `</div></section>`;
}

// ---------- seção 1: bento de cartões com foto ----------
function bento(D, b, idx) {
  const cartao = (c, i) => `<div class="js-hp-feature-card features-carousel-slide section-animate col-12 col-md-6 ${i % 2 ? 'is-right' : 'is-left'}" data-index="${i}" data-position="${i % 2 ? 'right' : 'left'}"${ANIM}><div class="feature-card">`
    + `<div class="feature-card-bg" aria-hidden="true"><img${c.img ? ` src="${e(c.img)}"` : ''}${c.srcset ? ` srcset="${e(c.srcset)}" sizes="${e(c.sizes)}"` : ''} alt="${e(c.alt)}"${c.w ? ` width="${c.w}" height="${c.h}"` : ''} loading="lazy" decoding="async" class="feature-card-bg-img"></div>`
    + `<div class="feature-card-overlay"></div><a href="${e(c.href)}" class="feature-card-link"${alvo(c)} aria-label="${e(c.titulo)}"></a>`
    + `<div class="feature-card-content text-white"><div class="d-flex flex-column"><h3 class="h3 fw-bold feature-card-title mb-0">${e(c.titulo)}</h3><p class="h5 fw-normal feature-card-description">${e(c.texto)}</p></div>`
    + `<a href="${e(c.href)}" class="feature-card-arrow"${alvo(c)} aria-label="${e(c.rotuloLink || c.titulo)}">${b.seta}</a></div></div></div>`;
  const linhas = [];
  for (let i = 0; i < b.cards.length; i += 2) linhas.push(`<div class="js-hp-features-row features-row row g-2 g-md-3 mb-2 mb-md-3">${b.cards.slice(i, i + 2).map((c, k) => cartao(c, i + k)).join('')}</div>`);
  return `<section class="js-hp-section wg-hp wg-hp-features section-padding hp-section-ready${D.origem ? '' : ' mx-bento'}"${idDe(b)} aria-labelledby="${b.id || 'hp-features'}-title"${sec(D, idx)}>`
    + `<div class="wg-hp-features-header">${b.olho ? `<p class="mx-olho">${e(b.olho)}</p>` : ''}<h2 id="${b.id || 'hp-features'}-title" class="section-animate fw-normal wg-hp-features-title mb-2 h1"${ANIM}>${b.h2}</h2></div>`
    + `<div class="wg-hp-features-slider"><div class="js-hp-features-carousel features-carousel"><div class="features-carousel-track">`
    + `<div class="d-none d-md-block features-carousel-edge features-carousel-edge--left" aria-hidden="true"></div><div class="d-none d-md-block features-carousel-edge features-carousel-edge--right" aria-hidden="true"></div>`
    + `<div class="js-hp-features-list features-carousel-list">${linhas.join('')}</div></div></div></div></section>`;
}

// ---------- seção 2: acordeão de passos + palco ----------
function acordeao(D, a) {
  const passo = (p, i, mob) => `<div class="${mob ? '' : 'js-hp-storefront-step '}wg-hp-storefront-step${mob ? ' px-3' : (i === 0 ? ' is-active' : '')}" data-step="${i}"${p.tela != null ? ` data-tela="${p.tela}"` : ''}>`
    + `<h3 class="wg-hp-storefront-step-title h5 mb-2 mb-sm-0">${D.origem ? '' : `<button type="button" class="mx-passo" aria-expanded="${i === 0}">`}${e(p.titulo)}${D.origem ? '' : '</button>'}</h3>`
    + `<div class="wg-hp-storefront-step-content"><p class="wg-hp-storefront-step-description mb-0 fw-medium">${e(p.texto)}</p></div><div class="wg-hp-storefront-step-divider"></div></div>`;
  const cab = (classeH) => `<div class="wg-hp-storefront-header"><div class="wg-hp-storefront-tagline mb-3">${e(a.olho)}</div><h2${classeH.includes('h2') ? ` id="${a.id || 'hp-storefront'}-title"` : ''} class="${classeH}">${a.h2}</h2></div>`;
  const cta = botao(a.botao, 'section-btn btn-primary');
  // no produto não há bloco só do celular: o mesmo corpo serve às duas larguras (o CSS da referência já empilha
  // abaixo de 992px, com o palco em cima), e o texto dos recursos aparece uma vez só na página
  const corpoCel = D.origem
    ? `<div class="container d-flex d-lg-none flex-column wg-hp-storefront-m-body position-relative z-3">${cab('wg-hp-storefront-title h3 fw-normal mb-3')}<div class="mt-n3 mb-3">${cta}</div>`
      + a.passos.map((p, i) => passo(p, i, true) + (a.mocks[i] || '')).join('') + `</div>`
    : '';
  return `<section class="js-hp-section js-hp-storefront wg-hp wg-hp-storefront hp-section-ready${D.origem ? '' : ' mx-acordeao'}"${idDe(a)} aria-labelledby="${a.id || 'hp-storefront'}-title"${sec(D, 2)}>`
    + `<div class="js-hp-storefront-track wg-hp-storefront-track"><div class="js-hp-storefront-viewport wg-hp-storefront-viewport">`
    + `<div class="container ${D.origem ? 'd-none d-lg-flex' : 'd-flex'} wg-hp-storefront-body position-relative z-3"><div class="js-hp-storefront-steps wg-hp-storefront-steps d-flex flex-column">`
    + cab('js-hp-storefront-title wg-hp-storefront-title h2 fw-normal mb-3') + a.passos.map((p, i) => passo(p, i, false)).join('') + `<div class="mt-4">${cta}</div></div>`
    + `<div class="js-hp-storefront-stage wg-hp-storefront-stage"${a.palcoEstilo ? ` style="${a.palcoEstilo}"` : ''}>${a.palco}</div></div>`
    + corpoCel + `</div></div></section>`;
}

// ---------- seção 4: faixa escura centrada com mídia ----------
function faixaIa(D, f) {
  return `<section class="js-hp-section wg-hp wg-hp-lumi${D.origem ? '' : ' mx-ia'}"${idDe(f)} aria-labelledby="${f.id || 'hp-lumi'}-title"${sec(D, 4)}>`
    + `<div class="js-hp-animate wg-decoration wg-decoration--blob-bottom-center wg-decoration--multi-gradient is-visible" aria-hidden="true" style="${f.decoEstilo}"></div>`
    + `<div class="wg-hp-lumi-top-gradient" aria-hidden="true"></div><div class="wg-hp-lumi-bottom-gradient" aria-hidden="true"></div>`
    + `<div class="container wg-hp-lumi-inner"><div class="row"><div class="col-md-6 offset-md-3 text-center">`
    + `<h2 id="${f.id || 'hp-lumi'}-title" class="js-hp-animate wg-hp-lumi-title is-visible">${f.h2}</h2>`
    + `<p class="js-hp-animate wg-hp-lumi-description is-visible">${e(f.texto)}</p>`
    + `<div class="js-hp-animate wg-hp-lumi-actions section-btn-group justify-content-center d-flex flex-wrap gap-3 is-visible${D.origem ? '' : ' mx-ia-botoes'}">${f.botoes.map((b, i) => botao(b, `section-btn btn-lg ${i ? 'btn-primary inverse' : 'btn-primary'}`)).join('')}</div>`
    + `</div></div><div class="js-hp-animate wg-hp-lumi-media is-visible"${D.origem ? ' aria-hidden="true"' : ''}>${f.midia}</div></div></section>`;
}

// ---------- seção 6: cartão dividido + fileira de diferenciais ----------
function dividido(D, m) {
  return `<section class="js-hp-section wg-hp wg-hp-next${D.origem ? '' : ' mx-motivos'}"${idDe(m)} aria-labelledby="${m.id || 'hp-next'}-title"${sec(D, 6)}>`
    + `<div class="container"><div class="wg-hp-next-card d-flex overflow-hidden"><div class="wg-hp-next-card-left position-relative"${m.fundoEsq ? ` style="background-image: url('${m.fundoEsq}')"` : ''}>`
    + `<div class="wg-hp-next-content d-flex flex-column align-items-start h-100 position-relative z-1 justify-content-end justify-content-lg-center">`
    + `<span class="wg-hp-next-eyebrow h6 gap-2">${e(m.olho)}</span>`
    + `<h2 id="${m.id || 'hp-next'}-title" class="js-hp-animate wg-hp-next-title h2 hp-animate-init is-visible"><span class="d-block">${e(m.h2a)}</span>${m.h2b ? `<em class="d-block font-serif">${e(m.h2b)}</em>` : ''}</h2>`
    + `<p class="js-hp-animate wg-hp-next-description weight-normal mb-0 hp-animate-init is-visible">${e(m.texto)}</p>`
    + botao(m.botao, 'section-btn js-hp-animate wg-hp-next-cta btn-primary inverse btn-lg mt-4 hp-animate-init is-visible')
    + `</div></div><div class="wg-hp-next-card-right d-none d-lg-block"${m.fundoDir ? ` style="background-image: url('${m.fundoDir}')"` : ''}${m.midiaDir ? '' : ' aria-hidden="true"'}>${m.midiaDir || ''}</div></div></div>`
    + `<div class="container"><div class="wg-hp-next-features d-flex">`
    + m.itens.map((it) => `<div class="wg-hp-next-feature d-flex flex-column"><div class="d-flex flex-shrink-0" aria-hidden="true">${it.svg}</div><div class="d-flex flex-column gap-3">`
      + `<${D.origem ? 'p' : 'h3'} class="wg-hp-next-feature-title h5 mb-0">${it.titulo.split('|').map(e).join('<br class="d-md-block">')}</${D.origem ? 'p' : 'h3'}><p class="wg-hp-next-feature-description small mb-0">${e(it.texto)}</p></div></div>`).join('')
    + `</div></div></section>`;
}

// ---------- seção 9: chamada final com mídia larga ----------
function chamada(D, c) {
  return `<section class="js-hp-section wg-hp wg-hp-pre-footer section-padding pb-0 hp-section-ready${D.origem ? '' : ' mx-cta'}" aria-labelledby="hp-pre-footer-title"${sec(D, 9)}>`
    + `<div class="pre-footer-header d-flex flex-column"><h2 id="hp-pre-footer-title" class="h1 d-flex flex-column pre-footer-title section-animate mb-0"${ANIM}><span class="d-block">${e(c.h2a)}</span><span class="d-block font-serif">${e(c.h2b)}</span></h2>`
    + (c.texto ? `<p class="mx-cta-texto">${e(c.texto)}</p>` : '')
    + `<div class="d-flex flex-column flex-sm-row gap-2 section-animate mt-4"${ANIM}>${botao(c.botao, 'section-btn btn-primary btn-lg')}${botao(c.botao2, 'btn-secondary btn-lg')}</div></div>`
    + `<div class="container"><div class="d-flex flex-column pre-footer-content"><div class="w-100 mx-auto pre-footer-video-container section-animate" style="transform: translateY(var(--motion-translateY)) scale(var(--motion-scale)); opacity: 1; --motion-translateY: 0px; --motion-scale: 1;">`
    + `<div class="pre-footer-video-wrapper"${D.origem ? ' aria-hidden="true"' : ''}>${c.midia}</div></div></div></div></section>`;
}

// ---------- peças só do produto, na linguagem da seção 2 (linha fina, título à esquerda) ----------
function artigo(D) {
  const a = D.artigo;
  return `<section class="wg-hp mx-artigo" id="artigo" aria-labelledby="artigo-title"><div class="container mx-artigo-grade">`
    + `<aside class="vxp-toc mx-toc" aria-label="Neste artigo"><strong class="wg-hp-storefront-tagline">Neste artigo</strong><ol>${a.indice}</ol></aside>`
    + `<article class="vxp-artigo"><div class="wg-hp-storefront-tagline mb-3">Artigo</div><h2 id="artigo-title" class="h2 fw-normal">${e(a.titulo)}</h2><p class="vxp-meta">Por VisionX · Atualizado em <time datetime="${a.data}">${a.dataExtenso}</time></p>${a.corpo}</article>`
    + `</div></section>`;
}

function faq(D) {
  const f = D.faq;
  const vis = 5;
  const resto = f.itens.length - vis;
  return `<section class="wg-hp mx-faq" id="perguntas" aria-labelledby="perguntas-title"><div class="container mx-faq-grade">`
    + `<div class="wg-hp-storefront-header"><div class="wg-hp-storefront-tagline mb-3">Perguntas frequentes</div><h2 id="perguntas-title" class="h2 fw-normal">${e(f.h2)}</h2></div>`
    + `<div class="mx-faq-lista">` + f.itens.map((q, i) => `<details class="question-wrapper${i >= vis ? ' mx-faq-extra' : ''}" name="faq"><summary class="question"><h3 class="h5 question-title">${e(q.p)}</h3>${SETA_FAQ}</summary><div class="answer"><p>${e(q.r)}</p></div></details>`).join('')
    + (resto > 0 ? `<button type="button" class="btn btn-secondary mx-faq-mais" aria-expanded="false">Ver mais perguntas (+${resto})</button>` : '')
    + `</div></div></section>`;
}

// ---- produto → as mesmas peças ----
function dados(ctx) {
  const { p, esc, comLinks, tabelaHtml, slugId, midia = {} } = ctx;
  const telas = midia.telas || [];
  const tela = (k) => telas.find((t) => t.chave === k) || telas[0];
  const img = (t, classe, sizes, extra = '') => (t ? `<img class="${classe}" src="${t.src}"${fontes(t.src, sizes)} alt="${esc(t.alt)}" width="${t.w || 1440}" height="${t.h || 904}"${extra}>` : '');
  const trilha = `<nav class="vxp-trilha mx-trilha" aria-label="Trilha"><a href="/">VisionX</a> <span aria-hidden="true">/</span> <a href="${ctx.grupoHref}">${esc(ctx.grupoNome)}</a> <span aria-hidden="true">/</span> <span>${esc(p.nome)}</span></nav>`;
  const logo = ctx.logo ? `<img class="mx-logo" src="${ctx.logo}" alt="Logo do ${esc(p.nome)}" width="56" height="56">` : '';
  const heroT = midia.hero || tela('mapa');
  const cel = tela('celular');
  const heroMidia = heroT
    ? `<picture class="mx-hero-midia">${cel && cel !== heroT ? `<source media="(max-width: 47.99rem)" srcset="${cel.src}">` : ''}<img src="${heroT.src}"${fontes(heroT.src, '100vw')} alt="${esc(heroT.alt)}" width="${heroT.w || 1440}" height="${heroT.h || 904}" fetchpriority="high" decoding="async"></picture>`
    : '';
  const acaoLink = { texto: ctx.acao.rotulo, href: ctx.acao.href, externo: ctx.acao.externo };
  // print do palco que acompanha cada recurso: só troca quando há tela verdadeira daquele recurso
  const telaDoRecurso = (t) => (/mapa/i.test(t) ? 'mapa' : /caixa|pix|cobran|financ/i.test(t) ? 'caixa' : /ficha|fnrh|reserva|whats|h[oó]spede/i.test(t) ? 'reservas' : null);
  const idxTela = (k) => telas.findIndex((t) => t.chave === k);
  const palco = telas.length
    ? `<div class="mx-palco">${telas.filter((t) => t.chave !== 'celular').map((t, i) => img(t, `mx-print${i === 0 ? ' is-on' : ''}`, '(min-width: 62rem) 60vw, 92vw', ` data-tela="${idxTela(t.chave)}" loading="lazy" decoding="async"`)).join('')}</div>`
    : '';
  const cartaoDe = (o) => {
    const arq = { meuescritorio: 'advocacia' }[o.slug] || o.slug;
    const c = `/img/cartoes/${arq}.webp`;
    return existsSync(SITE + c) ? c : (o.iconeSrc || '');
  };
  const D = {
    origem: false,
    hero: { antes: trilha + logo, h1: ctx.h1, lede: ctx.lede, oferta: ctx.oferta?.texto, cta: acaoLink, link2: { texto: 'Ver os recursos', href: '#recursos' }, midia: heroMidia },
    recursos: {
      id: 'recursos', olho: 'Recursos', h2: `O que o <span class="font-serif">${esc(p.nome)}</span> faz`,
      passos: ctx.recursos.map((r) => { const k = telaDoRecurso(r.titulo); const i = k ? idxTela(k) : -1; return { titulo: r.titulo, texto: r.texto, tela: i >= 0 ? i : null }; }),
      botao: acaoLink, palco,
    },
    artigo: ctx.art ? {
      titulo: ctx.art.titulo_artigo, data: ctx.data, dataExtenso: ctx.dataExtenso,
      indice: ctx.secoes.map((s) => `<li><a href="#${slugId(s.h2)}">${esc(s.h2)}</a></li>`).join('') + (ctx.faq.length ? '<li><a href="#perguntas">Perguntas frequentes</a></li>' : ''),
      corpo: ctx.secoes.map((s) => `<h3 id="${slugId(s.h2)}">${esc(s.h2)}</h3>${s.paragrafos.map((t) => `<p>${comLinks(t)}</p>`).join('')}${s.tabela ? tabelaHtml(s.tabela) : ''}`).join('')
        + `<p class="vxp-veja">Veja também: ${ctx.relLinks}. <a href="/">Página inicial da VisionX</a>.</p>`,
    } : null,
    motivos: ctx.motivos.length ? {
      id: 'motivos', olho: 'Diferenciais', h2a: `Por que escolher o ${p.nome}`, h2b: '', texto: p.resumo, botao: acaoLink,
      midiaDir: img(tela('reservas'), 'mx-print-lado', '(min-width: 62rem) 40vw, 1px', ' loading="lazy" decoding="async"'),
      itens: ctx.motivos.map((m) => ({ svg: icone(m.titulo, 32), titulo: m.titulo, texto: m.texto })),
    } : null,
    faq: ctx.faq.length ? { h2: `Perguntas frequentes sobre o ${p.nome}`, itens: ctx.faq } : null,
    ia: {
      id: 'pergunte', h2: '<span class="d-block">Quer uma segunda opinião?</span> <span class="d-block font-serif">Pergunte a uma IA.</span>',
      texto: `Faça a pergunta sobre o ${p.nome} direto no assistente que você já usa:`,
      decoEstilo: '--wg-decoration-color:#1a0d0700;--wg-decoration-color-2:#c2410c33;--wg-decoration-color-3:#8f2c0666;--wg-decoration-color-4:#f08a4b7a;--wg-decoration-opacity:1;--wg-decoration-blur:2px;',
      botoes: [['ChatGPT', `https://chatgpt.com/?q=${ctx.q}`], ['Google IA', `https://www.google.com/search?udm=50&q=${ctx.q}`], ['Perplexity', `https://www.perplexity.ai/search?q=${ctx.q}`]]
        .map(([texto, href]) => ({ texto, href, rel: 'noopener nofollow', target: '_blank' })),
      midia: img(tela('caixa'), 'mx-print-ia', '(min-width: 62rem) 70vw, 92vw', ' loading="lazy" decoding="async"'),
    },
    outros: ctx.outros.length ? {
      id: 'outros', olho: ctx.grupoNome, h2: 'Outros produtos da VisionX', seta: SETA,
      cards: ctx.outros.map((o) => ({ img: cartaoDe(o), ...(cartaoDe(o).startsWith('/img/cartoes/') ? { w: 1254, h: 1254 } : {}), alt: `Tela do ${o.nome}`, href: `/produtos/${o.slug}/`, titulo: o.nome, texto: o.resumo, rotuloLink: `Conhecer o ${o.nome}` })),
    } : null,
    cta: {
      h2a: 'Conheça o', h2b: p.nome, texto: p.resumo, botao: acaoLink, botao2: { texto: 'Falar com a VisionX', href: '/#contato' },
      midia: img(tela('mapa'), 'mx-print-cta', '(min-width: 62rem) 80vw, 92vw', ' loading="lazy" decoding="async"'),
    },
  };
  return D;
}

// seção 9 na origem: a mídia da referência é um vídeo cujo quadro depende do instante da captura (o poster dela é
// outra imagem). Na prova entra o quadro que a própria captura registrou (prova/quadro9-*.png, recortado da caixa
// 16:9 do vídeo); isso vale só para o modo origem, que nunca é publicado.
const QUADRO9 = '<picture><source media="(max-width: 767.98px)" srcset="quadro9-390.png"><img src="quadro9-1440.png" alt="" style="display:block;width:100%;height:100%;object-fit:cover"></picture>';

function deOrigem(o) {
  return {
    origem: true,
    recursos: { ...o.recursos },
    acordeao: { ...o.acordeao, botao: { texto: o.acordeao.botao.rotulo, href: o.acordeao.botao.href } },
    ia: { ...o.ia, botoes: o.ia.botoes.map((b) => ({ texto: b.rotulo, href: b.href })), midia: `<video class="js-hp-video wg-hp-lumi-video" playsinline="" preload="none" loop="" muted="" poster="${o.ia.poster}"></video>` },
    motivos: { ...o.motivos, botao: { texto: o.motivos.botao } },
    cta: { ...o.cta, botao: { texto: o.cta.botao.rotulo, href: o.cta.botao.href }, botao2: { texto: o.cta.botao2 }, midia: QUADRO9 },
  };
}

// mídia por produto (o chassi usa MIDIA_POR_PRODUTO[slug] || midia[slug]): prints REAIS do sistema com o hotel de
// demonstração "Pousada Vila Aurora" (nomes fictícios), conferidos um a um antes de entrar no repositório público
export const midia = {
  hotelgestao: {
    hero: { chave: 'mapa', src: '/img/moldes/hotelgestao/mapa.webp', alt: 'Mapa de reservas do HotelGestão com os quartos da pousada de demonstração e as estadias de cada dia', w: 1440, h: 904 },
    telas: [
      { chave: 'mapa', rotulo: 'Mapa de reservas', src: '/img/moldes/hotelgestao/mapa.webp', alt: 'Mapa de reservas do HotelGestão com os quartos e as estadias de cada dia', w: 1440, h: 904 },
      { chave: 'reservas', rotulo: 'Reservas', src: '/img/moldes/hotelgestao/reservas.webp', alt: 'Lista de reservas do HotelGestão com hóspede, datas, quarto e situação', w: 1440, h: 904 },
      { chave: 'caixa', rotulo: 'Caixa', src: '/img/moldes/hotelgestao/caixa.webp', alt: 'Caixa do HotelGestão com entradas, saídas e o saldo do operador', w: 1440, h: 904 },
      { chave: 'celular', rotulo: 'No celular', src: '/img/moldes/hotelgestao/celular.webp', alt: 'HotelGestão aberto no celular', w: 402, h: 786 },
    ],
  },
};

export function render(ctx) {
  if (ctx.modo === 'origem') {
    const D = deOrigem(ctx);
    // lugar da seção 5 (omitida) com a altura e a sobreposição dela: as vizinhas 4 e 6 encostam nela por 48 a 50 px
    // na referência, e sem o lugar a faixa da borda compararia o fundo errado
    // lugar da seção 5 omitida: guarda a altura e, no computador, as duas fatias da captura que invadem as vizinhas
    // (48 px sobre o pé da seção 4 e 50 px sob o topo da 6), para a prova medir só o que é das seções 4 e 6
    const lugar5 = '<style>.mx-lugar-5{position:relative;z-index:20;height:3960px;margin:-48px 0 -50px;background:url(borda5-topo-1440.png) top center/1440px 48px no-repeat,url(borda5-pe-1440.png) bottom center/1440px 50px no-repeat,#010b23}@media (max-width:767.98px){.mx-lugar-5{height:3736px;z-index:2;background:#010b23;border-radius:0 0 48px 48px}}</style><div class="mx-lugar-5" aria-hidden="true"></div>';
    return [bento(D, D.recursos, 1), acordeao(D, D.acordeao), faixaIa(D, D.ia), lugar5, dividido(D, D.motivos), chamada(D, D.cta)].join('\n');
  }
  const D = dados(ctx);
  return [hero(D), acordeao(D, D.recursos), D.artigo && artigo(D), D.motivos && dividido(D, D.motivos), D.faq && faq(D), faixaIa(D, D.ia), D.outros && bento(D, D.outros, 1), chamada(D, D.cta)].filter(Boolean).join('\n');
}
