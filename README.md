# Construgesso | Site Institucional

Site institucional desenvolvido para a **Construgesso**, empresa de Uberlândia (MG) fundada em 1997 e especializada em forros de gesso, sancas com iluminação LED, drywall, divisórias, molduras, boiserie e revestimentos em gesso liso.

**Acesso online (GitHub Pages):** https://pablomontalvao.github.io/construgesso/

## Objetivo do projeto

Criar a primeira presença web oficial da empresa com foco em:

- **Posicionamento local no Google (SEO Local)** para buscas em Uberlândia e região;
- **Conversão direta no WhatsApp**, com mensagens pré-preenchidas conforme o serviço ou seção clicada;
- **Performance e leveza**, utilizando apenas HTML5 semântico, CSS3 modular e JavaScript puro (sem frameworks pesados);
- **Identidade visual fiel à marca**, combinando preto grafite, dourado metálico e branco/off-white gesso, com logotipo vetorizado em SVG.

## Tecnologias utilizadas

- **HTML5 semântico** com estrutura acessível (`header`, `nav`, `main`, `section`, `article`, `figure`, `address`, `footer`);
- **CSS3 moderno** com variáveis globais (Design Tokens), Flexbox, CSS Grid, layout responsivo mobile-first e animações sutis;
- **JavaScript Vanilla (ES6+)** para controle de navegação, seletor interativo de serviços, filtros da galeria e animações de revelação ao rolar (`IntersectionObserver`);
- **Lucide Icons** para padronização dos ícones de interface;
- **Google Fonts** (`Outfit` para títulos e `Inter` para textos).

## Otimizações de SEO e Performance

- Metadados completos (`title`, `description`, `canonical`, Open Graph e Twitter Card com imagem absoluta);
- Dados estruturados **JSON-LD** (`HomeAndConstructionBusiness` com endereço, coordenadas `GeoCoordinates` e avaliação 4,8 + `FAQPage`);
- Arquivos `robots.txt` e `sitemap.xml` configurados para indexação no Google Search Console;
- Imagens convertidas e otimizadas em **WebP** com nomes semânticos e atributos `width`, `height` e `loading="lazy"`;
- Logotipo e favicon em **SVG vetorial**.

## Estrutura de pastas

```text
construgesso/
├── index.html
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    └── img/
        ├── brand/
        │   ├── favicon.svg
        │   └── logo-icon.svg
        ├── hero/
        │   └── hero-gesso-arquitetonico.webp
        ├── obras/
        │   └── (12 fotos otimizadas em WebP)
        └── sobre/
            └── acabamento-gesso-construgesso.webp
```

## Autor

Desenvolvido por **[Pablo Montalvão](https://pablomontalvao.github.io/landing-page-portfolio/)**.
