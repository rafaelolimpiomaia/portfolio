// Todo o texto do site vive aqui. PT e EN lado a lado.

export const profile = {
  name: 'Rafael Olimpio',
  fullName: 'Rafael Olimpio Maia',
  initials: 'RO',
  github: 'https://github.com/rafaelolimpiomaia',
  linkedin: 'https://www.linkedin.com/in/rafaelolimpiomaia/',
  email: 'rafamaia1011@gmail.com',
  cv: '/curriculo-olimpio.pdf', // coloque o PDF em public/
  photo: '/img/foto.jpg',       // coloque sua foto em public/img/
};

// level (0–100) só controla o tamanho da barra; nenhum número aparece no site.
export const skillGroups = [
  { id: 'backend', items: [
    ['Python', 92], ['Django', 86], ['Java', 78], ['FastAPI', 76], ['Node.js', 72], ['REST APIs', 88] ] },
  { id: 'front', items: [
    ['JavaScript', 88], ['React', 84], ['HTML', 96], ['CSS', 91], ['Bootstrap', 88] ] },
  { id: 'data', items: [
    ['SQL', 90], ['PostgreSQL', 84], [{ pt: 'Modelagem de dados', en: 'Data modeling' }, 84] ] },
  { id: 'tools', items: [
    ['Git & GitHub', 92], [{ pt: 'Pacote Office', en: 'Microsoft Office' }, 95], [{ pt: 'Inteligência Artificial', en: 'Artificial Intelligence' }, 90], ['Docker', 72], ['GitLab', 76], [{ pt: 'Documentação', en: 'Documentation' }, 86] ] },
];

// Nomes idênticos aos repositórios em github.com/rafaelolimpiomaia
export const projectMeta = [
  { id: 'agendamento-saas',
    url: 'https://github.com/rafaelolimpiomaia/agendamento-saas',
    stack: ['Python', 'Django', 'PostgreSQL', 'SQLite', 'HTML5', 'CSS3', 'Bootstrap', 'Bootstrap Icons', 'WhiteNoise', 'dj-database-url', 'python-dotenv', 'Render'] },
  { id: 'wsBackend-Fabrica26.1',
    url: 'https://github.com/rafaelolimpiomaia/wsBackend-Fabrica26.1',
    stack: ['Python', 'Django', 'Django REST Framework', 'SQLite', 'HTML', 'CSS', 'Docker', 'Rick and Morty API'] },
];

export const content = {
  pt: {
    langName: 'PT',
    nav: [['sobre', 'Sobre'], ['trajetoria', 'Trajetória'], ['projetos', 'Projetos'], ['skills', 'Skills'], ['contato', 'Contato']],
    hero: {
      role: 'Desenvolvedor Full Stack',
      sub: 'Estudante de Ciência da Computação',
      phrases: [
        ['Foco em', 'desenvolvimento fullstack'],
        ['Experiência em', 'automação de tarefas'],
        ['Experiência em', 'Python e Django'],
        ['Experiência em', 'bancos de dados e SQL'],
        ['Experiência avançada em', 'Pacote Office'],
        ['Experiência em', 'manutenção de computadores'],
      ],
      lead: 'Construo aplicações web e APIs com atenção à organização do código e ao problema que ele precisa resolver.',
      available: 'Aberto a estágios e oportunidades',
    },
    about: {
      title: 'Sobre',
      body: [
        'Sou graduando em Ciência da Computação e gosto de entender o que acontece por trás de uma aplicação, da arquitetura do servidor à interface de quem a usa.',
        'Hoje meu foco é o desenvolvimento fullstack: APIs, bancos de dados, arquitetura de sistemas e interfaces web. Aprendo construindo — meus projetos incluem sistemas de agendamento multi-tenant e aplicações que consomem APIs REST — e valorizo boas práticas, colaboração e feedback.',
      ],
      cv: 'Baixar currículo', photoAlt: 'Foto de Rafael Olimpio',
    },
    journey: {
      title: 'Trajetória',
      items: [
        { kind: 'Formação', state: 'Em andamento', title: 'Ciência da Computação', place: 'UNIPÊ — Centro Universitário de João Pessoa', text: 'Fundamentos de computação, desenvolvimento de software, estruturas de dados e resolução de problemas.' },
        { kind: 'Experiência', state: 'Atual', title: 'Auxiliar Administrativo', place: 'JMT Service', text: 'Rotinas administrativas e organização de informações, com planilhas e ferramentas digitais para controlar e documentar processos.' },
        { kind: 'Prática', state: 'Contínua', title: 'Desenvolvimento e tecnologia', place: 'Projetos independentes e estudos', text: 'Desenvolvimento web fullstack, APIs, manutenção de computadores e ferramentas de desenvolvimento.' },
      ],
    },
    projects: {
      title: 'Projetos',
      view: 'Ver repositório', open: 'Abrir',
      note: 'Os nomes são os mesmos dos repositórios no GitHub.',
      all: 'Ver todos os repositórios',
      items: {
        'agendamento-saas': 'Sistema SaaS multi-tenant para gerenciar agendamentos de salões, barbearias e esmalterias. Cada estabelecimento tem painel administrativo isolado, área de clientes personalizada, relatório financeiro e notificações internas, e um painel master controla todos os salões. Desenvolvido em dupla com Erick Amorim.',
        'wsBackend-Fabrica26.1': 'Aplicação Django que consome a API pública de Rick and Morty para listar personagens e permite salvar favoritos com CRUD completo, evitando duplicações e relacionando cada personagem a uma localização. Inclui Dockerfile para rodar em contêiner.',
      },
    },
    skills: {
      title: 'Skills',
      groups: { backend: 'Backend e APIs', front: 'Frontend e web', data: 'Dados', tools: 'Ferramentas e práticas' },
      levels: ['Aprendendo', 'Sólido', 'Avançado'],
    },
    contact: {
      title: 'Contato',
      headline: 'Vamos conversar?',
      text: 'Estou aberto a estágios, oportunidades e conversas sobre desenvolvimento de software. Escolha o canal que preferir.',
      gmail: 'Enviar e-mail', github: 'Ver meus projetos', linkedin: 'Vamos nos conectar',
      formTitle: 'Enviar uma mensagem', formSub: 'Preencha os campos e seu aplicativo de e-mail abrirá com tudo pronto para enviar.',
      phName: 'Seu nome', phEmail: 'seu@email.com', phSubject: 'Sobre o que você quer falar?', phMessage: 'Escreva sua mensagem...',
      name: 'Nome', email: 'E-mail', subject: 'Assunto', message: 'Mensagem',
      send: 'Enviar mensagem',
      sent: 'Seu aplicativo de e-mail foi aberto com a mensagem pronta. É só enviar por lá.',
    },
    footer: 'Projetado e desenvolvido por Rafael Olimpio com React e Vite.',
  },
  en: {
    langName: 'EN',
    nav: [['sobre', 'About'], ['trajetoria', 'Journey'], ['projetos', 'Projects'], ['skills', 'Skills'], ['contato', 'Contact']],
    hero: {
      role: 'Full Stack Developer',
      sub: 'Computer Science student',
      phrases: [
        ['Focused on', 'fullstack development'],
        ['Experience in', 'task automation'],
        ['Experience in', 'Python and Django'],
        ['Experience in', 'databases and SQL'],
        ['Advanced experience in', 'Microsoft Office'],
        ['Experience in', 'computer maintenance'],
      ],
      lead: 'I build web applications and APIs with care for how the code is organized and for the problem it has to solve.',
      available: 'Open to internships and opportunities',
    },
    about: {
      title: 'About',
      body: [
        'I am a Computer Science undergraduate who likes understanding what happens behind an application, from the server architecture to the interface people use.',
        'My focus today is fullstack development: APIs, databases, systems architecture and web interfaces. I learn by building — my projects include multi-tenant scheduling systems and applications that consume REST APIs — and I value good practices, collaboration and feedback.',
      ],
      cv: 'Download résumé', photoAlt: 'Photo of Rafael Olimpio',
    },
    journey: {
      title: 'Journey',
      items: [
        { kind: 'Education', state: 'In progress', title: 'Computer Science', place: 'UNIPÊ — University Center of João Pessoa', text: 'Foundations of computing, software development, data structures and problem solving.' },
        { kind: 'Experience', state: 'Current', title: 'Administrative Assistant', place: 'JMT Service', text: 'Administrative routines and information management, using spreadsheets and digital tools to control and document processes.' },
        { kind: 'Practice', state: 'Ongoing', title: 'Development & technology', place: 'Independent projects and study', text: 'Fullstack web development, APIs, computer maintenance and developer tooling.' },
      ],
    },
    projects: {
      title: 'Projects',
      view: 'View repository', open: 'Open',
      note: 'Project names match the repositories on GitHub.',
      all: 'See all repositories',
      items: {
        'agendamento-saas': 'Multi-tenant SaaS to manage appointments for salons, barbershops and nail studios. Each business gets an isolated admin dashboard, a customized customer area, financial reports and internal notifications, while a master panel oversees every salon. Built in a pair with Erick Amorim.',
        'wsBackend-Fabrica26.1': 'A Django application that consumes the public Rick and Morty API to list characters and lets users save favorites with full CRUD, avoiding duplicates and linking each character to a location. Ships with a Dockerfile to run in a container.',
      },
    },
    skills: {
      title: 'Skills',
      groups: { backend: 'Backend & APIs', front: 'Frontend & web', data: 'Data', tools: 'Tools & practices' },
      levels: ['Learning', 'Solid', 'Advanced'],
    },
    contact: {
      title: 'Contact',
      headline: "Let's talk?",
      text: "I'm open to internships, opportunities and conversations about software development. Pick the channel you prefer.",
      gmail: 'Send an email', github: 'See my work', linkedin: "Let's connect",
      formTitle: 'Send a message', formSub: 'Fill in the fields and your email app will open with everything ready to send.',
      phName: 'Your name', phEmail: 'you@email.com', phSubject: 'What would you like to talk about?', phMessage: 'Write your message...',
      name: 'Name', email: 'Email', subject: 'Subject', message: 'Message',
      send: 'Send message',
      sent: 'Your email app opened with the message ready. Just hit send there.',
    },
    footer: 'Designed and built by Rafael Olimpio with React and Vite.',
  },
};
