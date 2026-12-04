const list = document.getElementById("projects");
const buttons = document.querySelectorAll(".filters button");
buttons.forEach(button => button.addEventListener("click", () => {
  const filter = button.dataset.f;
  buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
  list.querySelectorAll("li").forEach(li => {
    li.hidden = filter !== "all" && li.dataset.cat !== filter;
  });
}));

const menu = document.querySelector(".menu");
const nav = document.getElementById("nav");
const setMenu = (open) => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", String(open)); };
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("in"); observer.unobserve(entry.target); }
  }));
  document.querySelectorAll("section:not(.hero) h2, .stats, .card, .tools, .cta").forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

// Highlight the nav link of the section in view.
if ("IntersectionObserver" in window) {
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const spy = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((a) => {
      if (a.hash === "#" + entry.target.id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main > section").forEach((s) => spy.observe(s));
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
});
