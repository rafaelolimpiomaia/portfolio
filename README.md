# Portfólio | Rafael Olimpio

Site pessoal de Rafael Olimpio, desenvolvedor full stack e estudante de Ciência da Computação na UNIPÊ. Reúne experiência, projetos, habilidades, certificados e contato em uma única página, em português, inglês e espanhol.

![Prévia do projeto Agendamento SaaS](public/projetos/agendamento-saas/preview.webp)

## Funcionalidades

- **Três idiomas (PT, EN e ES):** a troca traduz a página inteira.
- **Tema claro e escuro:** segue a preferência do sistema e guarda a escolha do visitante.
- **Três projetos** (agendamento-saas, DevTask e SecureScan), com descrição, destaques e tecnologias.
- **Carrossel de telas em cada projeto**, com miniaturas e visualização ampliada, navegável pelo teclado.
- **Experiência e formação** em linha do tempo, com destaque para a ocupação atual.
- **Certificados** com emissor, data, competências e link para a credencial.
- **Animações discretas:** entrada em sequência das seções e transição suave ao trocar tema ou idioma.
- **Contato:** e-mail com botão de copiar e formulário que abre a mensagem pronta no aplicativo de e-mail.
- **Layout responsivo:** menu lateral fixo no desktop e barra de navegação no topo em telas menores.
- **Acessibilidade:** link para pular ao conteúdo, foco visível e suporte a `prefers-reduced-motion`.
- **SEO:** Open Graph, dados estruturados (JSON-LD), `sitemap.xml` e `robots.txt` gerados no build.
- **Folha de estilo para impressão**, em formato de currículo.

## Tecnologias

| Área | Ferramentas |
| --- | --- |
| Interface | React 18, CSS puro com variáveis |
| Build | Vite 6 |
| Ícones | lucide-react |
| Tipografia | Fraunces, Geist e Geist Mono (hospedadas com o site, via Fontsource) |

## Como executar

É necessário ter o [Node.js](https://nodejs.org) 18 ou superior.

```bash
git clone https://github.com/rafaelolimpiomaia/portfolio.git
cd portfolio
npm install
npm run dev
```

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Exibe localmente a versão de produção |

## Estrutura

```
src/
  content.js    textos nos três idiomas, projetos, experiência e certificados
  main.jsx      componentes e comportamento da página
  styles.css    temas, layout e responsividade
public/
  projetos/     telas de cada projeto
  certificados/ certificados em PDF
```

## Personalização

Todo o conteúdo fica em `src/content.js`. Dois arquivos opcionais em `public/` são detectados automaticamente:

- `img/foto.jpg`: foto do perfil. Sem ela, aparece o monograma "RO".
- `curriculo-olimpio.pdf`: exibe o botão de download do currículo.

## Publicação

O build gera arquivos estáticos, compatíveis com serviços como Vercel e Netlify. Defina a variável de ambiente `SITE_URL` com o endereço final para preencher a URL canônica, o Open Graph, o `sitemap.xml` e o `robots.txt`.

## Contato

- E-mail: [rafamaia1011@gmail.com](mailto:rafamaia1011@gmail.com)
- LinkedIn: [in/rafaelolimpiomaia](https://www.linkedin.com/in/rafaelolimpiomaia)
- GitHub: [@rafaelolimpiomaia](https://github.com/rafaelolimpiomaia)
