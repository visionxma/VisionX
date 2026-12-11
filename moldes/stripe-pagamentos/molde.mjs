// Molde stripe-pagamentos: o corpo da página Payments da Stripe (stripe.com/br/payments), clonado pela captura
// renderizada em 02/11/2026. As mesmas peças montam as duas versões:
//   modo 'origem'  → textos, ícones e recortes da própria referência (origem.json): é o que a prova compara com a captura;
//   modo produto   → o conteúdo da página do produto da VisionX (ctx de gerador/paginas-produto.mjs), sem tirar nada.
// A marcação é a da referência (Section, Copy, ColumnLayout, Card, SegmentedControl, PricingGrid…) e o CSS escopado dela
// (molde.css) faz o tamanho, o espaço e a composição. As regras da Stripe dependem das classes da raiz
// (MktRoot / MktBody theme--Light flavor--Twilight / #MktContent), por isso as seções vão dentro dessas três caixas.
// A roupa do produto (cores, letra, hero de tela inteira, gradiente em CSS, grades do celular) mora em acabamento.css.
import { icone } from '../_icones.mjs';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// print com versão de 800px (<nome>-800.webp, ao lado) ganha srcset com as larguras reais dos dois arquivos
const SITE = fileURLToPath(new URL('../../site', import.meta.url));
const fontes = (img, sizes) => {
  const menor = String(img.src || '').replace(/\.webp$/, '-800.webp');
  return menor !== img.src && img.src.startsWith('/') && existsSync(SITE + menor) ? ` srcset="${menor} 800w, ${img.src} ${img.w || 1400}w" sizes="${sizes}"` : '';
};

const O = JSON.parse(readFileSync(new URL('./origem.json', import.meta.url), 'utf8'));
const SETA = O.seta;
const ICONE_LISTA = O.precos.listaIcone || O.dev.listaIcone;

export const meta = {
  id: 'stripe-pagamentos',
  referencia: 'https://stripe.com/br/payments',
  captura: '~/.jarvis/visionx/clones/capturas/stripe-payments',
  // a barra de produto da referência (Payments · Visão geral · Recursos…) ocupa os primeiros 56px da hero;
  // na página vestida esse lugar é do cabeçalho do chassi
  topoDoChassi: { 1440: 56, 390: 56 },
  secoes: [
    { idx: 2, tipo: 'hero com gradiente e cartão do checkout' },
    { idx: 3, tipo: 'quatro vantagens com ícone' },
    { idx: 4, tipo: 'logos de clientes', omitida: 'logos de empresas reais clientes da referência; nada de cliente inventado' },
    { idx: 6, tipo: 'checkout animado com depoimento', omitida: 'carrossel animado do checkout da própria referência (canvas e vídeo), depoimento da OpenAI e logos de empresas reais' },
    { idx: 7, tipo: 'tópicos à esquerda + abas com cartão à direita' },
    { idx: 8, tipo: 'pagamentos presenciais', omitida: 'vídeo do leitor de cartão da referência e logos de empresas reais' },
    { idx: 9, tipo: 'Payments Intelligence Suite', omitida: 'gráficos animados com números da referência e depoimento do Slack (pessoa e empresa reais)' },
    { idx: 10, tipo: 'plataforma unificada', omitida: 'números de disponibilidade e certificações da própria referência; nada se inventa' },
    { idx: 11, tipo: 'prêmio Forrester', omitida: 'prêmio de terceiro e depoimento da Shopify (pessoa e empresa reais)' },
    { idx: 12, tipo: 'faixa escura: lista + cartão do editor de código' },
    { idx: 13, tipo: 'chamada "como funciona"' },
    { idx: 14, tipo: 'grade de preços' },
    { idx: 15, tipo: 'cartões de recomendação' },
    { idx: 16, tipo: 'chamada final com dois destaques' },
  ],
};

const e = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sec = (D, idx) => (D.origem ? ` data-mx-secao="${idx}"` : '');
const alvo = (l) => (l.externo ? ' target="_blank" rel="noopener"' : '') + (l.rel ? ` rel="${l.rel}"` : '') + (l.target ? ` target="${l.target}"` : '');

const GUIAS = '<div class="Section__masked"><div class="Section__backgroundMask"><div class=" Section__background "><div class=" Guides " aria-hidden="true"><div class="Guides__container">'
  + '<div class="Guides__guide"></div>'.repeat(5) + '</div></div></div></div></div>';
const secao = (D, idx, classes, miolo, id = '') =>
  `<section${id ? ` id="${id}"` : ''} class=" Section ${classes} Section--hasGuides "${sec(D, idx)}>${GUIAS}<div class="Section__container"><div class="Section__layoutContainer"><div class="Section__layout">${miolo}</div></div></div></section>`;

// botão (variant--Button) e link com seta (variant--Link), como os CtaButton da referência
const cta = (l, variante = 'Button', extra = '') =>
  `<a class=" CtaButton variant--${variante} CtaButton--arrow ${extra}" href="${e(l.href || '#')}"${alvo(l)}>${e(l.texto)}<span class="nobr">&nbsp;${SETA}</span></a>`;

// bloco de texto da referência: olho (Copy__caption), título, corpo e rodapé
function copy(D, c) {
  const T = c.tag || (D.origem ? 'h1' : 'h2');
  const olho = c.olho ? (D.origem ? `<h2 class="Copy__caption">${c.olho}</h2>` : `<p class="Copy__caption">${e(c.olho)}</p>`) : '';
  return `<section class=" Copy variant--${c.variante}${c.classe ? ' ' + c.classe : ''} "${c.estilo ? ` style="${c.estilo}"` : ''}><header class="Copy__header">${c.icone ? `<div class="Copy__icon">${c.icone}</div>` : ''}${olho}<${T} class=" Copy__title "${c.id ? ` id="${c.id}"` : ''}>${c.tituloHtml || e(c.titulo)}</${T}></header>`
    + (c.corpo ? `<div class=" Copy__body ">${c.corpo}</div>` : '')
    + (c.rodape ? `<footer class="Copy__footer">${c.rodape}</footer>` : '') + '</section>';
}
const detalhe = (D, it, estilo = '') => copy(D, { variante: 'Detail', tag: D.origem ? 'h1' : 'h3', icone: it.icone, titulo: it.titulo, corpo: `<p>${it.html || e(it.texto)}</p>`, rodape: it.link ? cta(it.link, 'Link') : '', estilo });

// imagem dentro do cartão: na origem é o recorte da captura (um por largura); no produto é o print real
const quadro = (img, sizes, extra = '') => img.ref
  ? `<picture><source media="(max-width: 600px)" srcset="../ativos/${img.ref}-390.png"><img class="mx-ref" src="../ativos/${img.ref}-1440.png" alt="" style="display:block;width:100%;height:100%;object-fit:cover;object-position:left top"></picture>`
  : `<img class="mx-print" src="${img.src}"${fontes(img, sizes)} alt="${e(img.alt)}" width="${img.w}" height="${img.h}"${extra} decoding="async">`;

function hero(D) {
  const h = D.hero;
  const legenda = D.origem
    ? `<span class="HeroCaption__title"> ${h.caption} <span class="HeroCaption__separator HeroCaption__separator--desktopOnly">·</span><a class=" Link HeroCaption__link " href="#">${h.captionLink}<span class="nobr">&nbsp;${SETA}</span></a></span>`
    : `<span class="HeroCaption__title mx-legenda">${h.antes}</span>`;
  const cartao = D.origem
    ? `<style>@media (max-width: 600px){.mx-stripe-pagamentos .mx-ref-escala{transform:scale(1.08)}}</style><div class=" Card Card--shadowLarge PaymentsHeroAnimationGraphic mx-ref-escala " style="overflow:hidden"><figure class="DomGraphic" style="--aspectRatio:71.02272727272727%;--maxWidth:704px;margin:0"><div class="DomGraphic__heightContainer"></div><div style="position:absolute;inset:0">${quadro({ ref: h.img })}</div></figure></div>`
    : `<div class=" Card Card--shadowLarge PaymentsHeroAnimationGraphic mx-cartao-hero "><figure class="DomGraphic mx-tela" style="--aspectRatio:${(h.midia.h / h.midia.w * 100).toFixed(4)}%;--maxWidth:none;margin:0"><div class="DomGraphic__heightContainer"></div>${quadro(h.midia, '(min-width: 56.25rem) 50vw, 92vw', ' fetchpriority="high"')}</figure></div>`
      + (h.flutua ? `<div class=" Card Card--shadowLarge mx-flutua ">${quadro(h.flutua, '(min-width: 56.25rem) 14vw, 30vw', ' loading="lazy"')}</div>` : '');
  const miolo = `<div class="HeroSection__gradient Gradient"${D.origem ? '' : ' aria-hidden="true"'}><div class="mx-grao"></div></div><div class=" RowLayout ProductHeroSection__layout ">${D.origem ? '<div class="mx-vao-nav" aria-hidden="true"></div>' : ''}<div class=" RowLayout ProductHeroSection__content "><div class=" ColumnLayout " data-columns="2,2" data-columns-tablet="1">`
    + `<div class=" RowLayout " style="--rowLayoutGap: var(--rowLayoutGapNormal)"><div class="HeroCaption "><div class="HeroCaption__container HeroCaption--onLight "><div class="HeroCaption__content">${legenda}</div></div></div>`
    + copy(D, {
      variante: 'Hero', tag: 'h1', titulo: h.h1,
      corpo: `<p>${e(h.lede)}</p>${h.oferta ? `<p class="vxp-oferta mx-oferta">${e(h.oferta)}</p>` : ''}`,
      rodape: `<div class=" CtaGroup CtaGroup--inline Copy__ctaGroup ">${cta(h.cta)}${cta(h.link2, 'Link')}</div>`,
    })
    + `</div><div class="PaymentsHeroAnimation${D.origem ? '' : ' mx-palco'}">${cartao}</div></div></div></div>`;
  return secao(D, 2, `ProductHeroSection ProductHeroSection--contentAngledMarginBottomNormal HeroSection HeroSection--hasGradient theme--Light Section--angleBottom Section--paddingNormal${D.origem ? '' : ' mx-hero'}`, miolo);
}

// seção 3: na referência, quatro vantagens; no produto, os recursos (3 x 3)
function vantagens(D) {
  const v = D.vantagens;
  const cab = v.h2 ? copy(D, { variante: 'Section', olho: v.olho, titulo: v.h2, corpo: v.texto ? `<p>${e(v.texto)}</p>` : '' }) : '';
  return secao(D, 3, `theme--White Section--angleTop Section--paddingNormal Section--paddingTopXXLarge${D.origem ? '' : ' mx-recursos'}`,
    `<div class=" RowLayout " style="--rowLayoutGap: var(--rowLayoutGapXLarge)">${cab}<div><div class=" ColumnLayout${D.origem ? '' : ' mx-grade-recursos'} " data-columns="${D.origem ? '1,1,1,1' : '1,1,1'}">${v.itens.map((it) => detalhe(D, it)).join('')}</div></div></div>`, v.id);
}

// abas da referência (SegmentedControl) trocando o conteúdo de um cartão
function abasCartao(D, g) {
  const botoes = (classe) => g.abas.map((a, i) => D.origem
    ? `<button class="SegmentedControlButton${classe && i === 0 ? ' SegmentedControlButton--active' : ''}">${e(a.rotulo || a)}</button>`
    : `<button type="button" class="SegmentedControlButton${i === 0 ? ' SegmentedControlButton--active' : ''}" role="tab" id="mx-aba-${g.chave}-${i}" aria-controls="mx-painel-${g.chave}-${i}" aria-selected="${i === 0}"${i === 0 ? '' : ' tabindex="-1"'}>${e(a.rotulo)}</button>`).join('');
  const nav = `<nav class="SegmentedControl " data-selection-mode="single"${D.origem ? '' : ` aria-label="${e(g.rotuloAbas)}"`}><div class="SegmentedControl__container"><div class=" HorizontalOverflowContainer " style="--horizontalOverflowSpacing: 16px;"><div class="HorizontalOverflowContainer__track">`
    + `<div class="SegmentedControl__backContainer" aria-hidden="true">${D.origem ? botoes(false) : ''}</div><div class="HorizontalOverflowContainer__items"><div class="SegmentedControl__buttons"${D.origem ? '' : ' role="tablist"'}>${botoes(true)}</div></div></div></div></div></nav>`;
  const paineis = D.origem
    ? quadro({ ref: g.img })
    : g.abas.map((a, i) => `<div class="mx-painel" role="tabpanel" id="mx-painel-${g.chave}-${i}" aria-labelledby="mx-aba-${g.chave}-${i}"${i === 0 ? '' : ' hidden'}>${quadro(a.img, '(min-width: 56.25rem) 38vw, 92vw', ' loading="lazy"')}${a.legenda ? `<p class="mx-legenda-tela">${e(a.legenda)}</p>` : ''}</div>`).join('');
  return `<div class="PaymentMethodHubGlobalPaymentCarousel${D.origem ? '' : ' mx-abas'}">${nav}<div class=" Card Card--shadowMedium PaymentMethodHubGlobalPaymentCarousel__card${D.origem ? '' : ' mx-cartao-telas'} ">${paineis}</div></div>`;
}

// seção 7: na referência, pagamentos globais; no produto, os motivos ao lado das telas do sistema
function ladoALado(D) {
  const g = D.global;
  const cab = copy(D, { variante: 'Section', olho: g.olho, titulo: g.h2, corpo: `<p>${e(g.texto)}</p>`, rodape: g.botao ? cta(g.botao) : '' });
  const esquerda = `<div class=" RowLayout SideBySide__leftRowLayout${D.origem ? '' : ' mx-motivos'} " style="--rowLayoutGap: var(--rowLayoutGapNormal)">${g.itens.map((it) => detalhe(D, it, ' --paddingRight: var(--columnPaddingXLarge); ')).join('')}</div>`;
  const direita = `<div class=" RowLayout SideBySide__rightRowLayout " style="--rowLayoutGap: var(--rowLayoutGapNormal)">${abasCartao(D, g)}</div>`;
  return secao(D, 7, 'theme--Light Section--paddingNormal',
    `<div class=" RowLayout " style="--rowLayoutGap: var(--rowLayoutGapXLarge)">${cab}<div class=" ColumnLayout ColumnLayout--alignTop " data-columns="2,2" data-columns-tablet="1">${esquerda}${direita}</div></div>`, g.id);
}

// seção 12: faixa escura com lista e cartão de borda (na referência, o editor de código)
function escuro(D) {
  const d = D.dev;
  const lista = `<section class=" List " data-column-count="1"><ul class="List__list">${d.lista.map((x) => `<li class=" List__item ListItem ListItem--hasIcon "> ${ICONE_LISTA} <span class="ListItem__label">${D.origem ? `<a class=" Link " href="#">${e(x)}</a><br>` : e(x)}</span></li>`).join('')}</ul></section>`;
  const cartao = D.origem
    ? `<figure class="DeveloperCentricCodeEditor" style="margin:0"><div class=" Card Card--border " style="overflow:hidden;height:539px">${quadro({ ref: d.img })}</div></figure>`
    : `<figure class="DeveloperCentricCodeEditor mx-editor"><div class=" Card Card--border mx-cartao-escuro "><div class="mx-editor-barra" aria-hidden="true"><span></span><span></span><span></span><b>${e(d.cartao.barra)}</b></div><div class="mx-editor-tela">${quadro(d.cartao.img, '(min-width: 56.25rem) 38vw, 92vw', ' loading="lazy"')}</div><figcaption class="mx-editor-rodape"><strong>${e(d.cartao.titulo)}</strong><span>${e(d.cartao.texto)}</span></figcaption></div></figure>`;
  const miolo = '<div class=" StripeSet StripeSet--TopRight StripeSet--layoutIntersecting " aria-hidden="true"><div class=" Stripe Stripe--accentNone Stripe--variantSolid Stripe--insetNormal Stripe--widthFull " aria-hidden="true"></div><div class=" Stripe Stripe--accentNone Stripe--variantSolid Stripe--insetNone Stripe--widthMedium " aria-hidden="true"></div><div class=" Stripe Stripe--accentNone Stripe--variantIntersection Stripe--insetNormal Stripe--widthFull Stripe--intersectionInsetNone Stripe--intersectionWidthMedium" aria-hidden="true"><div class="Stripe__intersection"></div></div></div>'
    + `<div class=" RowLayout " style="--rowLayoutGap: var(--rowLayoutGapXLarge)"><div class=" ColumnLayout ColumnLayout--alignTop " data-columns="2,2" data-columns-tablet="1"><div class=" RowLayout SideBySide__leftRowLayout ">`
    + copy(D, { variante: 'Section', olho: d.olho, titulo: d.h2, corpo: `<p>${e(d.texto)}</p>`, rodape: lista + cta(d.botao) })
    + `</div><div class=" RowLayout SideBySide__rightRowLayout ">${cartao}</div></div></div>`;
  return secao(D, 12, `theme--Dark accent--Teal Section--angleTop Section--paddingNormal${D.origem ? '' : ' mx-escuro'}`, miolo, d.id);
}

// seção 13: chamada curta (na referência, "Como funciona"); no produto, "Pergunte a uma IA"
function chamadaCurta(D) {
  const c = D.como;
  return secao(D, 13, `theme--Light Section--paddingNormal${D.origem ? '' : ' mx-ia'}`,
    `<div class=" RowLayout " style="--rowLayoutGap: var(--rowLayoutGapXLarge)">${copy(D, { variante: 'Section', olho: c.olho, titulo: c.h2, corpo: `<p>${e(c.texto)}</p>`, rodape: `<div class=" CtaGroup CtaGroup--inline${D.origem ? '' : ' mx-ia-botoes'} ">${c.botoes.map((b) => cta(b)).join('')}${c.link ? cta(c.link, 'Link') : ''}</div>` })}</div>`, c.id);
}

// seção 14: grade de preços da referência; no produto, o artigo (cada tópico vira uma linha da grade)
function grade(D) {
  const p = D.precos;
  const linha = (l) => `<section class=" PricingGridRow "><div class="PricingGridRow__content"><div class="PricingGridRow__body">${l.html || `<p>${e(l.texto)}</p>`}</div>`
    + (l.lista ? `<section class=" List " data-column-count="2"><ul class="List__list">${l.lista.map((x) => `<li class=" List__item ListItem ListItem--hasIcon "> ${ICONE_LISTA} <span class="ListItem__label">${e(x)}<br></span></li>`).join('')}</ul></section>` : '')
    + '</div>'
    + (l.preco ? `<div class="PricingGridRow__priceContainer"><div class="PricingGridRow__priceList"><section class="PricingGridPrice"><strong class="PricingGridPrice__amount"><span class=" Price"> ${e(l.preco)} </span></strong><span class="PricingGridPrice__label"><p>${e(l.rotulo)}</p></span></section></div>${l.link ? `<div class="PricingGridRow__ctaContainer">${cta({ texto: l.link }, 'Link')}</div>` : ''}</div>` : '')
    + '</section>';
  const bloco = (g) => `<section class=" PricingGrid PricingGrid--hasBody${D.origem ? '' : ' mx-topico'} " style="--stickyNavHeight: 185px;"><div class=" StickyNav PricingGrid__header "><header class="PricingGridHeader"><div class="PricingGridHeader__titleContainer">`
    + (D.origem ? `<h1 class="PricingGridHeader__title">${e(g.titulo)}</h1>` : `<h3 class="PricingGridHeader__title" id="${g.id}">${e(g.titulo)}</h3>`)
    + `</div><div class="PricingGridHeader__body"></div>${g.link ? `<div class="PricingGridHeader__ctaContainer">${cta(typeof g.link === 'string' ? { texto: g.link } : g.link, 'Link')}</div>` : ''}</header></div><div class="PricingGrid__body">${g.linhas.map(linha).join('')}</div></section>`;
  const cab = copy(D, { variante: 'Section', olho: p.olho, titulo: p.h2, corpo: p.corpo || '', rodape: p.rodape || '' });
  return secao(D, 14, `theme--White accent--Teal Section--paddingNormal${D.origem ? '' : ' mx-artigo'}`,
    `<div class=" RowLayout " style="--rowLayoutGap: var(--rowLayoutGapLarge)">${D.origem ? cab : `<article class="vxp-artigo">${cab}`}<div class=" RowLayout " style="--rowLayoutGap: var(--rowLayoutGapXSmall)">${p.grades.map(bloco).join('')}</div>${p.fim || ''}${D.origem ? '' : '</article>'}</div>`, p.id);
}

// perguntas frequentes: a referência não tem; montada com as peças dela (Copy à esquerda, linhas da grade à direita)
function faq(D) {
  const f = D.faq;
  const vis = 5;
  const resto = f.itens.length - vis;
  const itens = f.itens.map((q, i) => `<details class="mx-faq-item${i >= vis ? ' mx-faq-extra' : ''}" name="faq"><summary><h3 class="mx-faq-p">${e(q.p)}</h3><span class="mx-faq-sinal" aria-hidden="true"></span></summary><div class="mx-faq-r"><p>${e(q.r)}</p></div></details>`).join('');
  return secao(D, 0, 'theme--Light Section--paddingNormal mx-faq',
    `<div class=" ColumnLayout ColumnLayout--alignTop " data-columns="2,2" data-columns-tablet="1"><div class=" RowLayout SideBySide__leftRowLayout ">${copy(D, { variante: 'Section', olho: f.olho, titulo: f.h2, corpo: f.texto ? `<p>${e(f.texto)}</p>` : '' })}</div>`
    + `<div class=" RowLayout SideBySide__rightRowLayout "><div class="mx-faq-lista">${itens}</div>${resto > 0 ? `<button type="button" class=" CtaButton variant--Link mx-faq-mais" aria-expanded="false">Ver mais perguntas (+${resto})</button>` : ''}</div></div>`, f.id);
}

// seção 15: cartões de recomendação (na referência, blog e relatos); no produto, os outros produtos da VisionX
function cartoes(D) {
  const m = D.mais;
  const T = D.origem ? 'h3' : 'h3';
  const card = (it) => `<a class=" Link ContentRecommendationCard__link " href="${e(it.href || '#')}"${it.rotulo ? ` aria-label="${e(it.rotulo)}"` : ''}><div class=" Card Card--shadowSmall ContentRecommendationCard "><span class=" Badge Badge--accented ContentRecommendationCard__badge "> ${e(it.selo)} </span><div class="ContentRecommendationCard__content">${it.icone || ''}<${T} class="ContentRecommendationCard__title">${e(it.titulo)}</${T}>${it.texto ? `<p class="mx-cartao-texto">${e(it.texto)}</p>` : ''}${it.rotulo ? `<span class="mx-cartao-ir">${e(it.rotulo)}<span class="nobr">&nbsp;${SETA}</span></span>` : ''}</div></div></a>`;
  return secao(D, 15, `theme--Light Section--paddingNormal${D.origem ? '' : ' mx-outros'}`,
    `<div class=" RowLayout " style="--rowLayoutGap: var(--rowLayoutGapLarge)">${copy(D, { variante: 'Section', olho: m.olho, titulo: m.h2 })}<div class=" GridLayout " style=" --columnGap: var(--columnPaddingNormal); --gridPadding: var(--columnPaddingNormal); " data-columns="${D.origem ? '1,1,1' : '1,1,1,1'}">${m.itens.map(card).join('')}</div></div>`, m.id);
}

// seção 16: chamada final (Subsection + dois destaques)
function fim(D) {
  const f = D.fim;
  const sub = copy(D, { variante: 'Subsection', titulo: f.h2, corpo: `<p>${e(f.texto)}</p>`, rodape: `<div class=" CtaGroup CtaGroup--inline ">${cta(f.botao)}${cta(f.link, 'Link')}</div>` });
  return secao(D, 16, `theme--White Section--paddingNormal${D.origem ? '' : ' mx-fim'}`,
    `<div class=" RowLayout " style="--rowLayoutGap: var(--rowLayoutGapXLarge)"><div class=" ColumnLayout " data-columns="2,1,1" style="--columnRowGap: var(--rowGapXLarge)">${sub}${f.itens.map((it) => detalhe(D, it)).join('')}</div></div>`);
}

const raiz = (html) => `<div class="MktRoot"><div class="MktBody theme--Light flavor--Twilight accent--Purple"><div id="MktContent">${html}</div></div></div>`;

// ---- mídia do produto (prints reais do sistema, dados de demonstração) ----
const tela = (arq, alt, w = 1400, h = 845) => ({ src: `/img/moldes/softpay/${arq}.webp`, alt, w, h });
export const midia = {
  softpay: {
    hero: tela('pdv', 'Caixa do SoftPay: busca de produtos, categorias e o carrinho com quatro itens e o botão Finalizar venda'),
    flutua: tela('celular-carrinho', 'Carrinho do caixa do SoftPay com quatro itens, desconto e o total da venda', 690, 1498),
    telasTexto: 'Cada tela ao lado é o SoftPay de verdade, com dados de demonstração.',
    telas: [
      { rotulo: 'Estoque', ...tela('estoque', 'Controle de estoque do SoftPay com custo, preço de venda e quantidade de cada produto') },
      { rotulo: 'Fiado', ...tela('clientes', 'Clientes do SoftPay: total a receber do fiado, cobrança automática pelo WhatsApp e clientes com débito') },
      { rotulo: 'Financeiro', ...tela('financeiro', 'Financeiro do SoftPay: vendas, faturamento, lucro, margem e vendas por forma de pagamento') },
      { rotulo: 'Loja online', ...tela('catalogo', 'Catálogo do SoftPay: link da loja online, QR Code e domínio próprio') },
      { rotulo: 'Notas', ...tela('fiscal', 'Notas fiscais no SoftPay: ativação da emissão de NF-e e NFC-e') },
    ],
    destaque: {
      barra: 'Financeiro',
      img: tela('tablet-financeiro', 'Relatório financeiro do SoftPay com vendas e faturamento por forma de pagamento: dinheiro, Pix, fiado, crédito e débito', 1268, 1690),
    },
  },
};

// ---- produto → as mesmas peças ----
function dados(ctx) {
  const { p, esc, comLinks, tabelaHtml, slugId, midia: M = {} } = ctx;
  const ICO = (t) => icone(t, 28);
  const trilha = `<nav class="vxp-trilha mx-trilha" aria-label="Trilha"><a href="/">VisionX</a> <span aria-hidden="true">/</span> <a href="${ctx.grupoHref}">${esc(ctx.grupoNome)}</a> <span aria-hidden="true">/</span> <span>${esc(p.nome)}</span></nav>`;
  const logo = ctx.logo ? `<img class="mx-logo" src="${ctx.logo}" alt="Logo do ${esc(p.nome)}" width="56" height="56">` : '';
  const acao = { texto: ctx.acao.rotulo, href: ctx.acao.href, externo: ctx.acao.externo };
  const telas = M.telas || [];
  const pontos = p.pontos || [];
  const recursoFin = ctx.recursos.find((r) => /financeir|lucro/i.test(r.titulo));
  const D = {
    origem: false,
    hero: {
      antes: logo + trilha, h1: ctx.h1, lede: ctx.lede, oferta: ctx.oferta?.texto, cta: acao, link2: { texto: 'Ver os recursos', href: '#recursos' },
      midia: M.hero || (ctx.imagem ? { src: ctx.imagem, alt: ctx.imagemAlt, w: 1024, h: 1024 } : null), flutua: M.flutua,
    },
    vantagens: { id: 'recursos', olho: 'Recursos', h2: `O que o ${p.nome} faz`, itens: ctx.recursos.map((r) => ({ icone: ICO(r.titulo), titulo: r.titulo, texto: r.texto })) },
    global: telas.length && ctx.motivos.length ? {
      id: 'motivos', chave: 'telas', olho: 'Diferenciais', h2: `Por que escolher o ${p.nome}`, texto: M.telasTexto || p.resumo, botao: acao,
      itens: ctx.motivos.map((m) => ({ icone: ICO(m.titulo), titulo: m.titulo, texto: m.texto })),
      rotuloAbas: `Telas do ${p.nome}`, abas: telas.map((t) => ({ rotulo: t.rotulo, img: t })),
    } : null,
    dev: M.destaque && pontos.length ? {
      id: 'no-dia-a-dia', olho: 'No dia a dia da loja', h2: `Venda, estoque e lucro no mesmo ${p.nome}`, texto: p.texto || p.resumo, lista: pontos, botao: acao,
      cartao: { barra: M.destaque.barra, img: M.destaque.img, titulo: recursoFin?.titulo || M.destaque.barra, texto: recursoFin?.texto || p.resumo },
    } : null,
    precos: ctx.art ? {
      id: 'artigo', olho: 'Artigo', h2: ctx.art.titulo_artigo,
      corpo: `<p class="vxp-meta">Por VisionX · Atualizado em <time datetime="${ctx.data}">${ctx.dataExtenso}</time></p>`,
      rodape: `<nav class="vxp-toc mx-toc" aria-label="Neste artigo"><p class="mx-toc-titulo">Neste artigo</p><ol class="List__list">${ctx.secoes.map((s) => `<li><a class=" Link " href="#${slugId(s.h2)}">${esc(s.h2)}</a></li>`).join('')}${ctx.faq.length ? '<li><a class=" Link " href="#perguntas">Perguntas frequentes</a></li>' : ''}</ol></nav>`,
      grades: ctx.secoes.map((s) => ({ id: slugId(s.h2), titulo: s.h2, linhas: [{ html: s.paragrafos.map((t) => `<p>${comLinks(t)}</p>`).join('') + (s.tabela ? tabelaHtml(s.tabela) : '') }] })),
      fim: `<p class="vxp-veja">Veja também: ${ctx.relLinks}. <a href="/">Página inicial da VisionX</a>.</p>`,
    } : null,
    faq: ctx.faq.length ? { id: 'perguntas', olho: 'Perguntas frequentes', h2: `Perguntas frequentes sobre o ${p.nome}`, itens: ctx.faq } : null,
    como: {
      id: 'pergunte', olho: 'Segunda opinião', h2: 'Quer uma segunda opinião? Pergunte a uma IA.', texto: `Faça a pergunta sobre o ${p.nome} direto no assistente que você já usa:`,
      botoes: [['ChatGPT', `https://chatgpt.com/?q=${ctx.q}`], ['Google IA', `https://www.google.com/search?udm=50&q=${ctx.q}`], ['Perplexity', `https://www.perplexity.ai/search?q=${ctx.q}`]]
        .map(([texto, href]) => ({ texto, href, rel: 'noopener nofollow', target: '_blank' })),
    },
    mais: ctx.outros.length ? {
      id: 'outros', olho: ctx.grupoNome, h2: 'Outros produtos da VisionX',
      itens: ctx.outros.map((o) => ({
        selo: o.setor || ctx.grupoNome, titulo: o.nome, texto: o.resumo, href: `/produtos/${o.slug}/`, rotulo: `Conhecer o ${o.nome}`,
        icone: o.iconeSrc ? `<img class="mx-cartao-icone" src="${o.iconeSrc}" alt="" width="40" height="40" loading="lazy">` : '',
      })),
    } : null,
    fim: {
      h2: `Conheça o ${p.nome}`, texto: p.resumo, botao: acao, link: { texto: 'Falar com a VisionX', href: '/#contato' },
      itens: [
        ctx.art && { icone: ICO('relatório artigo'), titulo: 'Artigo completo', texto: ctx.art.titulo_artigo, link: { texto: 'Ler o artigo', href: '#artigo' } },
        ctx.faq.length && { icone: ICO('pergunta ajuda'), titulo: 'Dúvidas frequentes', texto: ctx.faq[0].p, link: { texto: 'Ver as respostas', href: '#perguntas' } },
      ].filter(Boolean),
    },
  };
  return D;
}

function deOrigem(o) {
  return {
    origem: true,
    hero: { ...o.hero, cta: { texto: o.hero.cta }, link2: { texto: o.hero.link2 } },
    vantagens: { itens: o.vantagens.itens },
    global: { ...o.global, botao: { texto: o.global.botao } },
    dev: { ...o.dev, botao: { texto: o.dev.botao } },
    como: { ...o.como, id: '', botoes: o.como.botoes.map((texto) => ({ texto })), link: { texto: o.como.link } },
    precos: o.precos,
    mais: { h2: o.mais.h2, itens: o.mais.itens },
    fim: { ...o.fim, botao: { texto: o.fim.botao }, link: { texto: o.fim.link }, itens: o.fim.itens.map((it) => ({ ...it, link: { texto: it.link } })) },
  };
}

export function render(ctx) {
  if (ctx.modo === 'origem') {
    const D = deOrigem(ctx);
    return raiz([hero(D), vantagens(D), ladoALado(D), escuro(D), chamadaCurta(D), grade(D), cartoes(D), fim(D)].join('\n'));
  }
  const D = dados(ctx);
  return raiz([hero(D), vantagens(D), D.global && ladoALado(D), D.dev && escuro(D), D.precos && grade(D), D.faq && faq(D), chamadaCurta(D), D.mais && cartoes(D), fim(D)].filter(Boolean).join('\n'));
}
