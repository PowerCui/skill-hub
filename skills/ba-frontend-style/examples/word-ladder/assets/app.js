import { demoApi as api } from "./demo-api.js";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const state = {
  meta: null,
  listMap: new Map(),
  token: 0,
  sourceTab: "hit",
  listFamily: "all",
  listState: null,
  listToken: 0,
  batchRows: [],
  batchInput: "",
};

const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[ch]);

const qword = (value) => encodeURIComponent(String(value || "").trim());
const fmt = (number) => Number(number || 0).toLocaleString("en-US");
const cefrText = (min, max) => {
  if (!min) return "";
  return min === max ? min : `${min}–${max}`;
};
const stageText = (start, top) => {
  if (start && top && start !== top) return `${start} → ${top}`;
  return start || top || "";
};

const FAMILY = { textbook: "主题词表", china: "学习阶段", reference: "参考等级" };
const SHORT_EXAM = { primary: "小学", zk: "初中", gk: "高中", cet4: "四级", cet6: "六级", ky: "考研" };

function toast(message) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => el.classList.remove("show"), 2200);
}

function setHeaderCounts() {
  if (!state.meta) return;
  const count = $("#meta-count");
  const footer = $("#footer-count");
  if (count) count.textContent = `${fmt(state.meta.words)} 词条 · 示例版`;
  if (footer) footer.textContent = `${state.meta.list_count} 套示例词表`;
}

function navActive(name) {
  $$(".bottom-nav__item").forEach((a) => {
    const on = a.dataset.nav === name;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function goWord(word) {
  const value = String(word || "").trim();
  if (!value) return;
  const target = `#/word/${qword(value)}`;
  if (location.hash === target) renderRoute();
  else location.hash = target;

}

function go(path) {
  location.hash = path.startsWith("#") ? path : `#${path}`;
}

// ---------------------------------------------------------------------------
// Search box
// ---------------------------------------------------------------------------
function searchBoxHTML({ compact = false, value = "" } = {}) {
  return `
    <div class="search-slab">
      <form class="search-form" id="word-search-form" autocomplete="off" role="search">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.2"></circle><path d="m15.2 15.2 5 5"></path>
        </svg>
        <input class="search-input" id="word-search" name="q" value="${esc(value)}"
          placeholder="${compact ? "输入单词或中文释义…" : "输入单词，如 abandon"}"
          aria-label="输入要查询的英语单词" spellcheck="false" autocapitalize="off" />
        <button class="search-button" type="submit">查分级 <span aria-hidden="true">↗</span></button>
      </form>
      <div class="search-hint">
        <span>支持单词、词组和中文释义。查询 <b>ran</b> 会自动找到原形 <b>run</b>。</span>
        <span class="hint-right"><kbd>/</kbd> 聚焦搜索 <span style="margin:0 5px">·</span> <kbd>Esc</kbd> 关闭提示</span>
      </div>
      <div class="suggest-panel" id="suggest-panel" role="listbox" aria-label="搜索建议"></div>
    </div>`;
}

function suggestionHTML(item, index) {
  const cefr = item.cefr ? `<span class="mini-badge">${esc(item.cefr)}</span>` : "";
  const stage = item.start_stage ? `<span class="mini-badge" style="background:var(--accent-soft);color:var(--accent-dark)">${esc(item.start_stage)}</span>` : "";
  const matched = item.matched_form ? `<span class="mono" style="font-size:9px">${esc(item.matched_form)} →</span>` : "";
  return `
    <button type="button" class="suggestion" role="option" data-word="${esc(item.word)}" data-index="${index}">
      <span class="suggestion-word">${esc(item.display || item.word)}</span>
      <span class="suggestion-brief">${esc(item.brief || "暂无中文释义")}</span>
      <span class="suggestion-meta">${matched}${cefr}${stage}<span>${item.source_count ? `${item.source_count} 表` : ""}</span></span>
    </button>`;
}

function setupSearch() {
  const form = $("#word-search-form");
  const input = $("#word-search");
  const panel = $("#suggest-panel");
  if (!form || !input || !panel) return;

  let timer = null;
  let seq = 0;
  let items = [];
  let active = -1;

  const close = () => {
    panel.classList.remove("open");
    panel.style.maxHeight = "";
    panel.innerHTML = "";
    active = -1;
  };
  const select = (index) => {
    const buttons = $$(".suggestion", panel);
    buttons.forEach((b, i) => b.classList.toggle("active", i === index));
    active = index;
    if (buttons[index]) buttons[index].scrollIntoView({ block: "nearest" });
  };

  const slab = form.closest(".search-slab");
  function showPanel() {
    panel.classList.add("open");
    if (window.innerWidth > 720 || document.activeElement !== input) return;
    const top = document.querySelector(".topbar").getBoundingClientRect().bottom + 10;
    const dock = document.querySelector(".bottom-nav").getBoundingClientRect().top;
    if (panel.getBoundingClientRect().bottom > dock) {
      const delta = slab.getBoundingClientRect().top - top;
      if (delta > 0) window.scrollBy({ top: delta, behavior: "instant" });
    }
    const available = Math.min(dock, window.visualViewport?.height || window.innerHeight);
    panel.style.maxHeight = Math.max(108, available - panel.getBoundingClientRect().top - 12) + "px";
  }
  const openPanel = (result) => {
    items = result.items || [];
    if (!items.length) {
      panel.innerHTML = `<div class="suggestion-empty">没有匹配词条。试试更短的词根，或中文释义。</div>`;
      showPanel();
      return;
    }
    panel.innerHTML = items.map(suggestionHTML).join("");
    showPanel();
    active = -1;
  };

  const runSearch = async () => {
    const q = input.value.trim();
    if (!q) return close();
    const my = ++seq;
    try {
      const result = await api(`/api/search?q=${encodeURIComponent(q)}&limit=8`);
      if (my !== seq || !document.body.contains(input)) return;
      openPanel(result);
    } catch {
      close();
    }
  };

  input.addEventListener("input", () => {
    clearTimeout(timer);
    seq++;
    items = [];
    close();
    const q = input.value.trim();
    if (!q) return close();
    timer = setTimeout(runSearch, 130);
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!panel.classList.contains("open") || !items.length) return;
      event.preventDefault();
      if (active < 0) {
        active = event.key === "ArrowDown" ? 0 : items.length - 1;
      } else {
        active = (active + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      }
      select(active);
    } else if (event.key === "Enter" && active >= 0 && items[active]) {
      event.preventDefault();
      close();
      goWord(items[active].word);
    } else if (event.key === "Escape") {
      close();
      input.blur();
    }
  });

  panel.addEventListener("click", (event) => {
    const button = event.target.closest(".suggestion");
    if (!button) return;
    close();
    event.stopPropagation();
    goWord(button.dataset.word);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const q = input.value.trim();
    if (!q) {
      input.focus();
      toast("先输入一个单词或中文释义");
      return;
    }
    close();
    goWord(q);
  });

  slab.addEventListener("focusout", (event) => {
    if (slab.contains(event.relatedTarget)) return;
    clearTimeout(timer);
    if (!slab.contains(document.activeElement)) close();
  });

  if (window.innerWidth > 720 && !input.value) {
    setTimeout(() => input.focus({ preventScroll: true }), 80);
  }
}

// ---------------------------------------------------------------------------
// Home
// ---------------------------------------------------------------------------
function renderHome() {
  navActive("search");
  document.title = "词梯 Word Ladder · 一个词的分级地图";
  const meta = state.meta;
  const view = $("#view");
  view.innerHTML = `
    <section class="hero">
      <div class="hero-grid">
        <div>
          <div class="eyebrow">A WORD'S PLACE IN ${meta.list_count} WORD LISTS · 示例词库</div>
          <h1>一个词，<em>到底</em><br />属于哪一级？</h1>
          <p class="hero-lede">
            输入英语单词，查<strong>释义和参考等级</strong>，看它在哪个学习阶段出现。
            也可以粘贴一组生词，<strong>比较难度</strong>，导出复习清单。

          </p>
        </div>
        <aside class="hero-aside">
          <div class="aside-number">${meta.list_count}</div>
          <div class="aside-rule"></div>
          <div class="aside-caption">套词表 · ${fmt(meta.words)} 词条<br />按主题、阶段和等级浏览</div>
        </aside>
      </div>

      ${searchBoxHTML()}

      <div class="quick-row">
        <span class="quick-label">TRY</span>
        ${["abandon", "serendipity", "apple", "look after", "ubiquitous", "the"].map((w) => `<button class="quick-chip" type="button" data-word="${esc(w)}">${esc(w)} <small>${{ abandon: "B1", serendipity: "C2", apple: "A1", "look after": "初中", ubiquitous: "C1", the: "A1" }[w] || ""}</small></button>`).join("")}
        <button class="quick-chip" type="button" id="random-btn">随机抽一个 <small>↻</small></button>
      </div>
    </section>

    <div class="stats-strip">
      <div class="stat"><div class="stat-value">${fmt(meta.words)}<span>WORDS</span></div><div class="stat-label">离线词条，含释义与音标</div></div>
      <div class="stat"><div class="stat-value">${meta.list_count}<span>LISTS</span></div><div class="stat-label">主题 / 学习阶段 / 参考等级</div></div>
      <div class="stat"><div class="stat-value">${fmt(meta.memberships)}<span>LINKS</span></div><div class="stat-label">词与词表之间的分级关系</div></div>
      <div class="stat"><div class="stat-value">A1–C2<span>CEFR</span></div><div class="stat-label">欧洲语言共同参考框架</div></div>
    </div>

    <div class="home-notes">
      <article class="note-card">
        <div class="note-index">01 / LOOK UP</div>
        <h3>一个词怎么查？</h3>
        <p>输入 aba 试试联想，也可以查 ran 的原形，或用“放弃”反查英文。</p>

      </article>
      <article class="note-card">
        <div class="note-index">02 / COMPARE</div>
        <h3>哪些生词值得先复习？</h3>
        <p>打开底部的批量查询，点“填入示例”。逐行比较难度，再导出自己的清单。</p>

      </article>
      <article class="note-card">
        <div class="note-index">03 / SAMPLE DATA</div>
        <h3>这套词表从哪里来？</h3>
        <p>本例使用 ${fmt(meta.words)} 个原创示例词条。等级和分值用于演示界面，查询在浏览器内完成。</p>

      </article>
    </div>`;
  setupSearch();
  $("#random-btn").addEventListener("click", async () => {
    const data = await api("/api/random");
    goWord(data.word.word);
  });
}

// ---------------------------------------------------------------------------
// Word detail
// ---------------------------------------------------------------------------
function posLabelFor(line) {
  const m = String(line).match(/^([a-z]{1,7}\.)\s*(.*)$/i);
  if (m) return { pos: m[1].replace(".", ""), text: m[2] };
  if (/^\[网络\]/.test(line)) return { pos: "网", text: line.replace(/^\[网络\]\s*/, "") };
  if (/^\[医\]/.test(line)) return { pos: "医", text: line.replace(/^\[医\]\s*/, "") };
  if (/^\[计\]/.test(line)) return { pos: "计", text: line.replace(/^\[计\]\s*/, "") };
  return { pos: "释", text: line };
}

function meaningHTML(translation) {
  const lines = String(translation || "")
    .replace(/\\n/g, "\n")
    .split(/\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (!lines.length) return `<p class="muted">暂无中文释义。</p>`;
  const render = (line) => {
    const { pos, text } = posLabelFor(line);
    return `<div class="meaning-line"><span class="pos-label">${esc(pos)}</span><span class="meaning-text">${esc(text)}</span></div>`;
  };
  const head = lines.slice(0, 6).map(render).join("");
  if (lines.length <= 6) return `<div class="meaning-list">${head}</div>`;
  return `<div class="meaning-list">${head}</div>
    <details class="english-defs" style="margin-top:14px">
      <summary>展开其余 ${lines.length - 6} 条释义</summary>
      <div class="meaning-list" style="margin-top:12px">${lines.slice(6).map(render).join("")}</div>
    </details>`;
}

function englishHTML(definition) {
  const lines = String(definition || "")
    .replace(/\\n/g, "\n")
    .split(/\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (!lines.length) return "";
  const shown = lines.slice(0, 4).map((l) => `<p>${esc(l)}</p>`).join("");
  const more = lines.length > 4
    ? `<details class="english-defs"><summary>更多英文释义（${lines.length - 4} 条）</summary>${lines.slice(4).map((l) => `<p>${esc(l)}</p>`).join("")}</details>`
    : "";
  return `<details class="english-defs"><summary>英文释义 / English definition</summary>${shown}${more}</details>`;
}

function ladderHTML(data) {
  const stages = state.meta.stage_order;
  const start = data.start_stage;
  const top = data.top_stage;
  const startIndex = stages.indexOf(start);
  const topIndex = stages.indexOf(top);
  const steps = stages.map((stage, index) => {
    const active = startIndex >= 0 && index >= startIndex && (topIndex < 0 || index <= topIndex);
    const cls = ["ladder-step", active ? "active" : "", index === startIndex ? "start" : "", index === topIndex ? "top" : ""].filter(Boolean).join(" ");
    return `<div class="${cls}"><span class="ladder-dot"></span><span class="ladder-label">${esc(stage === "成人英语" ? "成人" : stage)}</span></div>`;
  }).join("");
  if (!start && !top) {
    return `<div class="ladder">${steps}</div><div class="ladder-empty">暂无学习阶段。可查看参考等级。</div>`;
  }
  return `<div class="ladder">${steps}</div>
    <div class="freq-meta" style="margin-top:11px"><span>起点 <b>${esc(start || "—")}</b></span><span>最高覆盖 <b>${esc(top || "—")}</b></span></div>`;
}

function sourceCardHTML(source, membership) {
  const included = Boolean(membership);
  const levels = membership
    ? [...new Set(membership.matched.map((m) => m.level).filter(Boolean))]
    : [];
  const positions = membership
    ? [...new Set(membership.matched.map((m) => m.pos).filter(Boolean))]
    : [];
  let chips = "";
  if (included) {
    if (levels.length) {
      chips = levels.slice(0, 4).map((level) => {
        const pos = positions.length === 1 ? positions[0] : "";
        return `<span class="level-chip" title="${esc(pos ? `词性：${pos}` : "")}">${esc(level)}</span>`;
      }).join("");
      if (levels.length > 4) chips += `<span class="level-chip more">+${levels.length - 4}</span>`;
    } else {
      const firstRank = membership.matched.find((m) => m.rank)?.rank;
      chips = `<span class="level-chip">${firstRank ? `#${fmt(firstRank)}` : "在表内"}</span>`;
    }
  }
  return `
    <article class="source-card ${included ? "is-in" : "is-out"}">
      <div class="source-head">
        <span class="family-dot ${esc(source.family)}"></span>
        <div class="source-head-main">
          <span class="source-name">${esc(source.name_zh)}</span>
          <span class="source-en">${esc(source.name_en || "")}</span>
        </div>
        <span class="source-check">${included ? "●" : "—"}</span>
      </div>
      <p class="source-desc">${esc(source.description || "")}</p>
      <div class="matched-levels">${included ? chips : `<span class="no-match">未收录</span>`}</div>
      <div class="source-card-footer">
        <span class="source-authority">${esc(source.authority_label || "")}</span>
        <a class="source-link" href="#/lists/${esc(source.id)}">看词表 →</a>
      </div>
    </article>`;
}

function levelsBodyHTML(data, tab) {
  const memberships = new Map(data.memberships.map((m) => [m.id, m]));
  let sources;
  if (tab === "hit") {
    sources = data.memberships;
  } else if (tab === "all") {
    sources = state.meta.lists;
  } else {
    sources = state.meta.lists.filter((l) => l.family === tab);
  }
  sources = [...sources].sort((a, b) => (a.order_no ?? 99) - (b.order_no ?? 99));
  if (!sources.length) {
    return `<div class="empty-state" style="margin:20px 0;padding:26px"><h2 style="font-size:25px">这一栏还没有命中</h2><p>试试切换到“全部词表”，看看哪些词表没有收录这个词。</p></div>`;
  }
  return `<div class="source-grid">${sources.map((s) => sourceCardHTML(s, memberships.get(s.id))).join("")}</div>`;
}

function renderLevelsSection(data) {
  const families = state.meta.families;
  const counts = {
    hit: data.memberships.length,
    all: state.meta.lists.length,
    ...Object.fromEntries(families.map((f) => [f.id, state.meta.lists.filter((l) => l.family === f.id).length])),
  };
  const tabs = [
    ["hit", `命中`, counts.hit],
    ...families.filter((f) => counts[f.id] > 0).map((f) => [f.id, FAMILY[f.id], counts[f.id]]),
    ["all", "全部词表", counts.all],
  ];
  if (!tabs.some(([id]) => id === state.sourceTab)) state.sourceTab = "hit";
  return `
    <section class="levels-section">
      <div class="section-heading levels-head">
        <div><div class="eyebrow">LEVEL MATRIX</div><h2>它在哪些词表里？</h2></div>
        <p>按分类查看命中与未命中；点击“看词表”可浏览原表。</p>
      </div>
      <div class="tabs" id="source-tabs">
        ${tabs.map(([id, label, count]) => `<button type="button" class="tab ${state.sourceTab === id ? "active" : ""}" data-source-tab="${esc(id)}">${esc(label)} <span class="count">${count}</span></button>`).join("")}
      </div>
      <div id="levels-body">${levelsBodyHTML(data, state.sourceTab)}</div>
      <p class="levels-footnote">
        这里列出收录这个词的示例词表。学习阶段与参考等级用于演示筛选，不能用来预测考试范围。

      </p>
    </section>`;
}

function renderWordDetail(data) {
  const w = data;

  const cefr = w.cefr || "";
  const cefrEstimate = w.cefr_estimated;
  const score = w.difficulty ?? 0;
  const title = w.display || w.word;
  document.title = `${title} · 词梯`;
  navActive("search");

  const examMemberships = w.memberships
    .filter((m) => SHORT_EXAM[m.id])
    .sort((a, b) => (state.listMap.get(a.id)?.order_no ?? 99) - (state.listMap.get(b.id)?.order_no ?? 99));
  const examChips = examMemberships.slice(0, 10).map((m) => `<a class="pill accent-pill" href="#/lists/${esc(m.id)}" style="text-decoration:none">${esc(SHORT_EXAM[m.id] || m.name_zh)}</a>`).join("");

  const forms = w.forms || [];
  const lemma = w.lemma;
  const formsHTML = forms.length || lemma
    ? `<div class="forms-block">
        <div class="forms-label">WORD FORMS / 词形</div>
        <div class="forms-row">
          ${forms.map((f) => `<a class="form-chip" href="#/word/${qword(f)}">${esc(f)}</a>`).join("")}
          ${lemma ? `<span class="muted" style="font-size:11px;margin-left:4px">原形</span><a class="form-chip" href="#/word/${qword(lemma.word || lemma)}">${esc(lemma.word || lemma)}</a>` : ""}
        </div>
      </div>`
    : "";

  const matchedNote = w.matched_form && w.matched_form !== w.word
    ? `<p class="matched-note">查询 <b>${esc(w.matched_form)}</b>，已定位到原形 <b>${esc(w.display)}</b>。</p>`
    : "";

  $("#view").innerHTML = `
    <div class="detail">
      <a class="back-link" href="#/">← 返回查词</a>
      <header class="detail-head">
        <div>
          <div class="eyebrow">WORD PROFILE / ${esc(w.family_summary || "单词档案")}</div>
          <div class="detail-title-row">
            <h1 class="word-title">${esc(title)}</h1>
            <div class="phonetics">
              ${w.phonetic ? `<span class="phonetic">/${esc(w.phonetic)}/</span>` : `<span class="phonetic muted">音标暂缺</span>`}
              <button class="speak-btn" type="button" data-speak="${esc(title)}" data-lang="en-US" title="朗读（美音）">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 9v6h3l4 3V6L7 9H4Z"></path><path d="M15 9.5a3.5 3.5 0 0 1 0 5"></path><path d="M17.5 7a7 7 0 0 1 0 10"></path></svg> 读
              </button>
            </div>
          </div>
          ${matchedNote}
          <div class="pill-row">
            ${cefr ? `<span class="pill green-pill">CEFR ${esc(cefr)}${cefrEstimate ? " · 估算" : ""}</span>` : `<span class="pill ghost">CEFR 暂无</span>`}
            ${w.stage ? `<span class="pill accent-pill">学习阶段 ${esc(w.stage)}</span>` : `<span class="pill ghost">暂无学习阶段</span>`}
            <span class="pill">${w.source_count} 套词表命中</span>

          </div>
          ${examChips ? `<div class="pill-row" style="margin-top:8px">${examChips}</div>` : ""}
        </div>
        <div class="score-orb" style="--score:${Math.max(0, Math.min(100, Number(score) || 0))}">
          <div class="score-number">${score}<small>/100</small></div>
          <div class="score-label">DIFFICULTY</div>
        </div>
      </header>

      <div class="detail-grid">
        <article class="panel meaning-panel">
          <div class="panel-label"><span>释义 / MEANING</span><span class="mono">示例词条</span></div>
          ${meaningHTML(w.translation)}
          ${englishHTML(w.definition)}
          ${formsHTML}
          <div class="meaning-foot">展开英文释义，或选择下方的词表，看看和这个词一起出现的其他词。</div>
        </article>

        <aside class="panel position-panel">
          <div>
            <div class="panel-label"><span>定位 / POSITION</span><span class="mono">A1 → C2</span></div>
            <div class="cefr-block">
              <div class="cefr-badge ${cefr ? "" : "empty"}">${cefr ? esc(cefr) : "—"}</div>
              <div class="cefr-copy">
                <strong>${cefr ? "CEFR 参考等级" : "暂无 CEFR 参考"}</strong>
                <span>示例等级，供体验分级查询</span>
              </div>
            </div>
          </div>

          <div class="ladder-wrap">
            <div class="ladder-head"><span>LEARNING PATH</span><b>${w.stage ? esc(w.stage) : "未收录"}</b></div>
            ${ladderHTML(w)}
          </div>

          <div class="freq-block">
            <div class="ladder-head"><span>STUDY ORDER</span><b>${esc(w.theme_label)}</b></div>
            <div class="freq-line"><span>由易到难的学习顺序</span><span class="rank">${w.study_rank} / ${state.meta.words}</span></div>
            <div class="freq-track"><div class="freq-fill" style="width:${100*w.study_rank/state.meta.words}%"></div></div>
          </div>
          <p class="position-note">高亮格子表示该词所在的学习阶段。难度按 0 到 100 展示，数值越高越难。阶段和分数均为演示数据。</p>

        </aside>
      </div>

      ${renderLevelsSection(w)}
    </div>`;

  $("#source-tabs")?.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-source-tab]");
    if (!tab) return;
    state.sourceTab = tab.dataset.sourceTab;
    $("#source-tabs").querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b === tab));
    $("#levels-body").innerHTML = levelsBodyHTML(w, state.sourceTab);
  });
}

function renderMissing(data) {
  navActive("search");
  document.title = "没有找到这个词 · 词梯";
  const q = data.query || "";
  const suggestions = data.suggestions || [];
  $("#view").innerHTML = `
    <section class="empty-state">
      <div class="empty-index">NO MATCH / ${esc(q)}</div>
      <h2>没有找到「${esc(q)}」</h2>
      <p>示例仅收录 ${fmt(state.meta.words)} 个词条。试试 abandon、apple 或中文“放弃”，也可以从底部词表库浏览所有词。</p>
      ${suggestions.length ? `<div class="eyebrow" style="margin-bottom:9px">你也许想查</div><div class="empty-suggestions">${suggestions.map((s) => `<button class="quick-chip" type="button" data-word="${esc(s.word)}">${esc(s.display || s.word)} <small>${esc(s.cefr || s.start_stage || "")}</small></button>`).join("")}</div>` : ""}
      <div style="margin-top:24px">${searchBoxHTML({ compact: true, value: q })}</div>
    </section>`;
  setupSearch();
}

async function renderWordRoute(rawQuery) {
  const query = decodeURIComponent(rawQuery || "");
  const my = ++state.token;
  $("#view").innerHTML = `<div class="loading-screen"><div class="loader-word">${esc(query)}</div><p>正在查分级…</p></div>`;
  try {
    const data = await api(`/api/word?q=${encodeURIComponent(query)}`);
    if (my !== state.token) return;
    if (!data.word) return renderMissing(data);
    renderWordDetail(data.word);
    window.scrollTo({ top: 0, behavior: "auto" });
  } catch (error) {
    if (my !== state.token) return;
    $("#view").innerHTML = `<div class="error-box"><strong>查询失败</strong>${esc(error.message)}<div style="margin-top:14px"><a class="btn secondary" href="#/">回到首页</a></div></div>`;
  }
}

// ---------------------------------------------------------------------------
// Lists
// ---------------------------------------------------------------------------
function listCardHTML(list) {
  const levels = (list.levels || []).slice(0, 4);
  return `
    <a class="list-card" href="#/lists/${esc(list.id)}">
      <div class="list-card-top">
        <div>
          <h3>${esc(list.name_zh)}</h3>
          <span class="en">${esc(list.name_en || "")}</span>
        </div>
        <div class="list-count">${fmt(list.entry_count)}<small>WORDS</small></div>
      </div>
      <p>${esc(list.description || "")}</p>
      <div class="list-card-foot">
        <div class="list-levels">${levels.map((l) => `<span>${esc(l)}</span>`).join("")}${(list.levels || []).length > 4 ? `<span>+${list.levels.length - 4}</span>` : ""}</div>
        <span class="authority-badge ${esc(list.authority_tone)}">${esc(list.authority_label)}</span>
        <span class="list-card-arrow">↗</span>
      </div>
    </a>`;
}

function renderListGrid() {
  const grid = $("#list-grid");
  if (!grid) return;
  const lists = state.listFamily === "all"
    ? state.meta.lists
    : state.meta.lists.filter((l) => l.family === state.listFamily);
  grid.innerHTML = lists.map(listCardHTML).join("");
}

function renderLists() {
  navActive("lists");
  document.title = "词表库 · 词梯";
  state.listFamily = state.listFamily || "all";
  state.listState = null;
  const families = state.meta.families;
  const total = state.meta.lists.reduce((sum, l) => sum + l.entry_count, 0);
  $("#view").innerHTML = `
    <header class="page-head">
      <div class="eyebrow">WORD LIST ATLAS / ${state.meta.list_count} SETS</div>
      <div class="head-row">
        <div>
          <h1>${state.meta.list_count} 套词表，<br />按你的目标挑一套。</h1>
          <p>挑一个主题，或按学习阶段和参考等级浏览。打开卡片可以筛选等级、按字母或难度排序，再点单词查释义。</p>
        </div>
        <div class="head-side"><strong>${fmt(total)}</strong><span>累计词表条目</span></div>
      </div>
    </header>
    <div class="filter-bar">
      <span class="filter-label">FILTER</span>
      <button class="filter-btn ${state.listFamily === "all" ? "active" : ""}" data-list-family="all">全部 ${state.meta.list_count}</button>
      ${families.map((f) => `<button class="filter-btn ${state.listFamily === f.id ? "active" : ""}" data-list-family="${esc(f.id)}">${esc(f.label)} ${state.meta.lists.filter((l) => l.family === f.id).length}</button>`).join("")}
    </div>
    <div class="list-grid" id="list-grid">${(state.listFamily === "all" ? state.meta.lists : state.meta.lists.filter((l) => l.family === state.listFamily)).map(listCardHTML).join("")}</div>
    <p class="levels-footnote" style="margin-top:18px">同一个词可以属于多套示例词表，累计条目会重复计数。</p>`;
  $(".filter-bar").addEventListener("click", (event) => {
    const button = event.target.closest("[data-list-family]");
    if (!button) return;
    state.listFamily = button.dataset.listFamily;
    $$(".filter-btn").forEach((b) => b.classList.toggle("active", b === button));
    renderListGrid();
  });
}

function listWordRowHTML(w) {
  const levels = (w.matched_levels || []).slice(0, 3);
  return `
    <tr data-word="${esc(w.word)}">
      <td><div class="cell-word">${esc(w.display || w.word)}<small>${esc(w.phonetic ? `/${w.phonetic}/` : "")}</small></div></td>
      <td><div class="cell-brief">${esc(w.brief || "—")}</div></td>
      <td><span class="cell-num">${esc(w.cefr || "—")}</span></td>
      <td><div class="cell-level">${levels.map((l) => `<span class="level-chip">${esc(l)}</span>`).join("") || `<span class="no-match">—</span>`}</div></td>
      <td><span class="cell-num">${w.difficulty ?? "—"}</span></td>
      <td><span class="cell-num">${w.study_rank ? `#${fmt(w.study_rank)}` : "—"}</span></td>
    </tr>`;
}

async function renderListRoute(rawId) {
  navActive("lists");
  const id = decodeURIComponent(rawId || "");
  if (!state.listState || state.listState.id !== id) {
    state.listState = { id, page: 1, level: "", sort: "alpha" };
  }
  const s = state.listState;
  const my = ++state.listToken;
  $("#view").innerHTML = `<div class="loading-screen"><div class="loader-word">${esc(id)}</div><p>正在打开词表…</p></div>`;
  try {
    const params = new URLSearchParams({ page: s.page, pageSize: 40, sort: s.sort });
    if (s.level) params.set("level", s.level);
    const data = await api(`/api/list/${encodeURIComponent(id)}?${params}`);
    if (my !== state.listToken) return;
    const list = data.list;
    document.title = `${list.name_zh} · 词梯`;
    const levelOptions = (list.levels || []).map((level) => `<option value="${esc(level)}" ${s.level === level ? "selected" : ""}>${esc(level)}</option>`).join("");
    $("#view").innerHTML = `
      <div class="detail">
        <a class="back-link" href="#/lists">← 返回词表库</a>
        <header class="list-detail-head">
          <div class="list-detail-title">
            <div>
              <div class="eyebrow">${esc(FAMILY[list.family] || list.kind)} / WORD LIST</div>
              <h1>${esc(list.name_zh)}</h1>
              <div class="list-detail-meta">
                <span><b>${fmt(data.total)}</b> 词</span>
                <span>${esc(list.name_en || "")}</span>
                <span class="authority-badge ${esc(list.authority_tone)}">${esc(list.authority_label)}</span>
                ${list.kind && list.kind !== list.authority_label ? `<span>${esc(list.kind)}</span>` : ""}
              </div>
            </div>
            <div class="head-side" style="text-align:right"><strong style="font-family:var(--serif);font-size:37px;line-height:1;color:var(--green)">${fmt(data.total)}</strong><span style="display:block;color:var(--muted);font-family:var(--mono);font-size:9px;margin-top:4px">WORDS IN LIST</span></div>
          </div>
          <p class="list-note">${esc(list.description || "")}${list.note ? `<br /><strong>口径提示：</strong>${esc(list.note)}` : ""}</p>
        </header>

        <div class="controls">
          ${levelOptions ? `<select class="select" id="level-filter" aria-label="按级别筛选"><option value="">全部级别</option>${levelOptions}</select>` : ""}
          <select class="select" id="sort-filter" aria-label="排序方式">
            <option value="study" ${s.sort === "study" ? "selected" : ""}>由易到难</option>
            <option value="alpha" ${s.sort === "alpha" ? "selected" : ""}>按字母排序</option>
            <option value="difficulty" ${s.sort === "difficulty" ? "selected" : ""}>由难到易</option>
          </select>
          <span class="control-note">第 ${data.page} / ${data.pages} 页</span>
          <span class="controls-spacer"></span>
          <span class="control-note">点击任意词查看完整分级</span>
        </div>

        <div class="word-table-wrap">
          <table class="word-table">
            <thead><tr><th>单词</th><th>释义</th><th>CEFR</th><th>本级标注</th><th>难度</th><th>学习序号</th></tr></thead>
            <tbody>${data.words.map(listWordRowHTML).join("") || `<tr><td colspan="6" class="muted" style="padding:24px">这个词表在所选级别下没有词条。</td></tr>`}</tbody>
          </table>
        </div>
        <div class="pagination">
          <button class="page-btn" type="button" data-page="${data.page - 1}" ${data.page <= 1 ? "disabled" : ""}>← 上一页</button>
          <span class="page-info">${data.page} / ${data.pages}</span>
          <button class="page-btn" type="button" data-page="${data.page + 1}" ${data.page >= data.pages ? "disabled" : ""}>下一页 →</button>
        </div>
      </div>`;

    $("#level-filter")?.addEventListener("change", (event) => {
      state.listState.level = event.target.value;
      state.listState.page = 1;
      renderListRoute(id);
    });
    $("#sort-filter")?.addEventListener("change", (event) => {
      state.listState.sort = event.target.value;
      state.listState.page = 1;
      renderListRoute(id);
    });
    $(".pagination")?.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-page]");
      if (!btn || btn.disabled) return;
      state.listState.page = Number(btn.dataset.page);
      renderListRoute(id);
    });
  } catch (error) {
    if (my !== state.listToken) return;
    $("#view").innerHTML = `<div class="error-box"><strong>无法打开词表</strong>${esc(error.message)}<div style="margin-top:14px"><a class="btn secondary" href="#/lists">返回词表库</a></div></div>`;
  }
}

// ---------------------------------------------------------------------------
// Batch
// ---------------------------------------------------------------------------
function parseBatchWords(text, cap = 200) {
  return [...new Set(String(text || "")
    .split(/[\n,，;；\t]+/)
    .map((s) => s.trim())
    .filter(Boolean))]
    .slice(0, cap);
}

function renderBatchResults() {
  const target = $("#batch-results");
  if (!target) return;
  const rows = state.batchRows || [];
  if (!rows.length) {
    target.innerHTML = `<div class="empty-state" style="margin:0;padding:28px"><div class="empty-index">BATCH MODE</div><h2 style="font-size:28px">粘贴一组词，<br />一次看清分级。</h2><p>左边输入，右边会生成一张可导出的分级清单。适合检查一篇文章、一个单元或一份自建词表。</p></div>`;
    return;
  }
  const found = rows.filter((r) => r.found).length;
  const missing = rows.length - found;
  target.innerHTML = `
    <div class="batch-summary">
      <span class="pill green-pill">找到 ${found}</span>
      <span class="pill accent-pill">未找到 ${missing}</span>
      <span class="pill ghost">共 ${rows.length} 个查询</span>
      <span class="controls-spacer"></span>
      <button class="btn secondary" type="button" id="export-batch">导出 CSV ↓</button>
    </div>
    <div class="batch-table-wrap">
      <table class="batch-table">
        <thead><tr><th>查询</th><th>CEFR</th><th>学习阶段</th><th>阶段命中</th><th>难度</th><th>学习序号</th><th>释义</th></tr></thead>
        <tbody>
          ${rows.map((r) => r.found ? `
            <tr data-word="${esc(r.word)}">
              <td><div class="batch-word">${esc(r.display || r.word)}<small>${r.matched_form ? `${esc(r.query)} → 原形` : esc(r.query)}</small></div></td>
              <td><span class="cell-num">${esc(r.cefr || "—")}</span></td>
              <td>${esc(r.stage || "—")}</td>
              <td><div class="exam-chips">${(r.exams || []).slice(0, 7).map((id) => `<span class="exam-chip">${esc(SHORT_EXAM[id] || id)}</span>`).join("") || `<span class="missing">—</span>`}</div></td>
              <td><span class="cell-num">${r.difficulty ?? "—"}</span></td>
              <td><span class="cell-num">${r.study_rank ? `#${fmt(r.study_rank)}` : "—"}</span></td>
              <td><div class="cell-brief" style="max-width:260px">${esc(r.brief || "—")}</div></td>
            </tr>` : `
            <tr>
              <td><div class="batch-word missing">${esc(r.query)}<small>未找到</small></div></td>
              <td colspan="6"><span class="missing-mark">— 本地词库无此词条或词表未收录</span></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
  $("#export-batch")?.addEventListener("click", exportBatchCSV);
}

function exportBatchCSV() {
  const rows = state.batchRows || [];
  if (!rows.length) return;
  const header = ["查询词", "匹配词", "CEFR", "学习阶段", "阶段命中", "难度", "学习序号", "中文释义"];
  const csv = [header, ...rows.map((r) => r.found ? [
    r.query,
    r.word,
    r.cefr || "",
    r.stage || "",
    (r.exams || []).map((id) => SHORT_EXAM[id] || id).join(" / "),
    r.difficulty ?? "",
    r.study_rank ? `#${r.study_rank}` : "",
    r.brief || "",
  ] : [r.query, "", "", "", "", "", "", "未找到"])]
    .map((row) => row.map((cell) => `"${String(cell ?? "").replace(/^(?=\s*[=+@-])/, "'").replace(/"/g, '""')}"`).join(","))
    .join("\r\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `词梯-批量查询-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("CSV 已导出");
}

function renderBatch() {
  navActive("batch");
  document.title = "批量查询 · 词梯";
  const value = state.batchInput || "";
  $("#view").innerHTML = `
    <header class="page-head">
      <div class="eyebrow">BATCH LOOKUP / UP TO 200 WORDS</div>
      <div class="head-row">
        <div>
          <h1>一次查一组词，<br />生成一张分级清单。</h1>
          <p>每行一个词，也支持逗号分隔。结果包含 CEFR、学习阶段、阶段命中、难度与学习序号，可导出 CSV 继续处理。</p>
        </div>
        <div class="head-side"><strong>200</strong><span>单次上限</span></div>
      </div>
    </header>

    <div class="batch-layout">
      <section class="panel batch-panel">
        <div class="panel-label"><span>INPUT / 输入</span><span class="mono" id="batch-count">0 / 200</span></div>
        <textarea class="batch-input" id="batch-input" spellcheck="false" placeholder="abandon&#10;serendipity&#10;apple&#10;look after&#10;ubiquitous…">${esc(value)}</textarea>
        <div class="batch-actions">
          <button class="btn" type="button" id="run-batch">开始查询 <span aria-hidden="true">↗</span></button>
          <button class="btn secondary" type="button" id="sample-batch">填入示例</button>
          <button class="btn secondary" type="button" id="clear-batch">清空</button>
        </div>
        <p class="batch-hint">提示：支持原形或变形（ran → run）；中文释义也可作为单条查询。重复词会自动去重。</p>
      </section>
      <section class="panel" style="padding:18px">
        <div class="panel-label"><span>OUTPUT / 分级清单</span><span class="mono">LOCAL</span></div>
        <div id="batch-results"></div>
      </section>
    </div>`;
  renderBatchResults();

  const input = $("#batch-input");
  const count = $("#batch-count");
  const updateCount = () => {
    state.batchInput = input.value;
    const n = parseBatchWords(input.value, Infinity).length;
    count.textContent = `${n > 200 ? "200+" : n} / 200`;
  };
  input.addEventListener("input", updateCount);
  updateCount();

  $("#sample-batch").addEventListener("click", () => {
    input.value = "abandon\nserendipity\napple\nlook after\nubiquitous\nthe\nrun\nmeticulous";
    updateCount();
    input.focus();
  });
  $("#clear-batch").addEventListener("click", () => {
    input.value = "";
    state.batchRows = [];
    updateCount();
    renderBatchResults();
  });
  $("#run-batch").addEventListener("click", async () => {
    const words = parseBatchWords(input.value);
    if (!words.length) return toast("先输入至少一个词");
    if (parseBatchWords(input.value, Infinity).length > 200) toast("已截取前 200 个词");
    const button = $("#run-batch");
    button.disabled = true;
    button.textContent = "查询中…";
    try {
      const data = await api("/api/batch", {
        method: "POST",
        body: JSON.stringify({ words }),
      });
      state.batchRows = data.rows || [];
      renderBatchResults();
      toast(`完成 ${state.batchRows.length} 个查询`);
    } catch (error) {
      toast(error.message);
    } finally {
      button.disabled = false;
      button.innerHTML = '开始查询 <span aria-hidden="true">↗</span>';
    }
  });
}

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------
function renderAbout() {
  navActive("about");
  document.title = "数据说明 · 词梯";
  const meta = state.meta;
  $("#view").innerHTML = `
    <header class="page-head">
      <div class="eyebrow">ABOUT THE DATA / WORD LADDER</div>
      <div class="head-row">
        <div>
          <h1>读懂一个词的<br />分级结果。</h1>
          <p>这是词梯的交互示例。${fmt(meta.words)} 个词条专为本例编写，阶段、等级和难度均为示例值。视频里演示的是本地完整版。</p>
        </div>
        <div class="head-side"><strong>${meta.list_count}</strong><span>套示例词表</span></div>
      </div>
    </header>
    <div class="about-grid">
      <section class="about-card">
        <h2>以 abandon 为例</h2>
        <p>在查词页输入 aba，选中 abandon。左侧有中英文释义和词形，右侧展示学习阶段和难度。</p>
        <div class="authority-grid">
          <div class="authority-item"><b>B1–B2</b><span>示例中的参考等级范围。可在等级词表中分别筛选 B1 和 B2。</span></div>
          <div class="authority-item"><b>高中 → 考研</b><span>这段路径展示了哪些阶段的示例词表收录了这个词。</span></div>
          <div class="authority-item"><b>66 / 100</b><span>这个词在示例中的难度值。可用来和 apple、curious 等词比较。</span></div>
        </div>
        <a class="btn secondary" href="#/word/abandon">查看 abandon</a>
      </section>
      <section class="about-card">
        <h2>试着整理一组生词</h2>
        <p>在批量查询中填入示例，按行查看匹配结果。词库没有收录的单词会保留在清单中，便于稍后补充。</p>
        <div class="authority-grid">
          <div class="authority-item"><b>数据范围</b><span>示例不含完整版词库和第三方考试大纲。真实备考时请核对对应大纲。</span></div>
          <div class="authority-item"><b>查询与偏好</b><span>查词、筛选和导出在浏览器里进行。保存后，当前浏览器会记住字号和动效偏好。</span></div>
          <div class="authority-item"><b>替换示例</b><span>词条存放在 <a href="./assets/lexicon.js">lexicon.js</a> 文件内，可替换为自己的词汇。</span></div>
        </div>
        <a class="btn secondary" href="#/batch">试试批量查询</a>
      </section>
    </div>`;

}

// ---------------------------------------------------------------------------
// Routing
// ---------------------------------------------------------------------------
function currentRoute() {
  const raw = location.hash.replace(/^#/, "") || "/";
  if (raw === "/" || raw === "") return ["home", ""];
  if (raw.startsWith("/word/")) return ["word", raw.slice("/word/".length)];
  if (raw === "/lists" || raw === "/lists/") return ["lists", ""];
  if (raw.startsWith("/lists/")) return ["list", raw.slice("/lists/".length)];
  if (raw === "/batch" || raw === "/batch/") return ["batch", ""];
  if (raw === "/about" || raw === "/about/") return ["about", ""];
  return ["home", ""];
}

async function renderRoute() {
  if (!state.meta) return;
  const [route, param] = currentRoute();
  if (route === "home") {
    state.token += 1;
    state.listToken += 1;
    renderHome();
    window.scrollTo({ top: 0, behavior: "auto" });
  } else if (route === "word") {
    await renderWordRoute(param);
  } else if (route === "lists") {
    state.token += 1;
    state.listToken += 1;
    renderLists();
    window.scrollTo({ top: 0, behavior: "auto" });
  } else if (route === "list") {
    state.token += 1;
    await renderListRoute(param);
  } else if (route === "batch") {
    state.token += 1;
    state.listToken += 1;
    renderBatch();
    window.scrollTo({ top: 0, behavior: "auto" });
  } else if (route === "about") {
    state.token += 1;
    state.listToken += 1;
    renderAbout();
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

async function init() {
  try {
    state.meta = await api("/api/meta");
    state.listMap = new Map(state.meta.lists.map((l) => [l.id, l]));
    setHeaderCounts();
    await renderRoute();
  } catch (error) {
    $("#view").innerHTML = `<div class="error-box"><strong>无法连接本地词库</strong>${esc(error.message)}<p style="margin:10px 0 0">请检查示例目录是否完整，并从本地预览地址打开。</p></div>`;
  }
}

// ---------------------------------------------------------------------------
// Global interactions
// ---------------------------------------------------------------------------
document.addEventListener("click", (event) => {
  const speak = event.target.closest("[data-speak]");
  if (speak) {
    event.preventDefault();
    const text = speak.dataset.speak;
    if (!("speechSynthesis" in window)) return toast("当前浏览器不支持语音合成");
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = speak.dataset.lang || "en-US";
    utterance.rate = 0.82;
    window.speechSynthesis.speak(utterance);
    return;
  }
  const wordEl = event.target.closest("[data-word]");
  if (wordEl && !event.target.closest("a[href]")) {
    event.preventDefault();
    goWord(wordEl.dataset.word);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
    const input = $("#word-search");
    if (input) {
      event.preventDefault();
      input.focus();
    }
  }
});

window.addEventListener("hashchange", renderRoute);
init();
