const initialState = {
  notes: "Belangrijkste inzichten, besluiten en feedback uit het project komen hier samen.",
  deliverables: [
    {
      step: "Empathize",
      title: "Onderzoeken",
      description: "Gebruikers, context en pijnpunten begrijpen.",
      items: ["Interviewleidraad", "Observatiesamenvatting", "Persona of stakeholderkaart"]
    },
    {
      step: "Define",
      title: "Probleem kaderen",
      description: "Van losse inzichten naar een scherpe ontwerpvraag.",
      items: ["Inzichtencluster", "How Might We-vraag", "Probleemdefinitie"]
    },
    {
      step: "Ideate",
      title: "Ideeën maken",
      description: "Breed divergeren en onderbouwd kiezen.",
      items: ["Brainstormcanvas", "Conceptselectie", "Risico- en kansenscan"]
    },
    {
      step: "Prototype",
      title: "Prototype bouwen",
      description: "Een tastbaar concept maken dat getest kan worden.",
      items: ["Wireframe of mockup", "Prototypeversie", "Testscenario"]
    },
    {
      step: "Test",
      title: "Valideren",
      description: "Feedback verzamelen en vertalen naar iteraties.",
      items: ["Gebruikerstest", "Feedbacklog", "Iteratiebesluit"]
    }
  ],
  timeline: [
    { date: "Week 1", title: "Kick-off innovatiehub", body: "Doel, teamrollen en eerste onderzoeksvragen bepalen." },
    { date: "Week 3", title: "Inzichten delen", body: "Onderzoeksresultaten vergelijken en ontwerpvraag aanscherpen." },
    { date: "Week 5", title: "Conceptreview", body: "Ideeën pitchen, feedback ophalen en prioriteiten kiezen." },
    { date: "Week 7", title: "Prototype check", body: "Prototype bespreken, testopzet verbeteren en taken verdelen." },
    { date: "Week 9", title: "Testresultaten", body: "Feedback interpreteren en onderbouwde iteraties vastleggen." },
    { date: "Week 11", title: "Eindreflectie", body: "Impact, leerpunten en vervolgstappen afronden." }
  ],
  goals: [
    {
      title: "Professioneel communiceren",
      description: "Heldere afspraken maken en feedback actief verwerken.",
      actions: ["Elke bijeenkomst besluiten noteren", "Feedback vragen na reviews", "Weekreflectie schrijven"],
      products: ["Feedbacklog", "Reflectieverslag", "Besluitenlijst"]
    },
    {
      title: "Onderzoekend vermogen",
      description: "Keuzes onderbouwen met bewijs uit onderzoek en tests.",
      actions: ["Minimaal drie bronnen vergelijken", "Interviewinzichten coderen", "Testresultaten vertalen naar ontwerpkeuzes"],
      products: ["Bronnenmatrix", "Interviewanalyse", "Validatierapport"]
    },
    {
      title: "Creatief itereren",
      description: "Snel varianten maken en verbeteren op basis van feedback.",
      actions: ["Twee conceptvarianten schetsen", "Prototype na test aanpassen", "Iteratiekeuzes toelichten"],
      products: ["Schetsen", "Prototype v2", "Iteratielog"]
    }
  ],
  cycles: [
    { title: "Opdracht 1", phase: "Uitwerking", body: "Kernvraag, aanpak, resultaat en korte reflectie." },
    { title: "Opdracht 2", phase: "Feedback", body: "Ontvangen feedback en welke aanpassing daaruit volgt." },
    { title: "Opdracht 3", phase: "Iteratie", body: "Verbeterde versie met bewijs van de gemaakte keuze." }
  ],
  checked: {}
};

const storageKey = "interactivePortfolioState";
const sectionNames = {
  project: "Project",
  persoonlijk: "Persoonlijk",
  "kort-cyclisch": "Kort cyclisch"
};

let state = loadState();

function loadState() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return structuredClone(initialState);

  try {
    return { ...structuredClone(initialState), ...JSON.parse(saved) };
  } catch {
    return structuredClone(initialState);
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
  updateProgress();
}

function isChecked(key) {
  return Boolean(state.checked[key]);
}

function setChecked(key, value) {
  state.checked[key] = value;
  saveState();
}

function renderDeliverables() {
  const grid = document.querySelector("#deliverablesGrid");
  grid.innerHTML = "";

  state.deliverables.forEach((deliverable, index) => {
    const card = document.createElement("article");
    card.className = "deliverable-card";
    card.innerHTML = `
      <div class="deliverable-top">
        <div class="step-number">${index + 1}</div>
        <span class="pill">${deliverable.step}</span>
      </div>
      <div>
        <h4>${deliverable.title}</h4>
        <p>${deliverable.description}</p>
      </div>
      <div class="check-list"></div>
    `;

    const list = card.querySelector(".check-list");
    deliverable.items.forEach((item, itemIndex) => {
      list.appendChild(createTask(`deliverable-${index}-${itemIndex}`, item));
    });

    grid.appendChild(card);
  });
}

function renderTimeline() {
  const timeline = document.querySelector("#innovationTimeline");
  timeline.innerHTML = "";

  state.timeline.forEach((item) => {
    const row = document.createElement("article");
    row.className = "timeline-item";
    row.innerHTML = `
      <time>${item.date}</time>
      <div>
        <h4>${item.title}</h4>
        <p>${item.body}</p>
      </div>
    `;
    timeline.appendChild(row);
  });
}

function renderGoals() {
  const goals = document.querySelector("#learningGoals");
  goals.innerHTML = "";

  state.goals.forEach((goal, index) => {
    const card = document.createElement("article");
    card.className = "goal-card";
    card.innerHTML = `
      <div class="goal-top">
        <h4>${goal.title}</h4>
        <span class="pill">Leerdoel</span>
      </div>
      <p>${goal.description}</p>
      <div class="check-list"></div>
      <div class="goal-products">
        <strong>Producten</strong>
        <ul>${goal.products.map((product) => `<li>${product}</li>`).join("")}</ul>
      </div>
    `;

    const list = card.querySelector(".check-list");
    goal.actions.forEach((action, actionIndex) => {
      list.appendChild(createTask(`goal-${index}-${actionIndex}`, action));
    });

    goals.appendChild(card);
  });
}

function renderCycles() {
  const board = document.querySelector("#cycleBoard");
  board.innerHTML = "";

  state.cycles.forEach((cycle, index) => {
    const card = document.createElement("article");
    card.className = "cycle-card";
    card.innerHTML = `
      <div class="cycle-top">
        <h4>${cycle.title}</h4>
        <span class="pill">${cycle.phase}</span>
      </div>
      <textarea aria-label="${cycle.title} uitwerking">${cycle.body}</textarea>
      <label class="task-row">
        <span>Afgerond</span>
        <input type="checkbox" ${isChecked(`cycle-${index}`) ? "checked" : ""} />
      </label>
    `;

    card.querySelector("textarea").addEventListener("input", (event) => {
      state.cycles[index].body = event.target.value;
      saveState();
    });

    card.querySelector("input").addEventListener("change", (event) => {
      setChecked(`cycle-${index}`, event.target.checked);
    });

    board.appendChild(card);
  });
}

function createTask(key, label) {
  const row = document.createElement("label");
  row.className = "task-row";
  row.innerHTML = `
    <span>${label}</span>
    <input type="checkbox" ${isChecked(key) ? "checked" : ""} />
  `;

  row.querySelector("input").addEventListener("change", (event) => {
    setChecked(key, event.target.checked);
  });

  return row;
}

function updateProgress() {
  const keys = [
    ...state.deliverables.flatMap((deliverable, index) => deliverable.items.map((_, itemIndex) => `deliverable-${index}-${itemIndex}`)),
    ...state.goals.flatMap((goal, index) => goal.actions.map((_, actionIndex) => `goal-${index}-${actionIndex}`)),
    ...state.cycles.map((_, index) => `cycle-${index}`)
  ];

  const completed = keys.filter((key) => isChecked(key)).length;
  const percent = keys.length ? Math.round((completed / keys.length) * 100) : 0;
  const learningKeys = state.goals.flatMap((goal, index) => goal.actions.map((_, actionIndex) => `goal-${index}-${actionIndex}`));
  const learningCompleted = learningKeys.filter((key) => isChecked(key)).length;
  const learningPercent = learningKeys.length ? Math.round((learningCompleted / learningKeys.length) * 100) : 0;

  document.querySelector("#overallProgress").textContent = `${percent}%`;
  document.querySelector("#overallMeter").style.width = `${percent}%`;
  document.querySelector("#learningProgress").textContent = `${learningPercent}%`;
}

function bindTabs() {
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => {
      const tab = button.dataset.tab;
      document.querySelectorAll(".tab-button").forEach((item) => item.classList.toggle("active", item === button));
      document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.toggle("active", panel.id === tab));
      document.querySelector("#sectionTitle").textContent = sectionNames[tab];
    });
  });
}

function bindControls() {
  const notes = document.querySelector("#projectNotes");
  notes.value = state.notes;
  notes.addEventListener("input", (event) => {
    state.notes = event.target.value;
    saveState();
  });

  document.querySelector("#addCycle").addEventListener("click", () => {
    const next = state.cycles.length + 1;
    state.cycles.push({ title: `Opdracht ${next}`, phase: "Nieuw", body: "Beschrijf de opdracht, uitwerking, feedback en iteratie." });
    saveState();
    renderCycles();
  });

  document.querySelector("#resetDemo").addEventListener("click", () => {
    state = structuredClone(initialState);
    saveState();
    renderAll();
  });

  document.querySelector("#exportState").addEventListener("click", () => {
    document.querySelector("#exportOutput").textContent = JSON.stringify(state, null, 2);
    document.querySelector("#exportDialog").showModal();
  });
}

function renderAll() {
  renderDeliverables();
  renderTimeline();
  renderGoals();
  renderCycles();
  document.querySelector("#projectNotes").value = state.notes;
  updateProgress();
}

bindTabs();
bindControls();
renderAll();
