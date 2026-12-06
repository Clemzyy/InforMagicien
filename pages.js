(() => {
  // Menu mobile et gestion des cookies pour les pages Logiciels et CapTure (pages.js, à la racine du site).
  document.documentElement.classList.add("js");
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  if (navToggle && siteNav) {
    const closeMenu = (returnFocus) => {
      const wasOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      if (returnFocus && wasOpen) navToggle.focus();
    };
    navToggle.addEventListener("click", () => {
      const willOpen = navToggle.getAttribute("aria-expanded") !== "true";
      navToggle.setAttribute("aria-expanded", String(willOpen));
      siteNav.classList.toggle("is-open", willOpen);
      document.body.classList.toggle("nav-open", willOpen);
    });
    siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => closeMenu(false)));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu(true);
    });
  }
  document.querySelectorAll("[data-cookie-manage]").forEach((button) => button.addEventListener("click", () => {
    window.localStorage.removeItem("pc32_google_map_consent");
    window.localStorage.removeItem("pc32_analytics_consent");
    window.location.href = "/#contact";
  }));
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
