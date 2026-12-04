// [repo, category, stack, headline number, description]
const projects = [
  ["sqa-shopflow", "process", "Playwright · TypeScript · SQL · axe-core", "26 tests", "Test strategy, risk register, Agile working model and release sign-off, with SQL, API, security, accessibility and UI checks."],
  ["ecom_with_playwright", "web", "Playwright · TypeScript", "79 tests", "E-commerce framework for automationexercise.com: 56 UI and 23 API tests, Page Object Model, custom fixtures."],
  ["Playwright", "web", "Playwright · TypeScript", "47 cases", "UI and API framework with POM, fixtures, module-wise reports and traceability checks."],
  ["Cypress", "web", "Cypress · TypeScript", "47 cases", "The same test cases as the Playwright suite, built to compare tools: cached sessions, custom commands, smoke tags."],
  ["Selenium_with_Python", "web", "Selenium 4 · Python · Pytest", "152 cases", "Nine modules with Page Object Model, parallel runs and module-wise reports."],
  ["Selenium_with_DotNet", "web", "Selenium · C# · .NET", "58 cases", "Ten modules with a docs-to-code traceability test."],
  ["Selenium", "web", "Selenium 4 · Java 17 · TestNG", "10 cases", "Page Object Model web tests against saucedemo.com."],
  ["restful_booker", "api", "Playwright · TypeScript", "54 cases", "All 8 Restful-Booker endpoints, plus a log of 3 mismatches between documentation and API."],
  ["RestAssured", "api", "REST Assured 5 · Java 17 · TestNG", "18 cases", "CRUD, schema validation and negative cases."],
  ["Postman", "api", "Postman · Newman", "10 cases", "Collection and environment with assertions, run from the command line."],
  ["JMeter", "perf", "Apache JMeter 5.6", "8 cases", "Load and stress test plan with assertions and an HTML dashboard."],
  ["k6", "perf", "k6 · JavaScript", "13 scenarios", "Smoke, load, stress, spike and soak profiles with pass/fail thresholds."],
  ["Appium", "ops", "Appium · Java · TestNG", "5 cases", "Android and iOS framework; real runs on a Google Pixel 5 (Android 14)."],
  ["Jenkins", "ops", "Jenkins · Docker", "Pipeline", "Declarative pipeline running Playwright and Cypress suites in Docker agents."],
  ["Docker", "ops", "Docker · Compose", "Containers", "Playwright, Cypress and Newman suites in disposable containers."],
];

// Devicon has no Appium file on this path, so that one comes from Simple Icons.
const icon = (name) => name === "appium"
  ? "https://cdn.simpleicons.org/appium"
  : `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`;

const icons = {
  "sqa-shopflow": "sqlite", ecom_with_playwright: "playwright", Playwright: "playwright", Cypress: "cypressio",
  Selenium_with_Python: "python", Selenium_with_DotNet: "csharp", Selenium: "selenium", restful_booker: "typescript",
  RestAssured: "java", Postman: "postman", JMeter: "apache", k6: "k6", Appium: "appium", Jenkins: "jenkins", Docker: "docker",
};

const list = document.getElementById("projects");
list.innerHTML = projects.map(([repo, cat, stack, count, text]) => `
  <li data-cat="${cat}">
    <a href="https://github.com/allahditasqa/${repo}">
      <div class="cover"><img src="${icon(icons[repo])}" alt="" width="46" height="46" loading="lazy"><span>${count}</span></div>
      <div class="body">
        <h3>${repo}</h3>
        <p>${text}</p>
        <span class="stack">${stack}</span>
      </div>
    </a>
  </li>`).join("");

const tools = [
  ["playwright", "Playwright"], ["cypressio", "Cypress"], ["selenium", "Selenium"], ["appium", "Appium"],
  ["postman", "Postman"], ["k6", "k6"], ["typescript", "TypeScript"], ["javascript", "JavaScript"],
  ["java", "Java"], ["python", "Python"], ["csharp", "C#"], ["githubactions", "GitHub Actions"],
  ["jenkins", "Jenkins"], ["docker", "Docker"], ["git", "Git"], ["jira", "Jira"],
];
document.getElementById("tools").innerHTML = tools.map(([file, label]) =>
  `<li><img src="${icon(file)}" alt="" width="40" height="40" loading="lazy">${label}</li>`).join("");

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
