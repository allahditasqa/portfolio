const dev = (p: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@2.18.0/icons/${p}.svg`

export const site = {
  name: 'Allah Ditta',
  role: 'QA Automation Engineer / SDET',
  email: 'allahdittasqa@gmail.com',
  whatsapp: '923130611053',
  phoneDisplay: '+92 313 0611053',
  github: 'https://github.com/allahditasqa',
  linkedin: 'https://www.linkedin.com/in/allahdittasqa',
  avatar: 'https://avatars.githubusercontent.com/u/140054070?v=4',
  cv: '/Allah-Ditta-CV.pdf',
}

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

const slugs: Record<string, string> = {
  'sqa-shopflow': 'sqa-test-strategy', ecom_with_playwright: 'ecommerce-playwright-framework', Playwright: 'playwright-ui-api-framework',
  Cypress: 'cypress-e2e-framework', Selenium_with_Python: 'selenium-python-framework', Selenium_with_DotNet: 'selenium-dotnet-framework',
  Selenium: 'selenium-java-framework', restful_booker: 'restful-booker-api-tests', RestAssured: 'rest-assured-api-framework',
  Postman: 'postman-newman-collection', JMeter: 'jmeter-load-testing', k6: 'k6-performance-testing', Appium: 'appium-mobile-framework',
  Jenkins: 'jenkins-ci-pipeline', Docker: 'docker-test-suites',
}

/** Static case-study page for a project (served from /projects/<slug>). */
export const caseStudy = (p: { url: string }) => `/projects/${slugs[p.url.split('/').pop()!]}`

export type Category = 'web' | 'api' | 'perf' | 'ops' | 'process'

export interface Project {
  id: string
  cat: Category
  title: string
  desc: string
  stack: string
  metric: string
  url: string
  icon: string
  featured?: boolean
}

export const categories: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web UI' },
  { id: 'api', label: 'API' },
  { id: 'perf', label: 'Performance' },
  { id: 'ops', label: 'Mobile & DevOps' },
  { id: 'process', label: 'Process' },
]

export const projects: Project[] = [
  { id: 'shopflow', cat: 'process', title: 'SQA test strategy and suite', desc: 'Test strategy, risk register, Agile working model and release sign-off, with SQL, API, security, accessibility and UI checks.', stack: 'Playwright · TypeScript · SQL · axe-core', metric: '26 tests', url: `${site.github}/sqa-shopflow`, icon: dev('sqlite/sqlite-original'), featured: true },
  { id: 'ecom', cat: 'web', title: 'E-commerce Playwright framework', desc: 'E-commerce framework for automationexercise.com: 56 UI and 23 API tests, Page Object Model, custom fixtures.', stack: 'Playwright · TypeScript', metric: '79 tests', url: `${site.github}/ecom_with_playwright`, icon: dev('playwright/playwright-original'), featured: true },
  { id: 'selpy', cat: 'web', title: 'Selenium Python framework', desc: 'Nine modules with Page Object Model, parallel runs and module-wise reports.', stack: 'Selenium 4 · Python · Pytest', metric: '152 cases', url: `${site.github}/Selenium_with_Python`, icon: dev('python/python-original'), featured: true },
  { id: 'pw', cat: 'web', title: 'Playwright UI and API framework', desc: 'UI and API framework with POM, fixtures, module-wise reports and traceability checks.', stack: 'Playwright · TypeScript', metric: '47 cases', url: `${site.github}/Playwright`, icon: dev('playwright/playwright-original') },
  { id: 'cy', cat: 'web', title: 'Cypress E2E framework', desc: 'The same test cases as the Playwright suite, built to compare tools: cached sessions, custom commands, smoke tags.', stack: 'Cypress · TypeScript', metric: '47 cases', url: `${site.github}/Cypress`, icon: dev('cypressio/cypressio-original') },
  { id: 'seldn', cat: 'web', title: 'Selenium .NET framework', desc: 'Ten modules with a docs-to-code traceability test.', stack: 'Selenium · C# · .NET', metric: '58 cases', url: `${site.github}/Selenium_with_DotNet`, icon: dev('csharp/csharp-original') },
  { id: 'seljava', cat: 'web', title: 'Selenium Java framework', desc: 'Page Object Model web tests against saucedemo.com.', stack: 'Selenium 4 · Java 17 · TestNG', metric: '10 cases', url: `${site.github}/Selenium`, icon: dev('selenium/selenium-original') },
  { id: 'booker', cat: 'api', title: 'Restful-Booker API tests', desc: 'All 8 Restful-Booker endpoints, plus a log of 3 mismatches between documentation and API.', stack: 'Playwright · TypeScript', metric: '54 cases', url: `${site.github}/restful_booker`, icon: dev('typescript/typescript-original') },
  { id: 'rest', cat: 'api', title: 'REST Assured API framework', desc: 'CRUD, schema validation and negative cases.', stack: 'REST Assured 5 · Java 17 · TestNG', metric: '18 cases', url: `${site.github}/RestAssured`, icon: dev('java/java-original') },
  { id: 'postman', cat: 'api', title: 'Postman and Newman collection', desc: 'Collection and environment with assertions, run from the command line.', stack: 'Postman · Newman', metric: '10 cases', url: `${site.github}/Postman`, icon: dev('postman/postman-original') },
  { id: 'jmeter', cat: 'perf', title: 'JMeter load test plan', desc: 'Load and stress test plan with assertions and an HTML dashboard.', stack: 'Apache JMeter 5.6', metric: '8 cases', url: `${site.github}/JMeter`, icon: dev('apache/apache-original') },
  { id: 'k6', cat: 'perf', title: 'k6 performance testing suite', desc: 'Smoke, load, stress, spike and soak profiles with pass/fail thresholds.', stack: 'k6 · JavaScript', metric: '13 scenarios', url: `${site.github}/k6`, icon: dev('k6/k6-original') },
  { id: 'appium', cat: 'ops', title: 'Appium mobile framework', desc: 'Android and iOS framework; real runs on a Google Pixel 5 (Android 14).', stack: 'Appium · Java · TestNG', metric: '5 cases', url: `${site.github}/Appium`, icon: 'https://cdn.simpleicons.org/appium' },
  { id: 'jenkins', cat: 'ops', title: 'Jenkins CI pipeline', desc: 'Declarative pipeline running Playwright and Cypress suites in Docker agents.', stack: 'Jenkins · Docker', metric: 'Pipeline', url: `${site.github}/Jenkins`, icon: dev('jenkins/jenkins-original') },
  { id: 'docker', cat: 'ops', title: 'Dockerized test suites', desc: 'Playwright, Cypress and Newman suites in disposable containers.', stack: 'Docker · Compose', metric: 'Containers', url: `${site.github}/Docker`, icon: dev('docker/docker-original') },
]

export const stats = [
  { value: '4+', label: 'Years experience' },
  { value: '12', label: 'Automation frameworks' },
  { value: '450+', label: 'Documented test cases' },
  { value: '17', label: 'Public repositories' },
]

export const expertise = [
  { icon: 'code', title: 'Web automation', text: 'Playwright, Cypress and Selenium frameworks with Page Object Model, fixtures and clear reports.', tone: 'flame' },
  { icon: 'plug', title: 'API testing', text: 'Contracts, authorization, negative and boundary cases and schema validation with Postman and REST Assured.', tone: 'gold' },
  { icon: 'smartphone', title: 'Mobile testing', text: 'Android and iOS automation with Appium, plus ads and AI feature checks on real devices.', tone: 'green' },
  { icon: 'gauge', title: 'Performance', text: 'JMeter and k6 profiles (smoke, load, stress, spike, soak) with pass/fail thresholds.', tone: 'flame' },
] as const

export const packages = [
  { badge: 'Web', title: 'Test automation setup', note: 'Framework from scratch', items: ['Playwright, Cypress or Selenium', 'Page Object Model and fixtures', 'Smoke and regression suites', 'HTML reports and CI-ready scripts'], turnaround: 'Scope agreed after a short call', highlight: 'Most requested' },
  { badge: 'API + Perf', title: 'API and performance testing', note: 'Backends that hold up', items: ['Postman, Newman or REST Assured', 'Negative, boundary and schema cases', 'JMeter or k6 load profiles', 'Findings log with evidence'], turnaround: 'Scope agreed after a short call', highlight: 'Popular' },
  { badge: 'Process', title: 'QA strategy and CI gates', note: 'Quality on every push', items: ['Risk-based test strategy', 'Traceable test design', 'GitHub Actions, Jenkins, Docker', 'Release sign-off checklist'], turnaround: 'Scope agreed after a short call', highlight: 'For teams' },
]

export const jobs = [
  { when: 'Aug 2025 – Present', title: 'Senior SQA Engineer', org: 'The IT Zon', points: ['End-to-end QA for Healthcare, E-Commerce, ERP, HRM, Utilities and Ads products on web, Android/iOS and hybrid apps.', 'Manual and automated functional, regression, API and performance testing with Cypress, Selenium, Appium, Postman, Swagger and JMeter/BlazeMeter.', 'Testing AI features (image generation, enhancement, background removal, face swap) and ads mediation (Google, Meta, Pangle).'] },
  { when: 'Jan 2024 – Aug 2025', title: 'SQA Engineer', org: 'The IT Zon', points: ['Test plans, test cases and regression suites; automation with Cypress and Selenium; mobile testing with Appium.', 'API testing with Postman and Swagger, load testing with JMeter/BlazeMeter and defect tracking in Jira.'] },
  { when: 'Sep 2022 – Dec 2023', title: 'SQA Engineer', org: 'SignUp Solution', points: ['Maintained test plans, test cases and test data; ran functional, performance and regression testing.', 'Identified and reported defects in Jira.'] },
  { when: 'Jan 2023 – Apr 2023', title: 'SQA Automation Trainee (part-time)', org: 'Contour Software', points: ['Automation training with Selenium in Python, Java and C#, plus JMeter load testing and database and API testing.'] },
]

export const tools: { name: string; icon: string }[] = [
  ['Playwright', 'playwright/playwright-original'], ['Cypress', 'cypressio/cypressio-original'], ['Selenium', 'selenium/selenium-original'],
  ['Postman', 'postman/postman-original'], ['k6', 'k6/k6-original'], ['TypeScript', 'typescript/typescript-original'],
  ['JavaScript', 'javascript/javascript-original'], ['Java', 'java/java-original'], ['Python', 'python/python-original'],
  ['C#', 'csharp/csharp-original'], ['GitHub Actions', 'githubactions/githubactions-original'], ['Jenkins', 'jenkins/jenkins-original'],
  ['Docker', 'docker/docker-original'], ['Git', 'git/git-original'], ['Jira', 'jira/jira-original'],
].map(([name, p]) => ({ name, icon: dev(p) })).concat([{ name: 'Appium', icon: 'https://cdn.simpleicons.org/appium' }])

export const faqs = [
  { q: 'Which tools do you automate with?', a: 'Playwright and Cypress with TypeScript, Selenium with Java, Python or C#, Appium for mobile, Postman and REST Assured for APIs, and JMeter or k6 for load testing. I pick the tool that fits your stack.' },
  { q: 'Do you work on mobile apps too?', a: 'Yes. I test Android and iOS apps manually and with Appium, including ads integrations and AI-powered features.' },
  { q: 'Can you set up CI/CD quality gates?', a: 'Yes. Type check, lint, traceability and tests run on every push with GitHub Actions or Jenkins, using Docker for repeatable environments.' },
  { q: 'Are you open to full-time roles or only projects?', a: 'Both. I am open to QA Automation, SDET and Quality Lead roles, and to collaborations.' },
  { q: 'How do we start?', a: 'Send a message on WhatsApp or email with what you are building and what hurts today. I reply with questions and a suggested scope.' },
]
