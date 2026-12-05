/* =====================================================================
   "Ask Sajjad" — a small on-page assistant.
   Runs fully in the browser: answers come from config.js (no API key,
   no server). Matches the question to a topic and replies with facts.
   ===================================================================== */
(() => {
  const C = window.CONFIG; if (!C) return;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const P = C.person, ct = C.contact;
  const projects = C.projects.list.filter((p) => !p.draft);
  const link = (href, label) => `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const inPage = (hash, label) => `<a href="${hash}" data-chat-close>${esc(label)}</a>`;
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9+#. ]/g, " ");

  /* ---------- answers ---------- */
  const A = {
    hello: () => `Hi! I'm Sajjad's assistant. Ask me about his projects, skills, experience, education, certificates or how to hire him.`,
    about: () => `${esc(P.firstName)} ${esc(P.lastName)} is an ${esc(P.roleLong)}, based in ${esc(P.location)}. ${esc(C.about.body.join(" "))}`,
    projects: () => `He has built ${projects.length} projects. Highlights:<ul>${projects.slice(0, 6).map((p) => `<li><b>${esc(p.name)}</b> — ${esc(p.meta || p.cat)}</li>`).join("")}</ul>Ask about any one by name, or ${inPage("#work", "see all projects")}.`,
    skills: () => `<ul>${C.skills.groups.map((g) => `<li><b>${esc(g.name)}:</b> ${esc(g.items.join(", "))}</li>`).join("")}</ul>`,
    experience: () => `<ul>${C.experience.items.map((e) => `<li><b>${esc(e.role)}</b> · ${esc(e.org)} <span class="cb-dim">(${esc(e.period)})</span></li>`).join("")}</ul>${inPage("#experience", "Full experience timeline")}`,
    education: () => `<ul>${C.education.items.map((e) => `<li><b>${esc(e.program)}</b> — ${esc(e.school)}<br><span class="cb-dim">${esc(e.detail)}</span></li>`).join("")}</ul>`,
    certs: () => `${C.certifications.items.length} certificates from ${[...new Set(C.certifications.items.map((c) => c.issuer))].join(", ")}, including:<ul>${C.certifications.items.slice(0, 5).map((c) => `<li>${esc(c.name)} <span class="cb-dim">(${esc(c.issuer)})</span></li>`).join("")}</ul>${inPage("#education", "View certificates")}`,
    achievements: () => `<ul>${C.achievements.items.map((a) => `<li><b>${esc(a.name)}</b> — ${esc(a.detail)}</li>`).join("")}</ul>`,
    services: () => `He offers:<ul>${C.services.items.map((s) => `<li><b>${esc(s.name)}</b> — ${esc(s.desc)}</li>`).join("")}</ul>`,
    hire: () => `${esc(P.status)}. ${esc(ct.blurb)}<br>Email: ${link("mailto:" + ct.email, ct.email)}<br>${link(ct.linkedin, "LinkedIn")} · ${link(ct.whatsapp, "WhatsApp")} · ${link(ct.github, "GitHub")}<br>Or ${inPage("#contact", "use the contact form")}.`,
    resume: () => `You can ${link(C.resume.pdf, "download his résumé (PDF)")}.`,
    location: () => `He's based in ${esc(P.location)} and works remotely.`,
    ai: () => `His AI work covers LLM apps, RAG, OCR/document processing and agents: <b>InsightDocs</b> (cited document Q&amp;A), <b>BZU AI Assistant</b>, <b>Customer Support AI Copilot</b>, <b>ContentPilot AI</b> and a <b>Property Monitoring Agent</b>.`,
    bot: () => `I'm a lightweight assistant built into this portfolio. I answer from Sajjad's own portfolio data, right in your browser.`,
    thanks: () => `You're welcome! Anything else?`,
  };

  const project = (p) => {
    const links = [p.live && link(p.live, p.liveLabel || "Live demo"), p.github && link(p.github, "Code")].filter(Boolean).join(" · ");
    return `<b>${esc(p.name)}</b> <span class="cb-dim">${esc(p.meta || "")}</span><br>${esc(p.description)}<br><span class="cb-dim">Stack: ${esc((p.stack || []).join(", "))}</span>${links ? "<br>" + links : p.note ? `<br><span class="cb-dim">${esc(p.note)}</span>` : ""}`;
  };

  const INTENTS = [
    ["hello", /^(hi|hey|hello|salam|assalam|yo|hii+)\b/],
    ["thanks", /\b(thanks|thank you|thx|great|cool|nice)\b/],
    ["bot", /\b(who are you|are you (a )?(bot|ai|real)|what are you)\b/],
    ["hire", /\b(hire|contact|email|reach|whatsapp|linkedin|github|available|availability|freelance|work with|rate|price|cost|call|message)\b/],
    ["resume", /\b(resume|résumé|cv|pdf)\b/],
    ["certs", /\b(cert|certificate|certification|course|coursera|udemy|google)\w*/],
    ["achievements", /\b(achiev|award|scholarship|prize|position|laptop|peef|sports|volunteer)\w*/],
    ["education", /\b(educat|study|studies|degree|university|bzu|college|school|cgpa|gpa|matric|intermediate|student)\w*/],
    ["experience", /\b(experience|job|work history|career|intern|role|company|studio|bdtla|prostackhub|china vibes|co.?founder)\w*/],
    ["services", /\b(service|offer|help me|build me|can you build|do you do)\w*/],
    ["skills", /\b(skill|stack|tech|language|framework|tool|know|react|next|node|python|typescript|database|sql)\w*/],
    ["ai", /\b(ai|llm|rag|machine learning|ml|agent|chatbot|gpt|groq|gemini|ocr)\b/],
    ["projects", /\b(project|portfolio|built|build|app|work|demo)\w*/],
    ["location", /\b(where|location|based|city|country|pakistan|multan|timezone)\b/],
    ["about", /\b(who|about|yourself|sajjad|tell me|introduce|background)\b/],
  ];

  const GENERAL = [
    [/\b(what is|what's|explain|define)\b.*\brag\b/, "<b>RAG</b> (retrieval-augmented generation) lets an AI model look up relevant documents first, then answer using them, so answers are grounded and can cite sources. Sajjad's <b>InsightDocs</b> is a RAG system with page-level citations."],
    [/\b(what is|what's|explain|define)\b.*\b(llm|large language model)\b/, "An <b>LLM</b> is an AI model trained on huge amounts of text to understand and generate language — like the models behind chat assistants. Sajjad builds apps on top of LLMs (Groq, Gemini, Grok)."],
    [/\b(what is|what's|explain|define)\b.*\b(ai agent|agent)\b/, "An <b>AI agent</b> is an AI system that can take steps on its own — call tools, read data, decide what to do next — to finish a task. Sajjad built a property-monitoring agent for Studio B DTLA."],
    [/\b(what is|what's|explain|define)\b.*\b(machine learning|ml)\b/, "<b>Machine learning</b> is teaching computers to learn patterns from data instead of following hand-written rules."],
    [/\b(what is|what's|explain|define)\b.*\b(ai|artificial intelligence)\b/, "<b>Artificial intelligence</b> is the field of building systems that do things that normally need human intelligence: understanding language, recognising images, making decisions. Sajjad is studying a BS in AI at BZU."],
    [/\b(how are you|how r u)\b/, "Doing great, thanks for asking! What would you like to know about Sajjad?"],
    [/\b(joke)\b/, "Why do programmers prefer dark mode? Because light attracts bugs. 🐛"],
  ];
  const COMMON = new Set(["study", "course", "customer", "property", "studio", "china", "content", "car"]);
  function answer(q) {
    const n = norm(q);
    // a project by name first
    const hit = projects.find((p) => {
      const name = norm(p.name.replace(/\s[—–-]\s.*$/, ""));
      const key = name.split(" ")[0];  // InsightDocs, DocEdit, OptiStock, Recoveriest, VEYRA…
      return n.includes(name) || (key.length > 4 && !COMMON.has(key) && new RegExp(`\\b${key}`).test(n));
    });
    if (hit) return project(hit);
    const g = GENERAL.find(([re]) => re.test(n));
    if (g) return g[1];
    if (/\b(sport|sports|cricket|baseball|handball|hobby|hobbies|free time)\b/.test(n)) {
      const f = (C.chatbot?.facts || []).find((x) => /sports/i.test(x)); if (f) return esc(f);
    }
    for (const [k, re] of INTENTS) if (re.test(n)) return A[k]();
    const fact = (C.chatbot?.facts || []).find((f) => n.split(" ").filter((w) => w.length > 4).some((w) => f.toLowerCase().includes(w)));
    if (fact) return esc(fact);
    return `I'm not sure about that one. I can tell you about his <b>projects</b>, <b>skills</b>, <b>experience</b>, <b>education</b>, <b>certificates</b> or <b>how to contact him</b>. For anything else, email ${link("mailto:" + ct.email, ct.email)}.`;
  }

  /* ---------- UI ---------- */
  const SUGGEST = ["What has he built?", "His AI experience", "Skills", "How can I hire him?"];
  const root = document.createElement("div");
  root.className = "cb";
  root.innerHTML = `
    <button class="cb__fab" type="button" aria-label="Open chat" aria-expanded="false">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v10H9l-5 4z"/><path d="M8.5 10h.01M12 10h.01M15.5 10h.01"/></svg>
      <span class="cb__fab-x" aria-hidden="true">×</span>
    </button>
    <section class="cb__win" role="dialog" aria-label="Ask about Sajjad" hidden>
      <header class="cb__head">
        <img src="assets/avatar.jpg" alt="" class="cb__ava">
        <div><b>Ask about Sajjad</b><span><i></i>AI assistant · ask anything</span></div>
        <button class="cb__close" type="button" aria-label="Close chat">×</button>
      </header>
      <div class="cb__log" aria-live="polite"></div>
      <div class="cb__chips"></div>
      <form class="cb__form" autocomplete="off">
        <input class="cb__in" type="text" placeholder="Ask a question…" maxlength="600" aria-label="Your question">
        <button class="cb__send" type="submit" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
      </form>
    </section>`;
  document.body.appendChild(root);

  const fab = root.querySelector(".cb__fab"), win = root.querySelector(".cb__win"), log = root.querySelector(".cb__log");
  const chips = root.querySelector(".cb__chips"), form = root.querySelector(".cb__form"), input = root.querySelector(".cb__in");
  let started = false;

  const add = (who, html) => {
    const m = document.createElement("div");
    m.className = `cb__msg cb__msg--${who}`; m.innerHTML = html;
    log.appendChild(m); log.scrollTop = log.scrollHeight; return m;
  };
  const show = (t, html) => { t.innerHTML = html; log.scrollTop = Math.max(0, t.offsetTop - log.offsetTop - 60); };
  const reply = (html) => {
    const t = add("bot", '<span class="cb__dots"><i></i><i></i><i></i></span>');
    setTimeout(() => show(t, html), 380 + Math.random() * 300);
  };

  // safe mini-markdown for AI replies: **bold**, [text](https://…), "- " lists, line breaks
  function md(text) {
    const inline = (s) => esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:|\/|#)[^\s)]+)\)/g, (m, t, u) =>
        u.startsWith("#") ? `<a href="${u}" data-chat-close>${t}</a>` : `<a href="${u}" target="_blank" rel="noopener">${t}</a>`);
    const out = []; let list = [];
    const flush = () => { if (list.length) { out.push(`<ul>${list.map((li) => `<li>${li}</li>`).join("")}</ul>`); list = []; } };
    for (const raw of String(text).split(/\n/)) {
      const line = raw.trim();
      const m = line.match(/^(?:[-*•]|\d+\.)\s+(.*)$/);
      if (m) { list.push(inline(m[1])); continue; }
      flush();
      if (line) out.push(inline(line.replace(/^#+\s*/, "")));
    }
    flush();
    return out.join("<br>").replace(/<br><ul>/g, "<ul>").replace(/<\/ul><br>/g, "</ul>");
  }

  // conversation for the AI (plain text), and whether the AI endpoint is reachable
  const history = [];
  let aiOff = location.protocol === "file:";
  async function askAI(q) {
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 25000);
    try {
      const r = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: ctrl.signal,
        body: JSON.stringify({ messages: [...history, { role: "user", content: q }] }),
      });
      if (r.status === 404 || r.status === 503 || r.status === 405) { aiOff = true; return null; } // no AI on this host
      const data = await r.json().catch(() => ({}));
      if (r.status === 429 && data.error) return { text: data.error, keep: false };
      if (!r.ok || !data.reply) return null;
      return { text: data.reply, keep: true };
    } catch { return null; } finally { clearTimeout(timer); }
  }

  let busy = false;
  async function ask(q) {
    q = q.trim(); if (!q || busy) return;
    add("me", esc(q));
    const local = answer(q);
    if (aiOff) { reply(local); return; }
    busy = true; form.classList.add("is-busy");
    const t = add("bot", '<span class="cb__dots"><i></i><i></i><i></i></span>');
    const ai = await askAI(q);
    busy = false; form.classList.remove("is-busy");
    if (ai) {
      show(t, md(ai.text));
      if (ai.keep) { history.push({ role: "user", content: q }, { role: "assistant", content: ai.text }); history.splice(0, Math.max(0, history.length - 12)); }
    } else show(t, local);
  }

  chips.innerHTML = SUGGEST.map((s) => `<button type="button">${esc(s)}</button>`).join("");
  chips.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) ask(b.textContent); });
  form.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); input.value = ""; });

  const open = (on) => {
    win.hidden = !on; root.classList.toggle("is-open", on);
    fab.setAttribute("aria-expanded", on); fab.setAttribute("aria-label", on ? "Close chat" : "Open chat");
    document.body.classList.toggle("cb-open", on);
    if (on && !started) { started = true; reply(A.hello()); }
    if (on && matchMedia("(pointer:fine)").matches) setTimeout(() => input.focus(), 50);
  };
  fab.addEventListener("click", () => open(win.hidden));
  const place = () => root.classList.toggle("cb--film", window.innerWidth <= 760 && window.scrollY < window.innerHeight * 0.5);
  window.addEventListener("scroll", place, { passive: true }); window.addEventListener("resize", place); place();
  root.querySelector(".cb__close").addEventListener("click", () => open(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !win.hidden) open(false); });
  log.addEventListener("click", (e) => { if (e.target.closest("[data-chat-close]")) open(false); });
  // keep the film's wheel/touch/keys from hijacking the chat window
  ["wheel", "touchstart", "touchmove", "keydown"].forEach((t) => win.addEventListener(t, (e) => {
    e.stopPropagation();
    if (e.key === "Escape") { open(false); fab.focus(); }
  }, { passive: true }));
})();
