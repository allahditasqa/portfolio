// Builds one static case-study page per project (projects/<slug>.html)
// and rewrites sitemap.xml. Run: node scripts/build-projects.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { projects, categories } from "./projects-data.mjs";

const SITE = "https://allahdittasqa.vercel.app";
const GH = "https://github.com/allahditasqa";
const today = new Date().toISOString().slice(0, 10);
const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const attr = (s) => strip(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function related(p) {
  const same = projects.filter((q) => q.slug !== p.slug && q.cat === p.cat);
  const others = projects.filter((q) => q.slug !== p.slug && q.cat !== p.cat);
  return [...same, ...others].slice(0, 3);
}

function page(p) {
  const url = `${SITE}/projects/${p.slug}`;
  const repo = `${GH}/${p.repo}`;
  const title = `${p.seoTitle} | Allah Ditta`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description: p.description,
        inLanguage: "en", isPartOf: { "@id": `${SITE}/#website` }, author: { "@id": `${SITE}/#person` },
        dateModified: `${today}T00:00:00+05:00`, breadcrumb: { "@id": `${url}#breadcrumb` }, mainEntity: { "@id": `${url}#code` },
      },
      {
        "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Portfolio", item: `${SITE}/#portfolio` },
          { "@type": "ListItem", position: 3, name: p.title, item: url },
        ],
      },
      {
        "@type": "SoftwareSourceCode", "@id": `${url}#code`, name: p.title, description: strip(p.lead),
        codeRepository: repo, programmingLanguage: p.stack, url,
        author: { "@type": "Person", "@id": `${SITE}/#person`, name: "Allah Ditta", url: `${SITE}/` },
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(title)}</title>
<meta name="description" content="${attr(p.description)}">
<meta name="author" content="Allah Ditta">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:locale" content="en_US">
<meta property="og:site_name" content="Allah Ditta">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(p.description)}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Allah Ditta, QA Automation Engineer and SDET">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(title)}">
<meta name="twitter:description" content="${attr(p.description)}">
<meta name="twitter:image" content="${SITE}/og-image.png">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@500;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css?v=20261216f">
</head>
<body class="case-page">
<a class="skip" href="#content">Skip to content</a>
<header class="topbar">
  <div class="wrap">
    <a class="brand" href="/">Allah Ditta<span>.</span></a>
    <button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" aria-label="Main">
      <a href="/#about">About</a>
      <a href="/#experience">Experience</a>
      <a href="/#skills">Skills</a>
      <a href="/#portfolio" aria-current="true">Portfolio</a>
      <a href="/#services">Services</a>
      <a href="/#contact">Contact</a>
      <a class="btn primary small" href="mailto:allahdittasqa@gmail.com">Hire me</a>
    </nav>
  </div>
</header>

<main id="content">
  <section class="case-hero">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/#portfolio">Portfolio</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(p.title)}</span></nav>
      <p class="eyebrow">${categories[p.cat]} · Case study</p>
      <div class="case-title">
        <img src="${p.icon}" alt="" width="64" height="64">
        <h1>${esc(p.title)}</h1>
      </div>
      <p class="lead">${p.lead}</p>
      <ul class="stack-list" aria-label="Tech stack">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      <div class="actions">
        <a class="btn primary" href="${repo}">View code on GitHub →</a>
        <a class="btn" href="/#contact">Hire me for a similar project</a>
      </div>
      <dl class="stats case-stats">
${p.facts.map(([k, v]) => `        <div><dd>${esc(v)}</dd><dt>${esc(k)}</dt></div>`).join("\n")}
      </dl>
    </div>
  </section>

  <section>
    <div class="wrap case-body">
      <article>
        <h2>The challenge</h2>
        <p>${p.challenge}</p>

        <h2>What it covers</h2>
        <ul class="checks">
${p.covers.map((c) => `          <li>${c}</li>`).join("\n")}
        </ul>

        <h2>How it is built</h2>
        <ul class="checks">
${p.approach.map((c) => `          <li>${c}</li>`).join("\n")}
        </ul>

        <h2>Results</h2>
        <p>${p.results}</p>

        <h2>Run it yourself</h2>
        <pre class="code"><code>git clone ${repo}.git
${esc(p.run)}</code></pre>
        <p>Full set-up steps, test case documents and reports are in the <a href="${repo}">${esc(p.repo)} repository on GitHub</a>.</p>
      </article>
      <aside class="card">
        <h2>Project facts</h2>
        <dl class="profile">
          <div><dt>Type</dt><dd>${categories[p.cat]}</dd></div>
          <div><dt>Stack</dt><dd>${p.stack.map(esc).join(", ")}</dd></div>
          <div><dt>Size</dt><dd>${esc(p.badge)}</dd></div>
          <div><dt>Source</dt><dd><a href="${repo}">github.com/allahditasqa/${esc(p.repo)}</a></dd></div>
          <div><dt>Author</dt><dd><a href="/">Allah Ditta</a>, QA Automation Engineer / SDET</dd></div>
        </dl>
      </aside>
    </div>
  </section>

  <section class="tint">
    <div class="wrap">
      <h2>More QA automation projects</h2>
      <ul class="projects related">
${related(p).map((q) => `        <li><a href="/projects/${q.slug}">
          <div class="cover"><img src="${q.icon}" alt="" width="46" height="46" loading="lazy"><span>${esc(q.badge)}</span></div>
          <div class="body"><h3>${esc(q.title)}</h3><p>${esc(strip(q.description))}</p><span class="more">Read case study →</span></div>
        </a></li>`).join("\n")}
      </ul>
      <p><a class="btn" href="/#portfolio">← All projects</a></p>
    </div>
  </section>

  <section id="contact">
    <div class="wrap">
      <div class="cta">
        <h2>Need tests like these for your product?</h2>
        <p>Open to QA Automation, SDET and Quality Lead roles, and freelance test automation work.</p>
        <div class="actions">
          <a class="btn primary" href="mailto:allahdittasqa@gmail.com">allahdittasqa@gmail.com</a>
          <a class="btn" href="https://wa.me/923130611053">WhatsApp</a>
          <a class="btn" href="https://www.linkedin.com/in/allahdittasqa">LinkedIn</a>
        </div>
      </div>
    </div>
  </section>
</main>

<footer><div class="wrap">
  <nav aria-label="Footer"><a href="/">Home</a> · <a href="/#portfolio">Portfolio</a> · <a href="/#services">Services</a> · <a href="https://github.com/allahditasqa" rel="me">GitHub</a> · <a href="https://www.linkedin.com/in/allahdittasqa" rel="me">LinkedIn</a></nav>
  <p>© 2026 Allah Ditta · SQA Engineer &amp; SDET · Islamabad, Pakistan</p>
</div></footer>
<a class="fab" href="https://wa.me/923130611053" aria-label="Chat on WhatsApp"><img src="https://cdn.simpleicons.org/whatsapp/white" alt="" width="22" height="22"><span>WhatsApp</span></a>
<script src="/projects.js?v=20261216f"></script>
</body>
</html>
`;
}

// Basic SEO checks so a bad edit fails loudly.
for (const p of projects) {
  const t = `${p.seoTitle} | Allah Ditta`;
  if (t.length > 72) throw new Error(`Title too long (${t.length}): ${t}`);
  if (p.description.length < 110 || p.description.length > 160) throw new Error(`Description length ${p.description.length}: ${p.slug}`);
}
if (new Set(projects.map((p) => p.slug)).size !== projects.length) throw new Error("Duplicate slug");

mkdirSync("projects", { recursive: true });
for (const p of projects) writeFileSync(`projects/${p.slug}.html`, page(p));

const urls = [`${SITE}/`, ...projects.map((p) => `${SITE}/projects/${p.slug}`)];
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);
console.log(`Built ${projects.length} project pages and sitemap.xml (${urls.length} URLs).`);
