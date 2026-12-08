// Nobre Studio — dados e interações
// Este ficheiro tem só JavaScript (sem a tag <script>).
{
  // Especialidades (filtros e categorias de serviços)
  const cats = [
    ["tat", "Tatuagem"],
    ["cos", "Tatuagem cosmética"],
    ["bea", "Beauty"],
    ["pie", "Piercing"],
    ["out", "Tooth gems & branqueamento"],
    ["edu", "Workshops & masterclasses"]
  ];

  // Artistas: c = especialidades, ig = [perfil, descrição]
  const team = [
    {
      id: "carol", n: "Carol", r: "Tatuadora · tatuagem cosmética · formações", c: ["tat", "cos", "edu"],
      s: "Fine line, black work, cobertura, restauração de tatuagens “estouradas”, sardas semipermanentes, micropigmentação de sobrancelhas e capilar.",
      ig: [["carolnobrega.tattoo", "Tatuagem"], ["carolnobrega.freckles", "Sardas e micropigmentação"], ["carolnobrega.academy", "Formações e workshops"]]
    },
    {
      id: "ana", n: "Ana", r: "Beauty", c: ["bea"],
      s: "Design de sobrancelhas, extensão de pestanas, lash lifting, limpeza de pele.",
      ig: [["anabeauty.byana", "Instagram"]]
    },
    {
      id: "mari", n: "Mari", r: "Tatuadora", c: ["tat"],
      s: "Fine line, pontilhismo, autoral e personalizada.",
      ig: [["tattsbymariana", "Instagram"]]
    },
    {
      id: "mariana", n: "Mariana", r: "Tatuadora", c: ["tat"],
      s: "Fine line, autoral e personalizada, realismo, black work, pontilhismo.",
      ig: [["cainstills", "Instagram"]]
    },
    {
      id: "tatiana", n: "Tatiana", r: "Tatuadora", c: ["tat"],
      s: "Fine line, autoral e personalizada com tiragens de tarot.",
      ig: [["tatink.lines", "Instagram"]]
    },
    {
      id: "catalina", n: "Catalina", r: "Tatuadora", c: ["tat"],
      s: "Fine line e autoral.",
      ig: [["tenka.tattoo", "Instagram"]]
    },
    {
      id: "marta", n: "Marta", r: "Tatuadora", c: ["tat"],
      s: "Black work, dark blackwork, cybersigilism.",
      ig: [["martac.tattoo", "Instagram"]]
    },
    {
      id: "patricia", n: "Patrícia", r: "Tatuadora", c: ["tat"],
      s: "Fine line, black work, autoral e personalizada.",
      ig: [["uma.vieiraa", "Instagram"]]
    },
    {
      id: "guilherme", n: "Guilherme", r: "Piercer · tatuagem cosmética", c: ["pie", "cos", "out"],
      s: "Piercing (titânio e ouro), tatuagem cosmética de sardas.",
      ig: [["guibo.piercer", "Instagram"]]
    },
    {
      id: "rita", n: "Rita", r: "Tatuadora", c: ["tat"],
      s: "Fine line.",
      ig: [["tattoolifeline", "Instagram"]]
    },
    {
      id: "adrii", n: "Adriana", r: "Tatuagem", c: ["tat"],
      s: "Fine line.",
      ig: [["adrii.tattoo_", "Instagram"]]
    }
  ];

  // Serviços por categoria: [nome, ids dos artistas]. "studio" = contactar o estúdio
  const svcs = {
    tat: [
      ["Fine line", ["carol", "mari", "mariana", "tatiana", "catalina", "patricia", "rita", "adrii"]],
      ["Black work", ["carol", "mariana", "marta", "patricia"]],
      ["Dark black work", ["marta"]],
      ["Cybersigilism", ["marta"]],
      ["Dotwork (pontilhismo)", ["mari", "mariana"]],
      ["Realismo", ["mariana"]],
      ["Custom (autoral e personalizada)", ["mari", "mariana", "tatiana", "catalina", "patricia"]],
      ["Tatuagem com tiragem de tarot", ["tatiana"]],
      ["Mini & tiny", ["studio"]],
      ["Cover up (cobertura)", ["carol"]],
      ["Restauração de tatuagens", ["carol"]]
    ],
    cos: [
      ["Sardas (freckles)", ["carol", "guilherme"]],
      ["Sobrancelhas (micropigmentação)", ["carol"]],
      ["Linha capilar (micropigmentação)", ["carol"]]
    ],
    bea: [
      ["Design de sobrancelhas", ["ana"]],
      ["Laminação de sobrancelhas", ["ana"]],
      ["Lash lift", ["ana"]],
      ["Extensão de pestanas", ["ana"]],
      ["Limpeza de pele", ["ana"]]
    ],
    pie: [
      ["Piercing em titânio & ouro", ["guilherme"]]
    ],
    out: [
      ["Tooth gems — Swarovski & ouro", ["guilherme"]],
      ["Branqueamento dentário cosmético", ["guilherme"]]
    ],
    edu: [
      ["Fine line, black work & dot work tattoo", ["carol"]],
      ["Sardas realistas, tatuagem cosmética", ["carol"]],
      ["Business para tatuagens", ["carol"]]
    ]
  };

  const tones = ["#cfcdc9", "#d9c8ae", "#b9b6b1", "#2a2927", "#e4dccf", "#8f8b85"];
  const byId = Object.fromEntries(team.map(t => [t.id, t]));
  const $ = s => document.querySelector(s);
  let cur = "all";

  const renderChips = () => {
    $("#chips").innerHTML = [["all", "Todos"], ...cats].map(([k, l]) =>
      `<button class="chip" data-k="${k}" aria-pressed="${k === cur}">${l}</button>`).join("");
  };

  const renderCards = () => {
    $("#artistas").innerHTML = team
      .map((t, i) => ({ t, i }))
      .filter(({ t }) => cur === "all" || t.c.includes(cur))
      .map(({ t, i }) => `
        <article class="card">
          <div class="ph" style="background:${tones[i % tones.length]}"><span style="${i % 6 === 3 ? "color:#ddd" : ""}">Foto</span></div>
          <div class="body">
            <h3>${t.n}</h3>
            <span class="ig">${t.ig.map(([h]) => "@" + h).join(" · ")}</span>
            <p class="spec">${t.s}</p>
            <button class="btn" data-a="${t.id}">Contactar</button>
          </div>
        </article>`).join("");
  };

  const who = ids => ids.map(id => id === "studio"
    ? `<a class="pill" href="https://wa.me/message/5ZYIUQVEGIXOK1" target="_blank" rel="noopener">Contactar o estúdio</a>`
    : `<button class="pill" data-a="${id}">${byId[id].n}</button>`).join("");

  const renderAcc = () => {
    $("#acc").innerHTML = cats.map(([k, l], i) => `
      <details${i === 0 ? " open" : ""}>
        <summary>${l}<span class="n">${svcs[k].length} ${svcs[k].length === 1 ? "serviço" : "serviços"}</span></summary>
        <ul>${svcs[k].map(([s, ids]) => `<li><b>${s}</b><span class="who">${who(ids)}</span></li>`).join("")}</ul>
      </details>`).join("");
  };

  renderChips();
  renderCards();
  renderAcc();

  $("#chips").addEventListener("click", e => {
    const b = e.target.closest(".chip");
    if (!b) return;
    cur = b.dataset.k;
    renderChips();
    renderCards();
  });

  const dlg = $("#dlg");
  const openArtist = id => {
    const t = byId[id], i = team.indexOf(t);
    $("#mph").style.background = tones[i % tones.length];
    $("#mname").textContent = t.n;
    $("#mrole").textContent = t.r;
    $("#mlinks").innerHTML = t.ig.map(([h, d]) =>
      `<a class="row" href="https://instagram.com/${h}" target="_blank" rel="noopener"><span>${d}</span><strong>@${h}</strong></a>`).join("");
    try { dlg.showModal(); } catch (_) { dlg.setAttribute("open", ""); }
  };

  document.addEventListener("click", e => {
    const a = e.target.closest("[data-a]");
    if (a) { e.preventDefault(); openArtist(a.dataset.a); }
  });
  $("#close").addEventListener("click", () => dlg.close());
  $("#mnorm").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

    // Tema claro / escuro: começa pelo do sistema; a escolha da pessoa fica guardada
  const root = document.documentElement, themeBtn = $("#theme");
  const isDark = () => root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  const syncLabel = () => themeBtn.setAttribute("aria-label", isDark() ? "Mudar para tema claro" : "Mudar para tema escuro");
  syncLabel();
  themeBtn.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("nobre-tema", next); } catch (_) {}
    syncLabel();
  });
}
