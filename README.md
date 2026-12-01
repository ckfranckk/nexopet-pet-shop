# NEXOPET Pet Shop — Site Institucional

Site institucional do **NEXOPET Pet Shop**, em Horizontina — RS. O projeto é estático (HTML, CSS e JavaScript puro), sem framework, e usa **apenas dados e fotos reais da NEXOPET**.

- **Site:** https://ckfranckk.github.io/nexopet-pet-shop/
- **Repositório:** https://github.com/ckfranckk/nexopet-pet-shop

## Estrutura

```
nexopet-pet-shop/
├── index.html              # Página principal
├── styles.css              # Estilos (CSS puro, responsivo)
├── script.js               # Status de aberto/fechado, menu, animações
├── privacidade.html        # Política de privacidade (LGPD)
├── 404.html                # Página de erro personalizada
├── manifest.webmanifest    # Manifest do site (ícones e tema)
├── robots.txt              # Indexação e sitemap
├── sitemap.xml             # URLs do site
└── assets/
    ├── logo.jpg            # Logotipo oficial
    ├── hero-pet.webp       # Foto principal (+ versão 640px)
    ├── storefront.webp     # Fachada da loja (+ versão 640px)
    ├── gallery-*.webp      # Fotos reais do atendimento (+ versões 640px)
    ├── og-image.jpg        # Imagem de compartilhamento 1200×630
    ├── favicon.ico / favicon-32.png
    ├── apple-touch-icon.png
    └── icon-192.png / icon-512.png
```

## Dados reais utilizados (com fonte)

- **Nome fantasia:** NEXOPET Pet Shop
- **Razão social:** NEXOPET IBF COMPANY LTDA
- **CNPJ:** 62.357.891/0001-95 (cnpj.biz / Econodata)
- **Endereço:** Av. Tucunduva, 583, Sl 1 — Centro, Horizontina — RS, CEP 98920-000 (Google Business Profile)
- **Telefone / WhatsApp:** (55) 99716-8822 (Google Business Profile / Instagram)
- **Instagram:** [@nexopet.np](https://www.instagram.com/nexopet.np/)
- **Facebook:** [facebook.com/nexopet](https://www.facebook.com/nexopet/)
- **E-mail:** nexopet2018@gmail.com (Facebook) — confirmar antes de usar em campanhas
- **Horário:** seg–sex 07:45–12:00 e 13:15–18:00; sáb 07:45–12:00; dom fechado (Google)
- **Avaliação:** 5,0 com 15 avaliações no Google (verificado em 01/12/2026)
- **Depoimentos:** transcrições reais de avaliações públicas de Maiara, Victor Xavier e Eduardo Greuel
- **Serviços:** banho e tosa tradicional, personalizada e terapêutica; estética animal especializada (Google / sinalização da loja)
- **Produtos:** rações, petiscos, brinquedos, acessórios, higiene e saúde (sinalização da loja / Instagram)

### Fotos

As 7 fotos do site foram obtidas do **perfil oficial da NEXOPET no Google Business Profile**, em alta resolução (900–960 × 1200 px), e convertidas para WebP. O logotipo veio do perfil oficial no Instagram. Não há fotos de banco de imagens, imagens geradas por IA ou registros de outros estabelecimentos.

## O que foi implementado

- **Conversão:** botões de WhatsApp com mensagem pronta por contexto, link `tel:`, rota “Como chegar”, e-mail `mailto:` e CTA de avaliação no Google.
- **SEO:** title/description, canonical, Open Graph + Twitter Card, favicon, manifest, `robots.txt`, `sitemap.xml` e JSON-LD `PetStore` com horários, endereço, geolocalização, redes sociais, nota e avaliações.
- **Acessibilidade:** skip link, `<main>` com âncora, hierarquia de títulos corrigida, contraste AA, ícones decorativos com `aria-hidden`, legendas da galeria sempre visíveis, menu com teclado e `prefers-reduced-motion`.
- **UX/design:** 3 depoimentos reais, seção “Sobre”, categorias de produtos, destaque do dia atual nos horários, cards do hero sem corte e sem sobreposição no mobile, microinterações de entrada.
- **Performance:** imagens WebP com `srcset` 1×/2×, `loading="lazy"`, preload da imagem principal, ícones SVG inline (sem CDN de ícones) e JavaScript sem dependências.

## O que ficou de fora e por quê

- **Preços:** a NEXOPET não publica valores oficiais; nada foi inventado.
- **Fotos de equipe e história da marca:** não há material público suficiente; não foram criados dados.
- **Analytics:** não foi instalado para manter a política de privacidade simples e sem rastreamento. Se for adicionado, a política precisa ser atualizada.

## Como editar

- **Horários e status:** atualize **os dois lugares** — a tabela em `index.html` (`data-weekdays`) e o objeto `businessHours` em `script.js`. O status é calculado no fuso `America/Sao_Paulo`.
- **WhatsApp, endereço e textos:** edite `index.html`.
- **Cores e tipografia:** variáveis no `:root` de `styles.css`.
- **CSS e JavaScript:** ao alterar `styles.css` ou `script.js`, troque `?v=3` por `?v=4` (ou o próximo número) em `index.html` e `privacidade.html` para evitar cache antigo no navegador.
- **Fotos:** substitua os arquivos em `assets/` mantendo os mesmos nomes (e as versões `-640.webp`).

## Como visualizar localmente

```bash
cd nexopet-pet-shop
python -m http.server 8090 --bind 127.0.0.1
```

Abra: http://127.0.0.1:8090/nexopet-pet-shop/index.html

## Publicação

O site é publicado via **GitHub Pages** a partir da branch `main`. Para atualizar:

```bash
git add .
git commit -m "descrição da alteração"
git push origin main
```

O GitHub Pages costuma levar de 1 a 3 minutos para refletir a nova versão. Use `Ctrl+F5` para limpar o cache.

---

Desenvolvido para a NEXOPET Pet Shop — Horizontina, RS.
