// ===== 1. 設定：試算表在哪裡 =====
const SHEET = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRzzV6dLTM6NQ6ZMPFGvLZzDql98xObKQTYvbh_t7jjLCJ2gAgMzBf8O0tpYXGE3K7yXxHpurh-hwdd/pub";
const TABS = { profile: "1059249276", works: "1827956663", jobs: "811988514" }; // 每個分頁的編號

// ===== 2. 小工具 =====
const $ = id => document.getElementById(id);
// 把特殊符號轉成安全文字，避免表格內容被當成程式執行
const safe = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
// 產生一段中英文字：畫面先放中文，英文存在 data-en
const text = (tag, zh, en, attr = "") => `<${tag}${attr} data-en="${safe(en || zh)}">${safe(zh || en)}</${tag}>`;
const lines = s => String(s || "").split("\n").map(x => x.trim()).filter(Boolean);
const parts = s => lines(s).map(x => x.split(/[｜|]/).map(y => y.trim()));
const shown = r => r["是否顯示"] !== "否";
const image = f => /^https:\/\//.test(f) ? f : "img/" + f;

// 把 CSV 文字切成一格一格（能處理格子裡的逗號、引號和換行）
function parseCSV(csv) {
  const rows = [[""]];
  let quoted = false;
  csv = csv.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  for (let i = 0; i < csv.length; i++) {
    const c = csv[i], row = rows[rows.length - 1];
    if (quoted) {
      if (c === '"' && csv[i + 1] === '"') { row[row.length - 1] += '"'; i++; }
      else if (c === '"') quoted = false;
      else row[row.length - 1] += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") row.push("");
    else if (c === "\n") rows.push([""]);
    else row[row.length - 1] += c;
  }
  return rows;
}
// 用第一列的欄位名稱，把每一列變成好讀的資料
const toObjects = rows => rows.slice(1).filter(r => r.some(x => x.trim()))
  .map(r => Object.fromEntries(rows[0].map((h, i) => [h.trim(), (r[i] || "").trim()])));

// ===== 3. 把資料畫到網頁上 =====
let works = [], english = false;

function render(data) {
  // 個人資料
  const p = Object.fromEntries(data.profile.slice(1).map(r => [r[0], { zh: r[2] || "", en: r[3] || "" }]));
  if (p.name) { $("p-name").textContent = p.name.zh; $("p-name2").textContent = p.name.en; }
  for (const k of ["title", "headline", "lead", "location", "strengths", "tools", "education"]) if (p[k]) {
    $("p-" + k).textContent = p[k].zh || p[k].en;
    $("p-" + k).dataset.en = p[k].en || p[k].zh;
  }
  if (p.email) { $("p-email").textContent = p.email.zh; $("p-email").href = "mailto:" + p.email.zh; }
  if (p.linkedin) { const ok = /^https:\/\//.test(p.linkedin.zh); $("p-linkedin").hidden = !ok; if (ok) $("p-linkedin").href = p.linkedin.zh; }
  for (const k of ["photo", "banner"]) if (p[k]?.zh) { const u = image(p[k].zh); if ($("p-" + k).getAttribute("src") !== u) $("p-" + k).src = u; }

  // 作品
  const list = toObjects(data.works).filter(shown).filter(w => w["名稱"]);
  works = list.filter(w => w["狀態"] === "完成" && /^[a-z0-9-]+$/.test(w["代號（英文）"])).map(w => ({ ...w, id: w["代號（英文）"] }));
  const rackText = w => `<i></i><span>${text("b", w["名稱"], w["Name"])}${text("small", w["一句話介紹"], w["One line"])}</span><s></s>`;
  // 履歷問答助理這一列的右側放「問問履歷小助理」按鈕（對話功能在 chat.js）
  const botRow = w => `<div class="bot${w.id ? " done" : ""}"><i></i><span>${w.id ? `<a href="#${w.id}">${text("b", w["名稱"], w["Name"])}</a>` : text("b", w["名稱"], w["Name"])}${text("small", w["一句話介紹"], w["One line"])}</span>${text("button", "問問履歷小助理", "Ask the assistant", ' type="button" data-cvbot-open')}</div>`;
  const rackRow = w => w["代號（英文）"] === "resume-bot" ? botRow(w) : w.id ? `<a href="#${w.id}">${rackText(w)}</a>` : `<div>${rackText(w)}</div>`;
  $("rack").innerHTML = [...works, ...list.filter(w => w["狀態"] !== "完成")].map(rackRow).join("");
  $("tabs").innerHTML = works.map(w => text("a", w["名稱"], w["Name"], ` href="#${w.id}"`)).join("");
  if (works[0]) $("nav-works").href = "#" + works[0].id;
  $("list").innerHTML = works.map(workPage).join("");
  document.querySelectorAll(".shot").forEach(b => b.onclick = () => { $("zimg").src = b.dataset.f; $("zoom").showModal(); });

  // 經歷
  $("jobs").innerHTML = toObjects(data.jobs).filter(shown).map(j => `<li><time>${safe(j["期間"])}</time>`
    + text("b", j["公司"], j["Company"]) + text("em", j["職稱"], j["Job title"]) + text("p", j["工作內容"], j["Description"]) + "</li>").join("");

  document.querySelectorAll("[data-en]").forEach(e => e.dataset.zh = e.id === "shut" ? "關閉" : e.dataset.fixed || e.textContent);
  setLanguage(english);
  showPage();
}

// 一件作品的頁面
function workPage(w) {
  const zhCap = lines(w["圖片說明（一行一張）"]), enCap = lines(w["Captions"]);
  const shots = lines(w["圖片檔名（一行一張）"]).map((f, i) => `<button class="shot" type="button" data-f="${safe(image(f))}"><img src="${safe(image(f))}" alt="">${text("span", zhCap[i], enCap[i])}</button>`);
  const pair = (zh, en, make) => { const a = parts(w[zh]), b = parts(w[en]); return a.map((x, i) => make(x, b[i] || x)).join(""); };
  const facts = pair("重點（標題｜內容）", "Highlights", (z, e) => `<div>${text("h3", z[0], e[0])}${text("p", z[1], e[1])}</div>`);
  const flow = pair("流程（步驟｜誰處理｜AI）", "Process", (z, e) => `<li${z[2] ? ' class="ai"' : ""}>${text("b", z[0], e[0])}${text("span", z[1], e[1])}</li>`);
  const points = pair("特色內容（標題｜內容）", "Feature points", (z, e) => `<li>${text("b", z[0], e[0])}${text("span", z[1], e[1])}</li>`);
  return `<article class="w${points ? "" : " big"}" id="w-${w.id}" hidden><div>${shots[0] || ""}${shots[1] ? `<div class="th">${shots.slice(1).join("")}</div>` : ""}</div>
    <div>${text("h2", w["名稱"], w["Name"])}${text("p", w["說明"], w["Description"], ' class="sum"')}
    ${points ? `<div class="guard">${text("h3", w["特色標題"], w["Feature title"])}<ol>${points}</ol></div>` : ""}<div class="facts">${facts}</div></div>
    ${flow ? `<ol class="flow">${flow}</ol>` : ""}</article>`;
}

// ===== 4. 切換分頁和語言 =====
function showPage() {
  const key = location.hash.slice(1), work = works.find(w => w.id === key);
  const page = work ? "works" : key === "career" ? "career" : "home";
  for (const s of ["home", "works", "career"]) $(s).hidden = s !== page;
  works.forEach(w => $("w-" + w.id).hidden = w !== work);
  document.querySelectorAll("header a, .tabs a").forEach(a => {
    const on = a.closest(".tabs") ? a.hash === "#" + key : a.id === "nav-works" ? page === "works" : a.hash === "#" + page;
    on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  const tab = document.querySelector(".tabs [aria-current]"); // 手機版：把目前的作品分頁捲到看得到的位置
  if (tab) $("tabs").scrollLeft += tab.getBoundingClientRect().left - $("tabs").getBoundingClientRect().left - 16;
  document.dispatchEvent(new Event("pageshown")); // 通知小助理：畫面換了
}
function setLanguage(en) {
  english = en;
  document.querySelectorAll("[data-en]").forEach(e => e.textContent = en ? e.dataset.en : e.dataset.zh);
  document.documentElement.lang = en ? "en" : "zh-Hant";
  $("lang").textContent = en ? "中文" : "English";
}
document.querySelectorAll("[data-en]").forEach(e => { if (!e.id.startsWith("p-")) e.dataset.fixed = e.textContent; });
addEventListener("hashchange", () => { showPage(); scrollTo(0, 0); });
$("lang").onclick = () => { setLanguage(!english); try { localStorage.setItem("lang", english ? "en" : "zh"); } catch {} };
$("shut").onclick = () => $("zoom").close();
$("zoom").onclick = e => { if (e.target === $("zoom")) $("zoom").close(); };
try { english = localStorage.getItem("lang") === "en"; } catch {}

// ===== 5. 開始：先顯示備份，再讀試算表換成最新內容 =====
render(BACKUP);
(async () => {
  try {
    const names = Object.keys(TABS);
    const tables = await Promise.all(names.map(async n => {
      const res = await fetch(`${SHEET}?gid=${TABS[n]}&single=true&output=csv`);
      if (!res.ok) throw new Error(n + " " + res.status);
      const rows = parseCSV(await res.text());
      if (rows.length < 2 || rows[0].length < 4) throw new Error(n + " 沒有資料");
      return [n, rows];
    }));
    render(Object.fromEntries(tables));
    document.documentElement.dataset.source = "sheet";
  } catch (err) {
    console.warn("試算表讀取失敗，先顯示備份內容：", err);
  }
})();
