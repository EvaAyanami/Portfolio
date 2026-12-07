(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  // Année courante dans le pied de page
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Thème clair / sombre persistant
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  root.setAttribute("data-theme", initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  // Menu mobile
  const closeMenu = () => {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  // Mise en évidence du lien de navigation actif au scroll
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("active", matches);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // Filtrage des projets
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterButtons.forEach((item) => item.classList.toggle("active", item === btn));

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const visible = filter === "all" || categories.includes(filter);
        card.hidden = !visible;
      });
    });
  });

  // Modale de détail des projets
  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalContext = document.getElementById("modal-context");
  const modalStack = document.getElementById("modal-stack");
  const modalSkills = document.getElementById("modal-skills");
  const modalSummary = document.getElementById("modal-summary");
  const modalGithub = document.getElementById("modal-github");
  const modalCloseTop = document.getElementById("modal-close");
  const modalCloseBottom = document.getElementById("modal-close-btn");
  let lastTrigger = null;

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger instanceof HTMLElement) {
      lastTrigger.focus();
    }
  };

  const openModal = (btn) => {
    if (!modal) return;
    lastTrigger = btn;
    if (modalTitle) modalTitle.textContent = btn.dataset.title || "Projet";
    if (modalContext) modalContext.textContent = btn.dataset.context || "";
    if (modalStack) modalStack.textContent = btn.dataset.stack || "";
    if (modalSkills) modalSkills.textContent = btn.dataset.skills || "";
    if (modalSummary) modalSummary.textContent = btn.dataset.summary || "";
    if (modalGithub) modalGithub.href = btn.dataset.github || "https://github.com/";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseTop) modalCloseTop.focus();
  };

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn));
  });

  [modalCloseTop, modalCloseBottom].forEach((btn) => {
    if (btn) btn.addEventListener("click", closeModal);
  });

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      closeMenu();
    }
  });

  // Liens PDF non encore configurés
  document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (link.getAttribute("href") !== "#") return;
      event.preventDefault();
      const targetPath = link.getAttribute("data-placeholder-link") || "assets/document.pdf";
      window.alert(
        `Document non encore lié.\nAjoutez votre fichier dans "${targetPath}" puis mettez à jour l'attribut href dans index.html.`
      );
    });
  });

  // Copie de l'adresse e-mail
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const emailLink = document.getElementById("email-link");
  const copyFeedback = document.getElementById("copy-feedback");

  if (copyEmailBtn && emailLink) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = emailLink.textContent ? emailLink.textContent.trim() : "";
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        if (copyFeedback) copyFeedback.textContent = "Adresse e-mail copiée dans le presse-papiers.";
      } catch {
        if (copyFeedback) copyFeedback.textContent = `Adresse : ${email}`;
      }
      window.setTimeout(() => {
        if (copyFeedback) copyFeedback.textContent = "";
      }, 3000);
    });
  }

  // Formulaire de contact statique compatible GitHub Pages (mailto:)
  const contactForm = document.getElementById("contact-form");
  if (contactForm && emailLink) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const subject = String(formData.get("subject") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const targetEmail = emailLink.textContent ? emailLink.textContent.trim() : "alexandre.rigaud@exemple.fr";

      const mailtoBody = `Bonjour Alexandre,\n\n${message}\n\nCordialement,\n${name}`;
      const mailtoUrl = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;
      window.location.href = mailtoUrl;
    });
  }
})();
