// Todo o conteúdo do site fica aqui: dados pessoais, projetos e os textos em PT, EN e ES.

export const profile = {
  name: 'Rafael Olimpio',
  fullName: 'Rafael Olimpio Maia',
  initials: 'RO',
  location: 'João Pessoa, PB',
  github: 'https://github.com/rafaelolimpiomaia',
  githubHandle: 'rafaelolimpiomaia',
  linkedin: 'https://www.linkedin.com/in/rafaelolimpiomaia/',
  linkedinHandle: 'in/rafaelolimpiomaia',
  email: 'rafamaia1011@gmail.com',
  cv: '/curriculo-olimpio.pdf', // coloque o PDF em public/ (sem ele, o botão não aparece)
  photo: '/img/foto.jpg', //       coloque sua foto em public/img/ (sem ela, aparece o monograma)
};

export const LANGS = ['pt', 'en', 'es'];

// Habilidades agrupadas. Sem barras nem porcentagens: a lista diz o que você usa.
export const skillGroups = [
  { id: 'backend', items: ['Python', 'Django', 'Django REST Framework', 'Java', 'FastAPI', 'Node.js', 'REST APIs'] },
  { id: 'front', items: ['JavaScript', 'React', 'HTML', 'CSS', 'Bootstrap'] },
  { id: 'data', items: ['SQL', 'PostgreSQL', 'SQLite', { pt: 'Modelagem de dados', en: 'Data modeling', es: 'Modelado de datos' }] },
  {
    id: 'tools',
    items: [
      'Git', 'GitHub', 'GitLab', 'Docker',
      { pt: 'Pacote Office', en: 'Microsoft Office', es: 'Microsoft Office' },
      { pt: 'Documentação técnica', en: 'Technical documentation', es: 'Documentación técnica' },
      { pt: 'IA no desenvolvimento', en: 'AI-assisted development', es: 'IA en el desarrollo' },
    ],
  },
];

const shot = (id, n, pt, en, es) => ({ src: `/projetos/${id}/${String(n).padStart(2, '0')}.webp`, alt: { pt, en, es } });

// Nomes de repositório idênticos aos do GitHub.
export const projects = [
  {
    id: 'agendamento-saas',
    url: 'https://github.com/rafaelolimpiomaia/agendamento-saas',
    year: '2026',
    stack: ['Python', 'Django', 'PostgreSQL', 'SQLite', 'Bootstrap', 'WhiteNoise', 'Render'],
    images: [
      shot('agendamento-saas', 1, 'Página de vendas do produto, com o plano e o botão para começar', 'Product sales page, with the plan and the button to get started', 'Página de ventas del producto, con el plan y el botón para empezar'),
      shot('agendamento-saas', 2, 'Calendário mensal do salão, com os agendamentos de cada dia', "The salon's monthly calendar, with each day's appointments", 'Calendario mensual del salón, con las citas de cada día'),
      shot('agendamento-saas', 3, 'Relatório financeiro com faturamento por dia e serviços mais vendidos', 'Financial report with daily revenue and top services', 'Informe financiero con facturación diaria y servicios más vendidos'),
      shot('agendamento-saas', 4, 'Cadastro de serviços com preço, duração e opção de horário duplo', 'Service management with price, duration and double-slot option', 'Gestión de servicios con precio, duración y opción de horario doble'),
      shot('agendamento-saas', 5, 'Lista de clientes com número de agendamentos, faltas e bloqueio', 'Customer list with appointment count, no-shows and blocking', 'Lista de clientes con número de citas, ausencias y bloqueo'),
      shot('agendamento-saas', 6, 'Área do cliente: escolha do serviço na cor da marca do salão', "Customer area: choosing a service in the salon's brand color", 'Área del cliente: elección del servicio en el color de la marca del salón'),
      shot('agendamento-saas', 7, 'Área do cliente: os próprios agendamentos, com opção de cancelar', 'Customer area: their own appointments, with the option to cancel', 'Área del cliente: sus propias citas, con opción de cancelar'),
      shot('agendamento-saas', 8, 'Personalização do salão: nome, endereço, Instagram e cor', 'Salon customization: name, address, Instagram and color', 'Personalización del salón: nombre, dirección, Instagram y color'),
      shot('agendamento-saas', 9, 'Painel master com métricas de todos os salões', 'Master panel with metrics for every salon', 'Panel maestro con métricas de todos los salones'),
      shot('agendamento-saas', 10, 'Painel master: lista de salões com status e filtros', 'Master panel: salon list with status and filters', 'Panel maestro: lista de salones con estado y filtros'),
    ],
  },
  {
    id: 'devtask',
    private: true, // repositório privado: o site mostra um aviso no lugar do link
    year: '2026',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Celery', 'Docker'],
    images: [
      shot('devtask', 1, 'Painel com indicadores, prazos próximos e tarefas abertas por prioridade', 'Dashboard with indicators, upcoming deadlines and open tasks by priority', 'Panel con indicadores, plazos próximos y tareas abiertas por prioridad'),
      shot('devtask', 2, 'Quadro Kanban do projeto, com etiquetas, responsáveis e tarefas atrasadas', 'Project Kanban board, with labels, assignees and overdue tasks', 'Tablero Kanban del proyecto, con etiquetas, responsables y tareas atrasadas'),
      shot('devtask', 3, 'Cronograma com dependências, marcos e caminho crítico', 'Timeline with dependencies, milestones and critical path', 'Cronograma con dependencias, hitos y ruta crítica'),
      shot('devtask', 4, 'Editor de fluxogramas, com blocos ligados às tarefas do projeto', 'Flowchart editor, with blocks linked to project tasks', 'Editor de diagramas de flujo, con bloques vinculados a las tareas del proyecto'),
      shot('devtask', 5, 'Quadro branco colaborativo, com outras pessoas ao vivo', 'Collaborative whiteboard, with other people live', 'Pizarra colaborativa, con otras personas en vivo'),
      shot('devtask', 6, 'Wiki da equipe, com pastas, categorias e páginas vinculadas a projetos', 'Team wiki, with folders, categories and pages linked to projects', 'Wiki del equipo, con carpetas, categorías y páginas vinculadas a proyectos'),
      shot('devtask', 7, 'Portfólio de projetos com progresso, prazos e nível de risco', 'Project portfolio with progress, deadlines and risk level', 'Portafolio de proyectos con progreso, plazos y nivel de riesgo'),
      shot('devtask', 8, 'Capacidade da equipe por semana, com alerta de sobrecarga', 'Weekly team capacity, with an overload alert', 'Capacidad del equipo por semana, con alerta de sobrecarga'),
      shot('devtask', 9, 'Painel de inteligência, com alertas de risco e o motivo de cada um', 'Intelligence panel, with risk alerts and the reason for each one', 'Panel de inteligencia, con alertas de riesgo y el motivo de cada una'),
      shot('devtask', 10, 'Portal do cliente, onde a entrega é aprovada ou devolvida', 'Client portal, where a delivery is approved or sent back', 'Portal del cliente, donde la entrega se aprueba o se devuelve'),
    ],
  },
  {
    id: 'securescan',
    private: true, // repositório privado: o site mostra um aviso no lugar do link
    year: '2026',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Celery', 'Docker'],
    images: [
      shot('securescan', 1, 'Dashboard com a nota de segurança e as vulnerabilidades pendentes', 'Dashboard with the security score and pending vulnerabilities', 'Panel con la nota de seguridad y las vulnerabilidades pendientes'),
      shot('securescan', 2, 'Gráficos de evolução da nota e das vulnerabilidades', 'Charts showing how the score and vulnerabilities evolve', 'Gráficos de evolución de la nota y de las vulnerabilidades'),
      shot('securescan', 3, 'Análises em andamento, com progresso e histórico', 'Running analyses, with progress and history', 'Análisis en curso, con progreso e historial'),
      shot('securescan', 4, 'Lista de vulnerabilidades com severidade, estado e prazo', 'Vulnerability list with severity, status and deadline', 'Lista de vulnerabilidades con severidad, estado y plazo'),
      shot('securescan', 5, 'Detalhe da vulnerabilidade: o problema, a evidência no código e como corrigir', 'Vulnerability detail: the problem, the evidence in the code and how to fix it', 'Detalle de la vulnerabilidad: el problema, la evidencia en el código y cómo corregirla'),
      shot('securescan', 6, 'Pull Request reprovado por trazer uma vulnerabilidade nova', 'Pull Request rejected for introducing a new vulnerability', 'Pull Request rechazado por introducir una vulnerabilidad nueva'),
      shot('securescan', 7, 'Correção proposta, com o diff e o resultado dos testes', 'Proposed fix, with the diff and the test results', 'Corrección propuesta, con el diff y el resultado de las pruebas'),
      shot('securescan', 8, 'Inventário de dependências por ecossistema e licença', 'Dependency inventory by ecosystem and license', 'Inventario de dependencias por ecosistema y licencia'),
      shot('securescan', 9, 'Prazos de correção definidos por severidade', 'Remediation deadlines set by severity', 'Plazos de corrección definidos por severidad'),
      shot('securescan', 10, 'Geração de relatórios por período, formato e tipo de análise', 'Report generation by period, format and analysis type', 'Generación de informes por período, formato y tipo de análisis'),
    ],
  },
];

// Do mais recente ao mais antigo. `url` abre a credencial no site do emissor; `file` é um PDF em public/.
export const certificates = [
  {
    id: 'udemy-front-end',
    title: {
      pt: 'Programação Web Front-end: HTML5, CSS3, lógica de programação e JavaScript',
      en: 'Front-end Web Programming: HTML5, CSS3, programming logic and JavaScript',
      es: 'Programación Web Front-end: HTML5, CSS3, lógica de programación y JavaScript',
    },
    issuer: 'Udemy',
    date: { pt: 'nov. 2026', en: 'Nov 2026', es: 'nov. 2026' },
    credential: 'UC-24abacd0-af22-4ba8-b098-748e7653998a',
    url: 'https://ude.my/UC-24abacd0-af22-4ba8-b098-748e7653998a',
    skills: ['HTML5', 'CSS', 'JavaScript', { pt: 'Manipulação do DOM', en: 'DOM manipulation', es: 'Manipulación del DOM' }],
  },
  {
    id: 'tetra-ia-revolution',
    title: 'Imersão IA Revolution',
    issuer: 'Tetra Educação',
    date: { pt: 'ago. 2026', en: 'Aug 2026', es: 'ago. 2026' },
    url: 'https://www.sympla.com.br/baixar-certificado/ZqheBm57MPC3CoyPbRS0QZp1A-MpGwsfX1g95OmBjq8',
    skills: [
      { pt: 'Agentes de IA', en: 'AI agents', es: 'Agentes de IA' },
      { pt: 'Automação de tarefas', en: 'Task automation', es: 'Automatización de tareas' },
      { pt: 'Engenharia de prompts', en: 'Prompt engineering', es: 'Ingeniería de prompts' },
    ],
  },
  {
    id: 'hashtag-jornada-python',
    title: { pt: 'Jornada Python: automação de tarefas', en: 'Jornada Python: task automation', es: 'Jornada Python: automatización de tareas' },
    issuer: 'Hashtag Treinamentos',
    date: { pt: 'jul. 2026', en: 'Jul 2026', es: 'jul. 2026' },
    url: 'https://dlp.hashtagtreinamentos.com/certificado/download?ncf=rafael%20Olimpio&necf=Jornada+Python&dtcf=09%2F07%2F26',
    skills: [
      'Python', 'SQL',
      { pt: 'Automação de processos', en: 'Process automation', es: 'Automatización de procesos' },
      { pt: 'Análise de dados', en: 'Data analysis', es: 'Análisis de datos' },
      'Chatbots',
    ],
  },
  {
    id: 'santander-python',
    title: { pt: 'Python', en: 'Python', es: 'Python' },
    issuer: 'Santander Open Academy',
    date: { pt: 'mar. 2026', en: 'Mar 2026', es: 'mar. 2026' },
    hours: 8,
    credential: 'OA-2026-0305002326379',
    file: '/certificados/santander-python.pdf',
    skills: ['Python'],
  },
];

export const content = {
  pt: {
    langName: 'Português',
    skip: 'Pular para o conteúdo',
    nav: [['sobre', 'Sobre'], ['experiencia', 'Experiência'], ['projetos', 'Projetos'], ['skills', 'Habilidades'], ['certificados', 'Certificados'], ['contato', 'Contato']],
    navLabel: 'Seções',
    theme: { dark: 'Usar tema escuro', light: 'Usar tema claro' },
    hero: {
      role: 'Desenvolvedor Full Stack',
      sub: 'Estudante de Ciência da Computação',
      lead: 'Desenvolvo aplicações web e APIs com Python, Django e React, com atenção à organização do código e às necessidades de quem vai usar o sistema.',
      available: 'Aberto a oportunidades de estágio',
      contact: 'Fale comigo',
      cv: 'Currículo',
    },
    about: {
      title: 'Sobre',
      body: [
        'Sou estudante de Ciência da Computação no Centro Universitário de João Pessoa (UNIPÊ) e atuo no desenvolvimento de aplicações web, com foco em back-end, bancos de dados e integração entre sistemas.',
        'Trabalho principalmente com Python e Django, incluindo o Django REST Framework, e com bancos de dados relacionais como PostgreSQL e SQLite. No front-end, utilizo JavaScript, React, HTML, CSS e Bootstrap. Também tenho conhecimento em Java, FastAPI, Node.js e Docker, além de Git, GitHub e GitLab para o controle de versão.',
        'Entre meus projetos, destaco um sistema de agendamento multiempresa para salões, barbearias e esmalterias, desenvolvido em dupla, no qual cada estabelecimento dispõe de painel administrativo isolado, área de clientes personalizada e relatórios financeiros.',
        'Atualmente, trabalho como auxiliar administrativo na JMT Service, onde organizo informações e documento processos com planilhas e ferramentas digitais. Essa experiência, somada a um período anterior de atendimento ao cliente no comércio, contribuiu para minha organização, minha comunicação e a compreensão das necessidades de quem utiliza um sistema.',
        'Busco oportunidades de estágio em desenvolvimento de software, nas quais eu possa contribuir com a equipe e continuar aprimorando minha formação técnica.',
      ],
      facts: [
        ['Localização', 'João Pessoa, PB'],
        ['Formação', 'Ciência da Computação, UNIPÊ'],
        ['Atuação atual', 'Auxiliar administrativo, JMT Service'],
        ['Idiomas', 'Português (nativo), espanhol (intermediário), inglês (básico)'],
      ],
      photoAlt: 'Foto de Rafael Olimpio',
    },
    experience: {
      title: 'Experiência',
      work: 'Profissional',
      education: 'Formação',
      current: 'Atual',
      jobs: [
        { period: 'Atual', title: 'Auxiliar Administrativo', place: 'JMT Service', text: 'Rotinas administrativas e organização de informações, com planilhas e ferramentas digitais para controlar e documentar processos.', current: true },
        { period: '2021 – 2022', title: 'Vendedor', place: 'Comércio varejista', text: 'Atendimento direto ao cliente, orientação sobre produtos, organização da loja e apoio à equipe durante um ano e meio.' },
      ],
      schools: [
        { period: 'Em andamento', title: 'Bacharelado em Ciência da Computação', place: 'UNIPÊ, Centro Universitário de João Pessoa', text: 'Estruturas de dados, desenvolvimento de software, bancos de dados e resolução de problemas.', current: true },
        { period: '2021 – 2023', title: 'Ensino Médio', place: 'ISO Colégio e Curso', text: '' },
      ],
    },
    projects: {
      title: 'Projetos',
      lead: 'Três plataformas web, com telas reais e dados de demonstração.',
      repo: 'Repositório',
      privateRepo: 'Repositório privado',
      gallery: 'Ampliar telas',
      photos: 'telas',
      all: 'Ver todos os repositórios no GitHub',
      highlights: 'Destaques',
      items: {
        'agendamento-saas': {
          name: 'Sistema de agendamento multiempresa',
          summary: 'Plataforma SaaS para salões, barbearias e esmalterias gerenciarem seus agendamentos. Desenvolvida em dupla com Erick Amorim.',
          about: [
            'O cliente escolhe o serviço, o dia e o horário por conta própria. O salão acompanha a agenda, os clientes e o faturamento em um painel só seu, sem depender de caderno ou de conversas no WhatsApp.',
            'Vários estabelecimentos usam o mesmo sistema com os dados separados, e um painel master reúne todos eles.',
          ],
          points: [
            'Painel administrativo isolado para cada estabelecimento',
            'Área do cliente personalizada com a cor e os dados do salão',
            'Relatório financeiro e notificações internas',
            'Painel master para acompanhar todos os salões',
          ],
        },
        devtask: {
          name: 'DevTask: gestão de projetos e equipes',
          summary: 'Plataforma SaaS que reúne tarefas, planejamento e conhecimento da equipe em um só lugar.',
          about: [
            'O DevTask resolve um problema comum em equipes de produto e engenharia: informação espalhada entre planilhas, conversas e e-mails, e prazos que estouram sem aviso.',
            'O trabalho do dia a dia fica no quadro, no calendário e no controle de tempo. O planejamento conta com cronograma, capacidade da equipe, metas e portfólio. Cada organização tem os dados isolados até no banco de dados.',
          ],
          points: [
            'Quadro Kanban e quadro branco atualizados em tempo real',
            'Cronograma com dependências e cálculo do caminho crítico',
            'Alertas de risco, com a explicação de cada um',
            'Portal para o cliente acompanhar e aprovar entregas',
            'Verificação em duas etapas, papéis de acesso e auditoria',
          ],
        },
        securescan: {
          name: 'SecureScan: análise de segurança de código',
          summary: 'Conecta-se ao GitHub, procura vulnerabilidades nos repositórios e acompanha cada uma até a correção.',
          about: [
            'O SecureScan junta ferramentas reconhecidas, como Opengrep, Gitleaks, OSV-Scanner e Trivy, em um único resultado. Ele encontra falhas no código, segredos expostos, dependências vulneráveis e erros de infraestrutura.',
            'Cada repositório recebe uma nota de segurança, que mostra a evolução a cada análise. O código analisado nunca é executado, e as ferramentas rodam em ambiente isolado. O projeto ainda não foi publicado.',
          ],
          points: [
            'Análise manual, agendada, a cada push ou em cada Pull Request',
            'Pull Requests avaliados conforme os critérios da equipe',
            'Prazos de correção por severidade, com avisos',
            'Inventário de dependências e licenças, com exportação SBOM',
            'Relatórios em PDF, CSV, JSON e SARIF',
          ],
        },
      },
    },
    skills: {
      title: 'Habilidades',
      groups: { backend: 'Back-end e APIs', front: 'Front-end', data: 'Dados', tools: 'Ferramentas e práticas' },
    },
    certs: {
      title: 'Certificados',
      view: 'Ver certificado',
      hours: 'horas',
      credential: 'Código',
    },
    contact: {
      title: 'Contato',
      headline: 'Vamos conversar',
      text: 'Para oportunidades de estágio, projetos ou dúvidas, escreva para o meu e-mail ou envie uma mensagem pelo formulário.',
      emailLabel: 'E-mail',
      write: 'Escrever e-mail',
      copy: 'Copiar',
      copied: 'Copiado',
      location: 'Localização',
      formTitle: 'Enviar uma mensagem',
      formSub: 'Ao enviar, seu aplicativo de e-mail abre com a mensagem pronta.',
      name: 'Nome', email: 'E-mail', subject: 'Assunto', message: 'Mensagem',
      phName: 'Seu nome', phEmail: 'seu@email.com', phSubject: 'Sobre o que você quer falar?', phMessage: 'Escreva sua mensagem',
      send: 'Enviar mensagem',
      sent: 'Seu aplicativo de e-mail foi aberto com a mensagem pronta.',
      defaultSubject: 'Contato pelo portfólio',
    },
    gallery: { close: 'Fechar', prev: 'Tela anterior', next: 'Próxima tela', of: 'de' },
    footer: { built: 'Desenvolvido com React e Vite.', top: 'Voltar ao topo' },
  },

  en: {
    langName: 'English',
    skip: 'Skip to content',
    nav: [['sobre', 'About'], ['experiencia', 'Experience'], ['projetos', 'Projects'], ['skills', 'Skills'], ['certificados', 'Certificates'], ['contato', 'Contact']],
    navLabel: 'Sections',
    theme: { dark: 'Use dark theme', light: 'Use light theme' },
    hero: {
      role: 'Full Stack Developer',
      sub: 'Computer Science student',
      lead: 'I build web applications and APIs with Python, Django and React, with attention to code organization and to the needs of the people who will use the system.',
      available: 'Open to internship opportunities',
      contact: 'Get in touch',
      cv: 'Résumé',
    },
    about: {
      title: 'About',
      body: [
        'I am a Computer Science student at the University Center of João Pessoa (UNIPÊ), and I work on web application development, with a focus on back end, databases and system integration.',
        'I work mainly with Python and Django, including Django REST Framework, and with relational databases such as PostgreSQL and SQLite. On the front end, I use JavaScript, React, HTML, CSS and Bootstrap. I also have knowledge of Java, FastAPI, Node.js and Docker, as well as Git, GitHub and GitLab for version control.',
        'Among my projects, I highlight a multi-tenant scheduling system for salons, barbershops and nail studios, built as a pair, in which each business has an isolated admin panel, a customized customer area and financial reports.',
        'I currently work as an administrative assistant at JMT Service, where I organize information and document processes using spreadsheets and digital tools. This experience, together with an earlier period in retail customer service, has strengthened my organization, my communication and my understanding of the needs of the people who use a system.',
        'I am looking for software development internship opportunities where I can contribute to the team and keep improving my technical skills.',
      ],
      facts: [
        ['Location', 'João Pessoa, Brazil'],
        ['Education', 'Computer Science, UNIPÊ'],
        ['Current role', 'Administrative assistant, JMT Service'],
        ['Languages', 'Portuguese (native), Spanish (intermediate), English (basic)'],
      ],
      photoAlt: 'Photo of Rafael Olimpio',
    },
    experience: {
      title: 'Experience',
      work: 'Professional',
      education: 'Education',
      current: 'Current',
      jobs: [
        { period: 'Current', title: 'Administrative Assistant', place: 'JMT Service', text: 'Administrative routines and information management, using spreadsheets and digital tools to control and document processes.', current: true },
        { period: '2021 – 2022', title: 'Sales Associate', place: 'Retail', text: 'Direct customer service, product guidance, store organization and team support for a year and a half.' },
      ],
      schools: [
        { period: 'In progress', title: "Bachelor's in Computer Science", place: 'UNIPÊ, University Center of João Pessoa', text: 'Data structures, software development, databases and problem solving.', current: true },
        { period: '2021 – 2023', title: 'High School', place: 'ISO Colégio e Curso', text: '' },
      ],
    },
    projects: {
      title: 'Projects',
      lead: 'Three web platforms, shown with real screens and demo data.',
      repo: 'Repository',
      privateRepo: 'Private repository',
      gallery: 'Enlarge screens',
      photos: 'screens',
      all: 'See all repositories on GitHub',
      highlights: 'Highlights',
      items: {
        'agendamento-saas': {
          name: 'Multi-tenant scheduling system',
          summary: 'A SaaS platform for salons, barbershops and nail studios to manage their appointments. Built as a pair with Erick Amorim.',
          about: [
            'Customers choose the service, day and time on their own. The salon follows its schedule, customers and revenue in its own panel, without relying on a notebook or WhatsApp conversations.',
            'Several businesses use the same system with their data kept separate, and a master panel brings them all together.',
          ],
          points: [
            'Isolated admin panel for each business',
            'Customer area customized with the salon’s color and details',
            'Financial report and internal notifications',
            'Master panel to oversee every salon',
          ],
        },
        devtask: {
          name: 'DevTask: project and team management',
          summary: 'A SaaS platform that brings tasks, planning and team knowledge together in one place.',
          about: [
            'DevTask solves a common problem in product and engineering teams: information scattered across spreadsheets, chats and emails, and deadlines missed without warning.',
            'Daily work lives in the board, the calendar and time tracking. Planning relies on a timeline, team capacity, goals and a portfolio. Each organization has its data isolated all the way down to the database.',
          ],
          points: [
            'Kanban board and whiteboard updated in real time',
            'Timeline with dependencies and critical path calculation',
            'Risk alerts, each with an explanation',
            'Portal for clients to follow and approve deliveries',
            'Two-step verification, access roles and audit trail',
          ],
        },
        securescan: {
          name: 'SecureScan: code security analysis',
          summary: 'Connects to GitHub, looks for vulnerabilities in repositories and tracks each one until it is fixed.',
          about: [
            'SecureScan combines well-known tools, such as Opengrep, Gitleaks, OSV-Scanner and Trivy, into a single result. It finds code flaws, exposed secrets, vulnerable dependencies and infrastructure mistakes.',
            'Each repository gets a security score that shows its progress with every analysis. The analyzed code is never executed, and the tools run in an isolated environment. The project has not been released yet.',
          ],
          points: [
            'Manual, scheduled, per-push or per-Pull-Request analysis',
            'Pull Requests evaluated against the team’s criteria',
            'Remediation deadlines by severity, with alerts',
            'Dependency and license inventory, with SBOM export',
            'Reports in PDF, CSV, JSON and SARIF',
          ],
        },
      },
    },
    skills: {
      title: 'Skills',
      groups: { backend: 'Back end & APIs', front: 'Front end', data: 'Data', tools: 'Tools & practices' },
    },
    certs: {
      title: 'Certificates',
      view: 'View certificate',
      hours: 'hours',
      credential: 'Credential',
    },
    contact: {
      title: 'Contact',
      headline: "Let's talk",
      text: 'For internship opportunities, projects or questions, write to my email or send a message through the form.',
      emailLabel: 'Email',
      write: 'Write an email',
      copy: 'Copy',
      copied: 'Copied',
      location: 'Location',
      formTitle: 'Send a message',
      formSub: 'When you send it, your email app opens with the message ready.',
      name: 'Name', email: 'Email', subject: 'Subject', message: 'Message',
      phName: 'Your name', phEmail: 'you@email.com', phSubject: 'What would you like to talk about?', phMessage: 'Write your message',
      send: 'Send message',
      sent: 'Your email app opened with the message ready.',
      defaultSubject: 'Contact from your portfolio',
    },
    gallery: { close: 'Close', prev: 'Previous screen', next: 'Next screen', of: 'of' },
    footer: { built: 'Built with React and Vite.', top: 'Back to top' },
  },

  es: {
    langName: 'Español',
    skip: 'Saltar al contenido',
    nav: [['sobre', 'Sobre mí'], ['experiencia', 'Experiencia'], ['projetos', 'Proyectos'], ['skills', 'Habilidades'], ['certificados', 'Certificados'], ['contato', 'Contacto']],
    navLabel: 'Secciones',
    theme: { dark: 'Usar tema oscuro', light: 'Usar tema claro' },
    hero: {
      role: 'Desarrollador Full Stack',
      sub: 'Estudiante de Ciencias de la Computación',
      lead: 'Desarrollo aplicaciones web y APIs con Python, Django y React, con atención a la organización del código y a las necesidades de quienes van a usar el sistema.',
      available: 'Abierto a oportunidades de prácticas',
      contact: 'Contáctame',
      cv: 'Currículum',
    },
    about: {
      title: 'Sobre mí',
      body: [
        'Soy estudiante de Ciencias de la Computación en el Centro Universitario de João Pessoa (UNIPÊ) y me dedico al desarrollo de aplicaciones web, con enfoque en back-end, bases de datos e integración entre sistemas.',
        'Trabajo principalmente con Python y Django, incluido Django REST Framework, y con bases de datos relacionales como PostgreSQL y SQLite. En el front-end, utilizo JavaScript, React, HTML, CSS y Bootstrap. También tengo conocimientos de Java, FastAPI, Node.js y Docker, además de Git, GitHub y GitLab para el control de versiones.',
        'Entre mis proyectos, destaco un sistema de reservas multiempresa para salones, barberías y estudios de uñas, desarrollado en pareja, en el que cada establecimiento cuenta con un panel administrativo aislado, un área de clientes personalizada e informes financieros.',
        'Actualmente trabajo como auxiliar administrativo en JMT Service, donde organizo información y documento procesos con hojas de cálculo y herramientas digitales. Esta experiencia, junto con un período anterior de atención al cliente en el comercio, fortaleció mi organización, mi comunicación y la comprensión de las necesidades de quienes utilizan un sistema.',
        'Busco oportunidades de prácticas en desarrollo de software en las que pueda contribuir con el equipo y seguir mejorando mi formación técnica.',
      ],
      facts: [
        ['Ubicación', 'João Pessoa, Brasil'],
        ['Formación', 'Ciencias de la Computación, UNIPÊ'],
        ['Puesto actual', 'Auxiliar administrativo, JMT Service'],
        ['Idiomas', 'Portugués (nativo), español (intermedio), inglés (básico)'],
      ],
      photoAlt: 'Foto de Rafael Olimpio',
    },
    experience: {
      title: 'Experiencia',
      work: 'Profesional',
      education: 'Formación',
      current: 'Actual',
      jobs: [
        { period: 'Actual', title: 'Auxiliar Administrativo', place: 'JMT Service', text: 'Rutinas administrativas y organización de información, con hojas de cálculo y herramientas digitales para controlar y documentar procesos.', current: true },
        { period: '2021 – 2022', title: 'Vendedor', place: 'Comercio minorista', text: 'Atención directa al cliente, orientación sobre productos, organización de la tienda y apoyo al equipo durante un año y medio.' },
      ],
      schools: [
        { period: 'En curso', title: 'Licenciatura en Ciencias de la Computación', place: 'UNIPÊ, Centro Universitario de João Pessoa', text: 'Estructuras de datos, desarrollo de software, bases de datos y resolución de problemas.', current: true },
        { period: '2021 – 2023', title: 'Educación Secundaria', place: 'ISO Colégio e Curso', text: '' },
      ],
    },
    projects: {
      title: 'Proyectos',
      lead: 'Tres plataformas web, con pantallas reales y datos de demostración.',
      repo: 'Repositorio',
      privateRepo: 'Repositorio privado',
      gallery: 'Ampliar pantallas',
      photos: 'pantallas',
      all: 'Ver todos los repositorios en GitHub',
      highlights: 'Aspectos destacados',
      items: {
        'agendamento-saas': {
          name: 'Sistema de reservas multiempresa',
          summary: 'Plataforma SaaS para que salones, barberías y estudios de uñas gestionen sus citas. Desarrollada en pareja con Erick Amorim.',
          about: [
            'El cliente elige el servicio, el día y la hora por su cuenta. El salón sigue la agenda, los clientes y la facturación en un panel propio, sin depender de un cuaderno ni de conversaciones de WhatsApp.',
            'Varios establecimientos usan el mismo sistema con los datos separados, y un panel maestro los reúne a todos.',
          ],
          points: [
            'Panel administrativo aislado para cada establecimiento',
            'Área del cliente personalizada con el color y los datos del salón',
            'Informe financiero y notificaciones internas',
            'Panel maestro para supervisar todos los salones',
          ],
        },
        devtask: {
          name: 'DevTask: gestión de proyectos y equipos',
          summary: 'Plataforma SaaS que reúne tareas, planificación y conocimiento del equipo en un solo lugar.',
          about: [
            'DevTask resuelve un problema común en equipos de producto e ingeniería: información dispersa entre hojas de cálculo, chats y correos, y plazos que se incumplen sin aviso.',
            'El trabajo diario está en el tablero, el calendario y el control de tiempo. La planificación cuenta con cronograma, capacidad del equipo, metas y portafolio. Cada organización tiene sus datos aislados incluso en la base de datos.',
          ],
          points: [
            'Tablero Kanban y pizarra actualizados en tiempo real',
            'Cronograma con dependencias y cálculo de la ruta crítica',
            'Alertas de riesgo, con la explicación de cada una',
            'Portal para que el cliente siga y apruebe las entregas',
            'Verificación en dos pasos, roles de acceso y auditoría',
          ],
        },
        securescan: {
          name: 'SecureScan: análisis de seguridad de código',
          summary: 'Se conecta a GitHub, busca vulnerabilidades en los repositorios y sigue cada una hasta su corrección.',
          about: [
            'SecureScan reúne herramientas reconocidas, como Opengrep, Gitleaks, OSV-Scanner y Trivy, en un único resultado. Encuentra fallos en el código, secretos expuestos, dependencias vulnerables y errores de infraestructura.',
            'Cada repositorio recibe una nota de seguridad que muestra su evolución en cada análisis. El código analizado nunca se ejecuta, y las herramientas funcionan en un entorno aislado. El proyecto aún no se ha publicado.',
          ],
          points: [
            'Análisis manual, programado, en cada push o en cada Pull Request',
            'Pull Requests evaluados según los criterios del equipo',
            'Plazos de corrección por severidad, con avisos',
            'Inventario de dependencias y licencias, con exportación SBOM',
            'Informes en PDF, CSV, JSON y SARIF',
          ],
        },
      },
    },
    skills: {
      title: 'Habilidades',
      groups: { backend: 'Back-end y APIs', front: 'Front-end', data: 'Datos', tools: 'Herramientas y prácticas' },
    },
    certs: {
      title: 'Certificados',
      view: 'Ver certificado',
      hours: 'horas',
      credential: 'Código',
    },
    contact: {
      title: 'Contacto',
      headline: 'Hablemos',
      text: 'Para oportunidades de prácticas, proyectos o preguntas, escríbeme a mi correo o envía un mensaje por el formulario.',
      emailLabel: 'Correo',
      write: 'Escribir correo',
      copy: 'Copiar',
      copied: 'Copiado',
      location: 'Ubicación',
      formTitle: 'Enviar un mensaje',
      formSub: 'Al enviarlo, tu aplicación de correo se abre con el mensaje listo.',
      name: 'Nombre', email: 'Correo', subject: 'Asunto', message: 'Mensaje',
      phName: 'Tu nombre', phEmail: 'tu@correo.com', phSubject: '¿Sobre qué quieres hablar?', phMessage: 'Escribe tu mensaje',
      send: 'Enviar mensaje',
      sent: 'Tu aplicación de correo se abrió con el mensaje listo.',
      defaultSubject: 'Contacto desde el portafolio',
    },
    gallery: { close: 'Cerrar', prev: 'Pantalla anterior', next: 'Pantalla siguiente', of: 'de' },
    footer: { built: 'Desarrollado con React y Vite.', top: 'Volver arriba' },
  },
};
