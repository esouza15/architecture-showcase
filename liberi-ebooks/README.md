# Liberi eBooks — Low-Carb Recipes (Case Study)

> **Status:** Em produção (lançado) · **Idioma da LP:** Inglês (público global) · **Recorte:** Demonstração estática no repositório  
> **Base de origem:** Tema customizado PHP 8+, WordPress 6.4+, WooCommerce (checkout desabilitado na demonstração estática), em repositório **privado** de https://github.com/eadliberi/.

<img src="https://github.com/esouza15/architecture-showcase/blob/main/liberi-ebooks/assets/img/preview-desktop.webp" alt="Texto alternativo" target="_blank" rel="noopener noreferrer">

**Demo interativa:** [Abrir preview via HTMLPreview](https://htmlpreview.github.io/?https://github.com/esouza15/architecture-showcase/blob/main/liberi-ebooks/index.html)

Arquitetura de produto, SEO técnico, design system e engenharia front-end/WordPress para uma landing page em **inglês** voltada ao mercado global, cobrindo da pesquisa de intenção de busca ao fluxo de compra no WooCommerce.

---

## Visão geral e escopo do recorte

O projeto foi desenhado em **inglês para alcance internacional**, evitando a disputa direta por preço contra pacotes genéricos de revenda em marketplaces. Na implementação original em WordPress/WooCommerce, a solução dispensa *page builders*, jQuery e *frameworks* pesados. Nesta pasta do portfólio, o recorte reúne a versão estática (`index.html`), apoios de composição e os ativos visuais em `assets/`.

---

## Produto, posicionamento e SEO técnico

A empresa Liberi produziu um livro digital de receitas *low-carb* (40 receitas fotografadas em formato paisagem) com necessidade de venda em domínio próprio e margem sustentável.

- **Alinhamento entre oferta e fonte da verdade:** hipóteses iniciais desalinhadas do escopo real (*"100+ jantares"*, *"< 15 g"* e US$ 27) foram descartadas em favor de um posicionamento coerente como sistema para o dia inteiro, *"40 receitas que você vai cozinhar"*, definição real de *low-carb* (< 20 g) e ancoragem em US$ 19 / US$ 29 com garantia de 7 dias.
- **Mitigação de risco comercial:** declaração explícita de alergênicos, coerência entre oferta, FAQ e checkout, e provas visuais verificáveis extraídas do próprio PDF.
- **Estratégia de busca e estrutura:** foco em *low-carb* (evitando ambiguidade de *keto*), slug `/culinary/low-carb-recipes/`, dados estruturados (`Product` + `Offer` JSON-LD) e hierarquia semântica de títulos.

---

## Arquitetura, desempenho e Core Web Vitals

- **Modularidade por convenção:** resolução por *slug* de landing page, carregamento condicional de CSS/JS e componentes reutilizáveis (`faq`, `cta-offer`, `guarantee`), integrados ao fluxo direto de checkout do WooCommerce com *fallback* seguro.
  
- **Otimização de Core Web Vitals:**
  
  - **LCP:** imagem principal em WebP com `fetchpriority="high"`, fontes WOFF2 auto-hospedadas com `font-display: swap` e supressão de ativos supérfluos nas rotas de campanha.
  - **Segurança e acessibilidade:** *escaping* sistemático na saída (`esc_html`, `esc_url`, `esc_attr`, `wp_kses_post`), bloqueio de acesso direto (`ABSPATH`), `<details>` nativo, estados `aria-pressed` e foco visível (`:focus-visible`).
- **INP:** JavaScript puro sem dependências, delegação leve de eventos, uso de `IntersectionObserver` e respeito a `prefers-reduced-motion`.
  

---

## Engenharia Aumentada por IA (Human-in-the-Loop)

Integração de **Claude Code** e **Antigravity** (além de síntese documental) em fluxos de **Engenharia Aumentada por IA** para *scaffolding*, refatoração, extração de *tokens* e revisão estrutural — com validação humana rigorosa sobre veracidade das alegações, segurança, acessibilidade e ausência de métricas fictícias.
