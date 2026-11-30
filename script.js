(() => {
  const D = PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const chips = (arr) => arr.map((t) => `<li class="chip">${esc(t)}</li>`).join("");

  // --- Accueil
  document.title = `${D.nom} — Portfolio ${D.formation}`;
  $("logo").textContent = D.pseudo;
  $("nom").textContent = D.nom;
  $("formation").textContent = D.formation;
  $("option").textContent = D.option;
  $("accroche").textContent = D.accroche;
  $("meta").innerHTML = [D.etablissement, D.promo].filter(Boolean).map((m) => `<span>${esc(m)}</span>`).join("");
  $("heroActions").innerHTML =
    `<a class="btn btn--primary" href="#projets">Voir mes projets</a>` +
    (D.cv ? `<a class="btn" href="${esc(D.cv)}" target="_blank" rel="noopener">Télécharger mon CV</a>` : "") +
    `<a class="btn" href="#contact">Contact</a>`;

  $("competences").innerHTML = Object.entries(D.competences)
    .map(([cat, list]) => `<div class="skill-box reveal"><h4>${esc(cat)}</h4><ul class="chips">${chips(list)}</ul></div>`)
    .join("");

  // --- Projets + filtres
  const allTags = ["Tous", ...new Set(D.projets.flatMap((p) => p.tags))];
  const renderProjects = (filter = "Tous") => {
    const list = D.projets.filter((p) => filter === "Tous" || p.tags.includes(filter));
    $("projetsGrid").innerHTML = list.map((p) => `
      <article class="card reveal visible">
        <span class="card__ctx">${esc(p.contexte)}</span>
        <h3>${esc(p.titre)}</h3>
        <p>${esc(p.description)}</p>
        ${p.competences?.length ? `<ul class="card__comp">${p.competences.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}
        <ul class="chips">${chips(p.tags)}</ul>
        <div class="card__links">
          ${p.lien ? `<a href="${esc(p.lien)}" target="_blank" rel="noopener">Code →</a>` : ""}
          ${p.doc ? `<a href="${esc(p.doc)}" target="_blank" rel="noopener">Documentation →</a>` : ""}
        </div>
      </article>`).join("");
  };
  $("filters").innerHTML = allTags.map((t, i) => `<button class="${i === 0 ? "active" : ""}" data-tag="${esc(t)}">${esc(t)}</button>`).join("");
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $("filters").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    renderProjects(b.dataset.tag);
  });
  renderProjects();

  // --- Veille
  const V = D.veille;
  $("veilleSujet").textContent = V.sujet;
  $("veilleDesc").textContent = V.description;
  $("veilleOutils").innerHTML = chips(V.outils);
  $("veilleArticles").innerHTML = V.articles.map((a) => `
    <li class="reveal">
      <time>${esc(a.date)}</time>
      <h4>${a.lien ? `<a href="${esc(a.lien)}" target="_blank" rel="noopener">${esc(a.titre)} ↗</a>` : esc(a.titre)}</h4>
      <span class="src">${esc(a.source)}</span>
      <p>${esc(a.resume)}</p>
    </li>`).join("");

  // --- Contact
  $("contactMail").href = `mailto:${D.email}`;
  $("contactMail").textContent = D.email;
  $("socials").innerHTML = Object.entries(D.liens)
    .filter(([, url]) => url)
    .map(([name, url]) => `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a>`)
    .join("");
  $("footer").textContent = `© ${new Date().getFullYear()} ${D.nom} · ${D.formation} ${D.option} · Hébergé sur GitHub Pages`;

  // --- Thème
  const root = document.documentElement;
  try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch {}
  $("themeToggle").addEventListener("click", () => {
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : !matchMedia("(prefers-color-scheme: light)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  });

  // --- Animations d'apparition
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => io.observe(el));

  // --- Lien actif dans le menu
  const links = [...document.querySelectorAll(".nav__links a")];
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${e.target.id}`));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["accueil", "projets", "veille", "contact"].forEach((id) => spy.observe($(id)));
})();
