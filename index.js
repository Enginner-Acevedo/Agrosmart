document.addEventListener("DOMContentLoaded", () => {
  const navBtn = document.getElementById("navBtn");
  const nav = document.getElementById("mainNav");
  const navLinks = nav.querySelectorAll("a");

  const toggleMenu = (open) => {
    const willOpen = typeof open === "boolean"
      ? open
      : !nav.classList.contains("show");

    nav.classList.toggle("show", willOpen);
    navBtn.setAttribute("aria-expanded", String(willOpen));
  };

  navBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false));
  });

  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !navBtn.contains(e.target)) {
      toggleMenu(false);
    }
  });

  // ACTIVE LINK por sección visible
  const sections = document.querySelectorAll(
    "#hero, #about, #servicios, #proyectos, #testimonios, #cta, #footer"
  );

  const setActive = (id) => {
    navLinks.forEach((a) => a.classList.remove("active"));
    const active = nav.querySelector(`a[href="#${id}"]`);
    if (active) active.classList.add("active");
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((x) => x.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible?.target?.id) setActive(visible.target.id);
    },
    { threshold: [0.35, 0.5, 0.65] }
  );

  sections.forEach((sec) => observer.observe(sec));

  // año automático
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
// Scroll suave controlado por JS
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");

    // Ignora enlaces vacíos
    if (targetId === "#" || targetId.length === 1) return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const offset = document.querySelector(".header")?.offsetHeight || 0;
    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  });
});
