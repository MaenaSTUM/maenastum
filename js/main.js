/* STUM — PORTFOLIO : JAVASCRIPT PRINCIPAL */
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.forEach(link => link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }));
  }

  const sections = document.querySelectorAll("#accueil, #galerie, #contact");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle(
          "active", link.getAttribute("href") === `#${entry.target.id}`
        ));
      });
    }, { threshold: 0.35 });
    sections.forEach(section => observer.observe(section));
  }

  const cards = document.querySelectorAll(".project-card");
  const panels = document.querySelectorAll(".project-panel");
  const counter = document.querySelector(".details-counter");
  const details = document.querySelector(".project-details");

  function showProject(name, shouldScroll = false) {
    cards.forEach(card => {
      const active = card.dataset.project === name;
      card.classList.toggle("active", active);
      card.setAttribute("aria-pressed", String(active));
    });

    panels.forEach(panel => {
      const active = panel.dataset.panel === name;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
      if (!active) panel.querySelectorAll("video").forEach(video => video.pause());
    });

    if (counter) {
      const index = Array.from(cards).findIndex(card => card.dataset.project === name);
      if (index !== -1) counter.textContent =
        `${String(index + 1).padStart(2, "0")} — ${String(cards.length).padStart(2, "0")}`;
    }

    if (shouldScroll && details) {
      window.setTimeout(() => {
        const header = document.querySelector(".site-header");
        const offset = header ? header.offsetHeight : 0;
        const top = details.getBoundingClientRect().top + window.scrollY - offset - 25;
        window.scrollTo({ top, behavior: "smooth" });
      }, 100);
    }
  }

  cards.forEach(card => card.addEventListener("click", () => showProject(card.dataset.project, true)));
  if (cards.length) showProject(cards[0].dataset.project);

  /* E-mail : à compléter plus tard.
     Sépare l'adresse en identifiant et domaine pour éviter de l'écrire en clair dans le HTML.
     Cette méthode gêne certains robots simples, sans garantir une protection totale. */
  const EMAIL_USER = "NOM_AJOUTER";
  const EMAIL_DOMAIN = "DOMAINE_AJOUTER";
  const emailLink = document.getElementById("email-link");
  const emailPlaceholder = document.getElementById("email-placeholder");

  if (emailLink && EMAIL_USER !== "NOM_AJOUTER" && EMAIL_DOMAIN !== "DOMAINE_AJOUTER") {
    const address = `${EMAIL_USER}@${EMAIL_DOMAIN}`;
    emailLink.href = `mailto:${address}`;
    emailLink.textContent = address;
    emailLink.hidden = false;
    if (emailPlaceholder) emailPlaceholder.hidden = true;
  }

  /* Barre flottante : elle apparaît après le début du scroll et reste visible partout. */
  const floatingProjectSelector = document.querySelector(".project-showcase > .project-grid");
  if (floatingProjectSelector) {
    document.body.appendChild(floatingProjectSelector);
    floatingProjectSelector.classList.add("floating-project-selector");
    const updateFloatingSelector = () => {
      floatingProjectSelector.classList.toggle("is-floating-visible", window.scrollY > 120);
    };
    window.addEventListener("scroll", updateFloatingSelector, { passive: true });
    updateFloatingSelector();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".project-panel").forEach(panel => {
    const main = panel.querySelector(".project-main-image");
    if (!main) return;
    panel.querySelectorAll(".project-detail-thumb").forEach(thumb => {
      thumb.addEventListener("click", () => {
        main.src = thumb.dataset.src;
        main.alt = thumb.dataset.alt || "";
        panel.querySelectorAll(".project-detail-thumb").forEach(item => item.classList.toggle("active", item === thumb));
      });
    });
  });
});
