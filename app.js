const state = {
  currentId: curatedTerms[0]?.id || null,
  revealed: false,
  search: "",
  domain: "all",
  mode: "all",
  deferredPrompt: null,
  progress: JSON.parse(localStorage.getItem("bricsChineseProgress") || "{}")
};

const els = {
  totalCount: document.querySelector("#totalCount"),
  knownCount: document.querySelector("#knownCount"),
  repeatCount: document.querySelector("#repeatCount"),
  favoriteCount: document.querySelector("#favoriteCount"),
  searchInput: document.querySelector("#searchInput"),
  domainSelect: document.querySelector("#domainSelect"),
  modeSelect: document.querySelector("#modeSelect"),
  cardDomain: document.querySelector("#cardDomain"),
  cardHanzi: document.querySelector("#cardHanzi"),
  cardPinyin: document.querySelector("#cardPinyin"),
  cardTranslation: document.querySelector("#cardTranslation"),
  cardNote: document.querySelector("#cardNote"),
  favoriteBtn: document.querySelector("#favoriteBtn"),
  showBtn: document.querySelector("#showBtn"),
  repeatBtn: document.querySelector("#repeatBtn"),
  knownBtn: document.querySelector("#knownBtn"),
  answer: document.querySelector("#answer"),
  contextText: document.querySelector("#contextText"),
  exampleZh: document.querySelector("#exampleZh"),
  examplePy: document.querySelector("#examplePy"),
  exampleRu: document.querySelector("#exampleRu"),
  cardList: document.querySelector("#cardList"),
  emptyState: document.querySelector("#emptyState"),
  installBtn: document.querySelector("#installBtn")
};

function saveProgress() {
  localStorage.setItem("bricsChineseProgress", JSON.stringify(state.progress));
}

function getProgress(id) {
  return state.progress[id] || { status: "new", favorite: false };
}

function setProgress(id, patch) {
  state.progress[id] = { ...getProgress(id), ...patch };
  saveProgress();
  render();
}

function searchable(term) {
  return [term.hanzi, term.pinyin, term.ru, term.domain, term.note].join(" ").toLowerCase();
}

function filteredTerms() {
  const query = state.search.trim().toLowerCase();
  return curatedTerms.filter((term) => {
    const progress = getProgress(term.id);
    const matchesDomain = state.domain === "all" || term.domain === state.domain;
    const matchesMode =
      state.mode === "all" ||
      (state.mode === "favorite" ? progress.favorite : progress.status === state.mode);
    const matchesQuery = !query || searchable(term).includes(query);
    return matchesDomain && matchesMode && matchesQuery;
  });
}

function renderDomains() {
  const domains = [...new Set(curatedTerms.map((term) => term.domain))];
  els.domainSelect.innerHTML =
    '<option value="all">Все направления</option>' +
    domains.map((domain) => `<option value="${domain}">${domain}</option>`).join("");
  els.domainSelect.value = state.domain;
}

function renderStats() {
  const values = curatedTerms.map((term) => getProgress(term.id));
  els.totalCount.textContent = curatedTerms.length.toLocaleString("ru-RU");
  els.knownCount.textContent = values.filter((value) => value.status === "known").length;
  els.repeatCount.textContent = values.filter((value) => value.status === "repeat").length;
  els.favoriteCount.textContent = values.filter((value) => value.favorite).length;
}

function renderCurrent() {
  const pool = filteredTerms();
  if (!pool.some((term) => term.id === state.currentId) && pool[0]) {
    state.currentId = pool[0].id;
    state.revealed = false;
  }

  const term = curatedTerms.find((item) => item.id === state.currentId) || pool[0];
  if (!term) return;

  const progress = getProgress(term.id);
  els.cardDomain.textContent = term.domain;
  els.cardHanzi.textContent = term.hanzi;
  els.cardPinyin.textContent = term.pinyin;
  els.cardTranslation.textContent = term.ru;
  els.cardNote.textContent = term.note;
  els.contextText.textContent = `Практический контекст: ${term.ru}.`;
  els.exampleZh.textContent = term.example.zh;
  els.examplePy.textContent = term.example.py;
  els.exampleRu.textContent = term.example.ru;
  els.favoriteBtn.textContent = progress.favorite ? "★" : "☆";
  els.favoriteBtn.classList.toggle("active", progress.favorite);
  els.repeatBtn.disabled = progress.status === "repeat";
  els.knownBtn.disabled = progress.status === "known";
  els.answer.classList.toggle("visible", state.revealed);
  els.showBtn.textContent = state.revealed ? "Скрыть контекст" : "Показать контекст";
}

function renderList() {
  const pool = filteredTerms();
  els.emptyState.classList.toggle("visible", pool.length === 0);
  els.cardList.innerHTML = pool
    .map((term) => {
      const progress = getProgress(term.id);
      const status =
        progress.status === "known" ? "знаю" : progress.status === "repeat" ? "повтор" : "новое";

      return `
        <button class="mini-card ${term.id === state.currentId ? "active" : ""}" type="button" data-id="${term.id}">
          <span class="mini-hanzi">${term.hanzi}</span>
          <span class="mini-head">
            <span class="mini-pinyin">${term.pinyin}</span>
            <span class="mini-translation">${term.ru}</span>
            <span class="mini-meta">${term.domain}${progress.favorite ? " · избранное" : ""}</span>
          </span>
          <span class="mini-status">${status}</span>
        </button>
      `;
    })
    .join("");

  els.cardList.querySelectorAll("[data-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.currentId = button.dataset.id;
      state.revealed = false;
      render();
    });
  });
}

function render() {
  renderStats();
  renderCurrent();
  renderList();
}

els.searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  state.revealed = false;
  render();
});

els.domainSelect.addEventListener("change", (event) => {
  state.domain = event.target.value;
  state.revealed = false;
  render();
});

els.modeSelect.addEventListener("change", (event) => {
  state.mode = event.target.value;
  state.revealed = false;
  render();
});

els.showBtn.addEventListener("click", () => {
  state.revealed = !state.revealed;
  render();
});

els.repeatBtn.addEventListener("click", () => setProgress(state.currentId, { status: "repeat" }));
els.knownBtn.addEventListener("click", () => setProgress(state.currentId, { status: "known" }));
els.favoriteBtn.addEventListener("click", () => {
  const progress = getProgress(state.currentId);
  setProgress(state.currentId, { favorite: !progress.favorite });
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  state.deferredPrompt = event;
  els.installBtn.hidden = false;
});

els.installBtn.addEventListener("click", async () => {
  if (!state.deferredPrompt) return;
  state.deferredPrompt.prompt();
  await state.deferredPrompt.userChoice;
  state.deferredPrompt = null;
  els.installBtn.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

renderDomains();
render();
