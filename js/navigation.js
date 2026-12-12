// Мобильное меню, переходы по разделам и подсветка навигации.
export function initNavigation() {
  const menu = document.getElementById("site-navigation");
  const toggle = document.querySelector(".menu-toggle");
  const links = Array.from(menu.querySelectorAll('a[href^="#"]'));

  function setMenuOpen(open) {
    menu.classList.toggle("mobile-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  }

  toggle.addEventListener("click", () => {
    setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ block: "start", behavior: reducedMotion ? "instant" : "smooth" });
      history.replaceState(null, "", `#${id}`);
      setMenuOpen(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  if (!("IntersectionObserver" in window)) return;

  const sections = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      links.forEach((link) => {
        const active = link.hash === `#${entry.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-10% 0px -65% 0px" });

  document.querySelectorAll("section[id]").forEach((section) => sections.observe(section));

  // Закреплённая кнопка появляется между первым экраном и контактами.
  const floatingButton = document.querySelector(".floating-book");
  const visible = { hero: true, contacts: false };
  const floating = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const key = entry.target.classList.contains("hero") ? "hero" : "contacts";
      visible[key] = entry.isIntersecting;
    });
    floatingButton.hidden = visible.hero || visible.contacts;
  });

  floating.observe(document.getElementById("home"));
  floating.observe(document.getElementById("contacts"));
}
