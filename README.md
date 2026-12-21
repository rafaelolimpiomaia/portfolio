# Portfólio — Rafael Olimpio

React + Vite. Coluna fixa com apresentação e menu (no celular, barra no topo), PT/EN/ES, tema claro e escuro,
projetos com galeria de telas, certificados, contato com e-mail em destaque e formulário, e SEO pronto.
Ao imprimir a página (Ctrl+P), ela sai como um currículo limpo.

## Rodar
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/
```

## Onde editar
Tudo em `src/content.js`: textos PT/EN/ES, e-mail, links, experiência, habilidades, projetos e certificados.
Os nomes dos projetos são idênticos aos repositórios em github.com/rafaelolimpiomaia.

Arquivos em `public/`:
- `img/foto.jpg`: sua foto (sem ela aparece o monograma "RO").
- `curriculo-olimpio.pdf`: seu currículo. O botão "Currículo" só aparece quando o arquivo existe.
- `projetos/<repositório>/`: as telas de cada projeto (aparecem na galeria).
- `certificados/`: os PDFs dos certificados.
- `og-image.png`: imagem exibida ao compartilhar o link (WhatsApp, LinkedIn).

## Para o site ser encontrado (SEO)
1. Publique no Vercel e, em Settings > Environment Variables, crie `SITE_URL` com o endereço final (ex.: `https://seudominio.com`). Ele preenche canonical, Open Graph, `sitemap.xml` e `robots.txt` automaticamente.
2. Cadastre o site no Google Search Console e envie o `sitemap.xml`.
3. Coloque o link do site no perfil do GitHub, no LinkedIn e no README de cada repositório.
4. Um domínio próprio ajuda mais que o endereço .vercel.app.
