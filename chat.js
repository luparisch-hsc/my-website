// 履歷問答小助理：對話畫面。網站加一行 <script src="chat.js" data-api="後端網址"></script> 就能使用。
(() => {
  const API = (document.currentScript.dataset.api || "").replace(/\/$/, "");
  const DEMO = window.CVBOT_DEMO; // 只有示範頁才有
  const MAX = 300;
  const T = {
    zh: { open: "問問履歷小助理", title: "履歷問答小助理", close: "關閉", send: "送出", ph: "輸入問題，例如：做過哪些 AI 作品？",
      hi: "您好，我是 Lena 的 AI 履歷小助理。您可以問我 Lena 的經歷、作品和求職條件。", note: "AI 回答，重要資訊請來信確認。請勿輸入個人資料。",
      wait: "思考中…", fast: "提問太快了，請稍等一分鐘再試。", day: "今天的提問次數已滿，請明天再試，或來信 lenahc.lu@gmail.com。",
      err: "小助理暫時無法回答，請稍後再試，或來信 lenahc.lu@gmail.com。", demo: "示範模式：只能回答按鈕上的問題。",
      sets: [
        ["基礎題", ["請簡單介紹 Lena", "Lena 想找什麼工作？", "做過哪些 AI 作品？", "如何聯絡？"]],
        ["進階題", ["為什麼想轉做 AI 產品經理？", "最有代表性的專案？", "AI 作品哪些是自己做的？", "如何處理交期衝突？", "如何處理品質問題？", "如何與工程師合作？", "能為 AI 團隊帶來什麼？"]],
      ] },
    en: { open: "Ask the resume assistant", title: "Resume assistant", close: "Close", send: "Send", ph: "Ask a question, e.g. What AI projects has Lena built?",
      hi: "Hi, I'm Lena's AI resume assistant. Ask me about Lena's experience, projects and job preferences.", note: "AI answers. Confirm by email. No personal data.",
      wait: "Thinking…", fast: "Too many questions. Please wait a minute and try again.", day: "Today's question limit has been reached. Please try again tomorrow or email lenahc.lu@gmail.com.",
      err: "The assistant is unavailable right now. Please try again later or email lenahc.lu@gmail.com.", demo: "Demo mode: only the question buttons work.",
      sets: [
        ["Basic", ["Introduce Lena briefly", "What job is Lena looking for?", "What AI projects has Lena built?", "How do I get in touch?"]],
        ["In depth", ["Why move into AI product management?", "Most representative project?", "Which parts did AI build?", "How are delivery conflicts handled?", "How are quality issues handled?", "How does Lena work with engineers?", "What can Lena bring to an AI team?"]],
      ] },
  };
  const t = () => T[document.documentElement.lang.startsWith("en") ? "en" : "zh"];
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

  const host = el("div");
  const root = host.attachShadow({ mode: "open" }); // 樣式不會影響原本的網站
  const css = el("style");
  css.textContent = `
  *{box-sizing:border-box}:host{font:400 15px/1.6 Sora,"Noto Sans TC","Microsoft JhengHei",sans-serif}
  button,input{font:inherit}button{cursor:pointer}[hidden]{display:none!important}
  :focus-visible{outline:3px solid #5fdcf7;outline-offset:2px}
  .open{position:fixed;right:var(--cvbot-right,20px);bottom:var(--cvbot-bottom,64px);z-index:50;min-height:var(--cvbot-height,48px);font-size:var(--cvbot-font,inherit);padding:0 20px;border:2px solid #5fdcf7;border-radius:24px;background:#041a36;color:#eef7ff;font-weight:600;box-shadow:0 4px 16px #0006}
  .box{position:fixed;right:20px;bottom:16px;z-index:51;width:min(560px,calc(100vw - 32px));height:min(760px,calc(100dvh - 32px));display:flex;flex-direction:column;background:#fff;color:#0b1d33;border:1px solid #cfdbe7;border-radius:12px;overflow:hidden;box-shadow:0 10px 40px #0007}
  .top{display:flex;align-items:center;justify-content:space-between;background:#041a36;color:#eef7ff;padding:0 4px 0 14px}
  .top b{font-size:15px}.top button{min-height:38px;padding:0 12px;border:0;background:none;color:inherit;font-size:14px}
  .log{flex:1;min-height:0;overflow-y:auto;padding:10px 12px;display:flex;flex-direction:column;gap:8px}
  .m{flex:none;max-width:100%;padding:8px 12px;border-radius:10px;background:#e8f1f9;white-space:pre-wrap;overflow-wrap:anywhere;align-self:flex-start;line-height:1.55}
  .m.me{align-self:flex-end;max-width:88%;padding:5px 12px;background:#041a36;color:#eef7ff}.m.bad{background:#fdeaea;color:#7a1414}
  .tabs{display:flex;gap:4px;padding:0 10px;border-top:1px solid #cfdbe7}.tabs button{min-height:36px;padding:0 10px;border:0;border-bottom:3px solid transparent;background:none;color:#475a70;font-weight:600;font-size:14px}.tabs button[aria-expanded=true]{color:#041a36;border-color:#2a7fae}
  .qs{display:flex;flex-wrap:wrap;align-content:flex-start;gap:6px;padding:5px 12px;margin-bottom:4px;max-height:104px;flex:none;overflow-y:auto}.qs button{min-height:36px;padding:4px 12px;border:1px solid #2a7fae;border-radius:18px;background:#fff;color:#0b4a6f;font-size:14px;text-align:left}
  form{display:flex;gap:6px;padding:3px 12px}input{flex:1;min-width:0;min-height:40px;padding:0 10px;border:1px solid #7f90a3;border-radius:8px;background:#fff;color:#0b1d33;font-size:16px}
  form button{min-height:40px;padding:0 14px;border:0;border-radius:8px;background:#041a36;color:#fff;font-weight:600}button:disabled{opacity:.5;cursor:default}
  .note{margin:0;padding:1px 12px 4px;font-size:11.5px;line-height:1.4;color:#475a70}
  @media(max-width:600px){.box{inset:0;width:auto;height:100dvh;border:0;border-radius:0}.log{padding:8px}.m{padding:7px 10px}}@media(max-width:600px) and (max-height:600px){.m{font-size:14px;line-height:1.5}}
  @media(prefers-color-scheme:dark){.box{background:#071223;color:#e8f1fb;border-color:#23364f}.m{background:#10233d}.m.me{background:#1f5f86}.m.bad{background:#4a1a1a;color:#ffdede}.qs button{background:#10233d;color:#bfe9f7}input{background:#10233d;color:#e8f1fb}.tabs{border-color:#23364f}.tabs button{color:#a5b9cf}.tabs button[aria-expanded=true]{color:#e8f1fb;border-color:#5fdcf7}form button{background:#5fdcf7;color:#03122a}.note{color:#a5b9cf}}`;
  const open = el("button", "open"); open.type = "button";
  const box = el("section", "box"); box.hidden = true; box.setAttribute("role", "dialog");
  const top = el("div", "top"), title = el("b"), close = el("button"); close.type = "button"; top.append(title, close);
  const logBox = el("div", "log"); logBox.setAttribute("aria-live", "polite");
  const tabs = el("div", "tabs"), qs = el("div", "qs"), form = el("form"), input = el("input"), send = el("button"), note = el("p", "note");
  input.maxLength = MAX; input.autocomplete = "off"; send.type = "submit"; form.append(input, send);
  box.append(top, logBox, tabs, qs, form, note); root.append(css, open, box); document.body.append(host);

  let history = [], busy = false, level = 0, listOpen = true; // level：0 基礎題，1 進階題；提問後收合題目，把空間留給回答
  const say = (text, cls = "") => { const m = el("div", "m " + cls, text); logBox.append(m); logBox.scrollTop = logBox.scrollHeight; return m; };

  function questions() {
    const sets = t().sets;
    tabs.replaceChildren(...sets.map(([name], i) => { const b = el("button", "", name + (listOpen && i === level ? " ▾" : " ▸")); b.type = "button"; b.setAttribute("aria-expanded", listOpen && i === level); b.onclick = () => { listOpen = !(listOpen && i === level); level = i; questions(); tabs.children[i].focus(); }; return b; }));
    qs.replaceChildren(...sets[level][1].map(q => { const b = el("button", "", q); b.type = "button"; b.disabled = busy; b.onclick = () => ask(q, b); return b; }));
    qs.hidden = !listOpen; qs.scrollTop = 0;
  }
  function labels() {
    const s = t();
    open.textContent = s.open; title.textContent = s.title; close.textContent = s.close; send.textContent = s.send;
    input.placeholder = s.ph; input.setAttribute("aria-label", s.ph); box.setAttribute("aria-label", s.title);
    note.textContent = DEMO ? s.demo : s.note;
questions();
    if (!history.length && !busy) { logBox.replaceChildren(); say(s.hi); }
  }
  const lock = on => { busy = on; send.disabled = on; qs.querySelectorAll("button").forEach(b => b.disabled = on); };

  async function reply(q) {
    if (DEMO) return DEMO[q] || t().demo;
    const res = await fetch(API + "/api/chat", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: q, history: history.slice(-6) }), signal: AbortSignal.timeout(60000) });
    const data = await res.json().catch(() => ({}));
    if (res.status === 429) throw new Error(data.detail === "daily_limit" ? "day" : "fast");
    if (!res.ok || !data.answer) throw new Error("err");
    return data.answer;
  }
  async function ask(q, from = input) {
    q = q.trim(); if (!q || busy) return;
    const mine = say(q, "me"); input.value = ""; listOpen = false; questions(); lock(true);
    const wait = say(t().wait);
    try {
      const a = await reply(q);
      wait.textContent = a; // 用 textContent，回答不會被當成程式執行
      history.push({ role: "user", content: q }, { role: "assistant", content: a.slice(0, 1000) });
    } catch (e) { wait.textContent = t()[e.message] && ["day", "fast"].includes(e.message) ? t()[e.message] : t().err; wait.classList.add("bad"); }
    lock(false);
    logBox.scrollTop = mine.offsetTop - logBox.offsetTop - 8; // 長回答從開頭看起
    (from === input ? input : tabs.children[level]).focus({ preventScroll: true }); // 點按鈕提問時不叫出手機鍵盤
  }
  // 網頁裡有 data-cvbot-open 按鈕、而且那一頁正在顯示時，就收起右下角的浮動按鈕，避免重複
  let inline = null, opener = open;
  const place = () => { open.hidden = !box.hidden || !!inline?.offsetParent; };
  const findInline = () => { inline = document.querySelector("[data-cvbot-open]"); place(); };
  document.documentElement.classList.add("cvbot"); // 對話功能載入後，才顯示網頁裡的按鈕
  document.addEventListener("pageshown", findInline);
  document.addEventListener("click", e => { if (e.target.closest?.("[data-cvbot-open]")) show(true, "inline"); });
  findInline();
  const show = (on, from) => {
    if (on) opener = from === "inline" ? null : open;
    box.hidden = !on; place();
    (on ? (matchMedia("(pointer:coarse)").matches ? close : input) : opener || inline || open).focus({ preventScroll: true });
  };
  open.onclick = () => show(true); close.onclick = () => show(false);
  box.addEventListener("keydown", e => { if (e.key === "Escape") show(false); });
  form.onsubmit = e => { e.preventDefault(); ask(input.value); };
  new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); // 網站切換語言時一起切換
  labels();
})();
