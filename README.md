# Portfólio — Rafael Olimpio

React + Vite. Layout com menu lateral fixo, PT/EN, projetos ligados aos repositórios do GitHub e SEO pronto.

## Rodar
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/
```

## Onde editar
Tudo em `src/content.js`: textos PT/EN, e-mail, links, skills e projetos.
Os nomes dos projetos são idênticos aos repositórios em github.com/rafaelolimpiomaia.

Arquivos em `public/`:
- `img/foto.jpg` — sua foto (sem ela aparece o monograma "RO").
- `curriculo-olimpio.pdf` — seu currículo (botão "Baixar currículo").
- `og-image.png` — imagem exibida ao compartilhar o link (WhatsApp, LinkedIn).

## Para o site ser encontrado (SEO)
1. Publique no Vercel e, em Settings > Environment Variables, crie `SITE_URL` com o endereço final (ex.: `https://seudominio.com`). Ele preenche canonical, Open Graph, `sitemap.xml` e `robots.txt` automaticamente.
2. Cadastre o site no Google Search Console e envie o `sitemap.xml`.
3. Coloque o link do site no perfil do GitHub, no LinkedIn e no README de cada repositório.
4. Um domínio próprio ajuda mais que o endereço .vercel.app.
