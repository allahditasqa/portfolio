// After `vite build`, copy the hand-written static files (case-study pages, their stylesheet, CV, SEO files) into dist/.
import { cpSync, existsSync } from "node:fs";

const files = ["style.css", "projects", "Allah-Ditta-CV.pdf", "favicon.svg", "og-image.png", "robots.txt", "sitemap.xml"];
for (const f of files) {
  if (!existsSync(f)) throw new Error(`Missing static file: ${f}`);
  cpSync(f, `dist/${f}`, { recursive: true });
}
console.log(`Copied ${files.length} static entries into dist/`);
