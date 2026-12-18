// 词梯静态示例。所有查词、分组、排序都在浏览器里完成。
import { words } from "./lexicon.js";

const themes = [
  ["daily", "日常生活", "Daily Life", "从食物到家居用品，练习描述每天的生活。"],
  ["school", "校园学习", "School", "在课堂、阅读和作业中可能用到的词。"],
  ["nature", "自然世界", "Nature", "用英语描述动物、植物和身边的环境。"],
  ["travel", "出行探索", "Travel", "把路上的见闻、方向和交通串在一起。"],
  ["thought", "思维表达", "Ideas", "表达想法、感受和判断。"],
  ["science", "科学探索", "Science", "从观察出发，描述现象和变化。"],
];
const stages = [
  ["primary", "小学", "Primary School"],
  ["zk", "初中", "Middle School"],
  ["gk", "高中", "High School"],
  ["cet4", "四级", "CET-4"],
  ["cet6", "六级", "CET-6"],
  ["ky", "考研", "Graduate Study"],
];
const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
const families = [
  { id: "textbook", label: "主题词表", tone: "academic" },
  { id: "china", label: "学习阶段", tone: "prep" },
  { id: "reference", label: "参考等级", tone: "neutral" },
];
const themeLabels = new Map(themes.map(([id, label]) => [id, label]));
const normalize = value => String(value ?? "").normalize("NFKC").trim()
  .replace(/[’‘]/g, "'").replace(/\s+/g, " ").toLowerCase();
const byWord = (a, b) => a.word.localeCompare(b.word, "en");
const range = (start, end, joiner) => start === end ? start : start + joiner + end;

// 学习阶段仅模拟「接触 → 复习」的覆盖范围。选择起点和后续两个阶段，
// 影片中的 abandon 额外延伸到考研，以便对照演示画面。
const entries = words.map(([display, phonetic, translation, definition, min, max,
  start, difficulty, theme, variants = ""], index) => {
  const word = normalize(display);
  const first = stages.findIndex(([, name]) => name === start);
  if (first < 0 || !themeLabels.has(theme) || !levels.includes(min) ||
      !levels.includes(max) || levels.indexOf(max) < levels.indexOf(min)) {
    throw new Error("请检查示例词条的分级和主题 " + display);
  }
  const track = stages.slice(first, word === "abandon" ? stages.length : first + 3);
  const top = track.at(-1)[1];
  const exams = track.map(([id]) => id);
  const suffix = word.includes(" ") ? word.slice(word.indexOf(" ")) : "";
  const forms = normalize(variants).split(" ").filter(Boolean).map(form => form + suffix);
  return {
    id: index + 1, word, display, phonetic, translation, definition, forms,
    brief: translation.split(/\n|\\n/)[0],
    cefr_min: min, cefr_max: max, cefr: range(min, max, "–"), cefr_estimated: true,
    matched_levels: levels.slice(levels.indexOf(min), levels.indexOf(max) + 1),
    start_stage: start, top_stage: top, stage: range(start, top, " → "),
    difficulty, theme, theme_label: themeLabels.get(theme), exams,
    source_count: exams.length + 2, origin: "demo",
  };
}).sort((a, b) => a.difficulty - b.difficulty || byWord(a, b));

const byName = new Map();
const byForm = new Map();
entries.forEach((entry, i) => {
  entry.study_rank = i + 1;
  byName.set(entry.word, entry);
  entry.forms.forEach(form => byForm.set(form, entry));
});

// 每个词只占一行。跨两个 CEFR 等级的词可以在两次筛选中分别找到。
const lists = [];
const members = new Map();
function addList(family, id, name_zh, name_en, description, rows) {
  const group = families.find(item => item.id === family);
  members.set(id, rows);
  lists.push({
    id, family, name_zh, name_en, description, order_no: lists.length,
    entry_count: rows.length,
    levels: levels.filter(level => rows.some(row => row.matched_levels.includes(level))),
    kind: group.label, authority: "demo", authority_label: "示例", authority_tone: group.tone,
    license: "原创示例词条", url: "./assets/lexicon.js",
    note: "分级和难度仅用于演示，未引用考试大纲或官方词表。",
  });
}
for (const [id, zh, en, note] of themes) {
  addList("textbook", id, zh, en, note, entries.filter(row => row.theme === id));
}
for (const [id, zh, en] of stages) {
  addList("china", id, zh + "阶段", en, "查看学习路径覆盖" + zh + "阶段的示例词。",
    entries.filter(row => row.exams.includes(id)));
}
addList("reference", "cefr", "CEFR 分级", "CEFR Levels",
  "浏览全部示例词，或按参考等级筛选。", entries);

const meta = {
  app: "词梯 Word Ladder", version: "demo", built_at: "2026-12-12",
  words: entries.length, translations: entries.filter(row => row.translation).length,
  list_count: lists.length, memberships: lists.reduce((sum, list) => sum + list.entry_count, 0),
  stage_order: stages.map(([, name]) => name), cefr_order: levels, lists, families,
};
function resolve(query) {
  const entry = byName.get(query) || byForm.get(query);
  return entry && { ...entry, matched_form: query === entry.word ? "" : query };
}

function search(query, limit) {
  if (!query) return { query, mode: "empty", items: [] };
  const max = Math.min(30, Math.max(1, Number(limit) || 12));
  if (/[\u3400-\u9fff]/.test(query)) {
    const items = entries.filter(entry => entry.translation.includes(query));
    return { query, items: items.slice(0, max), mode: "translation" };
  }
  const match = resolve(query);
  const items = entries.filter(entry => entry.word.startsWith(query) && entry.id !== match?.id);
  if (match) items.unshift(match);
  if (!items.length && query.length >= 4 && query.length <= 24) {
    const alternatives = new Set();
    for (let i = 0; i < query.length; i++) {
      const entry = byName.get(query.slice(0, i) + query.slice(i + 1));
      if (entry) alternatives.add(entry);
    }
    alternatives.forEach(entry => items.push({ ...entry, note: "拼写近似" }));
  }
  return { query, items: items.slice(0, max), mode: "word" };
}

function detail(query) {
  if (!query) return { query, mode: "empty", word: null };
  let entry = resolve(query);
  let mode = entry?.matched_form ? "form" : "exact";
  if (!entry) {
    const suggestions = search(query, 8);
    if (suggestions.mode !== "translation" || suggestions.items.length !== 1) {
      return { query, mode: "missing", word: null, suggestions: suggestions.items };
    }
    entry = suggestions.items[0];
    mode = "translation";
  }
  const memberships = lists.filter(list =>
    list.id === entry.theme || entry.exams.includes(list.id) || list.id === "cefr"
  ).map(list => ({
    ...list, matched: entry.matched_levels.map(level => ({ level })),
  }));
  const word = { ...entry, query, memberships, freq: {}, stats: {
    source_count: memberships.length, china_count: entry.exams.length,
    reference_count: 1, textbook_count: 1, intl_count: 0,
  } };
  return { query, mode, word };
}

function listPage(id, params) {
  const list = lists.find(item => item.id === id);
  if (!list) throw new Error("示例中没有这套词表。");
  const level = params.get("level");
  const sort = params.get("sort");
  const rows = members.get(id).filter(row => !level || row.matched_levels.includes(level));
  // 默认顺序即学习序号，从易到难。不要直接重排原数组。
  if (sort === "alpha") rows.sort(byWord);
  if (sort === "difficulty") rows.sort((a, b) => b.difficulty - a.difficulty || byWord(a, b));
  const size = Math.max(1, Math.min(100, Math.floor(Number(params.get("pageSize")) || 40)));
  const pages = Math.max(1, Math.ceil(rows.length / size));
  const page = Math.max(1, Math.min(pages, Math.floor(Number(params.get("page")) || 1)));
  return { list, page, page_size: size, pages, total: rows.length,
    words: rows.slice((page - 1) * size, page * size) };
}

export async function demoApi(path, options = {}) {
  const { pathname, searchParams } = new URL(path, "file:///");
  const query = normalize(searchParams.get("q"));
  if (pathname === "/api/meta") return meta;
  if (pathname === "/api/health") return { ok: true, version: meta.version, words: meta.words };
  if (pathname === "/api/search") return search(query, searchParams.get("limit"));
  if (pathname === "/api/word") return detail(query);
  if (pathname.startsWith("/api/word/")) return detail(normalize(decodeURIComponent(pathname.slice(10))));
  if (pathname.startsWith("/api/list/")) return listPage(decodeURIComponent(pathname.slice(10)), searchParams);
  if (pathname === "/api/random") return { word: entries[Math.floor(Math.random() * entries.length)] };
  if (pathname === "/api/batch") {
    const body = typeof options.body === "string" ? JSON.parse(options.body) : options.body;
    const input = Array.isArray(body?.words) ? body.words : [];
    const unique = [...new Set(input.map(normalize).filter(Boolean))].slice(0, 200);
    return { rows: unique.map(q => {
      const entry = resolve(q);
      return entry ? { ...entry, query: q, found: true } : { query: q, found: false };
    }) };
  }
  throw new Error("示例不支持此操作。");
}
