script.js
// BEATYFARM • CLEAN SKIN — SCRIPT COMPLETO (7 PERGUNTAS DE PELE + 4 MÓDULOS + LUA + PYTHON)
const quizQuestions = [
  {
    id: "tipoPele",
    title: "1. Como a tua pele costuma comportar-se ao longo do dia?",
    hint: "Ajuda a alinhar limpeza, hidratação e veículos ao perfil cutâneo.",
    options: [
      { label: "Oleosa (brilho frequente, poros aparentes ou tendência a acne)", value: "oleosa" },
      { label: "Seca (sensação de repuxamento ou descamação)", value: "seca" },
      { label: "Mista (zona T mais oleosa e bochechas mais secas/normais)", value: "mista" },
      { label: "Normal / Equilibrada", value: "normal" }
    ]
  },
  {
    id: "sensibilidade",
    title: "2. Qual é o nível de sensibilidade da tua pele?",
    hint: "Define o cuidado com ativos e o reforço da barreira cutânea.",
    options: [
      { label: "Sensível / Reativa (irrita ou arde com facilidade)", value: "alta" },
      { label: "Moderada (reage a alguns ácidos, clima ou fricção)", value: "moderada" },
      { label: "Baixa / Resistente (tolera bem a maioria das fórmulas)", value: "baixa" }
    ]
  },
  {
    id: "objetivoPele",
    title: "3. Qual é o teu objetivo principal com a pele agora?",
    hint: "Direciona os ativos e os passos da tua rotina de skincare.",
    options: [
      { label: "Controlo de oleosidade, poros e imperfeições", value: "oleosidade_acne" },
      { label: "Hidratação intensa e reforço da barreira cutânea", value: "barreira" },
      { label: "Uniformização do tom, manchas e luminosidade", value: "uniformizacao" },
      { label: "Fotoproteção diária e manutenção saudável", value: "barreira" }
    ]
  },
  {
    id: "exposicao",
    title: "4. Qual fator externo pesa mais na tua rotina de pele?",
    hint: "Ajuda a destacar a fotoproteção e o conforto cutâneo.",
    options: [
      { label: "Exposição frequente ao sol e calor", value: "sol" },
      { label: "Ar condicionado, vento, frio ou variações de clima", value: "clima" },
      { label: "Rotina tranquila, com exposição moderada", value: "moderada" }
    ]
  },
  {
    id: "textura",
    title: "5. Que textura preferes sentir na pele?",
    hint: "Liga as tuas preferências às bases e veículos cosméticos.",
    options: [
      { label: "Leve e fluida (sérum, gel, loção fluida)", value: "leve" },
      { label: "Equilibrada (gel-creme)", value: "media" },
      { label: "Mais encorpada e nutritiva (creme)", value: "encorpada" }
    ]
  },
  {
    id: "tempo",
    title: "6. Quanto tempo queres dedicar ao skincare no dia a dia?",
    hint: "Ajusta o tamanho da rotina sugerida.",
    options: [
      { label: "Rotina prática (passos essenciais)", value: "pratica" },
      { label: "Rotina intermédia (manhã e noite equilibrados)", value: "intermediaria" },
      { label: "Rotina completa (manhã, noite e cuidados extra)", value: "completa" }
    ]
  },
  {
    id: "experiencia",
    title: "7. Qual é o teu nível de experiência com ativos de skincare?",
    hint: "Evita o excesso de ativos logo de início.",
    options: [
      { label: "Iniciante (prefiro começar com calma e foco na barreira)", value: "iniciante" },
      { label: "Intermédio (já uso ativos básicos e conheço a ordem)", value: "intermediario" },
      { label: "Avançado (costumo combinar ativos e acompanhar a pele)", value: "avancado" }
    ]
  }
];

const activesDatabase = [
  {
    id: "ceramidas",
    name: "Ceramidas Essenciais",
    category: "barreira",
    categoryLabel: "Barreira & Hidratação",
    phRange: "4,5 – 6,0",
    solubility: "Lipossolúvel / Dispersão em emulsão",
    vehicles: "Creme hidratante, loção de barreira, gel-creme",
    photo: "assets/capsulas.jpg",
    photoAlt: "Cápsulas e microesferas em tom rosa",
    function: "Ajuda a restaurar e manter a barreira cutânea, reduzindo a perda de água transepidérmica.",
    caution: "Excelente tolerância; muito útil em peles secas, sensibilizadas ou em uso de esfoliantes.",
    tags: ["oleosa", "seca", "mista", "normal", "barreira", "alta", "moderada", "baixa", "iniciante", "intermediario", "avancado"]
  },
  {
    id: "acido_hialuronico",
    name: "Ácido Hialurónico (Múltiplos Pesos Moleculares)",
    category: "barreira",
    categoryLabel: "Barreira & Hidratação",
    phRange: "5,0 – 7,0",
    solubility: "Hidrossolúvel (umectante)",
    vehicles: "Sérum aquoso, water gel, loção hidratante",
    photo: "assets/gel-rosa.jpg",
    photoAlt: "Textura em gel rosado hidratante",
    function: "Atrai e retém água nas camadas superficiais da pele, melhorando o conforto e o viço.",
    caution: "Adaptável a vários tipos de pele; combinar com hidratante ajuda a reter a hidratação.",
    tags: ["oleosa", "seca", "mista", "normal", "barreira", "uniformizacao", "alta", "moderada", "baixa", "iniciante", "intermediario", "avancado"]
  },
  {
    id: "pantenol_b5",
    name: "Pantenol (Pró-Vitamina B5)",
    category: "barreira",
    categoryLabel: "Barreira & Hidratação",
    phRange: "4,5 – 7,0",
    solubility: "Hidrossolúvel",
    vehicles: "Gel-creme, bálsamo calmante, sérum reparador",
    photo: "assets/espuma-rosa.jpg",
    photoAlt: "Espuma suave em rosa pastel",
    function: "Acalma, hidrata e apoia a recuperação da pele sensibilizada ou ressecada.",
    caution: "Muito bem tolerado; ótimo aliado para períodos de sensibilidade ou desconforto.",
    tags: ["oleosa", "seca", "mista", "normal", "barreira", "alta", "moderada", "baixa", "iniciante", "intermediario", "avancado"]
  },
  {
    id: "niacinamida",
    name: "Niacinamida (Vitamina B3)",
    category: "uniformizacao",
    categoryLabel: "Uniformização & Renovação",
    phRange: "5,0 – 7,0",
    solubility: "Hidrossolúvel",
    vehicles: "Sérum, gel-creme, loção facial",
    photo: "assets/gel-rosa.jpg",
    photoAlt: "Textura fluida rosada",
    function: "Auxilia na uniformização do tom, no suporte à barreira e no equilíbrio da oleosidade.",
    caution: "Em peles muito reativas, concentrações suaves costumam ser mais confortáveis no início.",
    tags: ["oleosa", "mista", "normal", "uniformizacao", "oleosidade_acne", "moderada", "baixa", "iniciante", "intermediario", "avancado"]
  },
  {
    id: "pha",
    name: "Poli-hidroxiácidos (PHA — Gluconolactona)",
    category: "uniformizacao",
    categoryLabel: "Uniformização & Renovação",
    phRange: "3,5 – 5,0",
    solubility: "Hidrossolúvel (maior peso molecular que AHA)",
    vehicles: "Gel de limpeza, sérum suave, loção renovadora",
    photo: "assets/capsulas.jpg",
    photoAlt: "Ativos em microesferas",
    function: "Promove renovação suave da superfície cutânea com ação umectante e menor potencial irritativo.",
    caution: "Usar protetor solar durante o dia e evitar sobrepor vários ácidos na mesma aplicação.",
    tags: ["oleosa", "mista", "normal", "uniformizacao", "oleosidade_acne", "moderada", "baixa", "intermediario", "avancado"]
  },
  {
    id: "acido_salicilico",
    name: "Ácido Salicílico (BHA)",
    category: "oleosidade_acne",
    categoryLabel: "Oleosidade & Poros",
    phRange: "3,0 – 4,5",
    solubility: "Lipossolúvel",
    vehicles: "Gel de limpeza, loção de controlo, sérum focal",
    photo: "assets/espuma-rosa.jpg",
    photoAlt: "Limpeza e textura cremosa",
    function: "Ajuda a desobstruir poros, controlar o excesso de oleosidade e melhorar imperfeições.",
    caution: "Pode ressecar ou irritar peles secas ou muito sensíveis; fotoproteção diária é essencial.",
    tags: ["oleosa", "mista", "oleosidade_acne", "baixa", "moderada", "intermediario", "avancado"]
  }
];

const formulationsDatabase = [
  {
    name: "Espuma / Gel de Limpeza Clean Skin",
    texture: "leve",
    phTypical: "4,8 – 6,0",
    photo: "assets/espuma-rosa.jpg",
    photoAlt: "Espuma macia em tom rosa pastel",
    sensorial: "Espuma fofa ou gel leve com enxágue limpo, sem repuxamento excessivo.",
    technicalOverview: "Associa tensoativos suaves a agentes umectantes/calmantes para limpar sem comprometer a barreira."
  },
  {
    name: "Gel Aquoso / Sérum Translúcido",
    texture: "leve",
    phTypical: "4,5 – 6,5",
    photo: "assets/gel-rosa.jpg",
    photoAlt: "Gel rosado translúcido de rápida absorção",
    sensorial: "Textura leve e fresca de rápida absorção para camadas diárias.",
    technicalOverview: "Veículo de baixa viscosidade ideal para ativos hidrossolúveis antes do hidratante ou protetor solar."
  },
  {
    name: "Gel-Creme & Cápsulas / Ativos",
    texture: "media",
    phTypical: "5,0 – 6,5",
    photo: "assets/capsulas.jpg",
    photoAlt: "Cápsulas e sistemas de liberação em rosa",
    sensorial: "Toque equilibrado com ativos encapsulados ou emulsão leve.",
    technicalOverview: "Combina fase aquosa, fração lipídica moderada e sistemas de proteção/liberação de ativos."
  },
  {
    name: "Creme de Barreira & Fotoproteção",
    texture: "encorpada",
    phTypical: "4,5 – 6,5",
    photo: "assets/spf-vs-no-spf.jpg",
    photoAlt: "Comparativo visual de proteção diária",
    sensorial: "Mais encorpado e protetor, focado em conforto, barreira ou proteção UV diária.",
    technicalOverview: "Maior fração protetora/lipídica; exige atenção à estabilidade e ordem de aplicação."
  }
];

const compatibilityRules = {
  "ceramidas+acido_hialuronico": {
    status: "Sinergia excelente",
    text: "Combinação muito favorável para a barreira cutânea: o ácido hialurónico ajuda a reter água e as ceramidas apoiam os lípidos da barreira."
  },
  "ceramidas+pantenol_b5": {
    status: "Sinergia calmante",
    text: "Ótima dupla para pele sensível ou sensibilizada, unindo suporte lipídico e ação calmante/hidratante."
  },
  "acido_hialuronico+niacinamida": {
    status: "Compatível",
    text: "Podem integrar a mesma rotina (hidratação aquosa + uniformização), respeitando a tolerância da pele."
  },
  "acido_salicilico+pha": {
    status: "Atenção à sensibilidade — prefira alternar",
    text: "Somar dois ácidos esfoliantes na mesma rotina aumenta o risco de irritação ou ressecamento. Em geral, vale alternar dias."
  },
  "niacinamida+acido_salicilico": {
    status: "Compatível com observação de tolerância",
    text: "Podem atuar em rotinas voltadas para poros e oleosidade; se a pele sensibilizar, espaçar horários ou dias ajuda."
  }
};

const STORAGE_KEY = "beatyfarm_clean_skin_loreal_v7";
let currentStep = 0;
let answers = {};
let hydrationModeOn = true;

// DOM
const quizSection = document.getElementById("quizSection");
const platformSection = document.getElementById("platformSection");
const questionCounter = document.getElementById("questionCounter");
const progressFill = document.getElementById("progressFill");
const questionTitle = document.getElementById("questionTitle");
const questionHint = document.getElementById("questionHint");
const optionsContainer = document.getElementById("optionsContainer");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");
const btnResetQuiz = document.getElementById("btnResetQuiz");

const btnHydrationToggle = document.getElementById("btnHydrationToggle");
const hydrationLabel = document.getElementById("hydrationLabel");
const hydrationFocusNote = document.getElementById("hydrationFocusNote");

function saveAnswers() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
  } catch (e) {}
}

function loadAnswers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    const valid = quizQuestions.every((q) => Boolean(parsed[q.id]));
    if (valid) {
      answers = parsed;
      return true;
    }
  } catch (e) {}
  return false;
}

function renderQuestion() {
  const q = quizQuestions[currentStep];
  questionCounter.textContent = `Pergunta ${currentStep + 1} de ${quizQuestions.length}`;
  progressFill.style.width = `${((currentStep + 1) / quizQuestions.length) * 100}%`;
  questionTitle.textContent = q.title;
  questionHint.textContent = q.hint;

  optionsContainer.innerHTML = "";
  q.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", answers[q.id] === opt.value ? "true" : "false");
    btn.textContent = opt.label;
    if (answers[q.id] === opt.value) {
      btn.classList.add("selected");
    }
    btn.addEventListener("click", () => {
      answers[q.id] = opt.value;
      saveAnswers();
      renderQuestion();
      btnNext.disabled = false;
    });
    optionsContainer.appendChild(btn);
  });

  btnPrev.disabled = currentStep === 0;
  btnNext.disabled = !answers[q.id];
  btnNext.textContent = currentStep === quizQuestions.length - 1 ? "Gerar Meu Guia" : "Próxima";
}

btnPrev.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep--;
    renderQuestion();
  }
});

btnNext.addEventListener("click", () => {
  if (currentStep < quizQuestions.length - 1) {
    currentStep++;
    renderQuestion();
  } else {
    showPlatform();
  }
});

btnResetQuiz.addEventListener("click", () => {
  currentStep = 0;
  answers = {};
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {}
  platformSection.classList.add("hidden");
  btnResetQuiz.classList.add("hidden");
  quizSection.classList.remove("hidden");
  renderQuestion();
});

function updateHydrationState() {
  if (!btnHydrationToggle || !hydrationLabel || !hydrationFocusNote) return;
  btnHydrationToggle.setAttribute("aria-pressed", hydrationModeOn ? "true" : "false");
  if (hydrationModeOn) {
    hydrationLabel.textContent = "Hydration On";
    hydrationFocusNote.textContent =
      "Foco em retenção hídrica e conforto diário: limpeza suave, hidratação adequada à textura escolhida e protetor solar todo dia.";
  } else {
    hydrationLabel.textContent = "Barrier Focus";
    hydrationFocusNote.textContent =
      "Foco em integridade da barreira cutânea: reduzir sobreposição de irritantes, priorizar ceramidas/pantenol e manter fotoproteção.";
  }
}

if (btnHydrationToggle) {
  btnHydrationToggle.addEventListener("click", () => {
    hydrationModeOn = !hydrationModeOn;
    updateHydrationState();
  });
}

function showPlatform() {
  quizSection.classList.add("hidden");
  platformSection.classList.remove("hidden");
  btnResetQuiz.classList.remove("hidden");

  updateHydrationState();
  renderProfileBanner();
  renderRoutineModule();
  renderActivesModule();
  renderFormulationsModule();
  populateCompatibilitySelectors();
}

function renderProfileBanner() {
  const summary = document.getElementById("profileSummaryText");
  const tagsRow = document.getElementById("profileTags");

  summary.textContent = `Pele ${answers.tipoPele} com sensibilidade ${answers.sensibilidade}, textura preferida ${answers.textura} e nível ${answers.experiencia}.`;

  const tags = [
    `Pele: ${answers.tipoPele}`,
    `Sensibilidade: ${answers.sensibilidade}`,
    `Objetivo: ${answers.objetivoPele}`,
    `Exposição: ${answers.exposicao}`,
    `Textura: ${answers.textura}`,
    `Ritmo: ${answers.tempo}`
  ];

  tagsRow.innerHTML = tags.map((t) => `<span class="tag">${t}</span>`).join("");
}

function renderRoutineModule() {
  const grid = document.getElementById("routineGrid");
  const sunNote = answers.exposicao === "sol" ? " (reforço de fotoproteção diária)" : "";

  const cards = [
    `
      <article class="card item-card highlight-card">
        <img src="assets/espuma-rosa.jpg" alt="Limpeza e cuidado diurno" class="card-photo" onerror="this.style.display='none'" />
        <span class="pill">Manhã • Clean Skin</span>
        <h3>Rotina Diurna — Pele ${answers.tipoPele}</h3>
        <p class="item-meta">Textura preferida: ${answers.textura}</p>
        <ul>
          <li><strong>1. Limpeza:</strong> Limpeza suave adaptada à sensibilidade ${answers.sensibilidade}.</li>
          <li><strong>2. Cuidado &amp; Hidratação:</strong> Passo alinhado ao objetivo (${answers.objetivoPele}).</li>
          <li><strong>3. Fotoproteção:</strong> Protetor solar diário${sunNote}.</li>
        </ul>
      </article>
    `
  ];

  if (answers.tempo !== "pratica") {
    cards.push(`
      <article class="card item-card">
        <img src="assets/gel-rosa.jpg" alt="Cuidado noturno de barreira" class="card-photo" onerror="this.style.display='none'" />
        <span class="pill pill-cream">Noite • Recuperação</span>
        <h3>Rotina Noturna — Barreira &amp; Equilíbrio</h3>
        <p class="item-meta">Experiência: ${answers.experiencia} • Ritmo: ${answers.tempo}</p>
        <ul>
          <li><strong>1. Higienização:</strong> Remoção de protetor solar e resíduos do dia.</li>
          <li><strong>2. Ativo direcionado:</strong> Conforme tolerância (${answers.experiencia}).</li>
          <li><strong>3. Barreira cutânea:</strong> Hidratação de conforto antes de dormir.</li>
        </ul>
      </article>
    `);
  }

  if (answers.tempo === "completa") {
    cards.push(`
      <article class="card item-card">
        <img src="assets/capsulas.jpg" alt="Cuidado complementar semanal" class="card-photo" onerror="this.style.display='none'" />
        <span class="pill">Cuidado Extra • Ritmo Completo</span>
        <h3>Ajuste Fino — Clima &amp; Consistência</h3>
        <p class="item-meta">Exposição observada: ${answers.exposicao}</p>
        <ul>
          <li><strong>Observação de pH e textura:</strong> Respeite o tempo de absorção entre camadas.</li>
          <li><strong>Sensibilidade:</strong> Reavalie a frequência se houver ardor ou ressecamento.</li>
        </ul>
      </article>
    `);
  }

  grid.innerHTML = cards.join("");
}

const searchInput = document.getElementById("searchActiveInput");
const categoryFilter = document.getElementById("categoryFilter");
const onlyRecommendedCheckbox = document.getElementById("onlyRecommendedCheckbox");

function isRecommendedActive(active) {
  return (
    active.tags.includes(answers.tipoPele) &&
    active.tags.includes(answers.sensibilidade) &&
    active.tags.includes(answers.experiencia)
  );
}

function renderActivesModule() {
  const grid = document.getElementById("activesGrid");
  const term = searchInput.value.toLowerCase().trim();
  const cat = categoryFilter.value;
  const onlyRec = onlyRecommendedCheckbox.checked;

  const filtered = activesDatabase.filter((item) => {
    const matchesSearch =
      !term ||
      item.name.toLowerCase().includes(term) ||
      item.function.toLowerCase().includes(term) ||
      item.categoryLabel.toLowerCase().includes(term);
    const matchesCat = cat === "todos" || item.category === cat;
    const matchesRec = !onlyRec || isRecommendedActive(item);
    return matchesSearch && matchesCat && matchesRec;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card"><p>Nenhum ativo encontrado com os filtros atuais.</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const rec = isRecommendedActive(item);
      return `
        <article class="card item-card ${rec ? "highlight-card" : ""}">
          <img src="${item.photo}" alt="${item.photoAlt}" class="card-photo" onerror="this.style.display='none'" />
          <span class="pill">${rec ? "Indicado no Quiz" : item.categoryLabel}</span>
          <h3>${item.name}</h3>
          <p class="item-meta">pH típico: ${item.phRange} • ${item.solubility}</p>
          <p><strong>Veículos:</strong> ${item.vehicles}</p>
          <p><strong>Função:</strong> ${item.function}</p>
          <p><strong>Cuidados:</strong> ${item.caution}</p>
        </article>
      `;
    })
    .join("");
}

searchInput.addEventListener("input", renderActivesModule);
categoryFilter.addEventListener("change", renderActivesModule);
onlyRecommendedCheckbox.addEventListener("change", renderActivesModule);

function renderFormulationsModule() {
  const grid = document.getElementById("formulationsGrid");
  grid.innerHTML = formulationsDatabase
    .map((form) => {
      const preferred = form.texture === answers.textura;
      return `
        <article class="card item-card ${preferred ? "highlight-card" : ""}">
          <img src="${form.photo}" alt="${form.photoAlt}" class="card-photo" onerror="this.style.display='none'" />
          ${preferred ? `<span class="pill">Textura Preferida</span>` : `<span class="pill pill-cream">Veículo Cosmético</span>`}
          <h3>${form.name}</h3>
          <p class="item-meta">pH usual: ${form.phTypical}</p>
          <p><strong>Sensorial:</strong> ${form.sensorial}</p>
          <p><strong>Base farmacotécnica:</strong> ${form.technicalOverview}</p>
        </article>
      `;
    })
    .join("");
}

const activeSelectA = document.getElementById("activeSelectA");
const activeSelectB = document.getElementById("activeSelectB");
const btnCheckCompat = document.getElementById("btnCheckCompat");
const compatResult = document.getElementById("compatResult");

function populateCompatibilitySelectors() {
  const opts = activesDatabase.map((a) => `<option value="${a.id}">${a.name}</option>`).join("");
  activeSelectA.innerHTML = opts;
  activeSelectB.innerHTML = opts;
  if (activesDatabase.length > 1) {
    activeSelectB.selectedIndex = 1;
  }
}

btnCheckCompat.addEventListener("click", async () => {
  const idA = activeSelectA.value;
  const idB = activeSelectB.value;
  const itemA = activesDatabase.find((x) => x.id === idA);
  const itemB = activesDatabase.find((x) => x.id === idB);
  const sens = answers.sensibilidade || "moderada";

  compatResult.innerHTML = `<p>Rodando análise em Python...</p>`;

  let evaluation = null;
  if (typeof window.pyEvaluatePair === "function") {
    evaluation = await window.pyEvaluatePair(idA, itemA.phRange, idB, itemB.phRange, sens);
  }

  if (!evaluation && typeof window.luaEvaluatePair === "function") {
    evaluation = window.luaEvaluatePair(idA, itemA.phRange, idB, itemB.phRange, sens);
  }

  if (!evaluation) {
    const rule = compatibilityRules[`${idA}+${idB}`] || compatibilityRules[`${idB}+${idA}`];
    evaluation = rule
      ? { status: rule.status, message: rule.text }
      : {
          status: "Avaliação Geral",
          message: `pH de referência: ${itemA.name} (${itemA.phRange}) e ${itemB.name} (${itemB.phRange}). Introduz um ativo de cada vez e mantém fotoproteção diária.`
        };
  }

  const scoreBadge = typeof evaluation.score === "number" ? ` • Score: ${evaluation.score}/100` : "";
  compatResult.innerHTML = `
    <span class="pill">${evaluation.status}${scoreBadge}</span>
    <h4>${itemA.name} + ${itemB.name}</h4>
    <p style="margin-top:8px;">${evaluation.message}</p>
  `;
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

if (loadAnswers()) {
  showPlatform();
} else {
  renderQuestion();
}