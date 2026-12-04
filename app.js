(() => {
  "use strict";
  const CONFIG = { email: "bheesham057" }; 
  const NAV = ["home","about","skills","projects","services","certificates","social","contact","profile"];
  const EDU = [
    ["graduation-cap","Computer Science","Currently pursuing"],
    ["code-2","6-Month Web Development Course","Completed"],
    ["shield-check","NED TIEST Phase-I Part-II","2-month course"]
  ];
  const LEVELS = ["", "Learning", "Building", "Comfortable", "Confident"];
  const SKILLS = [
    { n:"HTML & CSS", i:"layout", cat:"Web", l:3 },
    { n:"JavaScript", i:"braces", cat:"Web", l:2 },
    { n:"Web Development", i:"globe", cat:"Web", l:3 },
    { n:"Python", i:"terminal", cat:"Languages", l:3 },
    { n:"C++", i:"cpu", cat:"Languages", l:2 },
    { n:"Basic Database Management", i:"database", cat:"Tools", l:1 },
    { n:"Git & GitHub", i:"git-branch", cat:"Tools", l:2 },
    { n:"Cybersecurity", i:"shield", cat:"Security", l:2 }
  ];
  const GH = "https://github.com/bheesham057";
  const PROJECTS = [
    { n:"CyberAlert", i:"siren", t:"Security", d:"A cybersecurity-focused project built to explore how threats can be detected and reported.", url:GH },
    { n:"vita-Chat", i:"message-circle", t:"Communication", d:"A chat project where I practised building real-time style interfaces and message flows.", url:GH },
    { n:"Clock – All in One", i:"clock", t:"Utility", d:"An all-in-one clock tool that keeps several time features in a single clean interface.", url:GH },
    { n:"iDragon Adventures", i:"flame", t:"Game", d:"A dragon-themed adventure project where I experimented with game logic and design.", url:GH },
    { n:"More projects", i:"folder-git-2", t:"GitHub", d:"Smaller experiments and practice builds live in my GitHub profile.", url:GH }
  ];
  const SERVICES = [
    ["layout-template","Web development","Responsive, accessible websites built with HTML, CSS and JavaScript."],
    ["palette","UI design","Clean layouts and interface ideas that are easy to use on any screen."],
    ["terminal-square","Programming","Small programs and tools written in Python and C++."]
  ];
  const CERTS = [
    ["award","Web Development Course","6-month course","Completed"],
    ["award","NED TIEST Phase-I Part-II","2-month course","Completed"],
    ["graduation-cap","Computer Science","University studies","In progress"]
  ];
  const SOCIAL = [
    ["github","GitHub","bheesham057",GH],
    ["facebook","Facebook","Bheesham Kumar","https://www.facebook.com/profile.php?id=100076744035847"],
    ["music-2","TikTok","@bheesham057","https://www.tiktok.com/@bheesham057"],
    ["instagram","Instagram","@bheesham057","https://www.instagram.com/bheesham057"],
    ["youtube","YouTube","@bheesham057","https://www.youtube.com/@bheesham057"]
  ];

  // ---------- Helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k){ try { return localStorage.getItem(k); } catch { return null; } },
    set(k,v){ try { localStorage.setItem(k,v); return true; } catch { return false; } },
    del(k){ try { localStorage.removeItem(k); } catch {} }
  };
  const ICON_PATHS = {   sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',   image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',   menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',   folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',   download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',   upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',   copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',   cap:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',   code:'<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',   shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',   shieldcheck:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',   layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',   globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',   terminal:'<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>',   termsq:'<path d="m7 11 2-2-2-2"/><path d="M11 13h4"/><rect x="3" y="3" width="18" height="18" rx="2"/>',   cpu:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',   database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>',   branch:'<path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',   bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',   chat:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',   clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',   flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',   template:'<rect x="3" y="3" width="18" height="7" rx="1"/><rect x="3" y="14" width="9" height="7" rx="1"/><rect x="16" y="14" width="5" height="7" rx="1"/>',   palette:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.67 1.5-1.5 0-.4-.15-.74-.4-1-.23-.26-.38-.6-.38-1 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9z"/>',   award:'<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',   github:'<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',   facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',   instagram:'<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',   youtube:'<path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',   music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',   send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',   reset:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>' }; const ICON_ALIAS = {   "sun-moon":"sun","folder-code":"folder","folder-git-2":"folder","graduation-cap":"cap",   "code-2":"code","braces":"code","shield-check":"shieldcheck","terminal-square":"termsq",   "git-branch":"branch","siren":"bell","message-circle":"chat","layout-template":"template",   "music-2":"music","rotate-ccw":"reset" }; const icons = () => $$("i[data-lucide]").forEach(el => {   const key = el.dataset.lucide;   const path = ICON_PATHS[ICON_ALIAS[key] || key];   if (!path) return console.warn("Icon missing:", key);   const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");   svg.setAttribute("viewBox", "0 0 24 24");   svg.setAttribute("width", "24"); svg.setAttribute("height", "24");   svg.setAttribute("fill", "none"); svg.setAttribute("stroke", "currentColor");   svg.setAttribute("stroke-width", "2"); svg.setAttribute("stroke-linecap", "round");   svg.setAttribute("stroke-linejoin", "round"); svg.setAttribute("aria-hidden", "true");   svg.setAttribute("class", el.getAttribute("class") || "");   svg.setAttribute("style", el.getAttribute("style") || "");   svg.innerHTML = path;   el.replaceWith(svg); });
  const cap = s => s[0].toUpperCase() + s.slice(1);
  function toast(msg){
    const el = document.createElement("div");
    el.className = "toast glass"; el.textContent = msg;
    $("#toasts").append(el);
    setTimeout(() => el.remove(), 2600);
  }
  async function copy(text){
    try { await navigator.clipboard.writeText(text); toast(`Copied ${text.length > 30 ? "message" : text}`); }
    catch { toast("Copy failed. Select the text and copy it manually."); }
  }

  // ---------- Render ----------
  const linkHTML = c => NAV.map(id => `<a class="nav-link" href="#${id}" data-id="${id}">${cap(id === "profile" ? "Profile" : id)}</a>`).join("");
  $("#links").innerHTML = linkHTML();
  $("#mobileMenu").innerHTML = linkHTML();
  $("#edu").innerHTML = EDU.map(([i,a,b]) => `<li class="flex gap-3 items-center"><span class="icon-btn" style="cursor:default"><i data-lucide="${i}"></i></span><span><b>${a}</b><br><span class="mut text-sm">${b}</span></span></li>`).join("");
  $("#serviceGrid").innerHTML = SERVICES.map(([i,t,d]) => `<article class="glass p-6 tilt"><i data-lucide="${i}" class="mb-4" style="color:var(--b);width:32px;height:32px"></i><h3 class="text-xl font-bold mb-2">${t}</h3><p class="mut">${d}</p></article>`).join("");
  $("#certGrid").innerHTML = CERTS.map(([i,t,s,st]) => `<article class="glass p-6 tilt"><i data-lucide="${i}" class="mb-4" style="color:var(--c);width:32px;height:32px"></i><h3 class="text-lg font-bold">${t}</h3><p class="mut mb-3">${s}</p><span class="chip">${st}</span></article>`).join("");
  $("#socialGrid").innerHTML = SOCIAL.map(([i,n,h,u]) => `<a href="${u}" target="_blank" rel="noopener" class="glass p-5 flex items-center gap-4 tilt"><span class="icon-btn"><i data-lucide="${i}"></i></span><span><b>${n}</b><br><span class="mut text-sm">${h}</span></span></a>`).join("");
  $("#profileChips").innerHTML = SKILLS.map(s => `<span class="chip">${s.n}</span>`).join("");

  // Skills with category tabs
  const cats = ["All", ...new Set(SKILLS.map(s => s.cat))];
  let cat = "All";
  function drawSkills(){
    $("#skillTabs").innerHTML = cats.map(c => `<button role="tab" aria-selected="${c === cat}" data-cat="${c}" class="btn ${c === cat ? "primary" : ""}">${c}</button>`).join("");
    $("#skillGrid").innerHTML = SKILLS.filter(s => cat === "All" || s.cat === cat).map(s => `
      <article class="glass p-5 tilt">
        <div class="flex items-center gap-3 mb-4"><i data-lucide="${s.i}" style="color:var(--a)"></i><h3 class="font-bold text-base">${s.n}</h3></div>
        <div class="seg" role="img" aria-label="${s.n}: ${LEVELS[s.l]}">${[1,2,3,4].map(n => `<b data-on="${n <= s.l}"></b>`).join("")}</div>
        <p class="mut text-sm mt-2">${LEVELS[s.l]}</p>
      </article>`).join("");
    icons();
    requestAnimationFrame(() => $$("#skillGrid .seg b").forEach((b,i) => setTimeout(() => b.classList.toggle("on", b.dataset.on === "true"), i * 40)));
  }
  $("#skillTabs").addEventListener("click", e => { const b = e.target.closest("[data-cat]"); if (b){ cat = b.dataset.cat; drawSkills(); } });
  drawSkills();

  // Project flip cards
  $("#projectGrid").innerHTML = PROJECTS.map((p,i) => `
    <article class="glass p-6 tilt" tabindex="0" role="button" aria-expanded="false" data-card>
      <div class="flex items-center justify-between mb-4"><i data-lucide="${p.i}" style="color:var(--b);width:30px;height:30px"></i><span class="chip">${p.t}</span></div>
      <h3 class="text-xl font-bold mb-2">${p.n}</h3>
      <div class="hidden" data-more><p class="mut mb-4">${p.d}</p><a class="btn" href="${p.url}" target="_blank" rel="noopener"><i data-lucide="github"></i>View on GitHub</a></div>
      <p class="mut text-sm" data-hint>Select to read more</p>
    </article>`).join("");
  $("#projectGrid").addEventListener("click", e => {
    if (e.target.closest("a")) return;
    const c = e.target.closest("[data-card]"); if (!c) return;
    const open = c.getAttribute("aria-expanded") !== "true";
    c.setAttribute("aria-expanded", open);
    $("[data-more]", c).classList.toggle("hidden", !open);
    $("[data-hint]", c).classList.toggle("hidden", open);
  });
  $("#projectGrid").addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-card]")){ e.preventDefault(); e.target.click(); } });

  $("#year").textContent = new Date().getFullYear();
  icons();

  // ---------- Theme ----------
  const root = document.documentElement;
  const setTheme = t => { root.dataset.theme = t; $('meta[name=theme-color]').content = t === "dark" ? "#0b0a14" : "#f6f3ff"; };
  setTheme(store.get("theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
  $("#themeBtn").onclick = () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(t); store.set("theme", t); toast(`${cap(t)} theme on`);
  };

  // ---------- Mobile menu ----------
  const mm = $("#mobileMenu"), mb = $("#menuBtn");
  mb.onclick = () => { const o = mm.classList.toggle("hidden") === false; mb.setAttribute("aria-expanded", o); };
  mm.addEventListener("click", e => { if (e.target.closest("a")){ mm.classList.add("hidden"); mb.setAttribute("aria-expanded", false); } });

  // ---------- Background customization ----------
  const bg = $("#bg"), panel = $("#bgPanel");
  const PRESETS = {
    aurora:"linear-gradient(135deg,#1a0b2e,#663399 50%,#0e7490)",
    sunset:"linear-gradient(135deg,#2b0a2e,#c026d3 55%,#f97316)",
    ocean:"linear-gradient(135deg,#031a2e,#0369a1 55%,#22d3ee)"
  };
  function applyBg(v){
    bg.classList.remove("blobs");
    bg.style.backgroundImage = v.startsWith("data:") ? `url(${v})` : v;
  }
  function resetBg(){ bg.classList.add("blobs"); bg.style.backgroundImage = ""; store.del("bg"); }
  $("#presets").innerHTML = Object.keys(PRESETS).map(k => `<button class="icon-btn" style="width:54px;border-radius:14px;background:${PRESETS[k]}" data-p="${k}" aria-label="${cap(k)} background"></button>`).join("");
  $("#presets").onclick = e => { const b = e.target.closest("[data-p]"); if (b){ applyBg(PRESETS[b.dataset.p]); store.set("bg", PRESETS[b.dataset.p]); toast("Background updated"); } };
  $("#bgBtn").onclick = () => panel.classList.toggle("hidden");
  $("#bgReset").onclick = () => { resetBg(); toast("Background reset"); };
  $("#bgFile").onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > 3e6) return toast("Image is over 3 MB. Choose a smaller one.");
    const r = new FileReader();
    r.onload = () => { applyBg(r.result); toast(store.set("bg", r.result) ? "Background saved" : "Background applied for this visit only"); };
    r.readAsDataURL(f);
  };
  const savedBg = store.get("bg"); if (savedBg) applyBg(savedBg);

  // ---------- Copy buttons ----------
  document.addEventListener("click", e => { const b = e.target.closest("[data-copy]"); if (b) copy(b.dataset.copy); });

  // ---------- CV (built from the data above) ----------
  function downloadCV(){
    const lines = [
      "BHEESHAM SHASTRI (Bheesham Kumar)", "Student, Programmer & Web Developer", "@bheesham057", "",
      "TAGLINE", "Building ideas into reality through code.", "",
      "EDUCATION & CERTIFICATIONS", ...EDU.map(([,a,b]) => `- ${a} (${b})`), "",
      "SKILLS", ...SKILLS.map(s => `- ${s.n} (${LEVELS[s.l]})`), "",
      "PROJECTS", ...PROJECTS.slice(0,4).map(p => `- ${p.n}: ${p.d}`), "",
      "LINKS", ...SOCIAL.map(([,n,,u]) => `- ${n}: ${u}`)
    ];
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "Bheesham-Kumar-CV.txt" });
    document.body.append(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    toast("CV downloaded");
  }
  $("#cvBtn").onclick = $("#cvBtn2").onclick = downloadCV;

  // ---------- Contact ----------
  $("#contactForm").addEventListener("submit", e => {
    e.preventDefault();
    const n = $("#cName").value.trim(), m = $("#cMsg").value.trim();
    if (!n || !m) return toast("Please enter your name and a message.");
    const body = `From: ${n}\n\n${m}`;
    if (CONFIG.email) location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Portfolio message from " + n)}&body=${encodeURIComponent(body)}`;
    else copy(body);
    e.target.reset();
  });

  // ---------- Scroll: reveal + active nav ----------
  const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && (x.target.classList.add("in"), io.unobserve(x.target))), { threshold: .12 });
  $$(".reveal").forEach(el => io.observe(el));
  const spy = new IntersectionObserver(es => es.forEach(x => {
    if (x.isIntersecting) $$(".nav-link").forEach(a => a.classList.toggle("active", a.dataset.id === x.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section").forEach(s => spy.observe(s));

  // ---------- Custom cursor (mouse only) ----------
  if (matchMedia("(pointer:fine)").matches && !matchMedia("(prefers-reduced-motion:reduce)").matches){
    const c = $("#cursor"); document.body.classList.add("cursor-on");
    addEventListener("pointermove", e => { c.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; });
    document.addEventListener("pointerover", e => c.classList.toggle("big", !!e.target.closest("a,button,label,[data-card],input,textarea")));
  }

  // ---------- Loader ----------
  addEventListener("load", () => setTimeout(() => { $("#loader").classList.add("done"); icons(); toast("Welcome to my portfolio"); }, 600));
  addEventListener("keydown", e => { if (e.key === "Escape"){ panel.classList.add("hidden"); mm.classList.add("hidden"); } });
})();
