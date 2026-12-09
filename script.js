/* Upendra DevSpace — navigation and small interface enhancements */
document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const menuButton = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const header = document.querySelector(".site-header");
  const backToTop = document.querySelector(".back-to-top");

  const closeMenu = () => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
  };

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      menuButton.setAttribute("aria-label", open ? "Open navigation menu" : "Close navigation menu");
      nav.classList.toggle("open", !open);
      document.body.classList.toggle("menu-open", !open);
    });
    navItems.forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 680) closeMenu();
    });
  }

  const updateScrollUI = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 24);
    if (backToTop) backToTop.classList.toggle("visible", y > 550);
  };
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  const revealItems = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(item => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach(item => revealObserver.observe(item));
  }

  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navItems.forEach(link => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  const copyButton = document.querySelector(".copy-email");
  const copyFeedback = document.querySelector(".copy-feedback");
  if (copyButton && copyFeedback) {
    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.copy;
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = "Email copied.";
        copyButton.textContent = "Copied";
      } catch {
        copyFeedback.textContent = `Email: ${email}`;
      }
      window.setTimeout(() => {
        copyFeedback.textContent = "";
        copyButton.textContent = "Copy";
      }, 2200);
    });
  }
});
