/* =================================================================
   BOMBA PATCH DEV — Currículo Interativo
   Jogador: Risoaldo Nóbrega
   Vanilla JS: mini-campos SVG, navegação por teclado, modais, sons.
   ================================================================= */

/* ------------------------------------------------------------------
   1. DADOS DO CURRÍCULO — edite aqui
------------------------------------------------------------------ */
const PROFILE = {
  nome: 'José Risoaldo Nóbrega da Silva Filho',
  apelido: 'Risoaldo Nóbrega',
  titulo: 'Desenvolvedor Front-End',
  overall: 89,
  status: 'Disponível',
  resumo:
    'Desenvolvedor front-end com mais de 4 anos de experiência, especializado em React.js e TypeScript. ' +
    'Pós-graduado em UX/UI, com foco na criação de interfaces responsivas e centradas no usuário. ' +
    'Domínio de HTML, CSS, JavaScript e integração com APIs. Conhecimentos adicionais em Node.js, Go, Spring Boot e Java.',
  contato: {
    email: 'noobregarisoaldo@gmail.com',
    whatsapp: '+55 88 9 2146-5929',
    github: 'https://github.com/risoaldo',
    linkedin: 'https://www.linkedin.com/in/risoaldo',
    portfolio: ''
  },
  cv_pdf_url: '' // se tiver URL pública do PDF, coloque aqui
};

const SKILLS = {
  // ---------- Front-End FC (TITULAR) ----------
  html: {
    nome: 'HTML5', cat: 'Front-End', time: 'Front-End FC', pos: 'GOL', num: 1, ovr: 95,
    desc: 'Marcação semântica, acessibilidade (a11y), SEO técnico e estrutura moderna para apps escaláveis.',
    stats: { velocidade: 88, tecnica: 95, defesa: 96, ataque: 80, passe: 90, fisico: 93 }
  },
  css: {
    nome: 'CSS3', cat: 'Front-End', time: 'Front-End FC', pos: 'ZAC', num: 4, ovr: 92,
    desc: 'Flexbox, Grid, animações, variáveis customizadas e arquitetura escalável (BEM, CSS Modules).',
    stats: { velocidade: 85, tecnica: 94, defesa: 90, ataque: 92, passe: 88, fisico: 90 }
  },
  responsivo: {
    nome: 'Responsividade', cat: 'Front-End', time: 'Front-End FC', pos: 'ZAC', num: 3, ovr: 93,
    desc: 'Mobile-first, media queries, layouts fluidos e UX cross-device consistente.',
    stats: { velocidade: 86, tecnica: 92, defesa: 94, ataque: 82, passe: 89, fisico: 91 }
  },
  git: {
    nome: 'Git / GitHub', cat: 'DevOps', time: 'Front-End FC', pos: 'LD', num: 13, ovr: 87,
    desc: 'Fluxo Gitflow, rebase, pull requests, code review e versionamento colaborativo em equipes ágeis.',
    stats: { velocidade: 85, tecnica: 90, defesa: 88, ataque: 78, passe: 92, fisico: 85 }
  },
  js: {
    nome: 'JavaScript', cat: 'Front-End', time: 'Front-End FC', pos: 'LE', num: 2, ovr: 90,
    desc: 'ES6+, async/await, closures, padrões funcionais e manipulação DOM performática.',
    stats: { velocidade: 92, tecnica: 94, defesa: 82, ataque: 90, passe: 93, fisico: 86 }
  },
  ts: {
    nome: 'TypeScript', cat: 'Front-End', time: 'Front-End FC', pos: 'MLC', num: 20, ovr: 91,
    desc: 'Tipagem forte, generics, interfaces, type guards e manutenibilidade em larga escala.',
    stats: { velocidade: 88, tecnica: 95, defesa: 92, ataque: 85, passe: 93, fisico: 88 }
  },
  react: {
    nome: 'React.js', cat: 'Front-End', time: 'Front-End FC', pos: 'MLC', num: 10, ovr: 93,
    desc: 'SPAs, hooks customizados, Context API, performance, componentes reutilizáveis e integração com back-end.',
    stats: { velocidade: 92, tecnica: 95, defesa: 84, ataque: 94, passe: 96, fisico: 86 }
  },
  uxui: {
    nome: 'UX / UI Design', cat: 'Design', time: 'Front-End FC', pos: 'MLC', num: 8, ovr: 90,
    desc: 'Pós-graduação em UX/UI. Figma, wireframes, protótipos, heurísticas de Nielsen e design centrado no usuário.',
    stats: { velocidade: 86, tecnica: 94, defesa: 78, ataque: 93, passe: 90, fisico: 82 }
  },
  apis: {
    nome: 'APIs REST', cat: 'Integração', time: 'Front-End FC', pos: 'CA', num: 9, ovr: 89,
    desc: 'Consumo REST, integrações com back-end (Spring Boot, Node, Laravel), tratamento de erros e cache.',
    stats: { velocidade: 88, tecnica: 90, defesa: 85, ataque: 90, passe: 94, fisico: 83 }
  },

  // ---------- Back-End Bench (RESERVAS) ----------
  node: {
    nome: 'Node.js', cat: 'Back-End', time: 'Back-End Bench', pos: 'MLC', num: 12, ovr: 78,
    desc: 'APIs com Express, manipulação de arquivos e automações pontuais. Reserva confiável.',
    stats: { velocidade: 80, tecnica: 80, defesa: 76, ataque: 78, passe: 82, fisico: 76 }
  },
  java: {
    nome: 'Java', cat: 'Back-End', time: 'Back-End Bench', pos: 'MLC', num: 15, ovr: 76,
    desc: 'Colaboração frequente com equipes Java no Sebrae, garantindo fluidez na comunicação front/back.',
    stats: { velocidade: 72, tecnica: 82, defesa: 82, ataque: 72, passe: 80, fisico: 80 }
  },
  spring: {
    nome: 'Spring Boot', cat: 'Back-End', time: 'Back-End Bench', pos: 'VOL', num: 16, ovr: 75,
    desc: 'Entendimento de controllers, endpoints e integração. Trabalhei lado a lado no Sebrae Nacional.',
    stats: { velocidade: 70, tecnica: 80, defesa: 84, ataque: 70, passe: 80, fisico: 78 }
  },
  go: {
    nome: 'Go (Golang)', cat: 'Back-End', time: 'Back-End Bench', pos: 'MLC', num: 17, ovr: 72,
    desc: 'Conhecimentos fundamentais em sintaxe, goroutines e APIs performáticas.',
    stats: { velocidade: 84, tecnica: 76, defesa: 72, ataque: 70, passe: 74, fisico: 76 }
  },
  laravel: {
    nome: 'Laravel (PHP)', cat: 'Back-End', time: 'Back-End Bench', pos: 'MLD', num: 18, ovr: 70,
    desc: 'Experiência na AGCOM integrando front-end React com back-end Laravel via REST API.',
    stats: { velocidade: 72, tecnica: 76, defesa: 74, ataque: 70, passe: 78, fisico: 72 }
  },
  sql: {
    nome: 'SQL', cat: 'Database', time: 'Back-End Bench', pos: 'ZAC', num: 5, ovr: 75,
    desc: 'Queries, joins, filtros e noções de otimização para consumo de dados em aplicações.',
    stats: { velocidade: 76, tecnica: 82, defesa: 80, ataque: 70, passe: 80, fisico: 74 }
  },
  rest: {
    nome: 'REST API', cat: 'Integração', time: 'Back-End Bench', pos: 'CA', num: 19, ovr: 88,
    desc: 'Design e consumo de endpoints, versionamento, status codes e documentação.',
    stats: { velocidade: 86, tecnica: 90, defesa: 80, ataque: 90, passe: 92, fisico: 82 }
  },
  deploy: {
    nome: 'Deploy', cat: 'DevOps', time: 'Back-End Bench', pos: 'LD', num: 14, ovr: 80,
    desc: 'Vercel, Netlify, GitHub Pages e entendimento básico de pipelines CI/CD.',
    stats: { velocidade: 82, tecnica: 80, defesa: 82, ataque: 76, passe: 84, fisico: 80 }
  },
  agil: {
    nome: 'Metodologia Ágil', cat: 'Processo', time: 'Back-End Bench', pos: 'MLE', num: 21, ovr: 87,
    desc: 'Scrum, daily, sprints, refinamento e colaboração em times multidisciplinares — rotina no Sebrae.',
    stats: { velocidade: 86, tecnica: 88, defesa: 84, ataque: 86, passe: 92, fisico: 84 }
  },

  // ---------- Career Club (CARREIRA) ----------
  disponivel: {
    nome: 'Trabalhando', cat: 'Front End', time: 'Ibrowse - Sebrae Nacional', pos: 'GOL', num: 1, ovr: 99,
    desc: 'Desenvolvedor Front-End alocado no cliente Sebrae, responsável pela criação e evolução de aplicações web e mobile. Atuação com React.js, TypeScript, CSS, Git e React Native, aplicando práticas de desenvolvimento ágil, foco em experiência do usuário, performance e escalabilidade. Contribuição em times multidisciplinares para entrega de soluções digitais inovadoras e de alto impacto.',
    stats: { velocidade: 99, tecnica: 95, defesa: 96, ataque: 95, passe: 98, fisico: 96 }
  },
  sebrae: { tipo: 'experiencia', expIdx: 0 },
  visyon: { tipo: 'experiencia', expIdx: 1 },
  agcom:  { tipo: 'experiencia', expIdx: 2 },
  posgrad: {
    nome: 'Pós-graduação em UX/UI', cat: 'Formação', time: 'Career Club', pos: 'ZAC', num: 5, ovr: 90,
    desc: 'Pós-graduação completa focada em UX/UI Design: pesquisa, usabilidade, design centrado no usuário e prototipação.',
    stats: { velocidade: 84, tecnica: 94, defesa: 86, ataque: 88, passe: 90, fisico: 84 }
  },
  design: {
    nome: 'Design Tools', cat: 'Ferramentas', time: 'Career Club', pos: 'ZAC', num: 8, ovr: 85,
    desc: 'Figma, Photoshop, Premiere Pro e Corel Draw — herança dos tempos de Visyon + atuação em UX/UI.',
    stats: { velocidade: 82, tecnica: 90, defesa: 82, ataque: 86, passe: 84, fisico: 80 }
  },
  softskills: {
    nome: 'Soft Skills', cat: 'Pessoal', time: 'Career Club', pos: 'LE', num: 6, ovr: 90,
    desc: 'Comunicação clara, trabalho em equipe ágil multidisciplinar, ownership e aprendizado contínuo.',
    stats: { velocidade: 88, tecnica: 90, defesa: 88, ataque: 88, passe: 94, fisico: 90 }
  },
  projetos: { tipo: 'projetos' },
  contato:  { tipo: 'contato' }
};

/* ------------ Experiências profissionais (dados reais do CV) ------------ */
const EXPERIENCIAS = [
  {
    role: 'Desenvolvedor Front-End',
    company: 'Cast Group - Sebrae Nacional',
    period: 'Novembro 2021 — Julho 2025',
    desc:
      'Atuação no desenvolvimento de sistemas para o Sebrae Nacional, instituição referência no apoio a ' +
      'micro e pequenas empresas no Brasil. Atuei principalmente no projeto Empretec, um programa de ' +
      'formação de empreendedores criado pela ONU e implementado no Brasil pelo Sebrae.',
    bullets: [
      'React.js e TypeScript para construção de interfaces modernas e escaláveis.',
      'Integração com APIs e colaboração com equipe de back-end (Java · Spring Boot).',
      'Colaboração com times multidisciplinares em ambiente ágil (Scrum).'
    ]
  },

    {
    role: 'Desenvolvedor Front-End',
    company: 'Ibrowse - Sebrae Nacional',
    period: 'Novembro 2021 — Julho 2025',
    desc:
      'Atuação no desenvolvimento de sistemas para o Sebrae Nacional, instituição referência no apoio a ' +
      'micro e pequenas empresas no Brasil. Atuei principalmente no projeto Empretec, um programa de ' +
      'formação de empreendedores criado pela ONU e implementado no Brasil pelo Sebrae.',
    bullets: [
      'React.js e TypeScript para construção de interfaces modernas e escaláveis.',
      'Integração com APIs e colaboração com equipe de back-end (Java · Spring Boot).',
      'Colaboração com times multidisciplinares em ambiente ágil (Scrum).'
    ]
  },
  {
    role: 'Social Media / Design',
    company: 'Visyon Digital',
    period: 'Fevereiro 2018 — Maio 2020',
    desc:
      'Agência de Marketing Digital que contribui com empresas de diversas partes do Brasil a se comunicar ' +
      'com seus clientes de forma atrativa através das redes sociais.',
    bullets: [
      'Desenvolvimento de Identidade Visual para diversos nichos — Photoshop, Premiere Pro e Corel Draw.',
      'Planejamento e criação de conteúdos relevantes que contribuíram para o crescimento das empresas.'
    ]
  },
  {
    role: 'Programador Web Front-End',
    company: 'AGCOM Tecnologia e Automação',
    period: 'Fevereiro 2019 — Maio 2019',
    desc:
      'Empresa de desenvolvimento de sistemas sob encomenda, licenciamento de softwares customizáveis e suporte técnico.',
    bullets: [
      'Desenvolvimento front-end e UX/UI de um ERP completo.',
      'Uso do framework ReactJS + CSS3, com media queries para responsividade.',
      'Integração via API REST com back-end em Laravel.'
    ]
  }
];

/* ------------ Projetos destacados ------------ */
const PROJETOS = [
  {
    nome: 'Empretec — Sebrae Nacional',
    stack: 'React · TypeScript · Spring Boot',
    desc: 'Plataforma para o programa de formação de empreendedores (ONU/Sebrae). Interface escalável e integração com back-end Java.'
  },
  {
    nome: 'ERP Front-End — AGCOM',
    stack: 'React · CSS3 · Laravel API',
    desc: 'Sistema ERP completo com UX/UI próprio, responsivo via media queries e integração REST com back-end Laravel.'
  },
  {
    nome: 'Identidades Visuais — Visyon',
    stack: 'Photoshop · Corel · Premiere',
    desc: 'Criação de marcas, artes para redes sociais e materiais audiovisuais para clientes de diversos nichos.'
  },
  {
    nome: 'Este Currículo — Bomba Patch Dev',
    stack: 'HTML5 · CSS3 · JavaScript',
    desc: 'Currículo interativo em vanilla JS inspirado na tela de escalação do Bomba Patch/PES no PS2. Navegação por teclado, mini-campos SVG e modais.'
  }
];

/* ------------------------------------------------------------------
   2. POSIÇÕES DAS BOLINHAS NO MINI-CAMPO (formações)
   viewBox 200x112 (16:9), x=0 defesa, x=200 ataque
------------------------------------------------------------------ */
const FORMATIONS = {
  // Front-End FC: 4-3-2 (titular, espelha a formação do CV)
  front: {
    name: '4-3-2',
    players: [
      { x: 14,  y: 56, color: 'field-dot-yellow' },
      { x: 46,  y: 18, color: 'field-dot-blue' },
      { x: 46,  y: 44, color: 'field-dot-blue' },
      { x: 46,  y: 70, color: 'field-dot-blue' },
      { x: 46,  y: 94, color: 'field-dot-blue' },
      { x: 100, y: 30, color: 'field-dot-green' },
      { x: 100, y: 56, color: 'field-dot-green' },
      { x: 100, y: 82, color: 'field-dot-green' },
      { x: 160, y: 38, color: 'field-dot-red' },
      { x: 160, y: 74, color: 'field-dot-red' }
    ]
  },
  // Back-End Bench: banco de reservas (todos alinhados à esquerda)
  back: {
    name: 'Bench',
    players: [
      { x: 20,  y: 14, color: 'field-dot-red' },
      { x: 20,  y: 32, color: 'field-dot-red' },
      { x: 20,  y: 50, color: 'field-dot-red' },
      { x: 20,  y: 68, color: 'field-dot-red' },
      { x: 20,  y: 86, color: 'field-dot-red' },
      { x: 20,  y: 104, color: 'field-dot-red' },
      { x: 120, y: 56, color: 'field-dot-yellow' },
      { x: 150, y: 36, color: 'field-dot-green' },
      { x: 150, y: 76, color: 'field-dot-green' }
    ]
  },
  // Career Club: 3-3-3
  career: {
    name: '3-3-3',
    players: [
      { x: 14,  y: 56, color: 'field-dot-yellow' },
      { x: 48,  y: 22, color: 'field-dot-green' },
      { x: 48,  y: 56, color: 'field-dot-green' },
      { x: 48,  y: 90, color: 'field-dot-green' },
      { x: 100, y: 28, color: 'field-dot-yellow' },
      { x: 100, y: 56, color: 'field-dot-green' },
      { x: 100, y: 84, color: 'field-dot-yellow' },
      { x: 160, y: 30, color: 'field-dot-red' },
      { x: 160, y: 82, color: 'field-dot-red' }
    ]
  }
};

/* ------------------------------------------------------------------
   3. RENDER DOS MINI-CAMPOS (SVG)
------------------------------------------------------------------ */
function renderField(container, formation) {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 200 112');
  svg.setAttribute('preserveAspectRatio', 'none');

  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('class', 'field-lines');

  // Borda
  const border = document.createElementNS(svgNS, 'rect');
  border.setAttribute('x', 4); border.setAttribute('y', 4);
  border.setAttribute('width', 192); border.setAttribute('height', 104);
  g.appendChild(border);

  // Linha central
  const mid = document.createElementNS(svgNS, 'line');
  mid.setAttribute('x1', 100); mid.setAttribute('y1', 4);
  mid.setAttribute('x2', 100); mid.setAttribute('y2', 108);
  g.appendChild(mid);

  // Círculo central
  const circle = document.createElementNS(svgNS, 'circle');
  circle.setAttribute('cx', 100); circle.setAttribute('cy', 56);
  circle.setAttribute('r', 14);
  g.appendChild(circle);

  const center = document.createElementNS(svgNS, 'circle');
  center.setAttribute('cx', 100); center.setAttribute('cy', 56);
  center.setAttribute('r', 1.2);
  center.setAttribute('fill', 'rgba(255,255,255,0.9)');
  center.setAttribute('stroke', 'none');
  g.appendChild(center);

  // Grandes e pequenas áreas
  const bigL = document.createElementNS(svgNS, 'rect');
  bigL.setAttribute('x', 4); bigL.setAttribute('y', 26);
  bigL.setAttribute('width', 26); bigL.setAttribute('height', 60);
  g.appendChild(bigL);

  const smallL = document.createElementNS(svgNS, 'rect');
  smallL.setAttribute('x', 4); smallL.setAttribute('y', 40);
  smallL.setAttribute('width', 12); smallL.setAttribute('height', 32);
  g.appendChild(smallL);

  const bigR = document.createElementNS(svgNS, 'rect');
  bigR.setAttribute('x', 170); bigR.setAttribute('y', 26);
  bigR.setAttribute('width', 26); bigR.setAttribute('height', 60);
  g.appendChild(bigR);

  const smallR = document.createElementNS(svgNS, 'rect');
  smallR.setAttribute('x', 184); smallR.setAttribute('y', 40);
  smallR.setAttribute('width', 12); smallR.setAttribute('height', 32);
  g.appendChild(smallR);

  // Pontos de pênalti
  [22, 178].forEach((cx) => {
    const p = document.createElementNS(svgNS, 'circle');
    p.setAttribute('cx', cx); p.setAttribute('cy', 56);
    p.setAttribute('r', 0.8);
    p.setAttribute('fill', 'rgba(255,255,255,0.85)');
    p.setAttribute('stroke', 'none');
    g.appendChild(p);
  });

  svg.appendChild(g);

  // Bolinhas
  formation.players.forEach((p, idx) => {
    const dot = document.createElementNS(svgNS, 'circle');
    dot.setAttribute('cx', p.x);
    dot.setAttribute('cy', p.y);
    dot.setAttribute('r', 4);
    dot.setAttribute('class', `field-dot ${p.color}`);
    dot.style.animationDelay = `${(idx * 0.15) % 1.8}s`;
    svg.appendChild(dot);
  });

  container.innerHTML = '';
  container.appendChild(svg);
}

/* ------------------------------------------------------------------
   4. SISTEMA DE SOM (Web Audio, bleeps retrô)
------------------------------------------------------------------ */
const Sound = (() => {
  let ctx = null;
  let enabled = true;

  function init() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
      catch (e) { enabled = false; }
    }
  }

  function blip(freq = 880, dur = 0.06, type = 'square', vol = 0.06) {
    if (!enabled) return;
    init();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = vol;
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    osc.stop(ctx.currentTime + dur);
  }

  return {
    move: () => blip(520, 0.04, 'square', 0.04),
    select: () => { blip(880, 0.05, 'square', 0.06); setTimeout(() => blip(1320, 0.08, 'square', 0.05), 50); },
    back: () => blip(280, 0.08, 'square', 0.05),
    error: () => blip(140, 0.2, 'sawtooth', 0.04)
  };
})();

/* ------------------------------------------------------------------
   5. NAVEGAÇÃO POR TECLADO + SELEÇÃO
------------------------------------------------------------------ */
const panels = [...document.querySelectorAll('.team-panel')];
let currentPanel = 0;
let currentIndex = [0, 0, 0];
let modalOpen = false;

function refreshSelection() {
  panels.forEach((p, i) => p.classList.toggle('is-selected', i === currentPanel));

  panels.forEach((panel, pIdx) => {
    const items = panel.querySelectorAll('.skill-list li');
    items.forEach((li, i) => {
      const on = (pIdx === currentPanel && i === currentIndex[pIdx]);
      li.classList.toggle('is-selected', on);
      if (on) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.mnav-dots .dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentPanel);
  });
}

function moveRow(delta) {
  const list = panels[currentPanel].querySelectorAll('.skill-list li');
  const len = list.length;
  currentIndex[currentPanel] = (currentIndex[currentPanel] + delta + len) % len;
  Sound.move();
  refreshSelection();
}
function movePanel(delta) {
  currentPanel = (currentPanel + delta + panels.length) % panels.length;
  Sound.move();
  refreshSelection();
}

panels.forEach((panel, pIdx) => {
  const items = panel.querySelectorAll('.skill-list li');
  items.forEach((li, iIdx) => {
    li.addEventListener('mouseenter', () => {
      if (modalOpen) return;
      currentPanel = pIdx;
      currentIndex[pIdx] = iIdx;
      refreshSelection();
    });
    li.addEventListener('click', () => {
      currentPanel = pIdx;
      currentIndex[pIdx] = iIdx;
      refreshSelection();
      openSkillModal(li.dataset.skill);
    });
  });

  panel.addEventListener('click', (e) => {
    if (!e.target.closest('.skill-list li')) {
      currentPanel = pIdx;
      refreshSelection();
    }
  });
});

document.addEventListener('keydown', (e) => {
  if (modalOpen) {
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
    return;
  }
  switch (e.key) {
    case 'ArrowUp':    e.preventDefault(); moveRow(-1); break;
    case 'ArrowDown':  e.preventDefault(); moveRow(+1); break;
    case 'ArrowLeft':  e.preventDefault(); movePanel(-1); break;
    case 'ArrowRight': e.preventDefault(); movePanel(+1); break;
    case 'Enter':
    case ' ': {
      e.preventDefault();
      const list = panels[currentPanel].querySelectorAll('.skill-list li');
      const skill = list[currentIndex[currentPanel]].dataset.skill;
      openSkillModal(skill);
      break;
    }
  }
});

document.querySelectorAll('.mnav-dots .dot').forEach((dot) => {
  dot.addEventListener('click', () => {
    currentPanel = parseInt(dot.dataset.dot, 10);
    refreshSelection();
    Sound.move();
  });
});
document.querySelectorAll('.mnav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const dir = btn.dataset.mnav === '0' ? -1 : +1;
    movePanel(dir);
  });
});

/* ------------------------------------------------------------------
   6. MODAIS
------------------------------------------------------------------ */
const overlay = document.getElementById('modalOverlay');
const modalBody = document.getElementById('modalBody');
const modalTitle = document.getElementById('modalTitle');

function openModal(title, bodyHTML) {
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHTML;
  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
  modalOpen = true;
  Sound.select();
}

function closeModal() {
  overlay.classList.remove('is-open');
  overlay.setAttribute('aria-hidden', 'true');
  modalOpen = false;
  Sound.back();
}

document.getElementById('modalClose').addEventListener('click', closeModal);
overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });

/* ---------- Construção dos modais ---------- */
function openSkillModal(key) {
  const s = SKILLS[key];
  if (!s) return;

  if (s.tipo === 'experiencia') return openExperienciaModal(s.expIdx);
  if (s.tipo === 'projetos')    return openProjetosModal();
  if (s.tipo === 'contato')     return openContatoModal();

  const stats = s.stats || {};
  const statsHTML = Object.entries(stats)
    .map(([k, v]) => `
      <div class="stat-row">
        <span class="label">${k}</span>
        <span class="bar"><span class="fill" style="width:${v}%"></span></span>
        <span class="num">${v}</span>
      </div>
    `).join('');

  const html = `
    <div class="card-skill">
      <div class="card-badge">
        <div class="card-ovr-num">${s.ovr}</div>
        <span class="card-ovr-label">Overall</span>
        <span class="card-pos">${s.pos}</span>
      </div>
      <div class="card-info">
        <h3>${s.nome}</h3>
        <span class="cat">${s.time} · ${s.cat}</span>
        <p class="desc">${s.desc || ''}</p>
        <div class="card-stats">${statsHTML}</div>
      </div>
    </div>
  `;
  openModal(`CARD · ${s.nome.toUpperCase()}`, html);
}

function openExperienciaModal(focusIdx) {
  // Se foi chamado com um índice, mostra aquela específica. Se não, mostra todas.
  const items = (typeof focusIdx === 'number')
    ? [EXPERIENCIAS[focusIdx]]
    : EXPERIENCIAS;

  const html = `
    <div class="exp-list">
      ${items.map(e => `
        <div class="exp-item">
          <div class="role">${e.role}</div>
          <div class="company">${e.company}</div>
          <div class="period">${e.period}</div>
          <div class="desc">${e.desc}</div>
          ${e.bullets ? `<ul>${e.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
        </div>
      `).join('')}
    </div>
  `;
  const title = items.length === 1
    ? `CARD · ${items[0].company.toUpperCase()}`
    : 'HISTÓRICO · EXPERIÊNCIA';
  openModal(title, html);
}

function openProjetosModal() {
  const html = `
    <div class="proj-list">
      ${PROJETOS.map(p => `
        <article class="proj-card">
          <h4>${p.nome}</h4>
          <div class="stack">${p.stack}</div>
          <p class="desc">${p.desc}</p>
        </article>
      `).join('')}
    </div>
  `;
  openModal('TROFÉUS · PROJETOS', html);
}

function openContatoModal() {
  const c = PROFILE.contato;
  const items = [
    { label: 'E-mail', value: c.email, icon: '@', href: `mailto:${c.email}` },
    { label: 'WhatsApp', value: c.whatsapp, icon: 'W', href: `https://wa.me/${c.whatsapp.replace(/\D/g,'')}` },
    { label: 'GitHub', value: c.github.replace(/^https?:\/\//,''), icon: 'GH', href: c.github },
    { label: 'LinkedIn', value: c.linkedin.replace(/^https?:\/\//,''), icon: 'in', href: c.linkedin }
  ];
  if (c.portfolio) {
    items.push({ label: 'Portfólio', value: c.portfolio.replace(/^https?:\/\//,''), icon: '🌐', href: c.portfolio, span: true });
  }

  const html = `
    <div class="contato-grid">
      ${items.map(i => `
        <a class="contato-item" href="${i.href}" target="_blank" rel="noopener" ${i.span ? 'style="grid-column: 1 / -1;"' : ''}>
          <span class="ico">${i.icon}</span>
          <span>
            <span class="lbl-top">${i.label}</span>
            <span class="lbl-val">${i.value}</span>
          </span>
        </a>
      `).join('')}
    </div>
  `;
  openModal('ESCRITÓRIO · CONTATO', html);
}

/* ------------------------------------------------------------------
   7. BOTÕES DO RODAPÉ
------------------------------------------------------------------ */
document.querySelectorAll('.ps-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    switch (action) {
      case 'projetos': openProjetosModal(); break;
      case 'linkedin': window.open(PROFILE.contato.linkedin, '_blank'); toast('Abrindo LinkedIn...'); break;
      case 'github':   window.open(PROFILE.contato.github, '_blank');   toast('Abrindo GitHub...'); break;
      case 'contato':  openContatoModal(); break;
      case 'pdf':      downloadPdf(); break;
    }
  });
});

/* ------------------------------------------------------------------
   8. DOWNLOAD CV EM PDF (gerado on-the-fly, sem libs)
------------------------------------------------------------------ */
function downloadPdf() {
  if (PROFILE.cv_pdf_url) {
    window.open(PROFILE.cv_pdf_url, '_blank');
    toast('Baixando CV em PDF...');
    Sound.select();
    return;
  }
  const pdf = buildSimplePdf();
  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `CV_${PROFILE.apelido.replace(/\s+/g, '_')}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast('CV gerado com sucesso!');
  Sound.select();
}

function buildSimplePdf() {
  const lines = [
    `${PROFILE.nome}`,
    `${PROFILE.titulo}  |  Overall ${PROFILE.overall}`,
    '',
    'RESUMO',
    PROFILE.resumo,
    '',
    'CONTATO',
    `Email: ${PROFILE.contato.email}`,
    `WhatsApp: ${PROFILE.contato.whatsapp}`,
    `GitHub: ${PROFILE.contato.github}`,
    `LinkedIn: ${PROFILE.contato.linkedin}`,
    '',
    'SKILLS',
    ...Object.values(SKILLS)
      .filter(s => !s.tipo && s.nome)
      .map(s => `- ${s.nome} (${s.cat}) — OVR ${s.ovr}`),
    '',
    'EXPERIENCIA',
    ...EXPERIENCIAS.flatMap(e => [
      `${e.role} @ ${e.company} — ${e.period}`,
      e.desc,
      ...(e.bullets || []).map(b => `  - ${b}`),
      ''
    ]),
    'PROJETOS',
    ...PROJETOS.flatMap(p => [
      `${p.nome} — ${p.stack}`,
      p.desc,
      ''
    ])
  ];

  const esc = (s) => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

  let y = 780;
  const stream =
    'BT\n/F1 10 Tf\n' +
    lines.map((ln) => {
      const safe = esc(ln.slice(0, 90));
      const cmd = `1 0 0 1 40 ${y} Tm (${safe}) Tj\n`;
      y -= 14;
      return cmd;
    }).join('') +
    'ET';

  const objects = [];
  objects.push('<< /Type /Catalog /Pages 2 0 R >>');
  objects.push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>');
  objects.push(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');

  let out = '%PDF-1.4\n';
  const xref = [];
  objects.forEach((obj, i) => {
    xref.push(out.length);
    out += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });
  const xrefStart = out.length;
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  xref.forEach((pos) => {
    out += String(pos).padStart(10, '0') + ' 00000 n \n';
  });
  out += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return out;
}

/* ------------------------------------------------------------------
   9. HUD TOAST
------------------------------------------------------------------ */
const toastEl = document.getElementById('hudToast');
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1800);
}

/* ------------------------------------------------------------------
   10. CARROSSEL MOBILE: scroll-snap + touch/swipe + dots
------------------------------------------------------------------ */
const teamsContainer = document.getElementById('teamsContainer');
const isMobile = () => window.matchMedia('(max-width: 720px)').matches;

// Calcula a posição real de cada painel levando em conta margin-left
function getPanelScrollTarget(idx) {
  if (!teamsContainer || !panels[idx]) return 0;
  return panels[idx].offsetLeft - teamsContainer.offsetLeft;
}

// Scroll para painel específico
function scrollToPanel(idx) {
  if (!isMobile() || !teamsContainer) return;
  const target = getPanelScrollTarget(idx);
  teamsContainer.scrollTo({ left: target, behavior: 'smooth' });
}

// Listener de scroll → detecta qual painel está visível
if (teamsContainer) {
  let scrollDebounce;
  let ignoreScroll = false;

  teamsContainer.addEventListener('scroll', () => {
    if (!isMobile() || ignoreScroll) return;
    clearTimeout(scrollDebounce);
    scrollDebounce = setTimeout(() => {
      const scrollLeft = teamsContainer.scrollLeft;
      const containerWidth = teamsContainer.offsetWidth;
      // Acha o painel mais próximo do centro
      let closest = 0;
      let minDist = Infinity;
      panels.forEach((p, i) => {
        const panelCenter = p.offsetLeft - teamsContainer.offsetLeft + p.offsetWidth / 2;
        const dist = Math.abs(panelCenter - scrollLeft - containerWidth / 2);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });
      if (closest !== currentPanel) {
        currentPanel = closest;
        // Atualizar dots e seleção sem re-scrollar
        panels.forEach((p, i) => p.classList.toggle('is-selected', i === currentPanel));
        document.querySelectorAll('.mnav-dots .dot').forEach((d, i) => {
          d.classList.toggle('active', i === currentPanel);
        });
      }
    }, 80);
  }, { passive: true });

  // Touch/swipe handling (pra garantir que funcione bem além do scroll-snap)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;
  let isSwiping = false;

  teamsContainer.addEventListener('touchstart', (e) => {
    if (!isMobile()) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchStartTime = Date.now();
    isSwiping = false;
  }, { passive: true });

  teamsContainer.addEventListener('touchmove', (e) => {
    if (!isMobile()) return;
    const dx = Math.abs(e.touches[0].clientX - touchStartX);
    const dy = Math.abs(e.touches[0].clientY - touchStartY);
    // Se moveu mais horizontal que vertical, é swipe
    if (dx > dy && dx > 10) {
      isSwiping = true;
    }
  }, { passive: true });

  teamsContainer.addEventListener('touchend', (e) => {
    if (!isMobile() || !isSwiping) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const elapsed = Date.now() - touchStartTime;
    const velocity = Math.abs(dx) / elapsed;

    // Swipe rápido (flick) ou longo o suficiente
    if (Math.abs(dx) > 50 || velocity > 0.3) {
      if (dx < 0 && currentPanel < panels.length - 1) {
        // Swipe pra esquerda → próximo painel
        currentPanel++;
        Sound.move();
      } else if (dx > 0 && currentPanel > 0) {
        // Swipe pra direita → painel anterior
        currentPanel--;
        Sound.move();
      }
      ignoreScroll = true;
      scrollToPanel(currentPanel);
      // Atualiza estado
      panels.forEach((p, i) => p.classList.toggle('is-selected', i === currentPanel));
      document.querySelectorAll('.mnav-dots .dot').forEach((d, i) => {
        d.classList.toggle('active', i === currentPanel);
      });
      setTimeout(() => { ignoreScroll = false; }, 400);
    }
  }, { passive: true });
}

// Atualizar a refreshSelection para usar a nova scrollToPanel
const _origRefreshSelection = refreshSelection;
// Monkey-patch: sobrescreve pra usar nova lógica
refreshSelection = function() {
  panels.forEach((p, i) => p.classList.toggle('is-selected', i === currentPanel));

  panels.forEach((panel, pIdx) => {
    const items = panel.querySelectorAll('.skill-list li');
    items.forEach((li, i) => {
      const on = (pIdx === currentPanel && i === currentIndex[pIdx]);
      li.classList.toggle('is-selected', on);
      if (on) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.mnav-dots .dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentPanel);
  });

  // Scroll mobile
  if (isMobile()) {
    scrollToPanel(currentPanel);
  }
};

/* ------------------------------------------------------------------
   11. PREENCHE BIO E INICIA
------------------------------------------------------------------ */
function populateBio() {
  document.getElementById('bioName').textContent = PROFILE.apelido;
  document.getElementById('bioRole').textContent = PROFILE.titulo;
  document.getElementById('bioOverall').textContent = PROFILE.overall;
  document.getElementById('bioStatus').textContent = PROFILE.status;
}

function init() {
  populateBio();

  document.querySelectorAll('.mini-field').forEach((f) => {
    const key = f.dataset.field;
    renderField(f, FORMATIONS[key]);
  });

  refreshSelection();

  // fade-in nos painéis (stagger)
  panels.forEach((p, i) => {
    p.style.opacity = '0';
    p.style.transform = 'translateY(14px)';
    setTimeout(() => {
      p.style.transition = 'opacity 480ms ease, transform 480ms cubic-bezier(0.22,1.2,0.36,1)';
      p.style.opacity = '1';
      p.style.transform = 'translateY(0)';
    }, 120 + i * 160);
  });

  // Instrução diferente pra mobile
  const msg = isMobile()
    ? 'Deslize para os lados ◀ ▶'
    : 'Pressione ↑↓←→ para navegar';
  setTimeout(() => toast(msg), 900);
}

init();
